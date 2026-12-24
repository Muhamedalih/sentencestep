import {
  DAY_MS,
  WAITING_ORDER_MAX_AGE_MS,
  WAITING_ORDER_MIN_AGE_MS,
} from "@/lib/email/nudges/select";

/**
 * Who gets the checkout gift email, as one pure rule. "soon" is the automatic run (a payment opened 10
 * minutes to 3 hours ago), "week" the one-off for every payment left in the last seven days.
 */
export type GiftAudience = "soon" | "week";

export function giftWindow(audience: GiftAudience, now: Date): { from: string; to: string } {
  const oldest = audience === "week" ? 7 * DAY_MS : WAITING_ORDER_MAX_AGE_MS;
  return {
    from: new Date(now.getTime() - oldest).toISOString(),
    to: new Date(now.getTime() - WAITING_ORDER_MIN_AGE_MS).toISOString(),
  };
}

/** A payment inside this many days before the unpaid order means they are a buyer, not someone who stopped. */
const RECENT_PAYMENT_MS = 7 * DAY_MS;

export type GiftVerdict =
  "send" | "paid" | "premium" | "review" | "claimed" | "admin" | "optedOut" | "handled";

/** `paidAt`: when each of the learner's orders was fulfilled, whatever its age or way to pay. */
export function giftVerdict(person: {
  unpaidAt: string;
  paidAt: readonly (string | null)[];
  premium: boolean;
  /** An order of theirs waits for a person to look at it: the money may have arrived. */
  needsReview: boolean;
  /** They pressed "I sent the money" on the unpaid Vodafone Cash order: it may have been sent. */
  claimedPaid: boolean;
  isAdmin: boolean;
  optedOut: boolean;
  alreadyGifted: boolean;
}): GiftVerdict {
  const since = Date.parse(person.unpaidAt) - RECENT_PAYMENT_MS;
  // A fulfilled order with no date is still a payment: never write to that person.
  if (person.paidAt.some((at) => at === null || Date.parse(at) >= since)) return "paid";
  if (person.premium) return "premium";
  if (person.needsReview) return "review";
  if (person.claimedPaid) return "claimed";
  if (person.isAdmin) return "admin";
  if (person.optedOut) return "optedOut";
  if (person.alreadyGifted) return "handled";
  return "send";
}
