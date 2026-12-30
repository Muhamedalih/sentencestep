import { roadFor, type WordsRoad } from "@/lib/core-1000/model";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getCurrentUser } from "@/lib/supabase/auth";

/**
 * The words road this visitor has: ten stages, or thirty with permission wordsLongRoad, with the stages they
 * keep in their old places (kept-stages.ts), which their sign-in token carries.
 */
export async function getWordsRoad(): Promise<WordsRoad> {
  const [{ rollouts }, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
  return roadFor(rollouts, user?.wordsRoad?.kept ?? undefined);
}
