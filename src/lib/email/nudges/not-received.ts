import { createBinancePayStore } from "@/lib/billing/binance/store";
import { checkoutGiftState } from "@/lib/billing/checkout-gift-store";
import { TRANSFER_BEFORE_ORDER_TOLERANCE_MS } from "@/lib/billing/egypt-wallet/constants";
import { verifyAndFulfill } from "@/lib/billing/payments/fulfillment";
import { getRuntimeForProvider } from "@/lib/billing/payments/runtime";
import { paymentNotReceivedEmail } from "@/lib/email/nudges/not-received-copy";
import {
  CLAIM_PROVIDER,
  NOT_RECEIVED_GAP_MS,
  NOT_RECEIVED_LOOK_BACK_MS,
  NOT_RECEIVED_WAIT_MS,
  RELAY_FRESH_MS,
  isUnpaidOrder,
  notReceivedVerdict,
  orderOfReport,
  reportClaim,
} from "@/lib/email/nudges/not-received-select";
import type { PaidClaimMethod } from "@/lib/email/nudges/not-received-select";
import { emptySummary, gate, loadExclusions, processRecipients } from "@/lib/email/nudges/run";
import type { Db, NudgeRunSummary, Recipient } from "@/lib/email/nudges/run";
import { checkoutLanguage } from "@/lib/email/nudges/select";
import { recordNotificationEvent } from "@/lib/email/notification-events";
import { chunked } from "@/lib/supabase/chunked";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

const ORDER_COLUMNS =
  "id, user_id, reference_id, provider, status, failure_reason, pricing_country, charge_amount, created_at";
const BATCH = 200;

/**
 * True when money that belongs to nobody yet arrived since the order was opened (or, for Binance, when its
 * history was not read lately): it may be this learner's, so nobody is told "it did not arrive" until the
 * owner has linked it or set it aside.
 */
async function moneyMayBeHere(
  db: Db,
  method: PaidClaimMethod,
  orderCreatedAt: string,
): Promise<boolean> {
  const since = new Date(
    Date.parse(orderCreatedAt) - TRANSFER_BEFORE_ORDER_TOLERANCE_MS,
  ).toISOString();
  if (method === "vodafone") {
    const [loose, unread] = await Promise.all([
      db
        .from("egypt_wallet_messages")
        .select("id")
        .eq("status", "new")
        .gte("received_at", since)
        .limit(1),
      db
        .from("egypt_wallet_unreadable")
        .select("id")
        .eq("looks_like_transfer", true)
        .gte("seen_at", since)
        .limit(1),
    ]);
    if (loose.error) throw loose.error;
    if (unread.error) throw unread.error;
    return loose.data.length > 0 || unread.data.length > 0;
  }
  const [loose, relay] = await Promise.all([
    db
      .from("binance_pay_transactions")
      .select("id")
      .eq("status", "new")
      .gte("transacted_at", since)
      .limit(1),
    createBinancePayStore(db).getRelayState(),
  ]);
  if (loose.error) throw loose.error;
  const readAt = relay.lastSuccessAt ? Date.parse(relay.lastSuccessAt) : 0;
  return loose.data.length > 0 || Date.now() - readAt > RELAY_FRESH_MS;
}

/**
 * "We haven't received your payment": to a learner who said they paid by Vodafone Cash or Binance Pay
 * half an hour ago or more, and whose money is not here. Once per order. Never to someone who paid: their
 * orders are read when the list is made and again before their own email, the order is checked against the
 * transfers, and any unclaimed transfer holds the email back. It answers the learner's own message, so the
 * reminders switch does not stop it.
 */
