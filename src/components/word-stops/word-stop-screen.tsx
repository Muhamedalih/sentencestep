"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useWordsHome } from "@/components/core-1000/use-words-home";
import type { SupportLocale } from "@/lib/i18n/locales";
import { recordWordStopAction } from "@/lib/word-stops/actions";
import { markStopDone, markStopSkipped, stopKey } from "@/lib/word-stops/local";
import { wordStopStrings } from "@/lib/word-stops/strings";

import styles from "./word-stop.module.css";

export interface StopScreenExample {
  /** With [focus] and {topic word} marks. */
  en: string;
  say: string | null;
  audioUrl: string | null;
}

export interface StopScreenQuestion {
  en: string;
  answer: string;
  wrong: string;
  say: string | null;
  why: string | null;
  audioUrl: string | null;
}

export interface StopScreenProps {
  locale: SupportLocale | null;
  topicId: string;
  n: number;
  /** The level code of the rule (A1, A2–B1, B2). */
  levelCode: string;
  afterPart: number;
  ruleId: string;
  title: string;
  idea: string;
  examples: StopScreenExample[];
  questions: StopScreenQuestion[];
  /** The part after the stop, or null when the stop is the topic's last place. */
  nextPartHref: string | null;
  /** The rule's own page opens (the learner has met it, or an admin). */
  canReadMore: boolean;
  todayISO: string;
}

