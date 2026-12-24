import { cache } from "react";

import {
  countActivePayers,
  isUnansweredClaim,
  summarizePaid,
  type PayMethod,
  type PaidSummary,
} from "@/lib/admin/home-domain";
import { countNewInboundEmails } from "@/lib/admin/inbox-queries";
import { countNewProblemReports } from "@/lib/admin/reports-queries";
import { findUserByEmail } from "@/lib/admin/users-lookup";
import { BINANCE_PAY_PROVIDER } from "@/lib/billing/binance/constants";
import { EGYPT_WALLET_PROVIDER } from "@/lib/billing/egypt-wallet/constants";
import { createEgyptWalletStore } from "@/lib/billing/egypt-wallet/store";
import { parseExcludedEmails } from "@/lib/billing/free-access";
import { readAllPages } from "@/lib/supabase/read-all-pages";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { createClient } from "@/lib/supabase/server";

const DAY_MS = 24 * 60 * 60 * 1000;
/** The same 14 days Admin > Binance Pay looks back for transfers nobody claimed. */
const BINANCE_LOOK_BACK_MS = 14 * DAY_MS;

const ago = (ms: number) => new Date(Date.now() - ms).toISOString();

/** The accounts listed in FREE_ACCESS_EXCLUDED_EMAILS: the ones the owner tries the paid flow with. */
export const testerUserIds = cache(async (): Promise<Set<string>> => {
  const emails = [...parseExcludedEmails(process.env.FREE_ACCESS_EXCLUDED_EMAILS)];
  const found = await Promise.all(emails.map((email) => findUserByEmail(email)));
  return new Set(found.flatMap((result) => (result.status === "found" ? [result.id] : [])));
});

export interface PaidFigures extends PaidSummary {
  /** Those of `subscribers` whose Premium has not ended. */
  active: number;
}

/**
 * Who paid, ever and lately, and by which method. Read with the service-role client (payment_orders has
 * no policies on purpose), so the caller must already have passed the admin gate.
 */
export const getPaidFigures = cache(async (): Promise<PaidFigures> => {
  const supabase = createServiceRoleClient();
  const [orders, subscriptions, testers] = await Promise.all([
    readAllPages((from, to) =>
      supabase
        .from("payment_orders")
        .select("id, user_id, provider, created_at, fulfilled_at")
        .eq("provider_env", "live")
        .eq("status", "fulfilled")
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .range(from, to),
    ),
    readAllPages((from, to) =>
      supabase
        .from("subscriptions")
        .select("*")
        .eq("plan", "premium")
        .order("user_id", { ascending: true })
        .range(from, to),
    ),
    testerUserIds(),
  ]);

  const paid = orders.map((order) => ({
    userId: order.user_id,
    provider: order.provider,
    paidAt: order.fulfilled_at ?? order.created_at,
  }));
  const payers = new Set(paid.map((order) => order.userId).filter((id) => !testers.has(id)));
  const active = countActivePayers(
    subscriptions.map((row) => ({
      userId: row.user_id,
      row: {
        plan: row.plan,
        status: row.status,
        currentPeriodStart: row.current_period_start,
        currentPeriodEnd: row.current_period_end,
        cancelAtPeriodEnd: row.cancel_at_period_end,
        providerCustomerId: row.provider_customer_id,
        providerSubscriptionId: row.provider_subscription_id,
      },
    })),
    payers,
    new Date(),
  );
  return { ...summarizePaid(paid, testers, Date.now()), active };
});

export interface AccountFigures {
  all: number;
  last7d: number;
  last24h: number;
}

/** Registered accounts. The service role again: the count must not depend on the caller's own policies. */
export async function getAccountFigures(): Promise<AccountFigures> {
  const supabase = createServiceRoleClient();
  const head = () => supabase.from("profiles").select("id", { count: "exact", head: true });
  const [all, week, day] = await Promise.all([
    head(),
    head().gte("created_at", ago(7 * DAY_MS)),
    head().gte("created_at", ago(DAY_MS)),
  ]);
  for (const result of [all, week, day]) if (result.error) throw result.error;
  return { all: all.count ?? 0, last7d: week.count ?? 0, last24h: day.count ?? 0 };
}

