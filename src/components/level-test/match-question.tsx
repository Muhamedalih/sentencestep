"use client";

import { useEffect, useRef, useState } from "react";

import type { Outcome } from "@/lib/level-test/engine";
import type { Question } from "@/lib/level-test/run";
import { TEST } from "@/lib/level-test/texts";

import { tone } from "./sounds";
import type { TestSounds } from "./use-test-sounds";
import styles from "./level-test.module.css";

function shuffled<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/**
 * Five words and their meanings to match, one word from each of five stages. Only the first try of a word
 * counts; a wrong pair opens again, so the learner still finds the right one.
 */
export function MatchQuestion({
  question,
  say,
  sounds,
  onAnswer,
}: {
  question: Extract<Question, { kind: "match" }>;
  say: (text: string) => void;
  sounds: TestSounds;
  onAnswer: (outcomes: Outcome[]) => void;
}) {
  const { pairs } = question;
  const [words] = useState(() => shuffled(pairs));
  const [meanings] = useState(() => shuffled(pairs));
  const [word, setWord] = useState<string | null>(null);
  const [meaning, setMeaning] = useState<string | null>(null);
  /** The pair on trial: shown right or wrong for a moment. */
  const [verdict, setVerdict] = useState<"ok" | "no" | null>(null);
  const [first, setFirst] = useState<Record<string, Outcome>>({});
  const [matched, setMatched] = useState<ReadonlySet<string>>(new Set());
  const [over, setOver] = useState(false);
  const answer = useRef(onAnswer);
  answer.current = onAnswer;

  useEffect(() => {
    if (word === null || meaning === null) return;
    const ok = pairs.find((pair) => pair.word === word)?.meaning === meaning;
    setVerdict(ok ? "ok" : "no");
    setFirst((was) => (was[word] ? was : { ...was, [word]: ok ? "right" : "wrong" }));
    if (ok) tone(520 + (matched.size + 1) * 90);
    else sounds.wrong();
    const timer = window.setTimeout(
      () => {
        if (ok) setMatched((was) => new Set([...was, word]));
        setVerdict(null);
        setWord(null);
        setMeaning(null);
      },
      ok ? 420 : 560,
    );
    return () => window.clearTimeout(timer);
    // One trial for each pair picked: the sounds and the count are read as they stand.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word, meaning]);

  useEffect(() => {
    if (matched.size === pairs.length) setOver(true);
  }, [matched, pairs]);

  useEffect(() => {
    if (!over) return;
    const timer = window.setTimeout(
      () => answer.current(pairs.map((pair) => first[pair.word] ?? "idk")),
      700,
    );
    return () => window.clearTimeout(timer);
  }, [over, pairs, first]);

  const stateOf = (mine: boolean, done: boolean) =>
    done ? "done" : !mine ? undefined : (verdict ?? "on");

  return (
    <>
      <h2 className={styles.pairsTitle}>{TEST.matchAsk}</h2>
      <div className={styles.pairs}>
        {words.map((pair, i) => {
          const other = meanings[i]!;
          return [
            <button
              key={pair.word}
              type="button"
              className={styles.choice}
              data-s={stateOf(word === pair.word, matched.has(pair.word))}
              disabled={over || matched.has(pair.word)}
              onClick={() => {
                if (verdict) return;
                setWord(pair.word);
                say(pair.word);
              }}
            >
              {pair.word}
            </button>,
            <button
              key={`m:${other.word}`}
              type="button"
              dir="rtl"
              className={styles.choice}
              data-s={stateOf(meaning === other.meaning, matched.has(other.word))}
              disabled={over || matched.has(other.word)}
              onClick={() => !verdict && setMeaning(other.meaning)}
            >
              {other.meaning}
            </button>,
          ];
        })}
      </div>
      <div className={styles.end}>
        <button
          type="button"
          className={styles.quiet}
          data-hidden={over ? "" : undefined}
          disabled={over || verdict !== null}
          onClick={() => setOver(true)}
        >
          {TEST.matchGiveUp}
        </button>
      </div>
    </>
  );
}
