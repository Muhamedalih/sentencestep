import { savePushSubscriptionAction } from "@/lib/push/actions";
import { isPushSupported, subscribeToPush } from "@/lib/push/client";

/** What the browser would answer to a notification request now, read in the browser only. */
export type PushPermissionState = "default" | "granted" | "denied" | "unsupported";

export function pushPermissionState(): PushPermissionState {
  if (!isPushSupported() || typeof Notification === "undefined") return "unsupported";
  return Notification.permission;
}

/**
 * Asks the browser for notifications (call it inside a press or a drag's end, which is what browsers
 * want), subscribes, and saves the subscription. "denied" covers a refusal and a closed prompt.
 */
export async function subscribeAndSave(vapidPublicKey: string): Promise<"ok" | "denied" | "error"> {
  try {
    const subscription = await subscribeToPush(vapidPublicKey);
    if (!subscription.endpoint || !subscription.keys?.p256dh || !subscription.keys?.auth) {
      return "error";
    }
    const saved = await savePushSubscriptionAction({
      endpoint: subscription.endpoint,
      keys: { p256dh: subscription.keys.p256dh, auth: subscription.keys.auth },
    });
    return saved.error ? "error" : "ok";
  } catch (error) {
    return error instanceof Error && (error.message === "denied" || error.message === "dismissed")
      ? "denied"
      : "error";
  }
}
