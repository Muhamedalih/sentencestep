"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { say } from "@/components/core-1000/core-sheet";
import { Emblem } from "@/components/core-1000/desk/emblem";
import { PlayIcon } from "@/components/core-1000/desk/icons";
import { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { useCoreProgress } from "@/components/core-1000/use-core-progress";
import { DESK_HREF } from "@/components/core-1000/use-words-home";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useAccountCoreFree, useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { readStageDrawings } from "@/components/words/word-cover-scenes-stages";
import { createDayMemory } from "@/lib/core-1000/day-memory";
import type { HomeQuestion, HomeWords } from "@/lib/core-1000/desk-day";
import {
  CORE_SET_SIZE,
  isSetFree,
  knownCoreWords,
  partOn,
  setHref,
  type CoreSet,
} from "@/lib/core-1000/model";
import { germanRoadStrings } from "@/lib/core-1000/german-strings";
import { learnedOnRoad, placeNow } from "@/lib/core-1000/one-road";
import { saysWhatIsLeft } from "@/lib/phone-visual/head-start";
import { phoneVisualStrings, type PhoneVisualStrings } from "@/lib/phone-visual/strings";
import { todayLocalISODate } from "@/lib/progress/streak";
import { quietCall } from "@/lib/quiet-calls/quiet-call";
import type { WordGroupSummary } from "@/types/word-lists";

import { PvIcon } from "../icons";
import { PvLink } from "../pv-link";
import { pv } from "../ui";
import phoneStyles from "./home.module.css";
import wideStyles from "./home-wide.module.css";

/** The box as this tab last read it, without the words answered since: Home opened again shows it at once. */
const memory = createDayMemory<HomeWords>();

/** How long a right answer stays before the next card; a wrong one stays until the learner says so. */
const RIGHT_MS = 560;
const WRONG_MS = 420;
const LEAVE_MS = 200;

/** The word inside its sentence, marked; the sentence alone when it stands there in another form. */
function Marked({ sentence, word }: { sentence: string; word: string }) {
  const at = sentence.toLowerCase().search(new RegExp(`\\b${word.toLowerCase()}`));
  if (at < 0) return <>{sentence}</>;
  const end = at + (sentence.slice(at).match(/^[\p{L}'-]+/u)?.[0].length ?? word.length);
  return (
    <>
      {sentence.slice(0, at)}
      <mark>{sentence.slice(at, end)}</mark>
      {sentence.slice(end)}
    </>
  );
}

/**
 * The words box of the phone's Home (permission phoneVisual): the words due for review are asked right
 * there. A right answer brings the next card; after a wrong one the right meaning and a sentence stay
 * until the learner taps. Then it shows the next five words of the road, quietly until the day's own
 * tasks are done (`lead`). Answers are saved as in the laptop's box (HomeWordsBox).
 */
export function PhoneWordsBox({
  groups,
  isPremiumUser,
  lead,
  wide = false,
  onReady,
}: {
  groups: readonly WordGroupSummary[];
  isPremiumUser: boolean;
  /** The day's tasks are done: this box's button is the page's bright one. */
  lead: boolean;
  /** The laptop's box (permission laptopVisual): the card beside its answers, across the page. */
  wide?: boolean;
  /** Called once this box has a step of its own waiting (nothing left to review, no new words yet today). */
  onReady: () => void;
}) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).box;
  const styles = wide ? wideStyles : phoneStyles;
  const { isLoaded, known, completed } = useCoreProgress({ fromSession: true });
  const road = useWordsRoad();
  const learned = useMemo(
    () => learnedOnRoad(completed, knownCoreWords(completed, 0, road), groups, road),
    [completed, groups, road],
  );
  // Undefined until the server answers; null when this learner has no review.
  const [day, setDay] = useState<HomeWords | null | undefined>(undefined);
  const [at, setAt] = useState(0);
  const userId = useAuthUserId();
  // Once a word was answered here, the read behind the box no longer changes it under the learner's finger.
  const answered = useRef(false);
  // The review asks English words only: the German box goes straight to the road's next words.
  const german = Boolean(road.german);
  useLayoutEffect(() => {
    if (german) setDay(null);
    else if (userId) setDay(memory.read(userId, todayLocalISODate()));
  }, [userId, german]);
  useEffect(() => {
    if (german) return;
    let live = true;
    void quietCall("homeWords")
      .then((found) => {
        if (answered.current) return;
        if (userId) memory.keep(userId, todayLocalISODate(), found);
        if (live) setDay(found);
      })
      // Nothing came back: what is already drawn stays, else the box shows the road alone.
      .catch(() => live && setDay((was) => was ?? null));
    return () => {
      live = false;
    };
  }, [userId, german]);
  const onAnswer = () => {
    answered.current = true;
    if (userId && day)
      memory.keep(userId, todayLocalISODate(), {
        ...day,
        done: day.done + at + 1,
        questions: day.questions.slice(at + 1),
      });
  };

  // Permission headStart: these words were learned before, so the bar does not start empty.
  const begun = useFeatures().rollouts.headStart;
  const question = day?.questions[at] ?? null;
  const mine = placeNow(known, road);
  // The next words come in together with their part's drawing, which may be in a file of its own.
  const [drawn, setDrawn] = useState(false);
  const stage = isLoaded ? (mine?.stage ?? 1) : null;
  useLayoutEffect(() => {
    if (stage === null) return;
    const reading = readStageDrawings(stage);
    if (!reading) return setDrawn(true);
    let live = true;
    void reading.then(() => live && setDrawn(true));
    return () => {
      live = false;
    };
  }, [stage]);
  const loaded = isLoaded && day !== undefined && (question !== null || drawn);
  // Today's five new words are learned: the box only shows the way, and is not the page's next thing.
  const learnedToday = (day?.met ?? 0) >= CORE_SET_SIZE;
  const waiting = loaded && !question && mine !== null && !learnedToday;
  useEffect(() => {
    if (waiting) onReady();
  }, [waiting, onReady]);

  if (!loaded) return <section className={styles.box} aria-label={s.label} aria-busy="true" />;
  return (
    <section className={styles.box} aria-label={s.label}>
      {question && day ? (
        <>
          <Head
            title={s.ask}
            learned={learned}
            left={
              begun && saysWhatIsLeft(day.done + at, day.done + day.questions.length)
                ? day.questions.length - at
                : 0
            }
            s={s}
            styles={styles}
          />
          <Question
            key={question.id}
            question={question}
            todayISO={day.todayISO}
            onAnswer={onAnswer}
            onNext={() => setAt((was) => was + 1)}
            s={s}
            styles={styles}
          />
          <div
            className={styles.dots}
            data-begun={begun ? "" : undefined}
            role="img"
            aria-label={s.progress(day.done + at, day.done + day.questions.length)}
          >
            {Array.from({ length: day.done + day.questions.length }, (_, index) => (
              <i key={index} data-on={index < day.done + at ? "" : undefined} />
            ))}
          </div>
        </>
      ) : (
        <Next
          mine={mine}
          kept={day && !learnedToday ? day.done + day.questions.length : 0}
          learned={learned}
          isPremiumUser={isPremiumUser}
          lead={lead && waiting}
          onlyRoad={learnedToday}
          s={s}
          styles={styles}
        />
      )}
    </section>
  );
}

type Styles = typeof phoneStyles;

function Head({
  title,
  learned,
  left = 0,
  s,
  styles,
}: {
  title: string;
  learned: number;
  /** The last words of the day's review: their number stands where the way to the road does. */
  left?: number;
  s: PhoneVisualStrings["box"];
  styles: Styles;
}) {
  return (
    <div className={styles.head}>
      <b dir="auto">{title}</b>
      {left > 0 ? (
        <span className={styles.left} dir="auto">
          {s.left(left)}
        </span>
      ) : (
        <PvLink href={DESK_HREF}>
          <span dir="auto">{s.count(learned)}</span>
          <PvIcon name="right" size={16} width={2.4} />
        </PvLink>
      )}
    </div>
  );
}

function Question({
  question,
  todayISO,
  onAnswer,
  onNext,
  s,
  styles,
}: {
  question: HomeQuestion;
  todayISO: string;
  onAnswer: () => void;
  onNext: () => void;
  s: PhoneVisualStrings["box"];
  styles: Styles;
}) {
  const { note } = useAttemptLog("review");
  const [answer, setAnswer] = useState<string | null>(null);
  /** After a wrong answer: the word with its sentence, and «Got it». */
  const [shown, setShown] = useState(false);
  const [gone, setGone] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);
  const right = answer === question.term;

  const leave = () => {
    if (gone) return;
    setGone(true);
    timers.current.push(window.setTimeout(onNext, LEAVE_MS));
  };
  const pick = (option: string) => {
    if (answer !== null) return;
    const ok = option === question.term;
    setAnswer(option);
    onAnswer();
    note(ok, question.id, "meaning");
    // Only the meaning is asked here, not the spelling, so a right answer counts as a helped one.
    void quietCall("bankWord", {
      word: question.word,
      outcome: ok ? "assisted" : "missed",
      todayISO,
      source: "lesson",
      lessonId: `wordlist:${question.topicId}`,
      lessonTitle: question.topicTitle,
      ar: question.term || undefined,
      homeSentence: question.sentence,
    }).catch(() => undefined);
    timers.current.push(
      window.setTimeout(ok ? leave : () => setShown(true), ok ? RIGHT_MS : WRONG_MS),
    );
  };

  return (
    <>
      <div
        className={styles.card}
        data-gone={gone ? "" : undefined}
        data-sentence={shown ? "" : undefined}
        dir="ltr"
      >
        <div>
          <b data-long={question.word.length > 11 ? "" : undefined}>{question.word}</b>
          {shown && question.sentence && (
            <p>
              <Marked sentence={question.sentence} word={question.word} />
            </p>
          )}
        </div>
        {question.audioUrl && (
          <button
            type="button"
            aria-label={s.listen(question.word)}
            onClick={() => say(question.audioUrl)}
          >
            <PvIcon name="sound" size={21} width={1.9} />
          </button>
        )}
      </div>
      {shown ? (
        <div className={styles.answers} data-two="">
          <span data-r="right" data-long={question.term.length > 12 ? "" : undefined}>
            <PvIcon name="tick" size={18} width={3.2} />
            <bdi>{question.term}</bdi>
          </span>
          <button type="button" onClick={leave}>
            <span dir="auto">{s.gotIt}</span>
          </button>
        </div>
      ) : (
        <div className={styles.answers}>
          {question.options.map((option, index) => (
            <button
              key={index}
              type="button"
              dir="auto"
              aria-disabled={answer !== null}
              data-long={option.length > 10 ? "" : undefined}
              data-r={
                answer === null
                  ? undefined
                  : option === question.term
                    ? "right"
                    : option === answer
                      ? "wrong"
                      : undefined
              }
              onClick={() => pick(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      <span className="sr-only" role="status">
        {answer === null ? "" : right ? s.right : s.wrong(question.term)}
      </span>
    </>
  );
}

/** After the review: the next five words of the road, with their part's drawing. */
function Next({
  mine,
  kept,
  learned,
  isPremiumUser,
  lead,
  onlyRoad,
  s,
  styles,
}: {
  mine: CoreSet | null;
  kept: number;
  learned: number;
  isPremiumUser: boolean;
  lead: boolean;
  /** The day's new words are learned: the button opens the road instead of five more. */
  onlyRoad: boolean;
  s: PhoneVisualStrings["box"];
  styles: Styles;
}) {
  const { locale } = useLocale();
  const accountFree = useAccountCoreFree();
  const road = useWordsRoad();
  const quiet = lead ? undefined : "";
  if (!mine)
    return (
      <>
        <Head title={s.allDone} learned={learned} s={s} styles={styles} />
        <div className={styles.next} data-alone="">
          <p className={pv.ar}>
            {road.german ? germanRoadStrings(locale).topicsLeft : s.allDoneNote}
          </p>
        </div>
        <PvLink
          href={DESK_HREF}
          className={`${pv.btn} ${styles.go}`}
          data-wide=""
          data-quiet={quiet}
        >
          <span dir="auto">{s.open}</span>
        </PvLink>
      </>
    );
  const part = partOn(road, mine);
  const premium = !isSetFree(road, mine) && !isPremiumUser;
  const free =
    !road.german && premium && accountFree === mine.stage && mine.part === 1 && mine.n === 1;
  const locked = premium && !free;
  const toRoad = locked || onlyRoad;
  const fresh = learned === 0 && mine.stage === 1 && mine.part === 1 && mine.n === 1;
  return (
    <>
      <Head
        title={kept > 0 ? s.kept(kept) : fresh ? s.first : s.next}
        learned={learned}
        s={s}
        styles={styles}
      />
      <div className={styles.next}>
        <div>
          <h3 dir="ltr">{part.title}</h3>
          <p className={pv.ar}>{s.sub(locale === "ar" ? part.titleAr : "", mine.words.length)}</p>
        </div>
        <svg viewBox="32 -10 336 336" aria-hidden="true">
          <Emblem stage={mine.stage} part={mine.part} transform="" />
        </svg>
      </div>
      <PvLink
        href={toRoad ? DESK_HREF : setHref(mine)}
        className={`${pv.btn} ${styles.go}`}
        data-wide=""
        data-quiet={quiet}
      >
        {!toRoad && <PlayIcon />}
        <span dir="auto">{toRoad ? s.open : fresh ? s.goFirst : free ? s.goFree : s.goNew}</span>
      </PvLink>
    </>
  );
}