/** A sentence with its marks drawn: [the part the rule is about] underlined, {a word of the topic} in green. */
function Marked({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const stack: { mark: "[" | "{"; parts: ReactNode[] }[] = [{ mark: "[", parts: out }];
  let buffer = "";
  const flush = () => {
    if (buffer) stack[stack.length - 1]!.parts.push(buffer);
    buffer = "";
  };
  for (const char of text) {
    if (char === "[" || char === "{") {
      flush();
      stack.push({ mark: char, parts: [] });
    } else if ((char === "]" || char === "}") && stack.length > 1) {
      flush();
      const done = stack.pop()!;
      const key = stack[stack.length - 1]!.parts.length;
      stack[stack.length - 1]!.parts.push(
        done.mark === "[" ? (
          <u key={key} className={styles.focus}>
            {done.parts}
          </u>
        ) : (
          <span key={key} className={styles.word}>
            {done.parts}
          </span>
        ),
      );
    } else buffer += char;
  }
  flush();
  return <>{out}</>;
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * A grammar stop of the phone's words map (permission wordStops), as in the approved mock-up
 * (reports/grammar-stops-mockup-2026-12-13.html): the rule's idea and two examples with the topic's words,
 * then three questions of two choices, then «تمّت المحطة». Every example and every answered question can be
 * heard. Skipping goes back to the map and leaves the stop open there; finishing records the rule in the
 * rule course.
 */
export function WordStopScreen(props: StopScreenProps) {
  const { locale, questions } = props;
  const s = wordStopStrings(locale);
  const rtl = locale === "ar";
  const dir = rtl ? "rtl" : "ltr";
  const router = useRouter();
  const road = useWordsHome();
  const [view, setView] = useState<"learn" | "quiz" | "done">("learn");
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<(boolean | undefined)[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const recorded = useRef(false);

  useEffect(() => () => audio.current?.pause(), []);

  const play = (url: string | null) => {
    if (!url) return;
    audio.current?.pause();
    const next = new Audio(url);
    audio.current = next;
    void next.play().catch(() => undefined);
  };

  const key = stopKey(props.topicId, props.n);
  const skip = () => {
    markStopSkipped(key);
    router.push(road);
  };
  const restart = () => {
    setView("learn");
    setAt(0);
    setAnswers([]);
    setPicked(null);
  };
  const finish = () => {
    setView("done");
    markStopDone(key);
    if (recorded.current) return;
    recorded.current = true;
    void recordWordStopAction({
      topicId: props.topicId,
      n: props.n,
      right: answers.filter(Boolean).length,
      todayISO: props.todayISO,
    }).catch(() => undefined);
  };

  const dots = [0, 1, 2, 3].map((index) => {
    if (index === 0) return view === "learn" ? "on" : "ok";
    const answer = answers[index - 1];
    if (answer === undefined) return view === "quiz" && at === index - 1 ? "on" : "";
    return answer ? "ok" : "no";
  });

  const top = (
    <div className={styles.top}>
      <Link href={road} className={styles.close} aria-label={s.close}>
        <CloseIcon />
      </Link>
      <div className={styles.dots} aria-hidden="true">
        {dots.map((state, index) => (
          <i key={index} data-state={state || undefined} />
        ))}
      </div>
      {view !== "done" ? (
        <button type="button" className={styles.skip} onClick={skip}>
          {s.skip}
        </button>
      ) : (
        <span className={styles.skip} />
      )}
    </div>
  );

  if (view === "learn") {
    return (
      <main className={styles.screen}>
        {top}
        <p className={styles.kicker} dir={dir}>
          {s.kicker} · <bdi dir="ltr">{props.levelCode}</bdi> · {s.afterPartShort(props.afterPart)}
        </p>
        <h1 className={styles.title} dir="ltr" data-rtl={rtl ? "" : undefined}>
          {props.title}
        </h1>
        <p className={styles.idea} dir={dir}>
          {props.idea}
        </p>
        <div className={styles.examples}>
          {props.examples.map((example, index) => (
            <button
              key={index}
              type="button"
              className={styles.example}
              onClick={() => play(example.audioUrl)}
              disabled={!example.audioUrl}
              aria-label={
                example.audioUrl ? `${s.listen}: ${example.en.replace(/[[\]{}]/g, "")}` : undefined
              }
            >
              <span className={styles.en} dir="ltr">
                <span className={styles.enText}>
                  <Marked text={example.en} />
                </span>
                {example.audioUrl && (
                  <span className={styles.sound}>
                    <SoundIcon />
                  </span>
                )}
              </span>
              {example.say && (
                <span className={styles.say} dir={dir}>
                  {example.say}
                </span>
              )}
            </button>
          ))}
        </div>
        <p className={styles.mine} dir={dir}>
          <i />
          {s.mine}
        </p>
        {props.canReadMore && (
          <Link
            href={`/learn/rules/${props.ruleId}?stop=${props.topicId}:${props.n}`}
            className={styles.more}
            dir={dir}
          >
            {s.more} {rtl ? "←" : "→"}
          </Link>
        )}
        <div className={styles.grow} />
        <button type="button" className={styles.big} onClick={() => setView("quiz")}>
          {s.tryQuestions}
        </button>
      </main>
    );
  }

  if (view === "quiz") {
    const question = questions[at]!;
    const answer = answers[at];
    const answered = answer !== undefined;
    // The right choice is not always on the same side.
    const options = at % 2 ? [question.wrong, question.answer] : [question.answer, question.wrong];
    const [before, after] = question.en.split("___");
    const choose = (option: string) => {
      if (answered) return;
      setPicked(option);
      setAnswers((now) => {
        const next = [...now];
        next[at] = option === question.answer;
        return next;
      });
      play(question.audioUrl);
    };
    return (
      <main className={styles.screen}>
        {top}
        <p className={styles.kicker} dir={dir}>
          <bdi dir="ltr">{props.title}</bdi> · {s.questionOf(at + 1)}
        </p>
        <p className={styles.question} dir="ltr">
          <Marked text={before ?? ""} />
          <span className={styles.gap} data-state={answered ? (answer ? "ok" : "no") : undefined}>
            {answered ? question.answer : " "}
          </span>
          <Marked text={after ?? ""} />
        </p>
        {question.say && (
          <p className={styles.questionSay} dir={dir}>
            {question.say}
          </p>
        )}
        <div className={styles.choices}>
          {options.map((option) => (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => choose(option)}
              data-state={
                answered
                  ? option === question.answer
                    ? "ok"
                    : option === picked
                      ? "no"
                      : undefined
                  : undefined
              }
            >
              {option === "—" ? s.nothing : option}
            </button>
          ))}
        </div>
        <p
          className={styles.feedback}
          dir={dir}
          data-state={answered ? (answer ? "ok" : "no") : undefined}
          aria-live="polite"
        >
          {answered && (
            <>
              {answer ? s.right : s.wrong} {question.why}
            </>
          )}
        </p>
        <div className={styles.grow} />
        <button
          type="button"
          className={styles.big}
          disabled={!answered}
          onClick={() => {
            if (at < questions.length - 1) {
              setAt(at + 1);
              setPicked(null);
            } else finish();
          }}
        >
          {at < questions.length - 1 ? s.next : s.finish}
        </button>
      </main>
    );
  }

  const right = answers.filter(Boolean).length;
  return (
    <main className={styles.screen}>
      {top}
      <div className={styles.done} dir={dir}>
        <div className={styles.doneMark}>
          <CheckIcon />
        </div>
        <h1>{s.doneTitle}</h1>
        <p className={styles.score}>
          <bdi dir="ltr">{props.title}</bdi> · {s.score(right)}
        </p>
        <p>{s.saved}</p>
        <Link
          href={`/learn/rules/${props.ruleId}?stop=${props.topicId}:${props.n}`}
          className={styles.more}
          dir={dir}
        >
          {s.more} {rtl ? "←" : "→"}
        </Link>
      </div>
      <div className={styles.grow} />
      <Link href={props.nextPartHref ?? road} className={styles.big}>
        {props.nextPartHref ? s.goOn(props.afterPart + 1) : s.backToMap}
      </Link>
      <button type="button" className={styles.ghost} onClick={restart}>
        {s.again}
      </button>
    </main>
  );
}
