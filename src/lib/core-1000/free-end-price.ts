import { headers } from "next/headers";

import { blackFridayPercent, tierDuringSale } from "@/lib/billing/black-friday";
import { buildPlanViews } from "@/lib/billing/plan-views";
import { tierForCountry } from "@/lib/billing/pricing";
import { resolveViewerCountry } from "@/lib/billing/viewer-country";
import { getEffectiveFeatures } from "@/lib/features/queries";

/**
 * The whole price of the 6-month plan for this visitor ("$7"), worked out as the subscribe window does
 * (readUpgradeModal), for the page after the free first station. Null when it cannot be read: the page
 * then opens without a price.
 */
export async function sixMonthPrice(): Promise<string | null> {
  try {
    const [{ country }, { rollouts }] = await Promise.all([
      resolveViewerCountry(await headers()),
      getEffectiveFeatures(),
    ]);
    const discountPercent = blackFridayPercent(rollouts.blackFriday, new Date());
    const plans = buildPlanViews(tierDuringSale(discountPercent > 0, tierForCountry(country)), 0, {
      discountPercent,
    });
    return plans.find((plan) => plan.id === "6m")?.price ?? null;
  } catch (error) {
    console.error("[words] the price of the free station's page could not be read", error);
    return null;
  }
}
