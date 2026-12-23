"use client";

import { useFeatures } from "@/components/providers/feature-provider";
import { roadFor, type WordsRoad } from "@/lib/core-1000/model";

/** The words road this learner has: ten stages, or thirty with permission wordsLongRoad. Always the same object. */
export function useWordsRoad(): WordsRoad {
  return roadFor(useFeatures().rollouts);
}
