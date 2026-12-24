import { payMethodOf, type PayMethod } from "@/lib/admin/home-domain";
import { testerUserIds } from "@/lib/admin/home-queries";
import { BINANCE_PAY_PROVIDER } from "@/lib/billing/binance/constants";
import { EGYPT_WALLET_PROVIDER } from "@/lib/billing/egypt-wallet/constants";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

const FEED_ROWS = 30;

export interface PaymentFeedRow {
  id: string;
  email: string | null;
  isTester: boolean;
  method: PayMethod;
  premiumDays: number;
  status: string;
  at: string;
}

/** The newest orders of every method together. Service role, so the caller must have passed the admin gate. */
export async function listPaymentFeed(): Promise<PaymentFeedRow[]> {
  const supabase = createServiceRoleClient();
  const [{ data, error }, testers] = await Promise.all([
    supabase
      .from("payment_orders")
      .select("id, user_id, provider, premium_days, status, created_at")
      .eq("provider_env", "live")
      .order("created_at", { ascending: false })
      .limit(FEED_ROWS),
    testerUserIds(),
  ]);
  if (error) throw error;
  const rows = data ?? [];
  const emails = new Map<string, string>();
  await Promise.all(
    [...new Set(rows.map((row) => row.user_id))].map(async (id) => {
      const { data: found } = await supabase.auth.admin.getUserById(id);
      if (found.user?.email) emails.set(id, found.user.email);
    }),
  );
  return rows.map((row) => ({
    id: row.id,
    email: emails.get(row.user_id) ?? null,
    isTester: testers.has(row.user_id),
    method: payMethodOf(row.provider),
    premiumDays: row.premium_days,
    status: row.status,
    at: row.created_at,
  }));
}

export interface CardReview {
  id: string;
  email: string | null;
  premiumDays: number;
  reason: string | null;
  at: string;
}

/** Card orders the money rules stopped (the amount or the state did not match): a person has to decide. */
export async function listCardReviews(): Promise<CardReview[]> {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase
    .from("payment_orders")
    .select("id, user_id, premium_days, failure_reason, created_at")
    .eq("provider_env", "live")
    .eq("status", "needs_review")
    .not("provider", "in", `(${BINANCE_PAY_PROVIDER},${EGYPT_WALLET_PROVIDER})`)
    .order("created_at", { ascending: false })
    .limit(FEED_ROWS);
  if (error) throw error;
  return Promise.all(
    (data ?? []).map(async (row) => {
      const { data: found } = await supabase.auth.admin.getUserById(row.user_id);
      return {
        id: row.id,
        email: found.user?.email ?? null,
        premiumDays: row.premium_days,
        reason: row.failure_reason,
        at: row.created_at,
      };
    }),
  );
}
