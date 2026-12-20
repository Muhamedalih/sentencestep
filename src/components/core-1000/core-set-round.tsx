"use client";

import { logWordAttemptsAction, type WordAttempt } from "@/lib/core-1000/attempts";
import { HARD_ROUND_SIZE, lastRoundHard, recordRound } from "@/lib/core-1000/easy-rounds";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { useCorePassed } from "@/components/core-1000/use-core-progress";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { LadderRound } from "@/components/words/ladder/ladder-round";
import { useWordProgress } from "@/hooks/use-word-progress";
import { coreStage, knownCoreWords, setHref, stageHref, stageSets } from "@/lib/core-1000/model";
import { coreStrings } from "@/lib/core-1000/strings";
import type { LadderWord } from "@/lib/word-ladder/types";

/**
 * One set of «الأساس» (permission core1000) played as one round of the word ladder: the set's words the
 * learner does not know yet (a word known from a topic or a counted stage is left out), or all five when
 * the sheet asked for a review. The words are fixed when the progress is first read, so a word finished
 * during the round does not leave it. «Next» leads to the stage's next set with words to learn, and from
 * the last one back to the road, where the stage's finish opens.
 */
export function CoreSetRound({
  group,
  words,
  stage: stageNumber,
  part,
  set: setNumber,
  review,
  voiceId,
  bankFeed,
  todayISO,
}: {
  group: { id: string; title: string; supportTitle?: string; level: number };
  /** The whole part's words (25): the meaning choices are drawn from all of them. */
  words: LadderWord[];
  stage: number;
  part: number;
  set: number;
  review: boolean;
  voiceId: string | null;
  bankFeed: boolean;
  todayISO: string;
}) {
  const { locale } = useLocale();
  const s = coreStrings(locale);
  const router = useRouter();
  const progress = useWordProgress();
  const { completedWordIds, markWordComplete } = progress;
  const passedOrNull = useCorePassed();
  const passed = passedOrNull ?? 0;
  const isLoaded = progress.isLoaded && passedOrNull !== null;
  // One road (permission wordsOneRoad): on a phone the round leads back to the words map, where the road is.
  const { rollouts } = useFeatures();
  const [toMap, setToMap] = useState(false);
  useEffect(() => {
    setToMap(rollouts.wordsOneRoad && window.matchMedia("(max-width: 767px)").matches);
  }, [rollouts.wordsOneRoad]);
  const roadHref = toMap ? "/learn?map=words" : stageHref(stageNumber);
  const [mode, setMode] = useState<"round" | "exam">("round");
  const [runKey, setRunKey] = useState(0);
  // The round's first answers, kept for the jump offer (two easy rounds in a row).
  const score = useRef({ right: 0, asked: 0 });
  // Phase 1 of the words plan: every answer of the round, sent once when the round ends.
  const attempts = useRef<WordAttempt[]>([]);
  const lastAt = useRef<number | null>(null);
  const flush = useCallback(() => {
    const batch = attempts.current;
    attempts.current = [];
    if (batch.length > 0 && rollouts.wordsOneRoad) void logWordAttemptsAction(batch);
  }, [rollouts.wordsOneRoad]);
  useEffect(() => flush, [flush]);
  const [visitDone, setVisitDone] = useState<ReadonlySet<string>>(() => new Set());

  const stage = coreStage(stageNumber);
  const set = stage?.parts[part - 1]?.sets[setNumber - 1] ?? null;

  const completed = useMemo(() => {
    const all = new Set(completedWordIds);
    for (const id of visitDone) all.add(id);
    return all;
  }, [completedWordIds, visitDone]);

  // The round's words, fixed once the progress is read.
  const fixed = useRef<LadderWord[] | null>(null);
  if (isLoaded && set && fixed.current === null) {
    const known = knownCoreWords(new Set(completedWordIds), passed);
    const ids = new Set(set.words.map((word) => word.id));
    const inSet = words.filter((word) => ids.has(word.id));
    const fresh = inSet.filter((word) => !known.has(word.id));
    // After a hard round (below 60%) the road teaches fewer new words at once: 3 instead of 5; the rest
    // of the set comes in the next round (permission wordsOneRoad).
    const small = rollouts.wordsOneRoad && !review && lastRoundHard(stageNumber);
    fixed.current =
      review || fresh.length === 0 ? inSet : small ? fresh.slice(0, HARD_ROUND_SIZE) : fresh;
  }
  const roundWords = fixed.current;

  const next = useMemo(() => {
    if (!stage || !set) return null;
    const known = knownCoreWords(completed, passed);
    for (const word of roundWords ?? []) known.add(word.id);
    const views = stageSets(stage, completed, known, false);
    // A smaller round left words of this set: they come next, on this same set.
    const same = views.find((view) => view.set === set && view.fresh.length > 0);
    if (same) return same;
    return views.find((view) => view.fresh.length > 0 && view.set !== set) ?? null;
  }, [stage, set, completed, roundWords, passed]);

  // A set that does not exist (a hand-made link) goes back to the road.
  useEffect(() => {
    if (!set) router.replace(stageHref(stageNumber));
  }, [set, router, stageNumber]);

  const complete = useCallback(
    (wordId: string) => {
      markWordComplete(group.id, wordId);
      setVisitDone((previous) => new Set(previous).add(wordId));
    },
    [group.id, markWordComplete],
  );

  if (!set || !stage || !roundWords) {
    return <div className="h-app" aria-busy="true" />;
  }

  const inPart = stage.parts[part - 1]!.sets.flatMap((one) => one.words);
  const roundIds = new Set(roundWords.map((word) => word.id));
  const knownNow = knownCoreWords(completed, passed);
  const doneOutside = inPart.filter(
    (word) => !roundIds.has(word.id) && knownNow.has(word.id),
  ).length;

  return (
    <LadderRound
      key={`${mode}:${runKey}`}
      mode={mode}
      words={roundWords}
      number={set.index}
      done={doneOutside}
      total={inPart.length}
      group={group}
      voiceId={voiceId}
      bankFeed={bankFeed}
      todayISO={todayISO}
      onWordComplete={complete}
      next={next ? { number: next.set.index, firstWord: next.fresh[0]!.word } : null}
      onAnswer={(correct, wordId, step) => {
        score.current.asked += 1;
        if (correct) score.current.right += 1;
        const now = Date.now();
        if (wordId) {
          attempts.current.push({
            wordId,
            kind: attemptKind(step),
            ok: correct,
            ms: lastAt.current === null ? null : now - lastAt.current,
            source: mode === "exam" ? "exam" : "round",
          });
        }
        lastAt.current = now;
      }}
      onNext={() => {
        if (mode === "round") recordRound(stageNumber, score.current.right, score.current.asked);
        flush();
        router.push(
          !next ? roadHref : next.set === set ? `${setHref(set)}&more=${Date.now()}` : setHref(next.set),
        );
      }}
      onExam={() => {
        setMode("exam");
        setRunKey((key) => key + 1);
      }}
      backHref={roadHref}
      roundLabel={s.sheetTitle(stageNumber, part, setNumber)}
    />
  );
}

/** The kind of question a ladder step is, as word_attempts keeps it. */
function attemptKind(step: string | null): WordAttempt["kind"] {
  return step === "meaning" || step === "listen" || step === "type" || step === "letters" || step === "match"
    ? step
    : "other";
}
