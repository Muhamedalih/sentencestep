"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";
import { useReducedMotion } from "framer-motion";

import { tone } from "@/components/level-test/sounds";
import { useLocale } from "@/components/providers/locale-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import {
  Picture,
  StageFrame,
  playPicture,
  stageCss,
  useTextDir,
} from "@/components/word-acts/stage";
import { DayStairs, type StageStreak } from "@/components/word-acts/stage-finish";
import { useSpeakWord } from "@/components/words/ladder/ladder-finish-fan";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { cn } from "@/lib/utils";
import { stageFinishStrings } from "@/lib/word-acts/finish-strings";
import type { Acts } from "@/lib/word-acts/use-acts";
import type { LadderWord } from "@/lib/word-ladder/types";
import type { SquareState } from "@/lib/words-final/facts";
import type { FinalStrings } from "@/lib/words-final/strings";
import type { StopSentence } from "@/lib/words-final/types";

import css from "./final.module.css";

/** The pages of the final lesson that ask nothing: covers and results (permission wordsFinal). */

const NOTES = [523, 587, 659, 784, 880];
const ems = (word: string) => ({ "--ems": Math.max(1, word.length) * 0.6 }) as CSSProperties;

/** The learner's sound volume, 0 when sounds are off. */
export function useVolume(): number {
  const sound = useTypingSoundSettings();
  return sound.enabled ? sound.volume : 0;
}

/** A line with one number that stands out, where the sentence puts it ({n}). */
export function Counted({
  text,
  n,
  numberRef,
}: {
  text: string;
  n: number;
  numberRef?: Ref<HTMLElement>;
}) {
  const [before, after] = text.split("{n}");
  return (
    <>
      {before}
      <b ref={numberRef}>{n}</b>
      {after}
    </>
  );
}

/** A cover: what comes now, and the way into it. `later` leaves it for another time. */
export function Cover({
  icon,
  above,
  title,
  lines = [],
  fine,
  children,
  start,
  onStart,
  later = null,
}: {
  icon?: ReactNode;
  above?: string;
  title: ReactNode;
  lines?: readonly string[];
  fine?: string;
  children?: ReactNode;
  start: string;
  onStart: () => void;
  later?: { label: string; onLater: () => void } | null;
}) {
  const dir = useTextDir();
  useEnterToContinue(true, onStart, 400);
  return (
    <StageFrame bare>
      <div className={cn(css.cover, stageCss.soft)} dir={dir}>
        {icon && <span className={css.badge}>{icon}</span>}
        {above && <p>{above}</p>}
        <h2 data-long={typeof title === "string" && title.length <= 22 ? undefined : ""}>
          {title}
        </h2>
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {fine && <p data-fine="">{fine}</p>}
        {children}
      </div>
      <div className={css.ways}>
        <div className={cn(stageCss.go, later && css.two)}>
          {later && (
            <button type="button" className={stageCss.btn} data-quiet="" onClick={later.onLater}>
              <span dir="auto">{later.label}</span>
            </button>
          )}
          <button type="button" className={stageCss.btn} onClick={onStart}>
            <span dir="auto">{start}</span>
            <kbd aria-hidden="true">Enter</kbd>
          </button>
        </div>
      </div>
    </StageFrame>
  );
}

/** A result's frame: its name, its title, what stands in the middle, and the ways on. */
export function ResultPage({
  eye,
  title,
  note,
  children,
  main,
  onMain,
  quiet = null,
}: {
  eye: string;
  title?: ReactNode;
  note: string;
  children: ReactNode;
  main: string;
  onMain: () => void;
  quiet?: { label: string; onQuiet: () => void } | null;
}) {
  const dir = useTextDir();
  // A second Enter, meant for the last word, must not leave a page that has just opened.
  useEnterToContinue(true, onMain, 900);
  return (
    <StageFrame bare>
      <div className={css.page} dir={dir}>
        <p className={css.exam}>{eye}</p>
        {title && <h2>{title}</h2>}
        <p className={css.sub}>{note}</p>
        {children}
      </div>
      <div className={css.ways}>
        <div className={cn(stageCss.go, quiet && css.two)}>
          {quiet && (
            <button type="button" className={stageCss.btn} data-quiet="" onClick={quiet.onQuiet}>
              <span dir="auto">{quiet.label}</span>
            </button>
          )}
          <button type="button" className={stageCss.btn} onClick={onMain}>
            <span dir="auto">{main}</span>
            <kbd aria-hidden="true">Enter</kbd>
          </button>
        </div>
      </div>
    </StageFrame>
  );
}

