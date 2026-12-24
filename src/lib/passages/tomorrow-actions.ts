"use server";

import { unstable_cache } from "next/cache";

import { getEffectiveFeatures } from "@/lib/features/queries";
import { guessAfter } from "@/lib/passages/series-guess";
import { guessShares } from "@/lib/passages/tomorrow";
import { getCurrentUser } from "@/lib/supabase/auth";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

/** The newest guesses of one episode, counted at most twice an hour whoever asks. */
const readShares = unstable_cache(
  async (after: string): Promise<number[] | null> => {
    const { data, error } = await createServiceRoleClient()
      .from("analytics_events")
      .select("user_id, event_properties")
      .eq("event_name", "SERIES_GUESS")
      .eq("event_properties->>after", after)
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) throw new Error(error.message);
    return guessShares(
      after,
      (data ?? []).map((row) => ({
        userId: row.user_id,
        word: (row.event_properties as { word?: unknown } | null)?.word,
      })),
    );
  },
  ["series-guess-shares-v1"],
  { revalidate: 1800 },
);

/**
 * What the other learners guessed at the end of this episode, in percents (permission tomorrowPicture).
 * Null when too few did, or when anything fails: the screen then leaves the numbers out.
 */
export async function fetchGuessSharesAction(after: string): Promise<number[] | null> {
  try {
    if (typeof after !== "string" || !guessAfter(after)) return null;
    const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
    if (!features.rollouts.tomorrowPicture || !user) return null;
    return await readShares(after);
  } catch (error) {
    console.error("[tomorrow] fetchGuessSharesAction failed", error);
    return null;
  }
}
