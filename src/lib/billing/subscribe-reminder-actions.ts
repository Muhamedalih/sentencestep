"use server";

import { headers } from "next/headers";

import { track } from "@/lib/analytics/track";
import { blackFridayRunning } from "@/lib/billing/black-friday";
import { isPlanId } from "@/lib/billing/plans";
import { parsePopupMoment } from "@/lib/billing/popup-schedule";
import { SUBSCRIBE_REMINDER_SOURCE, subscribeReminderOpen } from "@/lib/billing/subscribe-reminder";
import { resolveViewerCountry } from "@/lib/billing/viewer-country";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getCurrentUser } from "@/lib/supabase/auth";

/**
 * Records a press on the subscribe reminder's big button («اشترك الآن», or its sign-in version for
 * a visitor), with the plan picked at that moment. Admin > Subscribe reminder counts these. Only
 * while the pop-up reaches the visitor, so nothing can be recorded for a closed pop-up.
 */
export async function recordSubscribeReminderPress(
  plan: string,
  /** Permission subscribePopupV2: what the pop-up had opened after. */
  after: string | null = null,
): Promise<void> {
  const opened = parsePopupMoment(after);
  const [features, { country }] = await Promise.all([
    getEffectiveFeatures(),
    headers().then(resolveViewerCountry),
  ]);
  const blackFridayOn = features.rollouts.blackFriday && blackFridayRunning(new Date());
  const v2 = features.rollouts.subscribePopupV2;
  if (!subscribeReminderOpen(features.rollouts.subscribeReminder, country, blackFridayOn, v2)) {
    return;
  }
  const user = await getCurrentUser();
  await track(
    {
      name: "GATE_MOMENT_CLICKED",
      category: "PREMIUM",
      properties: {
        moment: SUBSCRIBE_REMINDER_SOURCE,
        ...(isPlanId(plan) ? { plan } : {}),
        ...(v2 ? { look: "v2" as const } : {}),
        ...(v2 && opened ? { opened } : {}),
      },
    },
    user?.id ?? null,
  );
}
