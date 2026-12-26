import type { FulfillmentOutcome, PaymentAlert } from "@/lib/billing/payments/fulfillment";

import {
  FIRST_LOOK_BACK_MS,
  IDLE_INTERVAL_SECONDS,
  IDLE_SWEEP_MS,
  RELAY_OVERLAP_MS,
  WATCH_INTERVAL_SECONDS,
} from "./constants";
import type { TransferArrival } from "./arrival";
import { extractOrderCodes } from "./codes";
import { decideLink, SKIP_REASON_TEXT, suggestOrders } from "./matching";
import type { LinkDecision, MatchableOrder, SkipReason } from "./matching";
import type { IncomingTransfer } from "./records";
import { parseRelayBody } from "./records";
import { verifyRelayRequest } from "./relay-auth";
import type { BinancePayStore } from "./store";
import type { BinancePaySettings } from "./settings";

export const PENDING_PATH = "/api/payments/binance/pending";
export const INGEST_PATH = "/api/payments/binance/ingest";

interface HeadersLike {
  get(name: string): string | null;
}

export interface RelayDeps {
  secret: string;
  store: BinancePayStore;
  providerEnv: "live" | "test";
  /** The server's clock in milliseconds. */
  now: () => number;
  /** Grants Premium for an order whose transfer has just been linked: the one idempotent fulfillment path. */
  fulfill: (referenceId: string) => Promise<FulfillmentOutcome>;
  /** Tells the admins about something that needs a person; must never throw. */
  report: (alert: PaymentAlert) => void | Promise<void>;
  /** Tells the admins that money arrived, whatever became of it; must never throw. */
  announce?: (arrivals: TransferArrival[]) => Promise<void>;
}

export interface HandlerResponse {
  status: number;
  body: Record<string, unknown>;
}

/**
 * A transfer whose note carries an order's code but could not be linked is a
 * customer's money that nothing activated: an admin is told. A transfer of a
 * kind that is not a payment may just be a friend sending something, so it only
 * waits in the list. A transfer with no code gets one more look (see
 * alertForUnmatched): it is a customer's too when an order that waits could be it.
 */
const ALERT_REASONS: ReadonlySet<SkipReason> = new Set([
  "unknown_code",
  "several_codes",
  "order_closed",
  "order_already_paid",
  "before_order",
  "too_late",
  "underpaid",
]);

const UNLINKED_BATCH = 200;
/** More waiting orders than this at once is far beyond the daily cap; the newest ones are the likeliest to be paid. */
const WAITING_ORDERS_LOOKED_AT = 20;

const unauthorized: HandlerResponse = { status: 401, body: { error: "unauthorized" } };

interface Processed {
  linked: number;
  fulfilled: number;
}

/**
 * Looks at every transfer that is not yet linked (not only the new ones, so a
 * transfer whose first attempt hit a database hiccup, or that arrived while
 * automatic activation was switched off, is picked up on the next visit) and
 * links the ones the strict rule accepts. Each transfer is handled on its own:
 * one failure never stops the rest.
 */
