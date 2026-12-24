import type { FulfilledEvent } from "@/lib/billing/payments/fulfillment";
import type { PlanId } from "@/lib/billing/plans";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

import {
  CHECKOUT_GIFT_DAYS,
  NO_CHECKOUT_GIFT,
  giftDaysOwed,
  isCheckoutGiftOpen,
} from "./checkout-gift";

const DAY_MS = 86_400_000;

async function readGift(userId: string) {
  const db = createServiceRoleClient();
  const gift = await db
    .from("notification_events")
    .select("created_at")
    .eq("user_id", userId)
    .eq("type", "CHECKOUT_GIFT")
    .neq("email_status", "skipped")
    .limit(1)
    .maybeSingle();
  if (gift.error) throw gift.error;
  if (!gift.data) return { giftAt: null, paid: [] };
  const paid = await db
    .from("payment_orders")
    .select("id, fulfilled_at")
    .eq("user_id", userId)
    .eq("status", "fulfilled");
  if (paid.error) throw paid.error;
  return { giftAt: gift.data.created_at, paid: paid.data ?? [] };
}

/** Whether the gift can be promised to this learner, or already is: never promised, or promised and not used yet. */
export async function checkoutGiftState(userId: string): Promise<"never" | "open" | "used"> {
  const { giftAt, paid } = await readGift(userId);
  if (!giftAt) return "never";
  return isCheckoutGiftOpen(
    giftAt,
    paid.map((order) => order.fulfilled_at),
  )
    ? "open"
    : "used";
}

/** The gift days a new order by this learner gets, by plan. A failed read never stops a payment: it means none, and is logged. */
export async function getCheckoutGiftDays(
  userId: string | null | undefined,
): Promise<Readonly<Record<PlanId, number>>> {
  if (!userId) return NO_CHECKOUT_GIFT;
  try {
    const { giftAt, paid } = await readGift(userId);
    return isCheckoutGiftOpen(
      giftAt,
      paid.map((order) => order.fulfilled_at),
    )
      ? CHECKOUT_GIFT_DAYS
      : NO_CHECKOUT_GIFT;
  } catch (error) {
    console.error("[checkout-gift] could not read the gift", { userId, error });
    return NO_CHECKOUT_GIFT;
  }
}

/**
 * Runs once per order, right after Premium was granted: an order opened before the gift was promised
 * gets its days now, by moving the end of the access it just opened (only if that end is still the one
 * this payment set). Returns the event as it now stands, for the receipt; never throws.
 */
export async function addOwedCheckoutGift(event: FulfilledEvent): Promise<FulfilledEvent> {
  const { order, premiumUntil } = event;
  if (!premiumUntil) return event;
  try {
    const { giftAt, paid } = await readGift(order.user_id);
    const days = giftDaysOwed({
      orderCreatedAt: order.created_at,
      premiumDays: order.premium_days,
      giftAt,
      otherFulfilledAt: paid.filter((o) => o.id !== order.id).map((o) => o.fulfilled_at),
    });
    if (days === 0) return event;
    const until = new Date(Date.parse(premiumUntil) + days * DAY_MS).toISOString();
    const { data, error } = await createServiceRoleClient()
      .from("subscriptions")
      .update({ current_period_end: until })
      .eq("user_id", order.user_id)
      .eq("current_period_end", premiumUntil)
      .select("user_id");
    if (error) throw error;
    if (!data?.length) {
      console.error("[checkout-gift] days owed but the period had moved", { orderId: order.id });
      return event;
    }
    return { order: { ...order, premium_days: order.premium_days + days }, premiumUntil: until };
  } catch (error) {
    console.error("[checkout-gift] could not add the days owed", { orderId: order.id, error });
    return event;
  }
}
