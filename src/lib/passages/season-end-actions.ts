"use server";

import { track } from "@/lib/analytics/track";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { getCurrentUser } from "@/lib/supabase/auth";

export type SeasonTwoReminderResult = { ok: true } | { ok: false; reason: "signedOut" | "error" };

/**
 * Records that the signed-in learner wants to hear when the second season of `seriesId` starts
 * (permission seasonEnd). Nothing is scheduled here: on the day the season opens, the learners with
 * this event are the ones told. Every condition is checked again, since a Server Action can be
 * reached by a direct POST. Never throws.
 */
export async function requestSeasonTwoReminderAction(
  seriesId: string,
  surface: "finish" | "corner",
): Promise<SeasonTwoReminderResult> {
  try {
    const features = await getEffectiveFeatures();
    if (!features.rollouts.seasonEnd) return { ok: false, reason: "error" };
    if (!PASSAGE_SERIES.some((series) => series.id === seriesId)) {
      return { ok: false, reason: "error" };
    }
    const where = surface === "corner" ? "corner" : "finish";
    const user = await getCurrentUser();
    if (!user) return { ok: false, reason: "signedOut" };
    await track(
      {
        name: "SEASON_TWO_REMIND_ASKED",
        category: "ENGAGEMENT",
        properties: { seriesId, surface: where },
      },
      user.id,
    );
    return { ok: true };
  } catch (error) {
    console.error("[season-end] requestSeasonTwoReminderAction failed", error);
    return { ok: false, reason: "error" };
  }
}
