"use server";

import { track } from "@/lib/analytics/track";
import { BLACK_FRIDAY_SOURCE, blackFridayPercent } from "@/lib/billing/black-friday";
import { isPlanId } from "@/lib/billing/plans";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getCurrentUser } from "@/lib/supabase/auth";

/**
 * Records a press on the Black Friday pop-up's big button («احصل على الخصم الآن», or its sign-in
 * version for a visitor), with the plan picked at that moment. Admin > Black Friday counts these.
 * Only while the sale reaches the visitor, so nothing can be recorded for a closed pop-up.
 */
export async function recordBlackFridayPress(plan: string): Promise<void> {
  const features = await getEffectiveFeatures();
  if (blackFridayPercent(features.rollouts.blackFriday, new Date()) === 0) return;
  const user = await getCurrentUser();
  await track(
    {
      name: "GATE_MOMENT_CLICKED",
      category: "PREMIUM",
      properties: { moment: BLACK_FRIDAY_SOURCE, ...(isPlanId(plan) ? { plan } : {}) },
    },
    user?.id ?? null,
  );
}
