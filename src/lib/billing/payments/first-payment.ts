import type { PaymentOrder } from "@/lib/billing/payments/types";
import { isFirstPayment } from "@/lib/progress/thirty-day-plan";

/** Whether this is the learner's first payment, for the page after paying; null when it cannot be read. */
export async function readFirstPayment(
  store: { listRecentOrdersForUser(userId: string, limit: number): Promise<PaymentOrder[]> },
  userId: string,
  order: PaymentOrder,
): Promise<boolean | null> {
  try {
    return isFirstPayment(await store.listRecentOrdersForUser(userId, 20), order.reference_id);
  } catch (error) {
    console.error("[payments] could not tell whether this is a first payment", error);
    return null;
  }
}
