"use server";

import { headers } from "next/headers";

import { track } from "@/lib/analytics/track";
import { blackFridayRunning } from "@/lib/billing/black-friday";
import { isPlanId } from "@/lib/billing/plans";
import { SUBSCRIBE_REMINDER_SOURCE, subscribeReminderOpen } from "@/lib/billing/subscribe-reminder";
import { resolveViewerCountry } from "@/lib/billing/viewer-country";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getCurrentUser } from "@/lib/supabase/auth";

/**
 * Records a press on the subscribe reminder's big button («اشترك الآن», or its sign-in version for
 * a visitor), with the plan picked at that moment. Admin > Subscribe reminder counts these. Only
 * while the pop-up reaches the visitor, so nothing can be recorded for a closed pop-up.
 */
export async function recordSubscribeReminderPress(plan: string): Promise<void> {
  const [features, { country }] = await Promise.all([
    getEffectiveFeatures(),
    headers().then(resolveViewerCountry),
  ]);
  const blackFridayOn = features.rollouts.blackFriday && blackFridayRunning(new Date());
  if (!subscribeReminderOpen(features.rollouts.subscribeReminder, country, blackFridayOn)) return;
  const user = await getCurrentUser();
  await track(
    {
      name: "GATE_MOMENT_CLICKED",
      category: "PREMIUM",
      properties: { moment: SUBSCRIBE_REMINDER_SOURCE, ...(isPlanId(plan) ? { plan } : {}) },
    },
    user?.id ?? null,
  );
}