/** Vodafone Cash: transfers no order claimed, and learners who say they paid with no transfer in sight. */
async function countVodafoneWaiting(): Promise<number> {
  const supabase = createServiceRoleClient();
  const { latePaymentHours } = await createEgyptWalletStore(supabase).getSettings();
  const [transfers, orders] = await Promise.all([
    supabase
      .from("egypt_wallet_messages")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("payment_orders")
      .select("id")
      .eq("provider", EGYPT_WALLET_PROVIDER)
      .in("status", ["created", "pending", "expired"])
      .gte("created_at", ago((latePaymentHours + 1) * 60 * 60 * 1000))
      .order("created_at", { ascending: false })
      .limit(50),
  ]);
  if (transfers.error) throw transfers.error;
  if (orders.error) throw orders.error;
  const ids = (orders.data ?? []).map((order) => order.id);
  if (ids.length === 0) return transfers.count ?? 0;
  const claims = await supabase
    .from("egypt_wallet_intents")
    .select("claimed_paid_at")
    .in("order_id", ids);
  if (claims.error) throw claims.error;
  const now = Date.now();
  const unanswered = (claims.data ?? []).filter((row) =>
    isUnansweredClaim(row.claimed_paid_at, now),
  );
  return (transfers.count ?? 0) + unanswered.length;
}

async function countBinanceWaiting(): Promise<number> {
  const { count, error } = await createServiceRoleClient()
    .from("binance_pay_transactions")
    .select("id", { count: "exact", head: true })
    .eq("status", "new")
    .gte("transacted_at", ago(BINANCE_LOOK_BACK_MS));
  if (error) throw error;
  return count ?? 0;
}

/** Card orders the money rules stopped: the amount or the state did not match, so a person has to look. */
async function countCardWaiting(): Promise<number> {
  const { count, error } = await createServiceRoleClient()
    .from("payment_orders")
    .select("id", { count: "exact", head: true })
    .eq("provider_env", "live")
    .eq("status", "needs_review")
    .not("provider", "in", `(${BINANCE_PAY_PROVIDER},${EGYPT_WALLET_PROVIDER})`);
  if (error) throw error;
  return count ?? 0;
}

/** A count that could not be read is null, never a comforting 0. */
async function orNull(read: () => Promise<number>, what: string): Promise<number | null> {
  try {
    return await read();
  } catch (error) {
    console.error(`[admin-console] could not count ${what}`, error);
    return null;
  }
}

/** What waits for the owner under each way to pay: the menu's badge, Home and the payments page share it. */
export const getPaymentsWaiting = cache(async (): Promise<Record<PayMethod, number | null>> => {
  const [vodafone, binance, card] = await Promise.all([
    orNull(countVodafoneWaiting, "Vodafone Cash"),
    orNull(countBinanceWaiting, "Binance Pay"),
    orNull(countCardWaiting, "card orders"),
  ]);
  return { vodafone, binance, card };
});

export interface InboxCounts {
  reports: number | null;
  mail: number | null;
  suggestions: number | null;
  /** Unread ratings with something written in them: a bare star needs no answer. */
  ratings: number | null;
}

async function countNewSuggestions(): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("feature_suggestions")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");
  if (error) throw error;
  return count ?? 0;
}

async function countNewCommentedRatings(): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("app_ratings")
    .select("id", { count: "exact", head: true })
    .eq("status", "new")
    .neq("comment", "");
  if (error) throw error;
  return count ?? 0;
}

export const getInboxCounts = cache(async (): Promise<InboxCounts> => {
  const [reports, mail, suggestions, ratings] = await Promise.all([
    orNull(countNewProblemReports, "reports"),
    orNull(countNewInboundEmails, "mail"),
    orNull(countNewSuggestions, "suggestions"),
    orNull(countNewCommentedRatings, "ratings"),
  ]);
  return { reports, mail, suggestions, ratings };
});

/** The small line under two of Home's inbox tiles. */
export async function getInboxPace(): Promise<{ suggestions7d: number; ratings24h: number }> {
  const supabase = await createClient();
  const [suggestions, ratings] = await Promise.all([
    supabase
      .from("feature_suggestions")
      .select("id", { count: "exact", head: true })
      .gte("created_at", ago(7 * DAY_MS)),
    supabase
      .from("app_ratings")
      .select("id", { count: "exact", head: true })
      .neq("comment", "")
      .gte("created_at", ago(DAY_MS)),
  ]);
  return { suggestions7d: suggestions.count ?? 0, ratings24h: ratings.count ?? 0 };
}

export interface PremiumGrant {
  id: string;
  email: string;
  days: number;
  at: string;
}

/** The newest gifts of Premium, from the audit log (the only place that keeps who was given how many days). */
export async function listRecentGrants(limit: number): Promise<PremiumGrant[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("admin_audit_log")
    .select("id, metadata, created_at")
    .eq("action", "subscription.premium_granted")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).flatMap((row) => {
    const { email, days } = (row.metadata ?? {}) as { email?: unknown; days?: unknown };
    return typeof email === "string" && typeof days === "number"
      ? [{ id: row.id, email, days, at: row.created_at }]
      : [];
  });
}
