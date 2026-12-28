"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { DESK_HREF } from "@/components/core-1000/use-words-home";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useFinalStrings } from "@/components/core-1000/use-road-strings";
import { useLocale } from "@/components/providers/locale-provider";
import { stageClass } from "@/components/word-acts/stage";
import { daysBetween } from "@/lib/features/streak-freeze";
import type { CoreSet } from "@/lib/core-1000/model";
import type { LadderWord } from "@/lib/word-ladder/types";
import { KIND_OF, type SquareState } from "@/lib/words-final/facts";
import { putLater } from "@/lib/words-final/later";
import { checkKey, resultId } from "@/lib/words-final/places";
import { stageExamCards, stopCards } from "@/lib/words-final/queue";
import { SAVED_DAYS, readSavedExam, saveExam, type SavedExam } from "@/lib/words-final/saved-exam";
import { KEPT_DAYS, remembered, type How } from "@/lib/words-final/stairs";
import type { CheckData, OldItem } from "@/lib/words-final/types";

import { FinalRun, type Run, type RunState } from "./final-run";
import css from "./final.module.css";
import { CupIcon, LoopIcon } from "./icons";
import { Cover, DayLine, KeptTotal, ResultPage, Squares, WordCells } from "./screens";
import { OUTCOME_OF, useBankReport, useDayStreak } from "./use-end";

const NO_WORDS: LadderWord[] = [];

/**
 * A review stop, a stage's exam, or ten more words (permission wordsFinal). Its words come fixed from the
 * server when it opens; every answer is an answer of a review, so it moves the word's next day and can
 * prove that the word stayed.
 */
export function FinalCheck({
  data: opened,
  userId,
  todayISO,
  part,
}: {
  data: CheckData;
  userId: string;
  todayISO: string;
  /** The name of the part a stop stands after, in the learner's language. */
  part?: string;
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
    const one = readSavedExam(userId, stage);
    const fits = one && one.locale === locale && daysBetween(one.on, todayISO) <= SAVED_DAYS;
    setSaved(fits ? one : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, as the page opens
  }, []);
  if (saved === "reading") return <div className={stageClass()} aria-busy="true" />;
  return (
    <CheckRun data={data} saved={saved} userId={userId} todayISO={todayISO} part={part ?? ""} />
  );
}

