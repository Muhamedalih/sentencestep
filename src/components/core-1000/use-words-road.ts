"use client";

import { useGermanRoad } from "@/components/core-1000/german-road-context";
import { useAccountRoad, useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { roadFor, type WordsRoad } from "@/lib/core-1000/model";

import { useKeptHere } from "./kept-here";

/**
 * The words road this learner has: the German one on a page that holds it (permission germanSame), else ten
 * stages, or thirty with permission wordsLongRoad, with the stages they were inside when the road was put in
 * order where they were (lib/core-1000/kept-stages.ts). The same object for the same road.
 */
export function useWordsRoad(): WordsRoad {
  const german = useGermanRoad();
  const account = useAccountRoad()?.kept;
  const kept = useKeptHere(useAuthUserId()) ?? account ?? undefined;
  const english = roadFor(useFeatures().rollouts, kept);
  return german?.road ?? english;
}