export async function processUnlinkedTransfers(
  deps: RelayDeps,
  settings: BinancePaySettings,
  /** The transfers seen for the first time on this visit, by Binance id: what became of each is written here. */
  arrivals: ReadonlyMap<string, TransferArrival> = new Map(),
): Promise<Processed> {
  const now = new Date(deps.now());
  const lateWindowMs = settings.latePaymentHours * 60 * 60 * 1000;
  const lookBack = new Date(now.getTime() - lateWindowMs - 60 * 60 * 1000);
  const processed: Processed = { linked: 0, fulfilled: 0 };

  // The orders still waiting, read at most once per visit and only if a transfer with no code needs them.
  let waiting: MatchableOrder[] | null = null;
  const waitingOrders = async () =>
    (waiting ??= await deps.store.listOpenOrders(lookBack, WAITING_ORDERS_LOOKED_AT));

  /** What an admin is told about a transfer that was not linked, or null when it can stay quietly in the list. */
  async function alertForUnmatched(
    transfer: IncomingTransfer,
    decision: Extract<LinkDecision, { action: "skip" }>,
  ): Promise<PaymentAlert | null> {
    if (ALERT_REASONS.has(decision.reason)) {
      return {
        code: "binance_transfer_needs_match",
        referenceId: decision.order?.referenceId ?? "batch",
        detail: `${SKIP_REASON_TEXT[decision.reason]} Transfer ${transfer.transactionId}, ${transfer.amount} ${transfer.currency}.`,
      };
    }
    if (decision.reason !== "no_code") return null;

    // No code: a friend's money, or a customer whose note did not reach us. Only worth a word when an
    // order that waits could be it (the amount covers its price and the timing fits).
    const candidates = suggestOrders(transfer, await waitingOrders(), { lateWindowMs });
    if (candidates.length === 0) return null;
    const codes = candidates.map((candidate) => candidate.order.orderCode).join(", ");
    return {
      code: "binance_transfer_needs_match",
      referenceId: candidates[0]!.order.referenceId,
      detail: `A transfer of ${transfer.amount} ${transfer.currency} arrived with no order code, and it could be for ${
        candidates.length === 1 ? "order" : "one of the orders"
      } ${codes}. The sender may have left the note empty. Transfer ${transfer.transactionId}.`,
    };
  }

  /** A new transfer's own arrival message carries the reason, so the admins get one message about it, not two. */
  async function tell(transfer: IncomingTransfer, alert: PaymentAlert): Promise<void> {
    const arrival = arrivals.get(transfer.transactionId);
    if (arrival) arrival.reason = alert.detail ?? null;
    else await deps.report(alert);
  }

  for (const stored of await deps.store.listUnlinkedSince(lookBack, UNLINKED_BATCH)) {
    const arrival = arrivals.get(stored.transfer.transactionId);
    try {
      const orders = await deps.store.findOrdersByCodes(extractOrderCodes(stored.transfer.note));
      const decision = decideLink(stored.transfer, orders, { lateWindowMs });

      if (decision.action === "skip") {
        if (arrival) {
          arrival.state = "unmatched";
          arrival.reason = SKIP_REASON_TEXT[decision.reason];
        }
        if (!stored.notifiedAt) {
          const alert = await alertForUnmatched(stored.transfer, decision);
          if (alert) {
            await tell(stored.transfer, alert);
            await deps.store.markNotified(stored.id, now);
          }
        }
        continue;
      }

      if (arrival) {
        arrival.state = "waiting";
        arrival.orderCode = decision.order.orderCode;
        arrival.referenceId = decision.order.referenceId;
      }
      if (!settings.autoActivate) continue;

      const result = await deps.store.linkTransfer({
        transferId: stored.id,
        orderId: decision.order.orderId,
        method: decision.method,
        reason: "The note holds the order's code and the amount covers its price.",
      });
      if (result !== "linked" && result !== "already_linked_here") {
        if (!stored.notifiedAt) {
          await tell(stored.transfer, {
            code: "binance_transfer_needs_match",
            referenceId: decision.order.referenceId,
            detail: `The transfer could not be attached to the order (${result}). Transfer ${stored.transfer.transactionId}.`,
          });
          await deps.store.markNotified(stored.id, now);
        }
        continue;
      }

      processed.linked += 1;
      const outcome = await deps.fulfill(decision.order.referenceId);
      if (outcome.outcome === "fulfilled") processed.fulfilled += 1;
      if (
        arrival &&
        (outcome.outcome === "fulfilled" || outcome.outcome === "already_fulfilled")
      ) {
        arrival.state = "activated";
      }
    } catch (error) {
      // Left as it is: the transfer is still unlinked (or linked and waiting for the reconcile job),
      // and the next visit, the return page or the reconcile job settles it.
      console.error("[binance] a transfer could not be processed", {
        transactionId: stored.transfer.transactionId,
        message: error instanceof Error ? error.message : "unknown error",
      });
    }
  }
  return processed;
}