function CheckRun({
  data,
  saved,
  userId,
  todayISO,
  part,
}: {
  data: CheckData;
  saved: SavedExam | null;
  userId: string;
  todayISO: string;
  part: string;
}) {
  const { locale } = useLocale();
  const t = useFinalStrings();
  const router = useRouter();
  const road = useWordsRoad();
  const { check } = data;
  const exam = check?.kind === "exam";
  const [items] = useState<OldItem[]>(() => {
    if (!saved) return data.items;
    const later = Math.max(0, daysBetween(saved.on, todayISO));
    return saved.items.map((item) => ({ ...item, gap: item.gap + later }));
  });
  const squares = saved?.squares ?? data.squares;
  const kept = saved?.kept ?? data.kept;
  const { put, flush } = useAttemptLog("review");
  const report = useBankReport({ on: true, group: null, todayISO });

  const [state0] = useState<RunState>(() => {
    const ids = items.map((item) => item.word.id);
    return {
      queue: exam
        ? (saved?.queue ?? stageExamCards(ids))
        : stopCards(ids, { cover: check !== null, gap: check !== null }),
      pos: 0,
      old: {},
      score: saved?.score ?? {},
    };
  });
  const start = useCallback(() => state0, [state0]);
  const [ended, setEnded] = useState(false);
  const streak = useDayStreak(ended);
  const written = useRef(false);

  const leave = () => {
    flush();
    router.push(DESK_HREF);
  };
  const putOff = () => {
    if (check) putLater(userId, checkKey(check));
    leave();
  };

  /** How each word went, whichever way it was asked. */
  const howOf = (run: Pick<RunState, "old" | "score">, id: string): How | null =>
    exam ? (id in run.score ? (run.score[id] ? "alone" : "miss") : null) : (run.old[id] ?? null);
  const summary = (run: Pick<RunState, "old" | "score">) => {
    const up = items.filter((item) => remembered(howOf(run, item.word.id) ?? "miss"));
    const plus = up.filter((item) => item.gap >= KEPT_DAYS && !item.kept).length;
    return { up, plus };
  };

  const onState = (state: RunState) => {
    const over = state.queue[state.pos]?.step === "end";
    if (over && !written.current) {
      written.current = true;
      if (check)
        put(
          resultId(check, { right: summary(state).up.length, of: items.length }),
          "check",
          true,
          "station",
        );
      flush();
      setEnded(true);
    }
    if (check?.kind !== "exam" || !squares) return;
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

  const sets = useMemo(() => {
    const byWord = new Map<string, CoreSet>();
    for (const one of road.stages)
      for (const each of one.parts)
        for (const set of each.sets)
          for (const word of set.words) byWord.set(word.word.toLowerCase(), set);
    return byWord;
  }, [road]);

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
          fine={t.stagePause}
          start={saved ? t.resume : t.start}
          onStart={() => (saved ? run.goTo(saved.pos) : run.next())}
          later={later}
        />
      );
    }
    return (
      <Cover
        icon={<LoopIcon />}
        above={part ? t.stopDone(part) : undefined}
        title={t.stopTitle}
        lines={[t.stopLine(items.length)]}
        start={t.start}
        onStart={run.next}
        later={later}
      />
    );
  };

  const end = (run: Run) => {
    const { up, plus } = summary(run);
    const ids = new Set(up.map((item) => item.word.id));
    const title = (
      <>
        <b>{up.length}</b> {t.of(items.length)}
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
        return item.kept || item.gap >= KEPT_DAYS ? "in" : before;
      });
      return (
        <ResultPage
          eye={t.stageEnd(check.stage)}
          title={title}
          note={t.stageEndNote(squares.length)}
          main={t.goOnRoad}
          onMain={leave}
        >
          <Squares t={t} squares={after} />
          <DayLine streak={streak} />
        </ResultPage>
      );
    }
    const gaps = up.map((item) => item.gap);
    const lessons = byLesson(items, sets);
    return (
      <ResultPage
        eye={check ? t.stopTitle : t.extraTitle}
        title={title}
        note={up.length > 0 ? t.stopEndNote(Math.min(...gaps), Math.max(...gaps)) : t.allAgain}
        main={t.goOnRoad}
        onMain={leave}
      >
        <div className={css.mid}>
          {(lessons ?? [{ n: 0, words: items.map((item) => item.word) }]).map((one, at, all) => (
            <div key={one.n} className={css.lesson}>
              {one.n > 0 && <p className={css.cap}>{t.lesson(one.n)}</p>}
              <WordCells
                words={one.words}
                up={(id) => ids.has(id)}
                acts={run.acts}
                first={at * (all[0]?.words.length ?? 0)}
              />
            </div>
          ))}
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
      top={(run) => {
        if (exam) return { segments: items.map((item) => (item.word.id in run.score ? 1 : 0)) };
        const last = Math.max(1, run.queue.length - 1);
        return { segments: [run.pos / last] };
      }}
      onState={onState}
      onOld={(item, how, again) => {
        put(item.word.id, KIND_OF[how], how !== "miss", again ? "round" : "review");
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

/** The words under their lessons, when they come from two lessons at most (the learner of every day). */
function byLesson(
  items: readonly OldItem[],
  sets: ReadonlyMap<string, CoreSet>,
): { n: number; words: LadderWord[] }[] | null {
  const groups = new Map<CoreSet, LadderWord[]>();
  for (const { word } of items) {
    const set = sets.get(word.word.toLowerCase());
    if (!set) return null;
    groups.set(set, [...(groups.get(set) ?? []), word]);
  }
  const all = [...groups].sort(([a], [b]) => a.stage - b.stage || a.index - b.index);
  // Only the first part's lessons carry on the road the number the captions give them.
  if (all.length > 2 || all.some(([set]) => set.stage !== all[0]![0].stage || set.part > 1))
    return null;
  return all.map(([set, words]) => ({ n: set.index, words }));
}
