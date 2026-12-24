import { BINANCE_PAY_PROVIDER } from "@/lib/billing/binance/constants";
import { EGYPT_WALLET_PROVIDER } from "@/lib/billing/egypt-wallet/constants";
import {
  PAYMENT_REPORT_CATEGORY_LABELS,
  isBinanceReportPath,
  isPaymentReportPath,
} from "@/lib/billing/payment-report";
import type { PaymentReportCategory } from "@/lib/billing/payment-report";

/**
 * Who said "I paid" while no money arrived, as pure rules (the reading is in not-received.ts). There are
 * two ways to say it: the "I sent the money" button of a Vodafone Cash order, and a payment problem
 * report filed from a Vodafone Cash or Binance Pay page.
 */
export type PaidClaimMethod = "vodafone" | "binance";

export const CLAIM_PROVIDER: Record<PaidClaimMethod, string> = {
  vodafone: EGYPT_WALLET_PROVIDER,
  binance: BINANCE_PAY_PROVIDER,
};

/** Long enough for a slow text message or relay visit, and for the owner (alerted at ten minutes) to look first. */
export const NOT_RECEIVED_WAIT_MS = 30 * 60 * 1000;
/** An older claim is not chased. */
export const NOT_RECEIVED_LOOK_BACK_MS = 3 * 24 * 60 * 60 * 1000;
/** Whoever got this email is not sent another one, for another order, within a day. */
export const NOT_RECEIVED_GAP_MS = 24 * 60 * 60 * 1000;
/** Binance is only believed to hold nothing when its history was read this recently (the idle relay reads every ten minutes). */
export const RELAY_FRESH_MS = 30 * 60 * 1000;

/** The report categories that say the money was sent. */
const SENT_CATEGORIES: readonly PaymentReportCategory[] = [
  "paid_not_active",
  "binance_no_note",
  "binance_wrong_amount",
];

/** Which way to pay a problem report claims to have paid with, or null when it claims no such thing. */
export function reportClaim(report: { page_path: string; message: string }): {
  method: PaidClaimMethod;
  /** The order whose page it was filed from; null from the upgrade page, where no order is named. */
  reference: string | null;
} | null {
  if (!isPaymentReportPath(report.page_path)) return null;
  const heading = report.message.split("\n", 1)[0];
  const claimsSent = SENT_CATEGORIES.some(
    (category) => heading === `Payment problem: ${PAYMENT_REPORT_CATEGORY_LABELS[category]}`,
  );
  if (!claimsSent) return null;
  const page = /\/billing\/(egypt|binance)\/([^/?#]+)/.exec(report.page_path);
  if (page) {
    let reference = page[2]!;
    try {
      reference = decodeURIComponent(reference);
    } catch {
      // Not an encoded value: compared as it is.
    }
    return { method: page[1] === "egypt" ? "vodafone" : "binance", reference };
  }
  return isBinanceReportPath(report.page_path) ? { method: "binance", reference: null } : null;
}

export interface ClaimOrder {
  id: string;
  user_id: string;
  reference_id: string;
  provider: string;
  status: string;
  failure_reason: string | null;
  created_at: string;
}

/** Unpaid, and not given up by the learner. One the owner closed by hand counts: they looked, and no money was there. */
export function isUnpaidOrder(order: Pick<ClaimOrder, "status" | "failure_reason">): boolean {
  return (
    ["created", "pending", "expired"].includes(order.status) ||
    (order.status === "cancelled" && order.failure_reason === "closed_by_admin")
  );
}

/** The unpaid order a report is about: the one it names, else the learner's newest of that way to pay before it. */
export function orderOfReport<T extends ClaimOrder>(
  orders: readonly T[],
  report: { user_id: string | null; created_at: string; page_path: string; message: string },
): T | null {
  const claim = reportClaim(report);
  if (!claim || !report.user_id) return null;
  const mine = orders.filter(
    (order) =>
      order.user_id === report.user_id &&
      order.provider === CLAIM_PROVIDER[claim.method] &&
      (claim.reference === null
        ? Date.parse(order.created_at) <= Date.parse(report.created_at)
        : order.reference_id === claim.reference),
  );
  const newest = mine.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0];
  return newest && isUnpaidOrder(newest) ? newest : null;
}

export type NotReceivedVerdict = "send" | "paid" | "premium" | "review" | "admin" | "handled";

export function notReceivedVerdict(person: {
  orderCreatedAt: string;
  /** When each of the learner's orders, by any way to pay, was fulfilled. */
  paidAt: readonly (string | null)[];
  premium: boolean;
  needsReview: boolean;
  isAdmin: boolean;
  /** This order's email went out, or another one did within a day. */
  alreadySent: boolean;
}): NotReceivedVerdict {
  const since = Date.parse(person.orderCreatedAt);
  if (person.paidAt.some((at) => at === null || Date.parse(at) >= since)) return "paid";
  if (person.premium) return "premium";
  if (person.needsReview) return "review";
  if (person.isAdmin) return "admin";
  return person.alreadySent ? "handled" : "send";
}
