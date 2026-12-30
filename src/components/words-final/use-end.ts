"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import type { StageStreak } from "@/components/word-acts/stage-finish";
import { todayLocalISODate } from "@/lib/progress/streak";
import { lightStreakForWordsAction } from "@/lib/streak-flame/actions";
import { recordBankWordAction } from "@/lib/word-bank/actions";
import type { LadderWord } from "@/lib/word-ladder/types";
import type { WordOutcome } from "@/lib/word-mastery/schedule";
import type { How } from "@/lib/words-final/memory";

/** What was finished lights the learner's day, once. */
export function useDayStreak(finished: boolean): StageStreak | null {
  const { streakFlame } = useFeatures().rollouts;
  const asked = useRef(false);
  const [streak, setStreak] = useState<StageStreak | null>(null);
  useEffect(() => {
    if (!finished || !streakFlame || asked.current) return;
    asked.current = true;
    lightStreakForWordsAction(todayLocalISODate())
      .then((lit) => setStreak(lit && lit.days > 0 ? lit : null))
      .catch(() => {});
  }, [finished, streakFlame]);
  return streak;
}

/** What the learner's words bank hears of an old word: anything but the whole word, typed alone, is a harder memory. */
export const OUTCOME_OF: Record<How, WordOutcome> = {
  alone: "clean",
  slip: "assisted",
  part: "assisted",
  help: "assisted",
  miss: "missed",
};

/** Tells the words bank how a word's first typed answer went. */
export function useBankReport({
  on,
  group,
  todayISO,
}: {
  on: boolean;
  /** The topic of a word that does not carry its own. */
  group: { id: string; title: string } | null;
  todayISO: string;
}) {
  const id = group?.id;
  const title = group?.title;
  return useCallback(
    (word: LadderWord, outcome: WordOutcome) => {
      const topic = word.topic ?? (id && title ? { id, title } : null);
      if (!on || !topic) return;
      void recordBankWordAction({
        word: word.word,
        outcome,
        todayISO,
        source: "lesson",
        lessonId: `wordlist:${topic.id}`,
        lessonTitle: topic.title,
        ar: word.term || undefined,
        homeSentence: word.sentence,
      }).catch(() => {});
    },
    [on, id, title, todayISO],
  );
}
