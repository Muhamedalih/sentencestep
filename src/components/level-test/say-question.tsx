"use client";

import { useEffect, useRef } from "react";

import { useSpeechCheck } from "@/components/video-dictation/use-speech-check";
import type { Question } from "@/lib/level-test/run";
import { TEST } from "@/lib/level-test/texts";

import { Line } from "./bits";
import type { TestSounds } from "./use-test-sounds";
import styles from "./level-test.module.css";

const BARS = 13;
/** How long the marked sentence stays before the result. */
const SHOW_MS = 2300;
const MAX_SECONDS = 12;

/**
 * One sentence read aloud, with the microphone check of the video lessons: the words said right turn
 * green. The only question that can be passed over; it never moves the learner's stage.
 */
export function SayQuestion({
  question,
  sounds,
  onAnswer,
}: {
  question: Extract<Question, { kind: "say" }>;
  sounds: TestSounds;
  onAnswer: (known: number | null, words: number) => void;
}) {
  const { state, level, result, start, stop } = useSpeechCheck();
  const words = question.sentence.split(" ");
  const answer = useRef(onAnswer);
  answer.current = onAnswer;
  const chime = useRef(sounds);
  chime.current = sounds;
  const marks = state === "result" ? result?.marks : undefined;
  const known = marks?.filter((mark) => mark === "ok" || mark === "close").length ?? 0;
  const over = state === "result";

  useEffect(() => {
    if (!over) return;
    if (known > 0) chime.current.right();
    const timer = window.setTimeout(() => answer.current(known, words.length), SHOW_MS);
    return () => window.clearTimeout(timer);
  }, [over, known, words.length]);

  const listening = state === "recording";
  const busy = state === "starting" || state === "checking";
  const note =
    state === "denied"
      ? TEST.sayDenied
      : state === "unsupported"
        ? TEST.sayUnsupported
        : state === "failed"
          ? TEST.sayFailed
          : over
            ? TEST.sayResult(known, words.length)
            : "";

  return (
    <>
      <div className={styles.middle} style={{ gap: 22 }}>
        <p className={`${styles.sentence} ${styles.said}`}>
          {words.map((word, i) => (
            <span key={i} data-s={!marks ? undefined : marks[i] === "missed" ? "no" : "ok"}>
              {word}
            </span>
          ))}
        </p>
        <div className={styles.wave} aria-hidden="true">
          {Array.from({ length: BARS }, (_, i) => {
            // The middle moves most, and neighbours not alike.
            const shape = 1 - Math.abs(i - (BARS - 1) / 2) / BARS - (i % 3) * 0.12;
            return (
              <i key={i} style={{ height: listening ? 8 + Math.min(1, level) * 34 * shape : 8 }} />
            );
          })}
        </div>
        <button
          type="button"
          className={styles.round}
          data-on={listening ? "" : undefined}
          aria-label={TEST.sayMic}
          disabled={busy || over}
          onClick={() => (listening ? stop() : void start(question.sentence, MAX_SECONDS))}
        >
          <Line name="mic" size={44} />
        </button>
        <p className={styles.ask}>
          {over
            ? "\u00a0"
            : listening
              ? TEST.sayListening
              : state === "checking"
                ? TEST.sayChecking
                : TEST.sayAsk}
        </p>
      </div>
      <div className={styles.note} aria-live="polite">
        {note}
      </div>
      <button
        type="button"
        className={styles.quiet}
        data-hidden={over ? "" : undefined}
        disabled={over}
        onClick={() => onAnswer(null, words.length)}
      >
        {TEST.saySkip}
      </button>
    </>
  );
}
