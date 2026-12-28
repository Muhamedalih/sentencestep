"use client";

import { useMemo } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { deskStrings, type DeskStrings } from "@/lib/core-1000/desk-strings";
import { germanRoadStrings } from "@/lib/core-1000/german-strings";
import { freeStrings, type FreeStrings } from "@/lib/core-1000/free-strings";
import type { CoreSet, WordsRoad } from "@/lib/core-1000/model";
import { boxOfStage } from "@/lib/core-1000/one-road";
import { roadStrings, type RoadStrings } from "@/lib/core-1000/road-strings";
import { coreStrings, type CoreStrings } from "@/lib/core-1000/strings";
import { roadLevelCode } from "@/lib/levels";
import { stageInLevel, stagesInLevel } from "@/lib/road-jump/place";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { jumpStrings } from "@/lib/road-jump/strings";
import { finalStrings, type FinalStrings } from "@/lib/words-final/strings";

import { useWordsRoad } from "./use-words-road";

/** A stage's number as it is said: inside its level with permission wordsJumps («B1» has its own stage 1). */
export function useStageNumber(): (stage: number) => number {
  const { wordsJumps } = useFeatures().rollouts;
  const road = useWordsRoad();
  return useMemo(() => (wordsJumps ? inLevelOf(road) : same), [wordsJumps, road]);
}
const same = (stage: number) => stage;
const inLevelOf = (road: WordsRoad) => (stage: number) =>
  stageInLevel(Math.min(stage, road.last), road);

const inPart = (set: CoreSet) => set.n;
const inStage = (set: CoreSet) => set.index;
/**
 * The number the road draws on a lesson: its place in the part, or in the whole stage with permission
 * wordsFinal, where the lesson, the stop and its sentence all name it («الدرس 10»). `name` is how it is said
 * in a line, null where the road counts parts.
 */
export function useSetNumber(): {
  of: (set: CoreSet) => number;
  name: ((set: CoreSet) => string) | null;
} {
  const { wordsFinal } = useFeatures().rollouts;
  const { locale } = useLocale();
  const { german } = useWordsRoad();
  const final = wordsFinal && !german;
  return useMemo(
    () =>
      final
        ? { of: inStage, name: (set) => finalStrings(locale).lesson(set.index) }
        : { of: inPart, name: null },
    [final, locale],
  );
}

/** The texts of the lesson, the review stop and the stage's exam (permission wordsFinal), with the stage's number as the road says it. */
export function useFinalStrings(): FinalStrings {
  const { locale } = useLocale();
  const number = useStageNumber();
  return useMemo(() => {
    const t = finalStrings(locale);
    return {
      ...t,
      eyeStageExam: (n) => t.eyeStageExam(number(n)),
      stageTitle: (n) => t.stageTitle(number(n)),
      stageEnd: (n) => t.stageEnd(number(n)),
      stageEndPlace: (n) => t.stageEndPlace(number(n)),
      stage: (n) => t.stage(number(n)),
    };
  }, [locale, number]);
}

/** The texts of the words road; with permission wordsJumps its stages are counted in each level, and none was «tested». */
export function useRoadStrings(): RoadStrings {
  const { locale } = useLocale();
  const { wordsJumps } = useFeatures().rollouts;
  const road = useWordsRoad();
  return useMemo(() => {
    const r = roadStrings(locale);
    if (!wordsJumps) return r;
    const j = jumpStrings(locale);
    const inLevel = inLevelOf(road);
    return {
      ...r,
      stage: (n) => r.stage(inLevel(n)),
      stageOf: (n) => r.stageOf(inLevel(n), stagesInLevel(boxOfStage(n, road), road)),
      rowTitle: (n, title) => r.rowTitle(inLevel(n), title),
      setSub: (part, n) => r.setSub(part, inLevel(n)),
      listSub: (words, n) => r.listSub(words, inLevel(n)),
      stationSub: (total, n) => r.stationSub(total, inLevel(n)),
      rowSkipped: j.rowSkipped,
      stageSkipped: j.stageSkipped,
      partSkipped: j.partSkipped,
      stationSkipped: j.skipped,
      skipNote: j.skipNote,
      jump: j.jumpHere,
      box: { ...r.box, skipped: j.skipped },
    };
  }, [locale, wordsJumps, road]);
}

