"use client";

import {
  HARD_ROUND_SIZE,
  HARD_SHARE,
  lastRoundHard,
  recordRound,
} from "@/lib/core-1000/easy-rounds";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { FreeStartEnd } from "@/components/core-1000/free-end";
import { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { useCorePassed } from "@/components/core-1000/use-core-progress";
import { DESK_HREF, useWide } from "@/components/core-1000/use-words-home";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { FinalLesson } from "@/components/words-final/final-lesson";
import { LadderRound } from "@/components/words/ladder/ladder-round";
import { useWordProgress } from "@/hooks/use-word-progress";
import {
  isSetFree,
  knownCoreWords,
  placeOfGroup,
  setHref,
  setOfHref,
  stageHref,
  stageSets,
  type CoreWord,
} from "@/lib/core-1000/model";
import { setAfter } from "@/lib/core-1000/next-set";
import type { LadderWord } from "@/lib/word-ladder/types";
import { checkAfter } from "@/lib/words-final/places";
import type { LessonReview } from "@/lib/words-final/types";

import { useCoreStrings } from "./use-road-strings";

const NO_WORDS: readonly CoreWord[] = [];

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
  stage: stageGiven,
  part: partGiven,
  set: setNumber,
  review,
  freeStart = false,
  freePrice = null,
  freeOnly = false,
  premium = false,
  voiceId,
  bankFeed,
  todayISO,
  finalReview = null,
}: {
  group: { id: string; title: string; supportTitle?: string; level: number };
  /** The whole part's words (25): the meaning choices are drawn from all of them. */
  words: LadderWord[];
  stage: number;
  part: number;
  /** Its number in the address (setHref). */
  set: number;
  review: boolean;
  /** The set is the free first station of a stage the learner has not paid for (permission wordsFreeStart). */
  freeStart?: boolean;
  /** With it: what Premium costs, for the page after the station (sixMonthPrice). */
  freePrice?: string | null;
  /** The learner has not paid: the round never leads into a Premium topic of the same stage (the German road). */
  freeOnly?: boolean;
  /** Every stage is open to the learner: an old lesson played again may lead into a Premium one. */
  premium?: boolean;
  voiceId: string | null;
  bankFeed: boolean;
  todayISO: string;
  /** The old words the lesson starts with (permission wordsFinal); null when the learner's words are not followed. */
  finalReview?: LessonReview | null;
}) {
  const s = useCoreStrings();
  const router = useRouter();
  const progress = useWordProgress();
  const { completedWordIds, markWordComplete } = progress;
  const userId = useAuthUserId();
  const passedOrNull = useCorePassed();
  const passed = passedOrNull ?? 0;
  const isLoaded = progress.isLoaded && passedOrNull !== null;
  // One road (permission wordsOneRoad): on a phone the round leads back to the words map, where the road is.
  const { rollouts } = useFeatures();
  const wordsRoad = useWordsRoad();
  // The page may not know yet which stages this learner keeps as they were (a guest's are in this browser):
  // the topic says where the lesson stands on their own road.
  const { stage: stageNumber, part } = placeOfGroup(group.id, wordsRoad) ?? {
    stage: stageGiven,
    part: partGiven,
  };
  const [toMap, setToMap] = useState(false);
  useEffect(() => {
    setToMap(rollouts.wordsOneRoad && window.matchMedia("(max-width: 767px)").matches);
  }, [rollouts.wordsOneRoad]);
  // On a laptop with the words page of its own (permission wordsDesk) it leads back there.
  const wide = useWide();
  const roadHref = toMap
    ? rollouts.phoneVisual
      ? DESK_HREF
      : "/learn?map=words"
    : rollouts.wordsDesk && wide
      ? DESK_HREF
      : stageHref(stageNumber);
  const [mode, setMode] = useState<"round" | "exam">("round");
  const [runKey, setRunKey] = useState(0);
  // The round's first answers, kept for the jump offer (two easy rounds in a row).
  const score = useRef({ right: 0, asked: 0 });
  // Phase 1 of the words plan: every answer of the round, sent once when the round ends.
  const { note, put, flush } = useAttemptLog(mode === "exam" ? "exam" : "round");
  // The page may be drawn again while the lesson runs: its old words stay the ones it opened with.
  const [oldWords] = useState(finalReview);
  const [visitDone, setVisitDone] = useState<ReadonlySet<string>>(() => new Set());

  const stage = wordsRoad.stages[stageNumber - 1] ?? null;
  // The rounds' scores are kept by stage in this browser: the German stages apart from the English ones.
  const scoreStage = wordsRoad.german ? 100 + stageNumber : stageNumber;
  const set = setOfHref(stage?.parts[part - 1], setNumber);

  const completed = useMemo(() => {
    const all = new Set(completedWordIds);
    for (const id of visitDone) all.add(id);
    return all;
  }, [completedWordIds, visitDone]);

  // The round's words, fixed once the progress is read.
  const fixed = useRef<LadderWord[] | null>(null);
  // Every word of the round was known before it.
  const repeat = useRef(false);
  if (isLoaded && set && fixed.current === null) {
    const known = knownCoreWords(new Set(completedWordIds), passed, wordsRoad);
    const ids = new Set(set.words.map((word) => word.id));
    const inSet = words.filter((word) => ids.has(word.id));
    const fresh = inSet.filter((word) => !known.has(word.id));
    repeat.current = fresh.length === 0;
    // After a hard round (below 60%) the road teaches fewer new words at once: 3 instead of 5; the rest
    // of the set comes in the next round (permission wordsOneRoad).
    const small =
      rollouts.wordsOneRoad && !review && !freeStart && lastRoundHard(userId, scoreStage);
    fixed.current =
      review || fresh.length === 0 ? inSet : small ? fresh.slice(0, HARD_ROUND_SIZE) : fresh;
  }
  const roundWords = fixed.current;

  const next = useMemo(() => {
    if (!stage || !set) return null;
    const known = knownCoreWords(completed, passed, wordsRoad);
    for (const word of roundWords ?? []) known.add(word.id);
    // Permission wordActs: the page after a round always has a way on, also after an old lesson.
    if (rollouts.wordActs && !freeOnly)
      return setAfter({
        road: wordsRoad,
        stage,
        set,
        completed,
        known,
        repeat: repeat.current,
        premium,
      });
    const views = stageSets(stage, completed, known, false).filter(
      (view) => !freeOnly || isSetFree(wordsRoad, view.set),
    );
    // A smaller round left words of this set: they come next, on this same set.
    const same = views.find((view) => view.set === set && view.fresh.length > 0);
    if (same) return same;
    return views.find((view) => view.fresh.length > 0 && view.set !== set) ?? null;
  }, [stage, set, completed, roundWords, passed, wordsRoad, freeOnly, premium, rollouts.wordActs]);

  // A set that does not exist (a hand-made link) goes back to the road.
  useEffect(() => {
    if (!set) router.replace(wordsRoad.german ? DESK_HREF : stageHref(stageNumber));
  }, [set, router, stageNumber, wordsRoad]);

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
  const knownNow = knownCoreWords(completed, passed, wordsRoad);
  const knownAfter = new Set([...knownNow, ...roundIds]);
  const doneOutside = inPart.filter(
    (word) => !roundIds.has(word.id) && knownNow.has(word.id),
  ).length;

  const freeEnd = freeStart ? (
    <FreeStartEnd
      words={set.words.filter((word) => roundIds.has(word.id))}
      stage={stageNumber}
      learned={knownNow}
      left={stage.words.filter((word) => !knownNow.has(word.id)).length}
      next={next && next.set !== set ? next.fresh : NO_WORDS}
      price={freePrice}
      backHref={roadHref}
    />
  ) : undefined;
  /** The round's score is kept and its answers are sent, before the page is left. */
  const leave = () => {
    if (mode === "round") recordRound(userId, scoreStage, score.current.right, score.current.asked);
    flush();
  };
  const goNext = () => {
    leave();
    router.push(
      !next
        ? roadHref
        : next.set === set
          ? `${setHref(set)}&more=${Date.now()}`
          : setHref(next.set),
    );
  };

  // The German road keeps the lesson it has.
  if (rollouts.wordsFinal && !wordsRoad.german) {
    // The stop or the exam that stands after this part, when this very lesson finished it.
    const place = oldWords && !repeat.current ? checkAfter(stage, part) : null;
    const before = place?.kind === "exam" ? stage.words : inPart;
    const opened =
      place && !(place.key in oldWords!.checks) && before.every((word) => knownAfter.has(word.id));
    return (
      <FinalLesson
        words={roundWords}
        number={set.index}
        review={oldWords}
        group={group}
        done={doneOutside}
        total={inPart.length}
        voiceId={voiceId}
        bankFeed={bankFeed}
        todayISO={todayISO}
        repeat={repeat.current}
        typedFirst={rollouts.wordsTypedFirst}
        check={opened ? place : null}
        hasNext={next !== null}
        put={put}
        onWordComplete={complete}
        onScore={(right) => {
          score.current.asked += 1;
          if (right) score.current.right += 1;
        }}
        onLeave={leave}
        onNext={goNext}
        backHref={roadHref}
        endPage={freeEnd}
      />
    );
  }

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
      next={
        next
          ? {
              number: next.set.index,
              firstWord: next.fresh[0]!.word,
              // After a hard round the next one teaches fewer words (see `small` above).
              count: () => {
                const { right, asked } = score.current;
                const hard =
                  rollouts.wordsOneRoad &&
                  next.set.stage === stageNumber &&
                  asked > 0 &&
                  right / asked < HARD_SHARE;
                return hard ? Math.min(HARD_ROUND_SIZE, next.fresh.length) : next.fresh.length;
              },
              newTopic: next.set.stage !== stageNumber || next.set.part !== part,
            }
          : null
      }
      repeat={repeat.current}
      endPage={freeEnd}
      onAnswer={(correct, wordId, step) => {
        score.current.asked += 1;
        if (correct) score.current.right += 1;
        note(correct, wordId, step);
      }}
      onNext={goNext}
      onExam={() => {
        flush();
        setMode("exam");
        setRunKey((key) => key + 1);
      }}
      backHref={roadHref}
      roundLabel={s.sheetTitle(stageNumber, part, setNumber)}
    />
  );
}
