"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { trackOnboardingStepAction } from "@/lib/analytics/track-actions";
import { FIVE_WORDS, VISIT } from "@/lib/first-visit/content";
import { isFirstReport } from "@/lib/first-run/first-report";
import type { OnboardingStep } from "@/lib/first-run/variant";
import type { TargetLanguage } from "@/lib/learn-language";
import { useKeys } from "@/components/level-test/use-keys";
import { cn } from "@/lib/utils";

import { FiveStairs, Wordmark } from "./drawings";
import { badSound, keyTap, note, wake } from "./sound";
import styles from "./first-visit.module.css";

/** When this visit's first screen opened, for the seconds each step is reached after. */
let openedAt: number | null = null;
export function startClock(): void {
  openedAt = performance.now();
}

/** Counts this step once in this browser tab, with the seconds since the first screen opened. */
export function report(step: OnboardingStep): Promise<void> {
  if (!isFirstReport(step)) return Promise.resolve();
  const seconds = openedAt === null ? undefined : Math.round((performance.now() - openedAt) / 1000);
  return trackOnboardingStepAction(step, "journey", seconds).catch(() => undefined);
}

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** `isLive()` is false once the screen that asked is gone: every step of a screen checks it after waiting. */
export function useLive(): () => boolean {
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => {
      live.current = false;
    };
  }, []);
  return useCallback(() => live.current, []);
}

/** One of the five words is earned: the stairs climb and the word stands in for the logo for a moment. */
export function useFiveWords(start: number) {
  const [lit, setLit] = useState(start);
  const [news, setNews] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const light = useCallback((n: number) => {
    setLit(n);
    setNews(n);
    note(n - 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNews(null), 2300);
  }, []);
  return { lit, news, light };
}

export function Head({
  learn,
  lit,
  news,
  overArt = false,
  hidden = false,
}: {
  learn: TargetLanguage;
  lit: number;
  news: number | null;
  /** Over the story's picture the logo steps aside. */
  overArt?: boolean;
  hidden?: boolean;
}) {
  const word = news ? FIVE_WORDS[learn][news - 1] : null;
  return (
    <div className={cn(styles.head, overArt && styles.headOverArt, hidden && styles.headHidden)}>
      {word ? (
        <span key={news} className={styles.news} role="status">
          <b className={styles.en}>{word.word}</b>
          {word.meaning}
        </span>
      ) : (
        <span className={styles.brand}>
          <Wordmark />
        </span>
      )}
      <FiveStairs n={lit} label={VISIT.steps(lit)} />
    </div>
  );
}

/**
 * Writing a word letter by letter, on the keys shown or on the laptop's keyboard: a wrong letter shakes
 * and is not written, and after two of them the right one is outlined.
 */
export function useSpelling({
  word,
  from,
  onFirst,
  onDone,
  open = true,
}: {
  word: string;
  /** Letters before it are given. */
  from: number;
  /** Whether the laptop's keyboard writes. */
  open?: boolean;
  onFirst?: () => void;
  onDone: () => void;
}) {
  const [count, setCount] = useState(from);
  const [wrong, setWrong] = useState<{ letter: string; n: number } | null>(null);
  const misses = useRef(0);
  const at = useRef(from);
  const hit = (letter: string) => {
    wake();
    const next = word[at.current];
    if (next === undefined) return;
    if (letter !== next) {
      misses.current++;
      badSound();
      setWrong((last) => ({ letter, n: (last?.n ?? 0) + 1 }));
      return;
    }
    keyTap();
    if (at.current === from) onFirst?.();
    misses.current = 0;
    setWrong(null);
    at.current++;
    setCount(at.current);
    if (at.current === word.length) onDone();
  };
  useKeys(({ letter, repeat }) => {
    if (!letter || at.current >= word.length) return false;
    if (!repeat) hit(letter);
    return true;
  }, open);
  return { count, wrong, help: misses.current >= 2 ? word[count] : undefined, hit };
}

export function LetterKeys({
  letters,
  spelling,
  word,
}: {
  letters: readonly string[];
  spelling: ReturnType<typeof useSpelling>;
  word: string;
}) {
  const left = word.slice(spelling.count);
  return (
    <div className={cn(styles.keys, letters.length > 6 && styles.keysMany)}>
      {letters.map((letter) => {
        const shaking = spelling.wrong?.letter === letter;
        return (
          <button
            // A new key restarts the shake.
            key={shaking ? `${letter}${spelling.wrong?.n}` : letter}
            type="button"
            className={cn(
              styles.key,
              shaking && styles.shake,
              spelling.help === letter && styles.keyHelp,
            )}
            disabled={!left.includes(letter) && word.includes(letter)}
            onClick={() => spelling.hit(letter)}
          >
            {letter}
          </button>
        );
      })}
    </div>
  );
}

export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const before = document.activeElement;
    box.current?.querySelector("button")?.focus({ preventScroll: true });
    const listen = (event: KeyboardEvent) => event.key === "Escape" && close.current();
    window.addEventListener("keydown", listen);
    return () => {
      window.removeEventListener("keydown", listen);
      if (before instanceof HTMLElement) before.focus({ preventScroll: true });
    };
  }, []);
  return (
    <>
      <div className={styles.veil} onClick={onClose} />
      <div ref={box} className={styles.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <b dir="auto">{title}</b>
        {children}
      </div>
    </>
  );
}
