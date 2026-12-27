"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { scrambleLetters } from "@/lib/word-ladder/options";
import type { LadderWord } from "@/lib/word-ladder/types";

/** After an answer that goes on by itself: how long it stays on screen (a miss stays longer, to be read). */
export const CORRECT_DELAY_MS = 650;
export const WRONG_DELAY_MS = 1400;

/** The rules of the letters question, whatever it looks like: letters are placed by a tap or the keyboard. */
export function useLetterTiles({
  word,
  seed,
  onAnswered,
  onSettled,
  waits,
}: {
  word: LadderWord;
  seed: string;
  onAnswered: (correct: boolean) => void;
  onSettled: (correct: boolean) => void;
  /** The screen goes on only when the learner says so. */
  waits: boolean;
}) {
  // The letters to choose from are small, so a German noun's capital does not give its first letter
  // away; the first place then writes it as the word does.
  const small = word.word.toLowerCase();
  const tiles = useMemo(() => scrambleLetters(small, seed), [small, seed]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const placedRef = useRef<number[]>([]);
  const resultRef = useRef<"right" | "wrong" | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const settled = useRef(onSettled);
  settled.current = onSettled;
  const answeredRef = useRef(onAnswered);
  answeredRef.current = onAnswered;

  const update = useCallback((nextPlaced: number[]) => {
    placedRef.current = nextPlaced;
    setPlaced(nextPlaced);
  }, []);

  const place = useCallback(
    (tile: number) => {
      if (resultRef.current || placedRef.current.includes(tile)) return;
      const nextPlaced = [...placedRef.current, tile];
      update(nextPlaced);
      if (nextPlaced.length < tiles.length) return;
      const right = nextPlaced.map((index) => tiles[index]).join("") === small;
      resultRef.current = right ? "right" : "wrong";
      setResult(resultRef.current);
      answeredRef.current(right);
      if (waits) return;
      timer.current = window.setTimeout(
        () => settled.current(right),
        right ? CORRECT_DELAY_MS : WRONG_DELAY_MS,
      );
    },
    [tiles, update, waits, small],
  );

  const remove = useCallback(
    (from: number) => {
      if (resultRef.current) return;
      update(placedRef.current.slice(0, from));
    },
    [update],
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Backspace") {
        event.preventDefault();
        remove(Math.max(0, placedRef.current.length - 1));
        return;
      }
      if (!/^[a-zA-Z]$/.test(event.key)) return;
      const letter = event.key.toLowerCase();
      const index = tiles.findIndex((tile, i) => tile === letter && !placedRef.current.includes(i));
      if (index !== -1) {
        event.preventDefault();
        place(index);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [place, remove, tiles]);

  return { tiles, placed, result, place, remove, small };
}
