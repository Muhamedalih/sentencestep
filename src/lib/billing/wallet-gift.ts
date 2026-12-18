/**
 * The wallet gift (permission walletGift): free days added to a purchase paid with Vodafone Cash or
 * Binance Pay, never by card. Decided only on the server when the order is created and stored in the
 * order's own `premium_days` snapshot (like the launch offer), so activation needs no knowledge of it.
 */

import { PLANS } from "./plans";
import type { PlanId, PricingTier } from "./plans";

export const WALLET_GIFT_DAYS: Readonly<Record<PlanId, number>> = {
  "1m": 7,
  "3m": 15,
  "6m": 15,
};

export type PayMethod = "card" | "binance" | "egypt";

/** The gift days a new order gets: only for the two wallets, and only while the permission reaches the learner. */
export function walletGiftDays(open: boolean, method: PayMethod, plan: PlanId): number {
  return open && method !== "card" ? WALLET_GIFT_DAYS[plan] : 0;
}

/**
 * An order's plan days and the extra days on top of them (the wallet gift and any launch offer),
 * found from the order's own price snapshot. Null when the price matches no plan (a sale price),
 * so the page then shows the order's days as one number, as before.
 */
export function orderDaysSplit(order: {
  pricing_tier: string;
  price_usd_cents: number;
  premium_days: number;
}): { planDays: number; extraDays: number } | null {
  const tier = order.pricing_tier as PricingTier;
  const plan = PLANS.find((p) => p.priceUsdCents[tier] === order.price_usd_cents);
  if (!plan || order.premium_days < plan.days) return null;
  return { planDays: plan.days, extraDays: order.premium_days - plan.days };
}

/** The green chip: "+15 يوماً هدية" / "+7 أيام هدية", "+15 days free". */
export function giftChipText(locale: string | null | undefined, days: number): string {
  switch (locale) {
    case "ar":
      // "+15" isolated left-to-right (LRI … PDI), or an Arabic line shows it as "15+".
      return `\u2066+${days}\u2069 ${days >= 3 && days <= 10 ? "أيام" : "يوماً"} هدية`;
    case "es":
      return `+${days} días gratis`;
    case "tr":
      return `+${days} gün hediye`;
    default:
      return `+${days} days free`;
  }
}
