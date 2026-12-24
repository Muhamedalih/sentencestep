import type { SubscriptionRow } from "@/lib/billing/domain";
import { deriveAccessState } from "@/lib/billing/domain";

/** The three ways to pay, as the console shows them. Any provider that is not a wallet is a card. */
export const PAY_METHODS = ["vodafone", "binance", "card"] as const;
export type PayMethod = (typeof PAY_METHODS)[number];

export const PAY_METHOD_LABEL: Record<PayMethod, string> = {
  vodafone: "فودافون كاش",
  binance: "باينانس",
  card: "البطاقات",
};

export function payMethodOf(provider: string): PayMethod {
  if (provider === "vodafone_cash") return "vodafone";
  if (provider === "binance_pay") return "binance";
  return "card";
}

export interface PaidOrder {
  userId: string;
  provider: string;
  /** When the payment activated Premium. */
  paidAt: string;
}

export interface PeriodCounts {
  all: number;
  last7d: number;
  last24h: number;
}

export interface PaidSummary {
  /** People (each once) whose payment went through. */
  subscribers: PeriodCounts;
  /** Payments (a renewal counts again), per method. */
  methods: Record<PayMethod, PeriodCounts>;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function periods<T>(
  rows: readonly T[],
  at: (row: T) => string,
  count: (rows: T[]) => number,
  now: number,
): PeriodCounts {
  const since = (ms: number) => rows.filter((row) => Date.parse(at(row)) >= now - ms);
  return { all: count([...rows]), last7d: count(since(7 * DAY_MS)), last24h: count(since(DAY_MS)) };
}

/** The payment figures of Home, without the owner's own test accounts. */
export function summarizePaid(
  orders: readonly PaidOrder[],
  testers: ReadonlySet<string>,
  now: number,
): PaidSummary {
  const real = orders.filter((order) => !testers.has(order.userId));
  const people = (rows: PaidOrder[]) => new Set(rows.map((row) => row.userId)).size;
  const paidAt = (row: PaidOrder) => row.paidAt;
  const forMethod = (method: PayMethod) =>
    periods(
      real.filter((order) => payMethodOf(order.provider) === method),
      paidAt,
      (rows) => rows.length,
      now,
    );
  return {
    subscribers: periods(real, paidAt, people, now),
    methods: {
      vodafone: forMethod("vodafone"),
      binance: forMethod("binance"),
      card: forMethod("card"),
    },
  };
}

/** How many of those who paid have Premium right now (gifts to people who never paid are not counted). */
export function countActivePayers(
  subscriptions: readonly { userId: string; row: SubscriptionRow }[],
  payers: ReadonlySet<string>,
  now: Date,
): number {
  return subscriptions.filter(
    ({ userId, row }) => payers.has(userId) && deriveAccessState(row, now).isPremium,
  ).length;
}

/** A learner who says they paid and has waited this long with no transfer is waiting for the owner. */
export const CLAIM_WAIT_MS = 10 * 60 * 1000;

export function isUnansweredClaim(claimedPaidAt: string | null, now: number): boolean {
  return claimedPaidAt !== null && now - Date.parse(claimedPaidAt) >= CLAIM_WAIT_MS;
}
