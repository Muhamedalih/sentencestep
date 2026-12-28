import { cache } from "react";

import { testerUserIds } from "@/lib/admin/home-queries";
import {
  channelAr,
  countPay,
  ledgerDetail,
  MESSAGE_BOXES,
  payDetail,
  payMessages,
  type KindCount,
  type KindSource,
  type PayMessage,
  type PayOutcome,
} from "@/lib/admin/sent-messages";
import { readAllPages } from "@/lib/supabase/read-all-pages";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export const SENT_PAGE_SIZE = 30;
/** PostgREST's answer to a page number typed past the last page. */
const PAST_THE_END = "PGRST103";
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
/** The audit log's names for an email the owner wrote, and what each one answered. */
const REPLIES: Record<string, string> = {
  "report.replied": "رد على تبليغ",
  "inbox.replied": "رد على رسالة",
  "rating.replied": "رد على تقييم",
  "suggestion.replied": "رد على اقتراح",
  "email.sent": "رسالة منك",
};

/**
 * All the payment messages (see payMessages). Read with the service-role client, as is everything here
 * (neither table has policies), so the caller must already have passed the admin gate.
 */
const getPayMessages = cache(async (): Promise<PayMessage[]> => {
  const supabase = createServiceRoleClient();
  const [orders, events, testers] = await Promise.all([
    readAllPages((from, to) =>
      supabase
        .from("payment_orders")
        .select(
          "user_id, reference_id, provider, status, created_at, fulfilled_at, premium_days, price_usd_cents, charge_amount",
        )
        .eq("provider_env", "live")
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .range(from, to),
    ),
    readAllPages((from, to) =>
      supabase
        .from("notification_events")
        .select("id, user_id, type, payload, email_status, created_at")
        .in("type", [
          "CHECKOUT_GIFT",
          "CHECKOUT_ABANDONED",
          "PAYMENT_NOT_RECEIVED",
          "PREMIUM_RECEIPT",
        ])
        .neq("email_status", "skipped")
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .range(from, to),
    ),
    testerUserIds(),
  ]);
  return payMessages(orders, events, testers);
});

/** The rows of one ledger kind that were really sent (not held back, not failed). */
function ledgerRows(source: Extract<KindSource, { from: "ledger" }>, head: boolean) {
  const rows = createServiceRoleClient()
    .from("notification_events")
    .select("id, user_id, type, payload, created_at", { count: "exact", head })
    .in("type", [...source.types])
    .eq("email_status", "sent");
  return source.stage ? rows.eq("payload->>stage", String(source.stage)) : rows;
}

function replyRows(head: boolean) {
  return createServiceRoleClient()
    .from("admin_audit_log")
    .select("id, action, metadata, created_at", { count: "exact", head })
    .in("action", Object.keys(REPLIES));
}

async function countKind(source: KindSource, now: number): Promise<KindCount> {
  if (source.from === "payments") {
    return countPay(await getPayMessages(), source.method, source.kind, now);
  }
  const rows = () => (source.from === "ledger" ? ledgerRows(source, true) : replyRows(true));
  const [all, week] = await Promise.all([
    rows(),
    rows().gte("created_at", new Date(now - WEEK_MS).toISOString()),
  ]);
  if (all.error) throw all.error;
  if (week.error) throw week.error;
  return { all: all.count ?? 0, last7d: week.count ?? 0 };
}

/** How many of each kind were sent, by `<box>/<kind>`. One that could not be read is null, never a comforting 0. */
export async function getSentCounts(
  boxIds?: readonly string[],
): Promise<Map<string, KindCount | null>> {
  const now = Date.now();
  const counts = await Promise.all(
    MESSAGE_BOXES.filter((box) => !boxIds || boxIds.includes(box.id)).flatMap((box) =>
      box.kinds.map(async (kind): Promise<[string, KindCount | null]> => {
        try {
          return [`${box.id}/${kind.id}`, await countKind(kind.source, now)];
        } catch (error) {
          console.error(`[sent-messages] could not count ${box.id}/${kind.id}`, error);
          return [`${box.id}/${kind.id}`, null];
        }
      }),
    ),
  );
  return new Map(counts);
}

export interface SentRow {
  id: string;
  email: string | null;
  detail: string;
  at: string;
  outcome: PayOutcome | null;
}

async function emailsOf(userIds: readonly string[]): Promise<Map<string, string>> {
  const supabase = createServiceRoleClient();
  const emails = new Map<string, string>();
  await Promise.all(
    [...new Set(userIds)].map(async (id) => {
      const { data } = await supabase.auth.admin.getUserById(id);
      if (data.user?.email) emails.set(id, data.user.email);
    }),
  );
  return emails;
}

/** One page of a kind, newest first. */
export async function listSent(
  source: KindSource,
  page: number,
): Promise<{ rows: SentRow[]; total: number }> {
  const from = (page - 1) * SENT_PAGE_SIZE;

  if (source.from === "payments") {
    const mine = (await getPayMessages()).filter(
      (m) => m.method === source.method && m.kind === source.kind,
    );
    const shown = mine.slice(from, from + SENT_PAGE_SIZE);
    const emails = await emailsOf(shown.map((m) => m.userId));
    return {
      total: mine.length,
      rows: shown.map((m) => ({
        id: m.id,
        email: emails.get(m.userId) ?? null,
        detail: payDetail(m),
        at: m.at,
        outcome: m.outcome,
      })),
    };
  }

  const newest = { ascending: false } as const;
  if (source.from === "replies") {
    const { data, count, error } = await replyRows(false)
      .order("created_at", newest)
      .order("id", newest)
      .range(from, from + SENT_PAGE_SIZE - 1);
    if (error && error.code !== PAST_THE_END) throw error;
    return {
      total: count ?? 0,
      rows: (data ?? []).map((row) => {
        const { recipient, subject } = (row.metadata ?? {}) as Record<string, unknown>;
        const what = REPLIES[row.action] ?? "رسالة منك";
        return {
          id: row.id,
          email: typeof recipient === "string" ? recipient : null,
          detail: typeof subject === "string" ? `${what}: ${subject}` : what,
          at: row.created_at,
          outcome: null,
        };
      }),
    };
  }

  const { data, count, error } = await ledgerRows(source, false)
    .order("created_at", newest)
    .order("id", newest)
    .range(from, from + SENT_PAGE_SIZE - 1);
  if (error && error.code !== PAST_THE_END) throw error;
  const rows = data ?? [];
  const emails = await emailsOf(rows.map((row) => row.user_id));
  return {
    total: count ?? 0,
    rows: rows.map((row) => ({
      id: row.id,
      email: emails.get(row.user_id) ?? null,
      detail: [channelAr(row.type), ledgerDetail(row.type, row.payload)]
        .filter(Boolean)
        .join(" · "),
      at: row.created_at,
      outcome: null,
    })),
  };
}
