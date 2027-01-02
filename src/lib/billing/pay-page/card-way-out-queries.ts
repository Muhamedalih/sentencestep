import { headers } from "next/headers";

import { blackFridayPercent, tierDuringSale } from "@/lib/billing/black-friday";
import { getCheckoutGiftDays } from "@/lib/billing/checkout-gift-store";
import { resolvePricingCountry } from "@/lib/billing/geo-pricing";
import { bonusDaysForCheckout } from "@/lib/billing/launch-offer";
import { getLaunchOffer } from "@/lib/billing/launch-offer-queries";
import { cardGoesToNass, getCardRuntime } from "@/lib/billing/payments/card-runtime";
import type { PaymentOrder } from "@/lib/billing/payments/types";
import { buildPlanViews } from "@/lib/billing/plan-views";
import { tierForCountry } from "@/lib/billing/pricing";
import { getEffectiveFeatures } from "@/lib/features/queries";

import { openedCardLately, planOfOrder } from "./card-way-out";
import type { CardWayOut } from "./card-way-out";

/** Enough to hold a day of one learner's orders: a day allows a few per way to pay. */
const RECENT_ORDERS = 20;

/**
 * The card payment to offer beside this Binance Pay order, worked out the way startCheckout does (the
 * server decides again when it is pressed). Null when there is nothing honest to offer: cards are not
 * connected, the plan is not known, or the learner came from the card. A failed read hides it.
 */
export async function readCardWayOut(order: PaymentOrder): Promise<CardWayOut | null> {
  const plan = planOfOrder(order);
  if (!plan) return null;
  try {
    const runtime = await getCardRuntime();
    if (!runtime) return null;
    const now = new Date();
    const [recent, offer, gift, features, requestHeaders, cardInDinars] = await Promise.all([
      runtime.store.listRecentOrdersForUser(order.user_id, RECENT_ORDERS),
      getLaunchOffer(),
      getCheckoutGiftDays(order.user_id),
      getEffectiveFeatures(),
      headers(),
      cardGoesToNass(),
    ]);
    if (openedCardLately(recent, now)) return null;
    const discountPercent = blackFridayPercent(features.rollouts.blackFriday, now);
    const { country } = resolvePricingCountry(requestHeaders);
    const view = buildPlanViews(
      tierDuringSale(discountPercent > 0, tierForCountry(country)),
      bonusDaysForCheckout(offer, now, plan) + gift[plan],
      { discountPercent, cardInDinars },
    ).find((item) => item.id === plan);
    return view ? { plan, price: view.price, days: view.days, dinars: view.dinars ?? null } : null;
  } catch (error) {
    console.error("[binance] could not work out the card payment to offer", error);
    return null;
  }
}
