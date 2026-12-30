"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { useCorePassed } from "@/components/core-1000/use-core-progress";
import { DESK_HREF } from "@/components/core-1000/use-words-home";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useFinalStrings } from "@/components/core-1000/use-road-strings";
import { useLocale } from "@/components/providers/locale-provider";
import { stageClass } from "@/components/word-acts/stage";
import { useWordProgress } from "@/hooks/use-word-progress";
import { daysBetween } from "@/lib/features/streak-freeze";
import { isSetFree, knownCoreWords, setHref } from "@/lib/core-1000/model";
import { setAfter } from "@/lib/core-1000/next-set";
import type { LadderWord } from "@/lib/word-ladder/types";
import { kindOf, type SquareState } from "@/lib/words-final/facts";
import { putLater } from "@/lib/words-final/later";
import { resultId, type RoadCheck } from "@/lib/words-final/places";
import { stageExamCards, stopCards } from "@/lib/words-final/queue";
import { SAVED_DAYS, readSavedExam, saveExam, type SavedExam } from "@/lib/words-final/saved-exam";
import { remembered, stays, type How } from "@/lib/words-final/memory";
import type { CheckData, OldItem } from "@/lib/words-final/types";

import { FinalRun, type Run, type RunState } from "./final-run";
import css from "./final.module.css";
import { CupIcon, LoopIcon } from "./icons";
import {
  Cover,
  DayLine,
  KeptTotal,
  ResultPage,
  Squares,
  StopBar,
  WordCells,
  type StopMark,
} from "./screens";
import { OUTCOME_OF, useBankReport, useDayStreak } from "./use-end";

const NO_WORDS: LadderWord[] = [];
/** In an admin's trial nothing is kept. */
const NOTHING = () => undefined;
/** A stop's words on its last page: the ones that came back first. */
const ORDER: readonly StopMark[] = ["whole", "part", "soon"];

/**
 * A review stop, a stage's exam, or ten more words (permission wordsFinal). Its words come fixed from the
 * server when it opens; every answer is an answer of a review, so it moves the word's next day and can
 * prove that the word stayed.
 */
