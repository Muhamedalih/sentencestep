import { roadFor, type WordsRoad } from "@/lib/core-1000/model";
import { getEffectiveFeatures } from "@/lib/features/queries";

/** The words road this visitor has: ten stages, or thirty with permission wordsLongRoad. */
export async function getWordsRoad(): Promise<WordsRoad> {
  return roadFor((await getEffectiveFeatures()).rollouts);
}
