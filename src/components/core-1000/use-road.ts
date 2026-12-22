"use client";

import { useEffect, useMemo, useState } from "react";

import type { StopState } from "@/components/home-maps/path-items";
import { useLocale } from "@/components/providers/locale-provider";
import { CORE, knownCoreWords, type CorePart, type CoreStage } from "@/lib/core-1000/model";
import {
  BOX_STAGES,
  boxOfStage,
  layoutRoad,
  partPlaces,
  placeNow,
  roadStops,
  stationCounts,
  withCoreTwins,
  type RoadPlace,
} from "@/lib/core-1000/one-road";
import type { MapWordStops } from "@/lib/word-stops/load";
import { readLocalStops, stopKey, type LocalStops } from "@/lib/word-stops/local";
import type { WordGroupSummary } from "@/types/word-lists";

import { useFreeStart } from "./free-start";
import type { PartStop, PartTopic } from "./road-part";
import { useCoreProgress } from "./use-core-progress";

export interface RoadPartPlan {
  part: CorePart;
  places: RoadPlace[];
  stops: PartStop[];
  topics: PartTopic[];
}

export interface RoadStagePlan {
  stage: CoreStage;
  parts: RoadPartPlan[];
}

/**
 * The words road as this learner has it (permission wordsOneRoad), for the phone's road and the laptop's
 * (permission wordsDesk): their place, and what stands on every part of every stage.
 */
export function useRoad({
  groups,
  isPremiumUser,
  wordStops,
}: {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  wordStops?: MapWordStops | null;
}) {
  const { locale } = useLocale();
  const ar = locale === "ar";
  const progress = useCoreProgress({ fromSession: true });
  const { isLoaded, known, local } = progress;
  // Both ways: a core word known ticks its topic twins, and a topic word ticks the core word.
  const completed = useMemo(
    () => new Set(withCoreTwins([...progress.completed], local.passed)),
    [progress.completed, local.passed],
  );
  // What was really learned, with nothing counted by a test.
  const studied = useMemo(() => knownCoreWords(progress.completed, 0), [progress.completed]);
  const studiedTopics = useMemo(
    () => new Set(withCoreTwins([...progress.completed], 0)),
    [progress.completed],
  );

  const layout = useMemo(() => layoutRoad(groups), [groups]);
  const byId = useMemo(() => new Map(groups.map((group) => [group.id, group])), [groups]);
  const mine = useMemo(() => placeNow(known), [known]);
  const mineN = mine?.stage ?? CORE.length + 1;
  const { free, start: startFree } = useFreeStart({
    isPremiumUser,
    isLoaded,
    stageN: mineN,
    passed: local.passed,
    known,
    completed: progress.completed,
  });
  const freeStage = free?.stage ?? null;

  const [stops, setStops] = useState<LocalStops>({ done: [], skipped: [] });
  useEffect(() => setStops(readLocalStops()), []);
  const metRules = useMemo(() => new Set(wordStops?.met ?? []), [wordStops]);

  const plan = useMemo<RoadStagePlan[] | null>(() => {
    if (!isLoaded) return null;
    return CORE.map((stage) => {
      const locked = !stage.free && !isPremiumUser;
      const stations = layout.byStage.get(stage.n) ?? [];
      const box = boxOfStage(stage.n);
      // The topics that share no word with «الأساس» end their level's last stage.
      const extras = BOX_STAGES[box].at(-1) === stage.n ? (layout.extras.get(box) ?? []) : [];
      const ruleStops = wordStops
        ? roadStops(stations, (id) => wordStops.byTopic[id]?.length ?? 0)
        : [];
      return {
        stage,
        parts: stage.parts.map((part) => {
          const places = partPlaces(
            part,
            mine,
            known,
            studied,
            locked,
            locked && freeStage === stage.n,
          );
          const partStops: PartStop[] = ruleStops
            .filter((one) => one.part === part.n)
            .map((one) => {
              const key = stopKey(one.topicId, one.n);
              const rule = wordStops!.byTopic[one.topicId]![one.n - 1]!;
              const met = metRules.has(rule.ruleId) || stops.done.includes(key);
              const reached = places.slice(0, one.after).every((place) => place.fresh.length === 0);
              const state: StopState = met
                ? "done"
                : !reached || locked
                  ? "off"
                  : stops.skipped.includes(key)
                    ? "skipped"
                    : "ready";
              return { ...one, title: rule.title, state };
            });
          const ids = [
            ...stations
              .filter((one) => Math.ceil(one.afterSet / 5) === part.n)
              .map((one) => one.topicId),
            ...(part.n === stage.parts.length ? extras : []),
          ];
          const topics: PartTopic[] = ids.flatMap((id) => {
            const group = byId.get(id);
            if (!group) return [];
            const { known: knows, total } = stationCounts(group.wordIds, completed);
            const learned = stationCounts(group.wordIds, studiedTopics).known;
            return [
              {
                group,
                title: ar ? group.titleAr || group.title : group.title,
                state: knows < total ? "open" : learned < total ? "skipped" : "done",
              },
            ];
          });
          return { part, places, stops: partStops, topics };
        }),
      };
    });
  }, [
    isLoaded,
    isPremiumUser,
    layout,
    wordStops,
    mine,
    known,
    studied,
    freeStage,
    metRules,
    stops,
    byId,
    completed,
    studiedTopics,
    ar,
  ]);

  return {
    progress,
    completed,
    studied,
    byId,
    mine,
    /** The learner's stage, one past the last when every word is known. */
    mineN,
    premium: isPremiumUser,
    free,
    startFree,
    /** Null until the learner's progress is read. */
    plan,
  };
}

export type Road = ReturnType<typeof useRoad>;
