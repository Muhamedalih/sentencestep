"use server";

import { track } from "@/lib/analytics/track";
import { PUSH_ASK_PLACES, PUSH_ASK_RESULTS } from "@/lib/push/ask-events";
import { getCurrentUser } from "@/lib/supabase/auth";

/**
 * One row per notification ask shown and per answer to it (a few per learner), read by Admin >
 * Notifications. Re-validated here; anything else is ignored. Never throws.
 */
export async function trackPushAskAction(place: string, result: string): Promise<void> {
  try {
    const knownPlace = PUSH_ASK_PLACES.find((p) => p === place);
    const knownResult = PUSH_ASK_RESULTS.find((r) => r === result);
    if (!knownPlace || !knownResult) return;
    const user = await getCurrentUser();
    if (!user) return;
    await track(
      {
        name: "PUSH_ASK",
        category: "ENGAGEMENT",
        properties: { place: knownPlace, result: knownResult },
      },
      user.id,
    );
  } catch (error) {
    console.error("[push] trackPushAskAction failed", error);
  }
}
