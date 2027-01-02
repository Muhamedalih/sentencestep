"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import type { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { useFinalStrings } from "@/components/core-1000/use-road-strings";
import { useLocale } from "@/components/providers/locale-provider";
import { FINISH_SETTLED_MS } from "@/components/word-acts/stage-finish";
import { LadderRatingModal } from "@/components/words/ladder/ladder-rating-modal";
import { useWordsRoundTracking } from "@/hooks/use-words-round-tracking";
import {
  askSubscribePage,
  subscribePageComing,
  useAnnounceLessonFinished,
  type WordsFinished,
} from "@/lib/billing/lesson-finished";
import { topicName, wordsFinished } from "@/lib/billing/words-result";
import { readRoundsRatingState, writeRoundsRatingState } from "@/lib/feedback/rating-storage";
import { languageOfContentId } from "@/lib/learn-language";
import {
  shouldAskRoundsRating,
  withFinishedRound,
  withRated,
  withSkip,
} from "@/lib/word-ladder/rating-gate";
import { MATCH_MIN_WORDS, matchableWords } from "@/lib/word-ladder/sequence";
import type { LadderWord } from "@/lib/word-ladder/types";
import { kindOf } from "@/lib/words-final/facts";
import { checkHref, type RoadCheck } from "@/lib/words-final/places";
import { examCards, lessonCards } from "@/lib/words-final/queue";
import { stays } from "@/lib/words-final/memory";
import type { LessonReview, OldItem } from "@/lib/words-final/types";

import { FinalRun, examIds, type Run, type RunState } from "./final-run";
import css from "./final.module.css";
import { Counted, Cover, DayLine, ExamSteps, ResultPage } from "./screens";
import { Slots } from "./typed";
import { WordsGo } from "./typed-copy";
import { OUTCOME_OF, useBankReport, useDayStreak } from "./use-end";

const NO_ITEMS: OldItem[] = [];

/**
 * A words lesson (permission wordsFinal): the day's warm-up of three old words, the new ones, each of them
 * written once while it stands there (permission wordsTypedFirst), and the writing exam. It ends on the
 * exam's result, whose way on is always the road's next step: the stop or the exam this lesson opened, else
 * the next lesson.
 */
