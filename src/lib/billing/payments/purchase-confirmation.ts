import { withinTime } from "@/lib/admin/alert-admins";
import { recordNotificationEvent } from "@/lib/email/notification-events";
import { sendTemplateEmail } from "@/lib/email/send";
import { premiumPurchasedEmail } from "@/lib/email/templates/premium-purchased";
import { getSiteUrl } from "@/lib/site-url";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

import type { FulfilledEvent } from "./fulfillment";

/** The webhook and the payment page both wait for this, so a slow email provider must not hold either for long. */
const EMAIL_DEADLINE_MS = 4_000;

/**
 * Emails the learner the receipt for a payment that has just been confirmed.
 * Called once per order (see FulfillmentDeps.onFulfilled), best effort: a
 * missing address, an unconfigured email provider or a failed send is logged
 * and never affects the payment or the learner's Premium. Whether it went is
 * written to notification_events afterwards, for Admin > Sent messages.
 */
export async function sendPurchaseConfirmation({
  order,
  premiumUntil,
}: FulfilledEvent): Promise<void> {
  try {
    const db = createServiceRoleClient();
    // The language only picks the receipt's wording: without it the receipt is still sent, in English.
    const [{ data }, { data: profile }] = await Promise.all([
      db.auth.admin.getUserById(order.user_id),
      db.from("profiles").select("preferred_language").eq("id", order.user_id).maybeSingle(),
    ]);
    const address = data.user?.email;
    if (!address) return;

    const content = premiumPurchasedEmail({
      origin: getSiteUrl(),
      days: order.premium_days,
      premiumUntil,
      priceUsdCents: order.price_usd_cents,
      reference: order.reference_id,
      language: profile?.preferred_language,
    });
    const sendAndRecord = async () => {
      const { status } = await sendTemplateEmail(address, content).catch((error: unknown) => {
        console.error("[payments] the receipt could not be sent", error);
        return { status: "queued" as const };
      });
      await recordNotificationEvent(
        order.user_id,
        { type: "PREMIUM_RECEIPT", reference: order.reference_id },
        status,
      ).catch((error: unknown) => {
        console.error("[payments] could not record the receipt", error);
      });
    };
    // Past the deadline the payment goes on, and the send and its record finish behind it.
    await withinTime(sendAndRecord(), EMAIL_DEADLINE_MS);
  } catch (error) {
    console.error("[payments] purchase confirmation email failed", error);
  }
}
