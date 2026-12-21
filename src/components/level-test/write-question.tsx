"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { HELPED, cellsOf, writtenAnswer, type Answer, type Question } from "@/lib/level-test/run";
import { TEST } from "@/lib/level-test/texts";

import { Line } from "./bits";
import { buzz } from "./sounds";
import { useKeys } from "./use-keys";
import type { TestSounds } from "./use-test-sounds";
import styles from "./level-test.module.css";

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((row) => [...row]);

/**
 * A sentence heard and written letter by letter, as the site's lessons work: a line for every letter, a
 * wrong letter is turned away in red, spaces and marks write themselves. Three wrong letters in a row show
 * the word for a moment, and it no longer counts as known. `copy`: a complete beginner's first sentence,
 * its letters faint under the learner's. Shift hears it again.
 */
export function WriteQuestion({
  question,
  say,
  sounds,
  onAnswer,
}: {
  question: Extract<Question, { kind: "write" }>;
  say: (text: string) => void;
  sounds: TestSounds;
  onAnswer: (answer: Extract<Answer, { kind: "write" }>) => void;
}) {
  const { sentence, copy } = question;
  const cells = useMemo(() => cellsOf(sentence).map((cell, i) => ({ ...cell, i })), [sentence]);
  const letters = useMemo(() => cells.filter((cell) => cell.letter), [cells]);
  const words = useMemo(() => sentence.split(" "), [sentence]);
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<{ letter: string; beat: number } | null>(null);
  const [peek, setPeek] = useState<number | null>(null);
  const [end, setEnd] = useState<"done" | "gave" | null>(null);
  const [ringing, setRinging] = useState(false);
  // The hand is faster than a render: the letters are counted here and drawn from the state.
  const now = useRef({ at: 0, inRow: 0, misses: words.map(() => 0), over: false });
  const peekTimer = useRef(0);
  const answer = useRef(onAnswer);
  answer.current = onAnswer;

  const hear = useCallback(() => {
    say(sentence);
    setRinging(true);
  }, [say, sentence]);
  useEffect(() => {
    if (!ringing) return;
    const timer = window.setTimeout(() => setRinging(false), 1700);
    return () => window.clearTimeout(timer);
  }, [ringing]);
  useEffect(() => {
    const timer = window.setTimeout(hear, 350);
    return () => window.clearTimeout(timer);
  }, [hear]);
  useEffect(() => () => window.clearTimeout(peekTimer.current), []);
  useEffect(() => {
    if (!wrong) return;
    const timer = window.setTimeout(() => setWrong(null), 420);
    return () => window.clearTimeout(timer);
  }, [wrong]);

  useEffect(() => {
    if (!end) return;
    const result = writtenAnswer(sentence, now.current.misses, now.current.at, end === "gave");
    const timer = window.setTimeout(() => answer.current(result), end === "gave" ? 2600 : 1700);
    return () => window.clearTimeout(timer);
  }, [end, sentence]);

  function finish(how: "done" | "gave") {
    if (now.current.over) return;
    now.current.over = true;
    setEnd(how);
    if (how === "gave") hear();
    else sounds.right();
  }
  /** The word under the cursor is shown for a moment; from then on it is not one the learner knew. */
  function help() {
    const cell = letters[now.current.at];
    if (now.current.over || !cell) return;
    now.current.misses[cell.word] = HELPED;
    setPeek(cell.word);
    window.clearTimeout(peekTimer.current);
    peekTimer.current = window.setTimeout(() => setPeek(null), 1500);
  }
  function put(letter: string) {
    const state = now.current;
    const cell = letters[state.at];
    if (state.over || !cell) return;
    if (letter === cell.char.toLowerCase()) {
      state.at += 1;
      state.inRow = 0;
      setAt(state.at);
      setWrong(null);
      sounds.letter();
      if (letters[state.at]?.word !== cell.word) buzz(6);
      if (state.at === letters.length) finish("done");
      return;
    }
    state.inRow += 1;
    if (state.inRow === 1 || state.inRow === 3) state.misses[cell.word]! += 1;
    setWrong((was) => ({ letter, beat: (was?.beat ?? 0) + 1 }));
    sounds.wrongLetter();
    if (state.inRow === 3) help();
  }

  useKeys(({ letter, code, repeat }) => {
    if (letter) {
      if (!repeat) put(letter);
      return true;
    }
    if ((code === "ShiftLeft" || code === "ShiftRight") && !repeat) {
      if (!now.current.over) hear();
      return true;
    }
    return code === "Space";
  });

  const current = end ? undefined : letters[at];

  return (
    <>
      <div className={styles.middle}>
        <button
          type="button"
          className={styles.round}
          data-small=""
          data-on={ringing ? "" : undefined}
          aria-label={TEST.hearAgain}
          onClick={hear}
        >
          <Line name="speaker" size={46} />
        </button>
        <p className={styles.ask}>{copy ? TEST.writeCopy : TEST.writeAsk}</p>
        <div className={styles.line} data-done={end === "done" ? "" : undefined} dir="ltr">
          {words.map((_, word) => (
            <span key={word} className={styles.lineWord}>
              {cells
                .filter((cell) => cell.word === word)
                .map((cell) => {
                  if (!cell.letter)
                    return (
                      <b key={cell.i} className={styles.mark}>
                        {cell.char}
                      </b>
                    );
                  const order = letters.indexOf(cell);
                  const written = order < at;
                  const shown = !written && peek === word;
                  const gave = !written && end === "gave";
                  return (
                    <i
                      key={cell.i}
                      className={styles.cell}
                      data-big={/[mw]/i.test(cell.char) ? "" : undefined}
                      data-s={written ? "in" : gave ? "gave" : cell === current ? "now" : undefined}
                      data-copy={copy && !written && !gave ? "" : undefined}
                      data-peek={shown ? "" : undefined}
                    >
                      {written || gave || shown || copy ? cell.char : ""}
                      {cell === current && wrong && (
                        <span key={wrong.beat} className={styles.wrong}>
                          {wrong.letter}
                        </span>
                      )}
                    </i>
                  );
                })}
            </span>
          ))}
        </div>
        <p className={styles.translation} aria-live="polite">
          {end && question.meaning}
        </p>
      </div>
      <p className={styles.hint}>
        {TEST.writeHintBefore} <kbd>Shift</kbd> {TEST.writeHintAfter}
      </p>
      <div className={styles.keys}>
        {ROWS.map((row, i) => (
          <div key={i}>
            {row.map((letter) => (
              <button
                key={letter}
                type="button"
                // On the way down: two thumbs typing fast would lose clicks.
                onPointerDown={(event) => {
                  event.preventDefault();
                  put(letter);
                }}
                onClick={(event) => event.detail === 0 && put(letter)}
              >
                {letter}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.two}>
        {!copy && (
          <button
            type="button"
            className={styles.quiet}
            data-hidden={end ? "" : undefined}
            disabled={end !== null}
            onClick={help}
          >
            {TEST.showWord}
          </button>
        )}
        <button
          type="button"
          className={styles.quiet}
          data-hidden={end ? "" : undefined}
          disabled={end !== null}
          onClick={() => finish("gave")}
        >
          {copy ? TEST.skip : TEST.dontKnow}
        </button>
      </div>
    </>
  );
}