/**
 * POST /api/payments/binance/ingest: the relay hands over the incoming transfers
 * it found. The signature is checked against the exact body first; only then is
 * anything read, validated, stored and matched. The response says how many were
 * new and how many orders were activated, never anything about other learners.
 */
export async function handleIngest(
  deps: RelayDeps,
  request: { body: string; headers: HeadersLike },
): Promise<HandlerResponse> {
  const auth = verifyRelayRequest({
    secret: deps.secret,
    method: "POST",
    path: INGEST_PATH,
    body: request.body,
    headers: request.headers,
    now: deps.now(),
  });
  if (!auth.ok) {
    console.warn("[binance] ingest refused", { reason: auth.reason });
    return unauthorized;
  }

  const parsed = parseRelayBody(request.body, deps.now());
  if (!parsed.ok) return { status: 400, body: { error: parsed.reason } };

  try {
    const now = new Date(deps.now());
    const { transfers, skipped, error } = parsed.value;

    if (error) await deps.store.recordRelay({ polled: true, error }, now);
    const inserted = await deps.store.insertTransfers(transfers);
    const isNew = new Set(inserted);
    const arrivals = new Map(
      transfers
        .filter((transfer) => isNew.has(transfer.transactionId))
        .map((transfer): [string, TransferArrival] => [
          transfer.transactionId,
          { transfer, state: "waiting", orderCode: null, referenceId: null, reason: null },
        ]),
    );
    let processed: Processed;
    try {
      processed = await processUnlinkedTransfers(
        deps,
        await deps.store.getSettings(),
        deps.announce ? arrivals : undefined,
      );
    } finally {
      // Even when matching failed: the transfer is stored, so the next visit will not call it new.
      if (arrivals.size > 0) await deps.announce?.([...arrivals.values()]);
    }
    if (!error) await deps.store.recordRelay({ polled: true, success: true }, now);

    return {
      status: 200,
      body: {
        ok: true,
        received: transfers.length,
        inserted: inserted.length,
        skipped,
        linked: processed.linked,
        fulfilled: processed.fulfilled,
      },
    };
  } catch (error) {
    console.error("[binance] ingest failed", error);
    return { status: 500, body: { error: "ingest_failed" } };
  }
}

/**
 * GET /api/payments/binance/pending: the relay asks "should I look at Binance
 * now, and from when?". It looks every few seconds while an order waits for its
 * transfer, and otherwise only now and then (to catch a late payment), so
 * Binance and this server are asked as little as possible. Asking is also the
 * relay's heartbeat.
 */
export async function handlePending(
  deps: RelayDeps,
  request: { headers: HeadersLike },
): Promise<HandlerResponse> {
  const nowMs = deps.now();
  const auth = verifyRelayRequest({
    secret: deps.secret,
    method: "GET",
    path: PENDING_PATH,
    body: "",
    headers: request.headers,
    now: nowMs,
  });
  if (!auth.ok) {
    console.warn("[binance] pending refused", { reason: auth.reason });
    return unauthorized;
  }

  try {
    const now = new Date(nowMs);
    const [state, active] = await Promise.all([
      deps.store.getRelayState(),
      deps.store.countActiveOrders(deps.providerEnv, now),
    ]);
    await deps.store.recordRelay({ polled: true }, now);

    const lastSuccess = state.lastSuccessAt ? Date.parse(state.lastSuccessAt) : null;
    const sweepDue = lastSuccess === null || nowMs - lastSuccess >= IDLE_SWEEP_MS;
    const from = lastSuccess ?? nowMs - FIRST_LOOK_BACK_MS;
    return {
      status: 200,
      body: {
        watch: active > 0 || sweepDue,
        // Re-reads a little before the last good look, and never more than a week back.
        sinceMs: Math.max(nowMs - 7 * 24 * 60 * 60 * 1000, from - RELAY_OVERLAP_MS),
        intervalSeconds: active > 0 ? WATCH_INTERVAL_SECONDS : IDLE_INTERVAL_SECONDS,
        serverTimeMs: nowMs,
      },
    };
  } catch (error) {
    console.error("[binance] pending failed", error);
    return { status: 500, body: { error: "pending_failed" } };
  }
}
