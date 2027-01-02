import { BINANCE_PAY_PROVIDER } from "@/lib/billing/binance/constants";
import { EGYPT_WALLET_PROVIDER } from "@/lib/billing/egypt-wallet/constants";
import { PLANS } from "@/lib/billing/plans";
import type { PlanId, PricingTier } from "@/lib/billing/plans";

/**
 * "No USDT? By card: $7 for 195 days" on a Binance Pay order (permission binanceClarity): the card
 * payment of the same plan. The price and the days are the ones the checkout itself would give now, so
 * the days are the card's own (no wallet gift).
 */
export interface CardWayOut {
  plan: PlanId;
  /** "$7". */
  price: string;
  days: number;
  /** The figure Nass's card page shows for it, e.g. "IQD 10,640"; null unless the card button leads to Nass. */
  dinars: string | null;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** The plan an order was opened for, from its own price snapshot; null when the price matches none (a sale price). */
export function planOfOrder(order: {
  pricing_tier: string;
  price_usd_cents: number;
}): PlanId | null {
  const tier = order.pricing_tier as PricingTier;
  return PLANS.find((plan) => plan.priceUsdCents[tier] === order.price_usd_cents)?.id ?? null;
}

/** Somebody who opened a card payment in the last 24 hours came here from the card, so it is not offered to them again. */
export function openedCardLately(
  orders: ReadonlyArray<{ provider: string; created_at: string }>,
  now: Date,
): boolean {
  return orders.some(
    (order) =>
      order.provider !== BINANCE_PAY_PROVIDER &&
      order.provider !== EGYPT_WALLET_PROVIDER &&
      now.getTime() - Date.parse(order.created_at) < DAY_MS,
  );
}
