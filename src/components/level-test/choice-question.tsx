"use client";

import { useEffect, useRef, useState } from "react";

import type { Outcome } from "@/lib/level-test/engine";
import type { Question } from "@/lib/level-test/run";
import { TEST } from "@/lib/level-test/texts";

import { Line } from "./bits";
import { useKeys } from "./use-keys";
import type { TestSounds } from "./use-test-sounds";
import styles from "./level-test.module.css";

/** How long an answer stays: a miss, or a rule to read, stays longer. */
const RIGHT_MS = 650;
const READ_MS = 1300;
const MISS_MS = 2300;

export type ChoiceQuestionData = Extract<
  Question,
  { kind: "meaning" | "listen" | "fill" | "grammar" }
>;

/**
 * A question with three choices: a word's meaning, a word only heard, a sentence to complete or a rule.
 * The answer is shown at once (the picked one green or red, the right one green, and why). Keys 1 to 3
 * pick, 4 is «I don't know it», Space hears the word again.
 */
export function ChoiceQuestion({
  question,
  say,
  sounds,
  onAnswer,
}: {
  question: ChoiceQuestionData;
  say: (text: string) => void;
  sounds: TestSounds;
  onAnswer: (outcome: Outcome) => void;
}) {
  /** Undefined: not answered yet; null: «I don't know it». */
  const [picked, setPicked] = useState<string | null | undefined>(undefined);
  const [ringing, setRinging] = useState(false);
  const over = picked !== undefined;
  const right = picked === question.right;
  const spoken = question.kind === "meaning" || question.kind === "listen" ? question.word : null;
  const answer = useRef(onAnswer);
  answer.current = onAnswer;

  useEffect(() => {
    if (!spoken) return;
    const timer = window.setTimeout(() => say(spoken), question.kind === "listen" ? 350 : 60);
    return () => window.clearTimeout(timer);
  }, [spoken, say, question.kind]);

  useEffect(() => {
    if (question.kind !== "listen" || over) return;
    // The rings go with the word: about as long as it takes to say.
    const start = window.setTimeout(() => setRinging(true), 350);
    const stop = window.setTimeout(() => setRinging(false), 1550);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(stop);
    };
  }, [question.kind, over]);

  useEffect(() => {
    if (picked === undefined) return;
    const good = picked === question.right;
    const reads = question.kind === "grammar" || question.kind === "listen";
    const timer = window.setTimeout(
      () => answer.current(good ? "right" : picked === null ? "idk" : "wrong"),
      good ? (reads ? READ_MS : RIGHT_MS) : MISS_MS,
    );
    return () => window.clearTimeout(timer);
  }, [picked, question]);

  function pick(choice: string | null) {
    if (over) return;
    setPicked(choice);
    if (choice === question.right) sounds.right();
    else if (choice !== null) sounds.wrong();
  }
  function hear() {
    if (!spoken) return;
    say(spoken);
    setRinging(true);
    window.setTimeout(() => setRinging(false), 1200);
  }

  useKeys(({ digit, code }) => {
    if (digit >= 1 && digit <= 3) {
      const choice = question.choices[digit - 1];
      if (choice) pick(choice);
      return true;
    }
    if (digit === 4) {
      pick(null);
      return true;
    }
    if (code === "Space" && spoken) {
      hear();
      return true;
    }
    return false;
  });

  const english = question.kind === "fill" || question.kind === "grammar";
  const sentence = english ? question.sentence.split("___") : null;

  return (
    <>
      <div className={styles.middle}>
        {question.kind === "meaning" && (
          <>
            <h2 className={styles.word}>{question.word}</h2>
            <p className={styles.ask}>{TEST.meaningAsk}</p>
          </>
        )}
        {question.kind === "listen" && (
          <>
            <button
              type="button"
              className={styles.round}
              data-on={ringing ? "" : undefined}
              aria-label={TEST.hear}
              onClick={hear}
            >
              <Line name="speaker" size={46} />
            </button>
            <p className={styles.ask} style={{ marginTop: 22 }}>
              {TEST.listenAsk}
            </p>
          </>
        )}
        {sentence && (
          <>
            <p className={styles.sentence}>
              {sentence[0]}
              <span className={styles.gap} data-s={over ? (right ? "ok" : "no") : undefined}>
                {over ? question.right : "\u00a0"}
              </span>
              {sentence[1]}
            </p>
            <p className={styles.ask}>
              {question.kind === "grammar" ? question.meaning : TEST.fillAsk}
            </p>
          </>
        )}
      </div>
      <div className={styles.choices} data-ltr={english ? "" : undefined}>
        {question.choices.map((choice, i) => (
          <button
            key={choice}
            type="button"
            className={styles.choice}
            disabled={over}
            data-s={
              !over
                ? undefined
                : choice === question.right
                  ? "ok"
                  : choice === picked
                    ? "no"
                    : "dim"
            }
            onClick={() => pick(choice)}
          >
            <span dir={english ? "ltr" : undefined}>{choice}</span>
            <kbd>{i + 1}</kbd>
          </button>
        ))}
      </div>
      <div className={styles.note} aria-live="polite">
        {over && question.kind === "grammar" && question.why}
        {over && question.kind === "listen" && right && (
          <b className={styles.en}>{question.word}</b>
        )}
        {over && !right && question.kind !== "grammar" && (
          <>
            <b className={styles.en}>{question.kind === "fill" ? question.right : question.word}</b>{" "}
            {TEST.means(question.kind === "fill" ? question.meaning : question.right)}
          </>
        )}
      </div>
      <button
        type="button"
        className={styles.quiet}
        data-hidden={over ? "" : undefined}
        disabled={over}
        onClick={() => pick(null)}
      >
        {question.kind === "grammar" ? TEST.dontKnowRule : TEST.dontKnow}
        <kbd>4</kbd>
      </button>
    </>
  );
}
