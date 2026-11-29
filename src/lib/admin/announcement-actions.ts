"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/admin/access";
import {
  getAnnouncementRecipients,
  isSeriesOpenToEveryone,
} from "@/lib/admin/announcement-queries";
import { logAdminAction } from "@/lib/admin/audit-log";
import {
  discardQueuedNotificationEvent,
  markNotificationEventSent,
  recordNotificationEvent,
} from "@/lib/email/notification-events";
import { SERIES_ANNOUNCEMENT, SERIES_CAMPAIGN, sendAnnouncement } from "@/lib/push/announcement";
import { isPushConfigured, PushSubscriptionGoneError, sendPushNotification } from "@/lib/push/send";
import {
  deletePushSubscriptionByEndpoint,
  getOwnPushSubscriptions,
} from "@/lib/push/subscriptions";
import { getCurrentUser } from "@/lib/supabase/auth";

export interface AnnouncementActionResult {
  error?: string;
  success?: string;
}

/** The Arabic text to the admin's own devices only. Nothing is written to the ledger, so it can be repeated. */
export async function sendAnnouncementTest(): Promise<AnnouncementActionResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };
  if (!isPushConfigured()) return { error: "Web Push is not configured." };
  const user = await getCurrentUser();
  if (!user) return { error: "Sign in first." };

  try {
    const subscriptions = await getOwnPushSubscriptions(user.id);
    let reached = 0;
    for (const subscription of subscriptions) {
      try {
        await sendPushNotification(subscription, SERIES_ANNOUNCEMENT.ar);
        reached += 1;
      } catch (error) {
        if (!(error instanceof PushSubscriptionGoneError)) throw error;
        await deletePushSubscriptionByEndpoint(subscription.endpoint);
      }
    }
    return reached > 0
      ? { success: `Sent to ${reached} of your devices.` }
      : { error: "Turn the bell on in your own account first." };
  } catch (error) {
    console.error("[push:announcement] test failed", error);
    return { error: "Couldn't send the test. Please try again." };
  }
}

/** The announcement to every learner with the bell on. Cannot be recalled. */
export async function sendAnnouncementToEveryone(): Promise<AnnouncementActionResult> {
  const forbidden = await requireAdmin();
  if (forbidden) return { error: forbidden };
  if (!isPushConfigured()) return { error: "Web Push is not configured." };

  try {
    if (!(await isSeriesOpenToEveryone())) {
      return { error: "The series are not open to everyone yet, so nothing was sent." };
    }
    const result = await sendAnnouncement(await getAnnouncementRecipients(), SERIES_ANNOUNCEMENT, {
      send: sendPushNotification,
      async claim(userId) {
        const record = await recordNotificationEvent(
          userId,
          { type: "ANNOUNCEMENT_PUSH", campaign: SERIES_CAMPAIGN },
          "queued",
        );
        return record.status === "recorded" ? record.id : null;
      },
      markSent: markNotificationEventSent,
      release: discardQueuedNotificationEvent,
      removeSubscription: deletePushSubscriptionByEndpoint,
    });
    void logAdminAction("push.announcement_sent", "push_announcement", null, {
      campaign: SERIES_CAMPAIGN,
      ...result,
    });
    revalidatePath("/admin/announcement");
    return {
      success: `Sent to ${result.sent}. Already had it: ${result.alreadySent}. Failed (press again to retry): ${result.failed}. Dead devices removed: ${result.gone}.`,
    };
  } catch (error) {
    console.error("[push:announcement] send to everyone failed", error);
    return { error: "Couldn't send. Please try again; nobody receives it twice." };
  }
}
