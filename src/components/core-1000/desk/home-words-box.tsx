"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import { say } from "@/components/core-1000/core-sheet";
import { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { useCoreProgress } from "@/components/core-1000/use-core-progress";
import { DESK_HREF } from "@/components/core-1000/use-words-home";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { MapIcon } from "@/components/home-maps/icons";
import { useAccountCoreFree } from "@/components/providers/auth-user-provider";
import { loadHomeWordsAction } from "@/lib/core-1000/desk-actions";
import type { HomeQuestion, HomeWords } from "@/lib/core-1000/desk-day";
import { type DeskStrings } from "@/lib/core-1000/desk-strings";
import { knownCoreWords, setHref, type CoreSet } from "@/lib/core-1000/model";
import { learnedOnRoad, placeNow } from "@/lib/core-1000/one-road";
import { recordBankWordAction } from "@/lib/word-bank/actions";
import type { WordGroupSummary } from "@/types/word-lists";

import { Emblem } from "./emblem";
import { ArrowIcon, PlayIcon, SoundIcon } from "./icons";
import { useDeskStrings } from "../use-road-strings";
import styles from "./desk.module.css";

/** How long an answer stays on screen: a miss long enough to read the right meaning. */
const RIGHT_MS = 420;
const WRONG_MS = 1300;
const LEAVE_MS = 240;

/**
 * The words box of the laptop's Home (permission wordsDesk), after reports/site-visual-v4-2026-12-23.html:
 * the day's five words to review are asked in the box itself, one tap each, and then it shows the next five
 * words of the road with a button straight into them.
 */
export function HomeWordsBox({
  groups,
  isPremiumUser,
}: {
  groups: readonly WordGroupSummary[];
  isPremiumUser: boolean;
}) {
  const s = useDeskStrings();
  const { isLoaded, known, completed } = useCoreProgress({ fromSession: true });
  const road = useWordsRoad();
  const learned = useMemo(
    () => learnedOnRoad(completed, knownCoreWords(completed, 0, road), groups, road),
    [completed, groups, road],
  );
  // Undefined until the server answers; null when this learner has no review.
  const [day, setDay] = useState<HomeWords | null | undefined>(undefined);
  const [at, setAt] = useState(0);
  useEffect(() => {
    let live = true;
    void loadHomeWordsAction()
      .catch(() => null)
      .then((found) => live && setDay(found));
    return () => {
      live = false;
    };
  }, []);

  if (!isLoaded || day === undefined)
    return <section className={styles.box} aria-label={s.title} aria-busy="true" />;
  const question = day?.questions[at] ?? null;
  return (
    <section className={styles.box} aria-label={s.title}>
      {question && day ? (
        <>
          <div className={styles.bHead}>
            <b dir="auto">{s.boxAsk}</b>
            <OpenRoad learned={learned} s={s} />
          </div>
          <Question
            question={question}
            todayISO={day.todayISO}
            onNext={() => setAt((was) => was + 1)}
            s={s}
          />
          <div
            className={styles.dots}
            role="img"
            aria-label={s.boxProgress(day.done + at, day.done + day.questions.length)}
          >
            {Array.from({ length: day.done + day.questions.length }, (_, index) => (
              <i key={index} data-on={index < day.done + at ? "" : undefined} />
            ))}
          </div>
        </>
      ) : (
        <Next
          mine={placeNow(known, road)}
          kept={day ? day.done + day.questions.length : 0}
          learned={learned}
          isPremiumUser={isPremiumUser}
          s={s}
        />
      )}
    </section>
  );
}

function OpenRoad({ learned, s }: { learned: number; s: DeskStrings }) {
  return (
    <Link href={DESK_HREF} prefetch={false} className={styles.openRoad}>
      <span dir="auto">
        {learned > 0 ? `${s.boxCount(learned)} · ` : ""}
        {s.boxOpen}
      </span>
      <ArrowIcon size={15} />
    </Link>
  );
}

function Question({
  question,
  todayISO,
  onNext,
  s,
}: {
  question: HomeQuestion;
  todayISO: string;
  onNext: () => void;
  s: DeskStrings;
}) {
  const { note } = useAttemptLog("review");
  const [picked, setPicked] = useState<{ id: string; option: string } | null>(null);
  const [gone, setGone] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);
  // An answer belongs to its own question: the next one starts clean.
  const answer = picked?.id === question.id ? picked.option : null;
  const right = answer === question.term;

  const pick = (option: string) => {
    if (answer !== null) return;
    const ok = option === question.term;
    setPicked({ id: question.id, option });
    note(ok, question.id, "meaning");
    // Only the meaning is asked here, not the spelling, so a right answer counts as a helped one.
    void recordBankWordAction({
      word: question.word,
      outcome: ok ? "assisted" : "missed",
      todayISO,
      source: "lesson",
      lessonId: `wordlist:${question.topicId}`,
      lessonTitle: question.topicTitle,
      ar: question.term || undefined,
      homeSentence: question.sentence,
    }).catch(() => undefined);
    const wait = ok ? RIGHT_MS : WRONG_MS;
    timers.current.push(
      window.setTimeout(() => setGone(question.id), wait),
      window.setTimeout(onNext, wait + LEAVE_MS),
    );
  };

  return (
    <div className={styles.ask}>
      <div className={styles.stack}>
        <i />
        <i />
        <div
          key={question.id}
          className={styles.card}
          data-gone={gone === question.id ? "" : undefined}
          dir="ltr"
        >
          <b data-long={question.word.length > 11 ? "" : undefined}>{question.word}</b>
          {question.audioUrl && (
            <button
              type="button"
              aria-label={s.listen(question.word)}
              onClick={() => say(question.audioUrl)}
            >
              <SoundIcon size={21} />
            </button>
          )}
        </div>
      </div>
      <div className={styles.answers}>
        {question.options.map((option, index) => (
          <button
            key={index}
            type="button"
            dir="auto"
            aria-disabled={answer !== null}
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
      <span className="sr-only" role="status">
        {answer === null ? "" : right ? s.boxRight : s.boxWrong(question.term)}
      </span>
    </div>
  );
}

/** After the review: the next five words of the road, on a piece of it. */
function Next({
  mine,
  kept,
  learned,
  isPremiumUser,
  s,
}: {
  mine: CoreSet | null;
  kept: number;
  learned: number;
  isPremiumUser: boolean;
  s: DeskStrings;
}) {
  const accountFree = useAccountCoreFree();
  const wordsRoad = useWordsRoad();
  if (!mine)
    return (
      <>
        <div className={styles.bHead}>
          <b dir="auto">{s.allDone}</b>
        </div>
        <div className={styles.next}>
          <p dir="auto">{s.allDoneNote}</p>
        </div>
        <div className={styles.bFoot}>
          <Link href={DESK_HREF} prefetch={false} className={styles.bGo}>
            <span dir="auto">{s.boxOpen}</span>
          </Link>
        </div>
      </>
    );
  const part = wordsRoad.stages[mine.stage - 1]!.parts[mine.part - 1]!;
  const premium = !wordsRoad.stages[mine.stage - 1]!.free && !isPremiumUser;
  const free = premium && accountFree === mine.stage && mine.part === 1 && mine.n === 1;
  const locked = premium && !free;
  const fresh = learned === 0 && mine.stage === 1 && mine.part === 1 && mine.n === 1;
  return (
    <>
      <div className={styles.bHead}>
        <b dir="auto">{kept > 0 ? s.boxKept(kept) : fresh ? s.boxNew : s.boxNext}</b>
      </div>
      <div className={styles.next}>
        <h3 dir="ltr">{part.title}</h3>
        <p>
          <span dir="auto">{fresh ? s.boxNewSub : s.boxSub(mine.stage, mine.words.length)}</span>
        </p>
      </div>
      <div className={styles.bFoot}>
        <Link
          href={locked ? DESK_HREF : setHref(mine)}
          prefetch={false}
          className={styles.bGo}
          dir="ltr"
        >
          {!locked && <PlayIcon />}
          <span dir="auto">
            {locked ? s.boxOpen : fresh ? s.boxFirst : free ? s.goFree : s.bubbleStart}
          </span>
        </Link>
        {!locked && <OpenRoad learned={learned} s={s} />}
      </div>
      <div className={styles.slice} aria-hidden="true">
        <svg viewBox="0 0 276 212" preserveAspectRatio="none">
          <Emblem stage={mine.stage} part={mine.part} transform="translate(40 -4) scale(.5)" />
          <path
            className={styles.track}
            style={{ strokeWidth: 16 }}
            d="M-20 170C20 170 30 166 58 166S150 172 146 166 220 160 300 172"
          />
          {mine.n > 1 && (
            <path
              className={styles.lit}
              data-s="done"
              style={{ strokeWidth: 9 }}
              d="M-20 170C20 170 30 166 58 166S110 170 140 167"
            />
          )}
        </svg>
        {mine.n > 1 && (
          <span className={styles.node} data-s="done" style={{ left: 46, top: 167 }}>
            <MapIcon name="check" size={30} />
          </span>
        )}
        <span className={styles.node} data-s="now" style={{ left: 140, top: 163, fontSize: 32 }}>
          {mine.n}
        </span>
        <span className={styles.node} style={{ left: 232, top: 166 }}>
          {mine.n < 5 ? mine.n + 1 : 1}
        </span>
      </div>
    </>
  );
}