/**
 * The last page of a stop: a whole sentence the learner has not seen, read alone first, then with its
 * meaning. Every coloured word carries the lesson it was learned in. What comes keeps its room from the
 * start, so the sentence never moves.
 */
export function SentencePage({
  t,
  sentence,
  stage,
  main,
  onMain,
}: {
  t: FinalStrings;
  sentence: StopSentence;
  /** The stop's stage: its own words name their lesson, older ones their stage. */
  stage: number;
  main: string;
  onMain: () => void;
}) {
  const dir = useTextDir();
  const volume = useVolume();
  const [open, setOpen] = useState(false);
  const learned = sentence.pieces.flatMap(({ lesson }) => lesson ?? []);
  const lessons = new Set(learned.map((one) => `${one.stage}:${one.n}`)).size;
  const show = () => {
    if (volume > 0) tone(NOTES[3]!, 0.3, 0.06 * volume);
    setOpen(true);
  };
  return (
    <ResultPage
      eye={t.sentence}
      note={open ? t.sentenceWords : t.sentenceAlone}
      main={open ? main : t.sentenceShow}
      onMain={open ? onMain : show}
    >
      <div className={css.mid}>
        <p className={css.whole} lang="en" dir="ltr">
          {sentence.pieces.map(({ before, text, after, lesson }, index) => (
            <span key={index}>
              <span>
                {before}
                {lesson ? <b>{text}</b> : text}
                {after}
              </span>
              {lesson && (
                <small dir={dir} lang="">
                  {lesson.stage === stage ? t.lesson(lesson.n) : t.stage(lesson.stage)}
                </small>
              )}
            </span>
          ))}
        </p>
        <div className={css.means} data-open={open ? "" : undefined} aria-live="polite">
          <p className={css.mean}>{sentence.meaning}</p>
          <p className={css.sub}>{t.sentenceProof(learned.length, lessons)}</p>
        </div>
      </div>
    </ResultPage>
  );
}

/** The learner's days in a row, once the server has said them. */
export function DayLine({ streak }: { streak: StageStreak | null }) {
  const { locale } = useLocale();
  return (
    <div className={cn(stageCss.day, css.day)} data-here={streak ? "" : undefined}>
      {streak && (
        <DayStairs streak={streak} settled label={stageFinishStrings(locale).streak(streak.days)} />
      )}
    </div>
  );
}

/** The big number that only grows: the words that stayed with the learner. */
export function KeptTotal({
  t,
  count,
  plus = 0,
  children,
}: {
  t: FinalStrings;
  count: number;
  plus?: number;
  children?: ReactNode;
}) {
  return (
    <p className={css.total}>
      <b>{count}</b>
      <span>
        {t.keptNow(count)}
        {plus > 0 && <em>{t.keptPlus(plus)}</em>}
        {children}
      </span>
    </p>
  );
}

/** Up to this many words stand five in a row, big; more stand smaller. */
const FEW = 10;