export function FinalCheck({
  data: opened,
  userId,
  todayISO,
}: {
  data: CheckData;
  userId: string;
  todayISO: string;
}) {
  // The page may be drawn again while the exam runs: its words stay the ones it opened with.
  const [data] = useState(opened);
  const stage = data.check?.kind === "exam" ? data.check.stage : null;
  // What was left half-way is known only in the browser: the exam's cover waits for it.
  const [saved, setSaved] = useState<SavedExam | null | "reading">(
    stage === null ? null : "reading",
  );
  const { locale } = useLocale();
  useEffect(() => {
    if (stage === null) return;
    const one = data.trial ? null : readSavedExam(userId, stage);
    const fits = one && one.locale === locale && daysBetween(one.on, todayISO) <= SAVED_DAYS;
    setSaved(fits ? one : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, as the page opens
  }, []);
  if (saved === "reading") return <div className={stageClass()} aria-busy="true" />;
  return <CheckRun data={data} saved={saved} userId={userId} todayISO={todayISO} />;
}

function CheckRun({
  data,
  saved,
  userId,
  todayISO,
}: {
  data: CheckData;
  saved: SavedExam | null;
  userId: string;
  todayISO: string;
}) {
  const { locale } = useLocale();
  const t = useFinalStrings();
  const router = useRouter();
  const road = useWordsRoad();
  const { check, trial = false } = data;
  const exam = check?.kind === "exam";
  const [items] = useState<OldItem[]>(() => {
    if (!saved) return data.items;
    const later = Math.max(0, daysBetween(saved.on, todayISO));
    return saved.items.map((item) => ({ ...item, age: item.age + later }));
  });
  const squares = saved?.squares ?? data.squares;
  const kept = saved?.kept ?? data.kept;
  const log = useAttemptLog("review");
  const put = trial ? NOTHING : log.put;
  const { flush } = log;
  const report = useBankReport({ on: !trial, group: null, todayISO });

  const [state0] = useState<RunState>(() => {
    return {
      queue: exam
        ? (saved?.queue ?? stageExamCards(items.map((item) => item.word.id)))
        : stopCards(
            items.map(({ word, ask, choices }) => ({
              id: word.id,
              ask,
              least: choices ? "choose" : "complete",
            })),
            { cover: check !== null },
          ),
      pos: 0,
      old: {},
      regained: [],
      score: saved?.score ?? {},
    };
  });
  const start = useCallback(() => state0, [state0]);
  const [ended, setEnded] = useState(false);
  const streak = useDayStreak(ended && !trial);
  const written = useRef(false);

  const nextHref = useNextLesson(trial ? null : check);
  const leave = (href = DESK_HREF) => {
    flush();
    router.push(href);
  };
  const putOff = () => {
    if (check && !trial) putLater(userId, check.key);
    leave();
  };

  type Answers = Pick<RunState, "old" | "regained" | "score">;
  /** How each word went, whichever way it was asked. */
  const howOf = (run: Answers, id: string): How | null =>
    exam ? (id in run.score ? (run.score[id] ? "alone" : "miss") : null) : (run.old[id] ?? null);
  /** A word came back when it was written here: whole, its hard letters only, with help or on its second go. */
  const markOf = (run: Answers, id: string): StopMark => {
    const how = howOf(run, id) ?? "miss";
    if (remembered(how)) return "whole";
    return how !== "miss" || run.regained.includes(id) ? "part" : "soon";
  };
  const backIn = (run: Answers) =>
    items.filter((item) => markOf(run, item.word.id) !== "soon").length;

  const onState = (state: RunState) => {
    const over = state.queue[state.pos]?.step === "end";
    if (over && !written.current) {
      written.current = true;
      if (check)
        put(resultId(check, { right: backIn(state), of: items.length }), "check", true, "station");
      flush();
      setEnded(true);
    }
    if (check?.kind !== "exam" || !squares || trial) return;
    // Going on starts at the word after the last one answered.
    const pos = state.queue.findIndex(
      (card, at) =>
        at >= state.pos && card.step === "type" && (card.again || !(card.wordId in state.score)),
    );
    if (over || pos < 0) return saveExam(userId, check.stage, null);
    if (Object.keys(state.score).length === 0) return;
    saveExam(userId, check.stage, {
      on: saved?.on ?? todayISO,
      locale,
      items: saved?.items ?? data.items,
      squares,
      kept,
      queue: state.queue,
      pos,
      score: { ...state.score },
    });
  };

  const onward = nextHref
    ? { label: t.nextLesson, go: () => leave(nextHref) }
    : { label: t.goOnRoad, go: () => leave() };

  const cover = (run: Run) => {
    const later = { label: t.later, onLater: putOff };
    if (check?.kind === "exam") {
      const left = items.length - Object.keys(run.score).length;
      const words = road.stages[check.stage - 1];
      const lessons = words?.parts.reduce((n, one) => n + one.sets.length, 0) ?? 0;
      return (
        <Cover
          icon={<CupIcon />}
          above={saved ? undefined : t.stageDone(lessons, words?.words.length ?? 0)}
          title={t.stageTitle(check.stage)}
          lines={[saved ? t.stageGoOn(left) : t.stageLine(items.length)]}
          fine={trial ? `${t.trialNote}.` : t.stagePause}
          start={saved ? t.resume : t.start}
          onStart={() => (saved ? run.goTo(saved.pos) : run.next())}
          later={later}
        />
      );
    }
    return (
      <Cover
        icon={<LoopIcon />}
        above={check?.kind === "stop" ? t.partDone(check.part) : undefined}
        title={t.stopTitle}
        lines={[t.stopLine(items.length)]}
        fine={trial ? `${t.trialNote}.` : undefined}
        start={t.start}
        onStart={run.next}
        later={later}
      />
    );
  };

  const end = (run: Run) => {
    const back = backIn(run);
    const title = (
      <>
        <b>{back}</b> {t.of(items.length)}
      </>
    );
    if (check?.kind === "exam" && squares) {
      const places = road.stages[check.stage - 1]?.words ?? [];
      const asked = new Map(items.map((item) => [item.word.word.toLowerCase(), item]));
      const after = squares.map((before, at): SquareState => {
        const item = asked.get(places[at]?.word.toLowerCase() ?? "");
        const how = item ? howOf(run, item.word.id) : null;
        if (!item || how === null) return before;
        if (how === "miss") return "soon";
        return item.kept || stays(how, item.age) ? "in" : before;
      });
      return (
        <ResultPage
          eye={t.stageEnd(check.stage)}
          title={title}
          note={trial ? t.trialNote : t.stageEndNote(squares.length)}
          main={t.goOnRoad}
          onMain={() => leave()}
        >
          <Squares t={t} squares={after} />
          <DayLine streak={streak} />
        </ResultPage>
      );
    }
    const marks = new Map(items.map(({ word }) => [word.id, markOf(run, word.id)]));
    const inOrder = ORDER.flatMap((mark) =>
      items.flatMap(({ word }) => (marks.get(word.id) === mark ? [word] : [])),
    );
    const plus = trial
      ? 0
      : items.filter(
          ({ word, age, kept: before }) => !before && stays(howOf(run, word.id) ?? "miss", age),
        ).length;
    return (
      <ResultPage
        eye={check ? t.stopTitle : t.extraTitle}
        title={title}
        note={trial ? t.trialNote : t.stopEnd(back)}
        main={onward.label}
        onMain={onward.go}
      >
        <StopBar t={t} marks={[...marks.values()]} />
        <div className={css.mid}>
          <WordCells words={inOrder} mark={(id) => marks.get(id)!} acts={run.acts} />
        </div>
        {kept + plus > 0 && <KeptTotal t={t} count={kept + plus} plus={plus} />}
        <DayLine streak={streak} />
      </ResultPage>
    );
  };

  return (
    <FinalRun
      t={t}
      start={start}
      items={items}
      fresh={NO_WORDS}
      exam="stage"
      voiceId={null}
      backHref={DESK_HREF}
      examEye={exam && check ? t.eyeStageExam(check.stage) : ""}
      kept={kept}
      top={(run) => {
        if (exam) return { segments: items.map((item) => (item.word.id in run.score ? 1 : 0)) };
        const first = check ? 1 : 0;
        const over = run.queue.findIndex((card) => card.step === "end");
        const share = (run.pos - first) / Math.max(1, over - first);
        return { segments: [Math.min(1, Math.max(0, share))], toned: true };
      }}
      onState={onState}
      onChosen={(item, atOnce) => put(item.word.id, "meaning", atOnce, "round")}
      onOld={(item, how, again, ask) => {
        put(item.word.id, kindOf(how, ask), how !== "miss", again ? "round" : "review");
        if (!again) report(item.word, OUTCOME_OF[how]);
      }}
      onExam={(word, right, again) => {
        put(word.id, "type", right, again ? "round" : "review");
        if (!again) report(word, right ? "clean" : "missed");
      }}
      page={(step, run) => (step === "cover" ? cover(run) : end(run))}
    />
  );
}

/** Where a stop's way on leads: the lesson right after it, when that is the learner's next one. */
function useNextLesson(check: RoadCheck | null): string | null {
  const road = useWordsRoad();
  const { completedWordIds, isLoaded } = useWordProgress();
  const passed = useCorePassed();
  if (check?.kind !== "stop" || !isLoaded || passed === null) return null;
  const stage = road.stages[check.stage - 1];
  const last = stage?.parts[check.part - 1]?.sets.at(-1);
  if (!stage || !last) return null;
  const completed = new Set(completedWordIds);
  const known = knownCoreWords(completed, passed, road);
  const next = setAfter({
    road,
    stage,
    set: last,
    completed,
    known,
    repeat: false,
    premium: true,
  })?.set;
  if (!next || next.part !== check.part + 1) return null;
  // A part of Premium behind the learner says that they have it.
  return isSetFree(road, next) || !isSetFree(road, last) ? setHref(next) : null;
}
