import { NextResponse } from "next/server";

import { isValidCronAuth } from "@/lib/cron/auth";
import {
  discardQueuedNotificationEvent,
  markNotificationEventSent,
  recordNotificationEvent,
} from "@/lib/email/notification-events";
import { comebackText, isComebackHour } from "@/lib/push/comeback";
import { getInactiveSubscribers } from "@/lib/push/inactive-learners";
import { PushSubscriptionGoneError, isPushConfigured, sendPushNotification } from "@/lib/push/send";
import { deletePushSubscriptionByEndpoint } from "@/lib/push/subscriptions";
import { localNow, tonightOpenFor, validZone } from "@/lib/tonight/run";

/**
 * The comeback notification: one light line to a learner who allowed notifications and has been
 * away, a different one as the absence grows, then silence (src/lib/push/comeback.ts). The ledger
 * holds one INACTIVE_LEARNER_PUSH row per learner, absence and stage, so running this twice sends
 * nothing twice. `?dry=1` counts who would get what and sends nothing.
 *
 * At most this many are sent in one run, so the call answers before the caller gives up; whoever is
 * left is picked up by the next run.
 */
const MAX_NOTIFICATIONS_PER_RUN = 150;

async function handleInactiveLearnersPushCron(request: Request): Promise<NextResponse> {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 501 });
  }

  const authHeader = request.headers.get("authorization") ?? "";
  if (!isValidCronAuth(authHeader, cronSecret)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!isPushConfigured()) {
    return NextResponse.json({ error: "Web Push is not configured." }, { status: 501 });
  }

  const dryRun = new URL(request.url).searchParams.get("dry") === "1";
  const now = new Date();
  const byStage: Record<string, number> = {};
  let notified = 0;
  let night = 0;
  let failed = 0;

  try {
    const due = await getInactiveSubscribers(now);
    // Learners «جملة الليلة» is open for get that instead.
    const tonight = await tonightOpenFor(due.map((row) => row.userId));

    for (const learner of due) {
      if (notified >= MAX_NOTIFICATIONS_PER_RUN) break;
      if (tonight.has(learner.userId)) continue;
      if (!isComebackHour(localNow(now, validZone(learner.timezone)).hour)) {
        night += 1;
        continue;
      }
      if (dryRun) {
        notified += 1;
        byStage[learner.stage] = (byStage[learner.stage] ?? 0) + 1;
        continue;
      }

      try {
        const record = await recordNotificationEvent(
          learner.userId,
          {
            type: "INACTIVE_LEARNER_PUSH",
            daysInactive: learner.daysInactive,
            stage: learner.stage,
            since: learner.lastActiveDate,
          },
          "queued",
        );
        if (record.status === "duplicate") continue;

        // Every browser the learner allowed; "sent" when at least one took it.
        let delivered = false;
        for (const device of learner.devices) {
          try {
            await sendPushNotification(device, {
              ...comebackText(learner.stage, learner.language),
              url: "/learn",
            });
            delivered = true;
          } catch (error) {
            if (error instanceof PushSubscriptionGoneError) {
              await deletePushSubscriptionByEndpoint(device.endpoint);
              continue;
            }
            failed += 1;
            console.error("[cron:inactive-learners-push] send failed", {
              userId: learner.userId,
              error,
            });
          }
        }

        if (delivered) {
          await markNotificationEventSent(record.id);
          notified += 1;
          byStage[learner.stage] = (byStage[learner.stage] ?? 0) + 1;
        } else {
          await discardQueuedNotificationEvent(record.id);
        }
      } catch (error) {
        // One learner's trouble never costs the others their message.
        failed += 1;
        console.error("[cron:inactive-learners-push] learner failed", {
          userId: learner.userId,
          error,
        });
      }
    }
  } catch (error) {
    console.error("[cron:inactive-learners-push] could not read who is due", error);
    return NextResponse.json({ error: "Failed to read learner activity." }, { status: 500 });
  }

  return NextResponse.json({ notified, night, failed, byStage, dryRun });
}

export async function GET(request: Request): Promise<NextResponse> {
  return handleInactiveLearnersPushCron(request);
}

export async function POST(request: Request): Promise<NextResponse> {
  return handleInactiveLearnersPushCron(request);
}