export function useCoreStrings(): CoreStrings {
  const { locale } = useLocale();
  const { wordsJumps } = useFeatures().rollouts;
  const road = useWordsRoad();
  return useMemo(() => {
    const s = coreStrings(locale);
    if (!wordsJumps) return s;
    const inLevel = inLevelOf(road);
    return {
      ...s,
      title: road.long ? s.titleLong : s.title,
      allDone: road.long ? s.allDoneLong : s.allDone,
      stageOf: (n) =>
        `${roadLevelCode(boxOfStage(n, road))} · ${s.stageOf(inLevel(n), stagesInLevel(boxOfStage(n, road), road))}`,
      goOn: (n) => s.goOn(inLevel(n)),
      stageTab: (n) => s.stageTab(inLevel(n)),
      stageTitle: (n, title) => s.stageTitle(inLevel(n), title),
      sheetTitle: (n, part, set) => s.sheetTitle(inLevel(n), part, set),
      finished: (n) => s.finished(inLevel(n)),
      nextStage: (n) => s.nextStage(inLevel(n)),
      checkTitle: (n) => s.checkTitle(inLevel(n)),
      checkBack: (n) => s.checkBack(inLevel(n)),
      jumpTitle: (n) => s.jumpTitle(inLevel(n)),
      jumpKept: (n) => s.jumpKept(inLevel(n)),
      jumpStay: (n) => s.jumpStay(inLevel(n)),
      // The levels are said by name now, not by the numbers of one long road.
      premium: jumpStrings(locale).premium,
      premiumNote: jumpStrings(locale).premiumNote,
    };
  }, [locale, wordsJumps, road]);
}

export function useFreeStrings(): FreeStrings {
  const { locale } = useLocale();
  const { wordsJumps } = useFeatures().rollouts;
  const road = useWordsRoad();
  return useMemo(() => {
    const f = freeStrings(locale);
    if (!wordsJumps) return f;
    const inLevel = inLevelOf(road);
    return {
      ...f,
      used: (stage, free) => (stage === free ? f.used(stage, free) : jumpStrings(locale).paidStage),
      left: (n, stage) => f.left(n, inLevel(stage)),
      whyOpen: (stage) => f.whyOpen(inLevel(stage)),
    };
  }, [locale, wordsJumps, road]);
}

/** The same for the laptop's own road (permission wordsDesk). */
export function useDeskStrings(): DeskStrings {
  const { locale } = useLocale();
  const { wordsJumps } = useFeatures().rollouts;
  const road = useWordsRoad();
  return useMemo(() => {
    const shared = deskStrings(locale);
    const g = germanRoadStrings(locale);
    const s = road.german
      ? {
          ...shared,
          newNote: g.newNote(road.words.length),
          doneNote: g.kept,
          allDoneNote: g.topicsLeft,
          restTitleNew: () => shared.restTitle,
          restNote: g.restNote,
        }
      : shared;
    if (!wordsJumps) return s;
    const j = jumpStrings(locale);
    const inLevel = inLevelOf(road);
    return {
      ...s,
      newNote: road.long ? s.newNoteLong : s.newNote,
      stage: (n) => s.stage(inLevel(n)),
      stageSkipped: j.stageSkipped,
      partSkipped: j.partSkipped,
      topicSkipped: j.skipped,
      setSkipped: j.skipNote,
      jump: j.jumpHere,
      newTest: j.noticeGo,
      restTitleNew: (n) => s.restTitleNew(inLevel(n)),
      restNote: (left, n) => s.restNote(left, inLevel(n)),
      setSub: (part, n, stage) => s.setSub(part, n, inLevel(stage)),
      stopSub: (n) => s.stopSub(inLevel(n)),
      topicSub: (title, n) => s.topicSub(title, inLevel(n)),
      tenTitle: (n, title) => s.tenTitle(inLevel(n), title),
      boxSub: (n, words) => s.boxSub(inLevel(n), words),
    };
  }, [locale, wordsJumps, road]);
}

type PhoneRoadStrings = ReturnType<typeof phoneVisualStrings>["road"];

/** And for the phone's own page (permission phoneVisual). */
export function usePhoneRoadStrings(): PhoneRoadStrings {
  const { locale } = useLocale();
  const { wordsJumps } = useFeatures().rollouts;
  const road = useWordsRoad();
  return useMemo(() => {
    const s = phoneVisualStrings(locale).road;
    if (!wordsJumps) return s;
    const j = jumpStrings(locale);
    const inLevel = inLevelOf(road);
    return {
      ...s,
      where: (n) => j.stageOf(inLevel(n), stagesInLevel(boxOfStage(n, road), road)),
      skipped: j.stageSkipped,
      partSkipped: j.partSkipped,
      jump: j.noticeGo,
    };
  }, [locale, wordsJumps, road]);
}
