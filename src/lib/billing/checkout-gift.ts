import type { PlanId } from "./plans";

/**
 * The checkout gift: free days promised, by email and once ever, to a learner who opened a payment and
 * did not finish it (see src/lib/email/nudges, runCheckoutGift). They come ON TOP of whatever the
 * purchase already carries (the launch offer, the wallet gift) and are good for one purchase. The
 * promise is the CHECKOUT_GIFT row of notification_events, so nothing the browser sends can claim it.
 */
export const CHECKOUT_GIFT_DAYS: Readonly<Record<PlanId, number>> = {
  "1m": 7,
  "3m": 15,
  "6m": 30,
};

export const NO_CHECKOUT_GIFT: Readonly<Record<PlanId, number>> = { "1m": 0, "3m": 0, "6m": 0 };

/** The gift is open from the moment it was promised until the learner's first payment after it. */
export function isCheckoutGiftOpen(
  giftAt: string | null | undefined,
  fulfilledAt: readonly (string | null)[],
): boolean {
  if (!giftAt) return false;
  const from = Date.parse(giftAt);
  return !fulfilledAt.some((at) => at !== null && Date.parse(at) >= from);
}

/** The plan of an order from its days: the extra days of any offer never reach the next plan's length. */
export function planOfDays(premiumDays: number): PlanId {
  if (premiumDays >= 180) return "6m";
  return premiumDays >= 90 ? "3m" : "1m";
}

/**
 * The days still owed when an order is paid. An order opened after the promise already carries them in
 * its own days; one opened before it (the very order the email is about) does not, so they are added.
 */
export function giftDaysOwed(input: {
  orderCreatedAt: string;
  premiumDays: number;
  giftAt: string | null;
  /** When the learner's OTHER orders were fulfilled. */
  otherFulfilledAt: readonly (string | null)[];
}): number {
  if (!input.giftAt || !isCheckoutGiftOpen(input.giftAt, input.otherFulfilledAt)) return 0;
  if (Date.parse(input.orderCreatedAt) >= Date.parse(input.giftAt)) return 0;
  return CHECKOUT_GIFT_DAYS[planOfDays(input.premiumDays)];
}
