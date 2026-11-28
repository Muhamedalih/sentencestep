/**
 * The Black Friday sale: the 3- and 6-month plans at half price for three days. The price really is halved: the
 * checkout action quotes the halved price on the server (see quotePrice's `discountPercent`), the
 * order stores it as its own snapshot, and fulfilment only ever compares against that snapshot.
 *
 * Who gets it is the permission `blackFriday` (Admins only until it is opened on the Permissions
 * page): the same permission draws the pop-up and decides the checkout price, so nobody is ever
 * shown a price they would not be charged. When it ends is fixed here, so the countdown in the
 * pop-up is the same for everyone and reaches zero when the price goes back up.
 *
 * Kept free of server-only imports so the pop-up can read the end time.
 */

import type { PricingTier } from "./plans";

export const BLACK_FRIDAY_PERCENT = 50;

/** Marks the pop-up's own presses in analytics (Admin > Black Friday reads them). */
export const BLACK_FRIDAY_SOURCE = "black_friday";

/**
 * During the sale every country is on the standard price list (Tier B: $3 / $6 / $10, as in Saudi
 * Arabia), so the sale prices are the same everywhere: $3 for 3 months and $5 for 6 months. After
 * the sale each country goes back to its own list.
 */
export const BLACK_FRIDAY_TIER: PricingTier = "B";

/** The price list a visitor is on: the sale's while it reaches them, otherwise their country's. */
export function tierDuringSale(saleOn: boolean, countryTier: PricingTier): PricingTier {
  return saleOn ? BLACK_FRIDAY_TIER : countryTier;
}

/** The plans on sale: the one-month plan keeps its full price (too small to halve). */
export const BLACK_FRIDAY_PLANS = ["3m", "6m"] as const;

export function blackFridayCoversPlan(plan: string): boolean {
  return (BLACK_FRIDAY_PLANS as readonly string[]).includes(plan);
}

/** The sale runs from this instant... */
export const BLACK_FRIDAY_STARTS_AT = "2026-11-28T00:00:00.000Z";
/** ...until this one: the end of 1 December, Baghdad time (UTC+3). */
export const BLACK_FRIDAY_ENDS_AT = "2026-12-01T21:00:00.000Z";

/** Someone who pressed Pay a moment before the end still gets the price when the order is created within this long after. */
export const BLACK_FRIDAY_GRACE_MS = 10 * 60 * 1000;

export function blackFridayRunning(now: Date, graceMs = 0): boolean {
  const t = now.getTime();
  return t >= Date.parse(BLACK_FRIDAY_STARTS_AT) && t < Date.parse(BLACK_FRIDAY_ENDS_AT) + graceMs;
}

/** The discount for a visitor right now: 50 while the sale runs and the permission reaches them, else 0. */
export function blackFridayPercent(open: boolean, now: Date, graceMs = 0): number {
  return open && blackFridayRunning(now, graceMs) ? BLACK_FRIDAY_PERCENT : 0;
}

/**
 * The sale price in USD cents. `wholeDollars` is for a currency charged in whole coins at one per
 * dollar (USDT): the halved price is rounded DOWN to a whole dollar there ($3.50 becomes $3), so the
 * buyer never pays more than half.
 */
export function discountedUsdCents(cents: number, percent: number, wholeDollars = false): number {
  if (percent <= 0) return cents;
  const half = Math.round((cents * (100 - percent)) / 100);
  if (!wholeDollars) return half;
  return Math.max(100, Math.floor(half / 100) * 100);
}