export async function runPaymentNotReceived(options: {
  origin: string;
  now: Date;
  dryRun: boolean;
}): Promise<NudgeRunSummary> {
  const { origin, now, dryRun } = options;
  const summary = emptySummary(dryRun);
  const limit = gate(summary);
  if (limit === null) return summary;

  const db = createServiceRoleClient();
  const from = new Date(now.getTime() - NOT_RECEIVED_LOOK_BACK_MS).toISOString();
  const to = new Date(now.getTime() - NOT_RECEIVED_WAIT_MS).toISOString();
  const [pressed, reported] = await Promise.all([
    db
      .from("egypt_wallet_intents")
      .select("order_id")
      .gte("claimed_paid_at", from)
      .lte("claimed_paid_at", to)
      .order("claimed_paid_at", { ascending: false })
      .limit(BATCH),
    db
      .from("problem_reports")
      .select("user_id, page_path, message, created_at")
      .like("page_path", "payment:%")
      // A report the owner has already answered needs no automatic one.
      .in("status", ["new", "in_progress"])
      .gte("created_at", from)
      .lte("created_at", to)
      .order("created_at", { ascending: false })
      .limit(BATCH),
  ]);
  if (pressed.error) throw pressed.error;
  if (reported.error) throw reported.error;
  const reports = reported.data.filter((report) => reportClaim(report) !== null);
  if (pressed.data.length === 0 && reports.length === 0) return summary;

  const orders = () => db.from("payment_orders").select(ORDER_COLUMNS).eq("provider_env", "live");
  const [pressedOrders, reporterOrders] = await Promise.all([
    chunked(
      pressed.data.map((row) => row.order_id),
      (c) => orders().in("id", c),
    ),
    chunked(Array.from(new Set(reports.flatMap((report) => report.user_id ?? []))), (c) =>
      orders().in("provider", Object.values(CLAIM_PROVIDER)).in("user_id", c),
    ),
  ]);
  // One email per person: the newest order they say they paid.
  const claimed = new Map<string, (typeof pressedOrders)[number]>();
  for (const order of [
    ...pressedOrders.filter(isUnpaidOrder),
    ...reports.flatMap((report) => orderOfReport(reporterOrders, report) ?? []),
  ]) {
    const known = claimed.get(order.user_id);
    if (!known || Date.parse(order.created_at) > Date.parse(known.created_at)) {
      claimed.set(order.user_id, order);
    }
  }
  const ids = Array.from(claimed.keys());
  if (ids.length === 0) return summary;

  const [settled, exclusions, recent, profiles] = await Promise.all([
    chunked(ids, (c) =>
      db
        .from("payment_orders")
        .select("user_id, status, fulfilled_at")
        .in("status", ["fulfilled", "needs_review"])
        .in("user_id", c),
    ),
    loadExclusions(db, ids, "PAYMENT_NOT_RECEIVED", now),
    chunked(ids, (c) =>
      db
        .from("notification_events")
        .select("user_id")
        .eq("type", "PAYMENT_NOT_RECEIVED")
        .gte("created_at", new Date(now.getTime() - NOT_RECEIVED_GAP_MS).toISOString())
        .in("user_id", c),
    ),
    chunked(ids, (c) =>
      db.from("profiles").select("id, role, display_name, preferred_language").in("id", c),
    ),
  ]);
  const recently = new Set(recent.map((row) => row.user_id));
  const profileById = new Map(profiles.map((p) => [p.id, p]));
  const count = (key: "paid" | "mayHavePaid" | "unchecked") => {
    summary.skipped[key] = (summary.skipped[key] ?? 0) + 1;
  };

  const recipients: Recipient[] = [];
  for (const [id, order] of claimed) {
    const profile = profileById.get(id);
    const mine = settled.filter((o) => o.user_id === id);
    const verdict = notReceivedVerdict({
      orderCreatedAt: order.created_at,
      paidAt: mine.filter((o) => o.status === "fulfilled").map((o) => o.fulfilled_at),
      premium: exclusions.premium.has(id),
      needsReview: mine.some((o) => o.status === "needs_review"),
      isAdmin: profile?.role !== "user",
      alreadySent:
        recently.has(id) ||
        exclusions.ledger.some(
          (row) =>
            row.user_id === id && row.dedupe_key === `PAYMENT_NOT_RECEIVED:${order.reference_id}`,
        ),
    });
    if (verdict === "send") {
      recipients.push({
        userId: id,
        displayName: profile?.display_name ?? null,
        language: checkoutLanguage(profile?.preferred_language, order.pricing_country),
      });
    } else if (verdict === "paid") count("paid");
    else if (verdict === "premium") summary.skipped.premium += 1;
    else if (verdict === "review") count("mayHavePaid");
    else if (verdict === "handled") summary.skipped.alreadyHandled += 1;
  }
  summary.candidates = recipients.length;

  const methodOf = (provider: string): PaidClaimMethod =>
    provider === CLAIM_PROVIDER.vodafone ? "vodafone" : "binance";

  const giftFor = new Set<string>();
  await processRecipients({
    db,
    recipients,
    summary,
    limit,
    origin,
    priority: "important",
    skipHoldout: true,
    anyAccount: true,
    stillWanted: async (r) => {
      const order = claimed.get(r.userId)!;
      try {
        const fresh = await db
          .from("payment_orders")
          .select("id")
          .eq("user_id", r.userId)
          .in("status", ["fulfilled", "needs_review"])
          .gte("updated_at", now.toISOString())
          .limit(1);
        if (fresh.error) throw fresh.error;
        if (fresh.data.length > 0) {
          count("paid");
          return false;
        }
        const runtime = getRuntimeForProvider(order.provider);
        if (!runtime) throw new Error(`No runtime for ${order.provider}`);
        const payment = await runtime.provider.getPayment(order.reference_id);
        if (payment?.status === "paid") {
          if (!dryRun) await verifyAndFulfill(runtime, order.reference_id, "cron", { payment });
          count("paid");
          return false;
        }
        if (
          payment?.status === "processing" ||
          (await moneyMayBeHere(db, methodOf(order.provider), order.created_at))
        ) {
          count("mayHavePaid");
          return false;
        }
        // The same gift days as the unfinished-payment email. That row IS the promise, so it is written
        // before the email that names it; whoever already used theirs gets the email without it.
        const gift = await checkoutGiftState(r.userId);
        if (gift === "never" && !dryRun) {
          await recordNotificationEvent(
            r.userId,
            { type: "CHECKOUT_GIFT", via: "not_received" },
            "sent",
          );
        }
        if (gift !== "used") giftFor.add(r.userId);
        return true;
      } catch (error) {
        console.error("[payment-not-received] could not check the payment", {
          userId: r.userId,
          error,
        });
        count("unchecked");
        return false;
      }
    },
    makeEvent: (r) => ({
      type: "PAYMENT_NOT_RECEIVED",
      reference: claimed.get(r.userId)!.reference_id,
    }),
    buildEmail: (r) => {
      const order = claimed.get(r.userId)!;
      return paymentNotReceivedEmail({
        origin,
        displayName: r.displayName,
        language: r.language,
        method: methodOf(order.provider),
        amount: Number(order.charge_amount),
        reference: order.reference_id,
        gift: giftFor.has(r.userId),
      });
    },
  });
  return summary;
}

/** When the email went out for each of these orders, by order reference (for the admin's payments pages). */
export async function notReceivedSentAt(references: string[]): Promise<Map<string, string>> {
  const db = createServiceRoleClient();
  const rows = await chunked(references, (c) =>
    db
      .from("notification_events")
      .select("dedupe_key, created_at")
      .eq("type", "PAYMENT_NOT_RECEIVED")
      .eq("email_status", "sent")
      .in(
        "dedupe_key",
        c.map((reference) => `PAYMENT_NOT_RECEIVED:${reference}`),
      ),
  );
  return new Map(
    rows.map((row) => [row.dedupe_key.slice("PAYMENT_NOT_RECEIVED:".length), row.created_at]),
  );
}
