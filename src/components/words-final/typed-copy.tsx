"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { useReducedMotion } from "framer-motion";

import { SharedInput } from "@/components/learning/shared-input";
import {
  Low,
  SayButton,
  StageFrame,
  Up,
  stageCss,
  useEms,
  useTextDir,
} from "@/components/word-acts/stage";
import { useEnterToContinue } from "@/hooks/use-enter-to-continue";
import { useTypingEngine } from "@/hooks/use-typing-engine";
import { cn } from "@/lib/utils";
import { riseFromLine } from "@/lib/word-acts/calm";
import type { LadderWord } from "@/lib/word-ladder/types";
import type { FinalStrings } from "@/lib/words-final/strings";

import css from "./final.module.css";
import { Mean } from "./typed";

/**
 * Every new word is written once while it stands there, before the exam asks for it from memory (permission
 * wordsTypedFirst). The word is typed over as a story's sentence is, with the same engine: a wrong letter is
 * never taken. Nothing here is counted. The values are the approved mock-up's own
 * (reports/words-typed-first-2027-01-02.html).
 */

/** The finished word is seen in green before the next one comes. */
const DONE_MS = 900;
/** How long the right letter stays marked after a wrong key. */
const WRONG_MS = 620;
/** Between one letter turning green and the next. */
const LETTER_MS = 30;

export function TypedCopy({
  t,
  sayLabel,
  word,
  at,
  of,
  inputRef,
  onSay,
  onWrong,
  onRight,
  onNext,
}: {
  t: FinalStrings;
  sayLabel: string;
  word: LadderWord;
  /** Which of the lesson's words this is, from 0, and how many there are. */
  at: number;
  of: number;
  inputRef: RefObject<HTMLInputElement | null>;
  onSay: () => void;
  onWrong: () => void;
  onRight: () => void;
  onNext: () => void;
}) {
  const dir = useTextDir();
  const still = useReducedMotion() ?? false;
  const wordRef = useRef<HTMLSpanElement>(null);
  const ems = useEms(wordRef, word.word);

  const focus = useCallback(() => {
    const input = inputRef.current;
    // Android raises its keyboard only for a focus that really moves, and the one input of the lesson may
    // still hold it from the words before. An open keyboard stays as it is from one word to the next.
    if (
      input &&
      document.activeElement === input &&
      /Android/i.test(navigator.userAgent) &&
      !document.documentElement.hasAttribute("data-keyboard")
    )
      input.blur();
    input?.focus({ preventScroll: true });
  }, [inputRef]);
  useEffect(focus, [focus]);
  const engine = useTypingEngine({
    target: word.word,
    resetKey: word.id,
    onErrorChar: onWrong,
    onComplete: onNext,
    completeDelayMs: DONE_MS,
    errorDelayMs: WRONG_MS,
    inputRef,
    autoFocus: false,
  });
  const done = engine.isComplete;
  const right = useRef(onRight);
  right.current = onRight;
  useEffect(() => {
    if (done) right.current();
  }, [done]);

  useLayoutEffect(() => {
    if (wordRef.current && !still) riseFromLine(wordRef.current);
  }, [still]);

  return (
    <StageFrame eye={t.eyeCopy}>
      <div className={css.eyeSlots}>
        <div className={cn(css.slots, css.copySlots)} dir="ltr" aria-hidden="true">
          {Array.from({ length: of }, (_, index) => (
            <i
              key={index}
              data-s={
                index < at || (index === at && done) ? "done" : index === at ? "now" : undefined
              }
            />
          ))}
        </div>
      </div>
      <Up>
        <div className={cn(stageCss.cast, stageCss.typing, css.typing)} dir="ltr" onClick={focus}>
          <SayButton label={sayLabel} onSay={onSay} big="over" />
          <div className={cn(stageCss.word, css.typed)}>
            <span
              ref={wordRef}
              className={cn(stageCss.act, css.copy)}
              // The size the word has in the exam.
              style={{ "--ems": ems + 0.12 } as CSSProperties}
              data-done={done ? "" : undefined}
              lang="en"
              aria-label={word.word}
            >
              {Array.from(word.word).map((letter, index) => {
                const state = engine.letterStates[index];
                return (
                  <i
                    key={index}
                    aria-hidden="true"
                    data-s={state === "correct" || state === "error" ? state : undefined}
                    style={done ? { transitionDelay: `${index * LETTER_MS}ms` } : undefined}
                  >
                    {state === "current" && <span className={css.copyCaret} />}
                    {letter}
                  </i>
                );
              })}
            </span>
          </div>
        </div>
      </Up>
      <SharedInput
        inputRef={engine.inputRef}
        value={engine.typed}
        onChange={engine.handleChange}
        onPaste={engine.handlePaste}
        dir="ltr"
        aria-label={t.eyeCopy}
      />
      <Low>
        <div className={css.under} dir={dir}>
          <Mean word={word} />
          {at === 0 && <p className={css.sub}>{t.copyHint(of)}</p>}
        </div>
      </Low>
    </StageFrame>
  );
}

/** The words stand there, and go one after the other. */
const STAND_MS = 1000;
const EACH_MS = 190;
const GO_MS = 520;
const AFTER_MS = 420;

/** The words that were just written disappear; then `children`, the exam's cover. Enter or a tap is enough. */
export function WordsGo({
  t,
  words,
  children,
}: {
  t: FinalStrings;
  words: readonly LadderWord[];
  children: ReactNode;
}) {
  const still = useReducedMotion() ?? false;
  const box = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const over = gone || still;
  const count = words.length;
  useEnterToContinue(!over, () => setGone(true), 400);
  useEffect(() => {
    // The writing is over: the phone's keyboard closes, and «start» opens it again for the exam.
    const active = document.activeElement;
    if (active instanceof HTMLElement) active.blur();
  }, []);
  useEffect(() => {
    if (over) return;
    const moves = Array.from(box.current?.querySelectorAll("b") ?? []).map((word, index) =>
      word.animate(
        [
          { opacity: 1, filter: "blur(0)", transform: "none" },
          { opacity: 0, filter: "blur(.14em)", transform: "translateY(-.12em)" },
        ],
        { duration: GO_MS, delay: STAND_MS + index * EACH_MS, easing: "ease-in", fill: "both" },
      ),
    );
    const timer = window.setTimeout(
      () => setGone(true),
      STAND_MS + (count - 1) * EACH_MS + GO_MS + AFTER_MS,
    );
    return () => {
      window.clearTimeout(timer);
      moves.forEach((move) => move.cancel());
    };
  }, [over, count]);
  if (over) return children;
  return (
    <StageFrame bare eye={t.copiedAll(count)}>
      <div
        ref={box}
        className={cn(css.leaving, stageCss.soft)}
        dir="ltr"
        lang="en"
        onClick={() => setGone(true)}
      >
        {words.map((word) => (
          <span key={word.id}>
            <b>{word.word}</b>
          </span>
        ))}
      </div>
    </StageFrame>
  );
}
