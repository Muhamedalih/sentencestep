/**
 * "What stopped you?" (permission binanceClarity): the five answers of someone who leaves a Binance Pay
 * order unpaid, asked once when they press Back on the order page and again as links in the reminder
 * email. An answer is one row of analytics_events (CHECKOUT_STOP_REASON), read back on Admin > Binance Pay.
 */
export const STOP_REASONS = [
  "no_account",
  "no_usdt",
  "steps_unclear",
  "not_trusted",
  "just_looking",
] as const;

export type StopReason = (typeof STOP_REASONS)[number];

export const STOP_REASON_EVENT = "CHECKOUT_STOP_REASON";

/** More answers than this for one order are not written: nobody changes their mind that often. */
export const MAX_ANSWERS_PER_ORDER = 5;

export function isStopReason(value: unknown): value is StopReason {
  return typeof value === "string" && (STOP_REASONS as readonly string[]).includes(value);
}

/** The admin's words, beside what the learner did on the page. */
export const STOP_REASON_ADMIN_TEXT: Readonly<Record<StopReason, string>> = {
  no_account: "ليس لديه حساب باينانس",
  no_usdt: "ليس لديه \u2066USDT\u2069",
  steps_unclear: "الخطوات غير واضحة",
  not_trusted: "لم يطمئن لهذه الطريقة",
  just_looking: "كان يستطلع فقط",
};

/** The newest answer of each order, from rows in any order; a row that is not an answer is skipped. */
export function latestReasonByOrder(
  rows: ReadonlyArray<{ event_properties: unknown; created_at: string }>,
): Map<string, StopReason> {
  const newest = new Map<string, { at: number; reason: StopReason }>();
  for (const row of rows) {
    const props = row.event_properties as { orderId?: unknown; reason?: unknown } | null;
    if (!props || typeof props.orderId !== "string" || !isStopReason(props.reason)) continue;
    const at = Date.parse(row.created_at);
    const seen = newest.get(props.orderId);
    if (!seen || at >= seen.at) newest.set(props.orderId, { at, reason: props.reason });
  }
  return new Map([...newest].map(([orderId, answer]) => [orderId, answer.reason]));
}
