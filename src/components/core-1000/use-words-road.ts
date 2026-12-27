"use client";

import { useGermanRoad } from "@/components/core-1000/german-road-context";
import { useFeatures } from "@/components/providers/feature-provider";
import { roadFor, type WordsRoad } from "@/lib/core-1000/model";

/**
 * The words road this learner has: the German one on a page that holds it (permission germanSame), else ten
 * stages, or thirty with permission wordsLongRoad. Always the same object.
 */
export function useWordsRoad(): WordsRoad {
  const german = useGermanRoad();
  const english = roadFor(useFeatures().rollouts);
  return german?.road ?? english;
}