/** Words with their pictures: the ones that stayed bright, the others faded. A tap says one. */
export function WordCells({
  words,
  up,
  acts,
  first = 0,
  many = words.length > FEW,
}: {
  words: readonly LadderWord[];
  up: (id: string) => boolean;
  acts: Acts;
  /** Words shown before these on the same page: they come in one after the other. */
  first?: number;
  many?: boolean;
}) {
  const still = useReducedMotion() ?? false;
  const volume = useVolume();
  const { speak } = useSpeakWord(null);
  const box = useRef<HTMLDivElement>(null);
  const live = useRef(volume);
  live.current = volume;
  useEffect(() => {
    if (still) return;
    const timers: number[] = [];
    const cells = Array.from(box.current?.children ?? []);
    const moves = cells.map((cell, index) => {
      const at = first + index;
      if (at < NOTES.length)
        timers.push(
          window.setTimeout(
            () => live.current > 0 && tone(NOTES[at]!, 0.3, 0.05 * live.current),
            200 + at * 110,
          ),
        );
      return cell.animate(
        [
          { opacity: 0, transform: "translateY(18px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 380,
          delay: 150 + at * 110,
          easing: "cubic-bezier(.22,.8,.26,1)",
          fill: "backwards",
        },
      );
    });
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      moves.forEach((move) => move.cancel());
    };
  }, [still, first]);
  return (
    <div ref={box} className={css.cells} data-many={many ? "" : undefined} dir="ltr">
      {words.map((word) => {
        const pic = acts.pic(word.id);
        return (
          <button
            key={word.id}
            type="button"
            data-o={up(word.id) ? "up" : "rest"}
            onClick={(event) => {
              void speak(word);
              if (pic && !still) playPicture(event.currentTarget, pic);
            }}
          >
            {pic && (
              <span className={css.art}>
                <Picture pic={pic} />
              </span>
            )}
            <b lang="en" style={ems(word.word)}>
              {word.word}
            </b>
          </button>
        );
      })}
    </div>
  );
}

const STEP_MS = 380;

/** The exam's five words go up one after the other; one that was put right stands on an outlined step. */
export function ExamSteps({
  words,
  score,
  acts,
}: {
  words: readonly LadderWord[];
  score: Readonly<Record<string, boolean>>;
  acts: Acts;
}) {
  const still = useReducedMotion() ?? false;
  const volume = useVolume();
  const { speak } = useSpeakWord(null);
  const [on, setOn] = useState(still ? words.length : 0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const live = useRef({ volume, words, acts });
  live.current = { volume, words, acts };
  const count = words.length;
  useEffect(() => {
    if (still) return;
    const timers = Array.from({ length: count }, (_, index) =>
      window.setTimeout(
        () => {
          const now = live.current;
          setOn(index + 1);
          if (now.volume > 0) tone(NOTES[index % NOTES.length]!, 0.3, 0.07 * now.volume);
          const pic = now.acts.pic(now.words[index]!.id);
          if (pic) playPicture(refs.current[index] ?? null, pic);
        },
        350 + index * STEP_MS,
      ),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [count, still]);
  return (
    <div className={css.steps} style={{ "--n": count } as CSSProperties} dir="ltr">
      {words.map((word, index) => {
        const pic = acts.pic(word.id);
        return (
          <button
            key={word.id}
            type="button"
            ref={(node) => {
              refs.current[index] = node;
            }}
            style={{ "--i": index } as CSSProperties}
            data-w={score[word.id] === false ? "fixed" : "right"}
            data-on={on > index ? "" : undefined}
            onClick={() => {
              void speak(word);
              if (pic && !still) playPicture(refs.current[index] ?? null, pic);
            }}
          >
            {pic && (
              <span className={css.art}>
                <Picture pic={pic} />
              </span>
            )}
            <b lang="en" style={ems(word.word)}>
              {word.word}
            </b>
            <i />
          </button>
        );
      })}
    </div>
  );
}

/** Every word of the stage, a square each. */
export function Squares({ t, squares }: { t: FinalStrings; squares: readonly SquareState[] }) {
  const still = useReducedMotion() ?? false;
  const dir = useTextDir();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (still) return;
    const moves = Array.from(box.current?.children ?? []).map((square, index) =>
      square.animate(
        [
          { opacity: 0, transform: "scale(.4)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 260, delay: 200 + index * 11, fill: "backwards", easing: "ease-out" },
      ),
    );
    return () => moves.forEach((move) => move.cancel());
  }, [still]);
  const count = (state: SquareState) => squares.filter((one) => one === state).length;
  const rows = [
    ["in", t.squareIn],
    ["soon", t.squareSoon],
    ["new", t.squareNew],
  ] as const;
  return (
    <div className={cn(css.mid, css.board)}>
      <div ref={box} className={css.squares} dir="ltr" aria-hidden="true">
        {squares.map((state, index) => (
          <i key={index} data-s={state} />
        ))}
      </div>
      <div className={css.key} dir={dir}>
        {rows.map(
          ([state, label]) =>
            count(state) > 0 && (
              <p key={state}>
                <i data-s={state} />
                <b>{count(state)}</b> {label}
              </p>
            ),
        )}
      </div>
    </div>
  );
}