export function FinalLesson({
  words,
  number,
  review,
  group,
  done,
  total,
  voiceId,
  bankFeed,
  todayISO,
  repeat,
  typedFirst,
  check,
  hasNext,
  put,
  onWordComplete,
  onScore,
  onLeave,
  onNext,
  backHref,
  endPage,
}: {
  words: LadderWord[];
  /** The lesson's number on the road. */
  number: number;
  /** Null for a learner whose words are not followed (a guest, the free first lesson, the German road). */
  review: LessonReview | null;
  group: { id: string; title: string; supportTitle?: string };
  done: number;
  total: number;
  voiceId: string | null;
  bankFeed: boolean;
  todayISO: string;
  /** Every word of the lesson was known before it. */
  repeat: boolean;
  /** The new words are written while they stand there, before the exam (permission wordsTypedFirst). */
  typedFirst: boolean;
  /** The stop or the exam that this lesson opens, when it is not done yet. */
  check: RoadCheck | null;
  hasNext: boolean;
  put: ReturnType<typeof useAttemptLog>["put"];
  onWordComplete: (wordId: string) => void;
  /** An answer about a new word (how hard the lesson was). */
  onScore: (right: boolean) => void;
  /** The answers are sent before the page is left. */
  onLeave: () => void;
  onNext: () => void;
  backHref: string;
  endPage?: ReactNode;
}) {
  const { locale } = useLocale();
  const t = useFinalStrings();
  const router = useRouter();
  const items = review?.items ?? NO_ITEMS;
  const fresh = useMemo(() => words.map((word) => word.id), [words]);
  const report = useBankReport({ on: bankFeed, group, todayISO });
  const tracking = useWordsRoundTracking("ladder", words.length);
  // A question missed before the exam makes a word typed right there a harder memory.
  const asked = useRef(new Set<string>());
  const completed = useRef(new Set<string>());

  const start = (): RunState => ({
    queue: lessonCards({
      old: items.map((item) => item.word.id),
      fresh,
      welcome: review?.welcome != null,
      match: matchableWords(words).length >= MATCH_MIN_WORDS,
      typedFirst,
    }),
    pos: 0,
    old: {},
    regained: [],
    score: {},
  });

  const [ended, setEnded] = useState(false);
  const examOnly = useRef(false);
  const topic = topicName(group, locale);
  const [learned, setLearned] = useState(0);
  const after = Math.min(total, done + (repeat ? words.length : learned));
  const finished: WordsFinished = {
    ...wordsFinished({ title: topic, done: after, total, mixed: false }),
    waits: { topicDone: !repeat && total > 0 && after >= total },
  };
  // The free first lesson has a page of its own: nothing opens over it.
  useAnnounceLessonFinished(ended && !endPage, finished);
  const streak = useDayStreak(ended);

  // The rating card, a moment after the result stands still, unless the subscribe page is to come.
  const language = languageOfContentId(words[0]?.id ?? "");
  const [ratingOpen, setRatingOpen] = useState(false);
  const [leaving, setLeaving] = useState<"no" | "asked" | "blank">("no");
  const rate = useRef<boolean | null>(null);
  const rated = useRef(false);
  const standing = ended && leaving === "no";
  useEffect(() => {
    if (!ended) return;
    tracking.finish();
    if (endPage || rate.current !== null) return;
    const state = withFinishedRound(readRoundsRatingState(language));
    writeRoundsRatingState(state, language);
    rate.current = shouldAskRoundsRating(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the lesson is over
  }, [ended]);
  useEffect(() => {
    if (!standing || !rate.current || rated.current) return;
    const timer = window.setTimeout(() => {
      if (subscribePageComing()) return;
      rated.current = true;
      setRatingOpen(true);
    }, FINISH_SETTLED_MS);
    return () => window.clearTimeout(timer);
  }, [standing]);

  /** On to `go`: the subscribe page first when it is its time (never after the rating card). */
  const leave = (go: () => void) => {
    if (leaving !== "no") return;
    setLeaving("asked");
    const on = (shown: boolean) => {
      if (shown) setLeaving("blank");
      go();
    };
    if (rated.current) on(false);
    else askSubscribePage(finished, on);
  };
  const to = (href: string) => () => {
    onLeave();
    router.push(href);
  };

  const onState = useCallback((state: RunState) => {
    if (state.queue[state.pos]?.step === "end") setEnded(true);
  }, []);

  const complete = (word: LadderWord) => {
    if (completed.current.has(word.id)) return;
    completed.current.add(word.id);
    setLearned((count) => count + 1);
    onWordComplete(word.id);
  };

  const cover = (run: Run) => {
    const page = (
      <Cover
        above={t.coverLine(words.length)}
        title={t.coverTitle}
        start={t.start}
        onStart={run.next}
      >
        <Slots ids={examIds(run.queue)} score={{}} />
      </Cover>
    );
    // The exam once more opens with its cover alone: nothing was written before it.
    const copied = run.queue.flatMap((card) =>
      card.step === "copy" ? words.filter((word) => word.id === card.wordId) : [],
    );
    return copied.length > 0 ? (
      <WordsGo t={t} words={copied}>
        {page}
      </WordsGo>
    ) : (
      page
    );
  };

  const result = (run: Run) => {
    if (endPage) return null;
    const right = words.filter((word) => run.score[word.id]).length;
    const today = items.filter(
      (item) => !item.kept && stays(run.old[item.word.id] ?? "miss", item.age),
    ).length;
    const kept = (review?.kept ?? 0) + today;
    const order = new Map(examIds(run.queue).map((id, at) => [id, at]));
    const shown = [...words].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    const [main, onMain] = check
      ? ([
          check.kind === "stop" ? t.stopTitle : t.stageTitle(check.stage),
          to(checkHref(check)),
        ] as const)
      : ([hasNext ? t.nextLesson : t.toWords, onNext] as const);
    return (
      <ResultPage
        eye={t.examEnd}
        title={
          <>
            <b>{right}</b> {t.of(words.length)}
          </>
        }
        note={right === words.length ? t.firstTime : t.fixed(words.length - right)}
        main={main}
        onMain={() => leave(onMain)}
        quiet={{
          label: t.examAgain,
          onQuiet: () => {
            examOnly.current = true;
            run.restart(examCards(fresh));
          },
        }}
      >
        <ExamSteps words={shown} score={run.score} acts={run.acts} />
        {kept > 0 && (
          <p className={css.back}>
            <Counted text={t.keptAfter(kept, today)} n={kept} />
          </p>
        )}
        <DayLine streak={streak} />
      </ResultPage>
    );
  };

  // The free first lesson ends on a whole screen of its own, without the lesson's frame and bar.
  if (ended && endPage) return endPage;

  return (
    <>
      <FinalRun
        t={t}
        start={start}
        items={items}
        fresh={words}
        exam="lesson"
        voiceId={voiceId}
        backHref={backHref}
        examEye={t.eyeExam}
        ending={leaving === "blank"}
        kept={review?.kept}
        lesson={number}
        top={(run) => {
          // One short mark for each word of the warm-up, and a bar for the lesson.
          const first = run.queue.findIndex((card) => card.step !== "welcome");
          const old = run.queue.filter((card) => card.step === "back" && !card.again).length;
          const at = run.pos - first;
          const share = (at - old) / Math.max(1, run.queue.length - 1 - first - old);
          return {
            small: old,
            segments: [
              ...Array.from({ length: old }, (_, i) => (at > i ? 1 : at === i ? 0.5 : 0)),
              Math.max(0, share),
            ],
          };
        }}
        onState={onState}
        onOld={(item, how, again) => {
          put(item.word.id, kindOf(how), how !== "miss", again ? "round" : "review");
          if (!again) report(item.word, OUTCOME_OF[how]);
        }}
        onAsked={(word, kind, right) => {
          put(word.id, kind, right, "round");
          if (kind !== "match") onScore(right);
          if (!right) asked.current.add(word.id);
        }}
        onExam={(word, right, again) => {
          put(word.id, "type", right, again ? "round" : "exam");
          if (!again && !examOnly.current) {
            onScore(right);
            const outcome = !right ? "missed" : asked.current.has(word.id) ? "assisted" : "clean";
            tracking.note(word.id, outcome);
            report(word, outcome);
          }
          if (right) complete(word);
        }}
        page={(step, run) =>
          step === "welcome" && review?.welcome ? (
            <Cover
              above={t.welcome}
              title={<Counted text={t.welcomeKnown(review.welcome.of)} n={review.welcome.known} />}
              lines={[t.welcomeNote]}
              start={t.start}
              onStart={run.next}
            />
          ) : step === "cover" ? (
            cover(run)
          ) : (
            result(run)
          )
        }
      />
      <LadderRatingModal
        open={ratingOpen}
        language={language}
        onRated={() => {
          writeRoundsRatingState(withRated(readRoundsRatingState(language)), language);
          setRatingOpen(false);
        }}
        onSkip={() => {
          writeRoundsRatingState(withSkip(readRoundsRatingState(language)), language);
          setRatingOpen(false);
        }}
      />
    </>
  );
}
