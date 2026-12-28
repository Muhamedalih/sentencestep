"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useKeySoundMuted } from "@/hooks/use-key-sound-muted";
import { cn } from "@/lib/utils";
import type { LadderWord } from "@/lib/word-ladder/types";
import { pairStep, pairStepFromLast, playPairBell, playPairMiss } from "@/lib/words-match/bells";
import { shuffledMeanings } from "@/lib/words-match/meanings";

import type { AnswerOrigin } from "@/components/words/ladder/answer-streak-flame";

/** How long a right pair stays green, a wrong pair red, and the full board before the round moves on. */
const PAIR_GREEN_MS = 600;
const PAIR_RED_MS = 600;
const DONE_MS = 900;
const SHAKE = [0, -8, 8, -5, 5, -2, 2, 0];

function centerOf(element: Element | null): AnswerOrigin | null {
  const rect = element?.getBoundingClientRect();
  if (!rect || rect.width === 0) return null;
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export type TileState = "idle" | "picked" | "right" | "wrong" | "done";

export interface MatchProps {
  words: LadderWord[];
  seed: string;
  voiceId: string | null;
  /** Each pair tried: right or wrong, the word that was paired, and where (for the flame's spark). */
  onPair: (correct: boolean, wordId: string, from: AnswerOrigin | null) => void;
  onDone: () => void;
}

/**
 * The rules of the matching, whatever the board looks like. The quiet stage draws its own (`onStage`, see
 * word-acts/stage-match): there the finished board stays, and its button calls onDone.
 */
export function useMatchBoard(
  { words, seed, voiceId, onPair, onDone }: MatchProps,
  onStage = false,
) {
  const sound = useTypingSoundSettings();
  const { muted } = useKeySoundMuted();
  const volume = sound.enabled && !muted ? sound.volume : 0;
  const { resolveAudio, getPlayableUrl } = usePronunciationSettings();

  const meanings = useMemo(() => shuffledMeanings(words, seed), [words, seed]);
  const [pickedWord, setPickedWord] = useState<string | null>(null);
  const [pickedMeaning, setPickedMeaning] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [flash, setFlash] = useState<{ word: string; meaning: string; right: boolean } | null>(
    null,
  );
  // Pairs matched so far, counted at once (the board greys them out a moment later).
  const doneRef = useRef(new Set<string>());
  const wordRefs = useRef(new Map<string, HTMLButtonElement>());
  const meaningRefs = useRef(new Map<string, HTMLButtonElement>());
  const timers = useRef<number[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const live = useRef({ onPair, onDone });
  live.current = { onPair, onDone };

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      audioRef.current?.pause();
    },
    [],
  );

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  /** Says a word the way its speaker would: its own sound when known, else the cached voice. */
  const speak = useCallback(
    async (word: LadderWord) => {
      const voice = word.topic ? word.topic.voiceId : voiceId;
      try {
        const url =
          word.audioUrl ??
          (voice
            ? await resolveAudio({ contentType: "word", contentId: word.id, voiceId: voice })
            : null);
        if (!url) return;
        audioRef.current?.pause();
        const player = new Audio(getPlayableUrl(url));
        audioRef.current = player;
        await player.play();
      } catch {
        // A word that cannot be played is still matched.
      }
    },
    [getPlayableUrl, resolveAudio, voiceId],
  );

  const judge = useCallback(
    (wordId: string, meaningId: string) => {
      setPickedWord(null);
      setPickedMeaning(null);
      const right = wordId === meaningId;
      const from = centerOf(meaningRefs.current.get(meaningId) ?? null);
      setFlash({ word: wordId, meaning: meaningId, right });
      if (right) {
        if (doneRef.current.has(wordId)) return;
        doneRef.current.add(wordId);
        const count = doneRef.current.size;
        playPairBell((onStage ? pairStepFromLast : pairStep)(count, words.length), volume);
        try {
          navigator.vibrate?.(10);
        } catch {}
        live.current.onPair(true, wordId, from);
        later(() => {
          setFlash((current) => (current?.word === wordId ? null : current));
          setMatched((done) => (done.includes(wordId) ? done : [...done, wordId]));
        }, PAIR_GREEN_MS);
        if (count === words.length && !onStage)
          later(() => live.current.onDone(), PAIR_GREEN_MS + DONE_MS);
      } else {
        playPairMiss(volume);
        try {
          navigator.vibrate?.(35);
        } catch {}
        live.current.onPair(false, wordId, from);
        later(
          () =>
            setFlash((current) => (current?.word === wordId && !current.right ? null : current)),
          PAIR_RED_MS,
        );
      }
    },
    [volume, words.length, onStage],
  );

  const busy = flash !== null && !flash.right;

  const pickWord = (word: LadderWord) => {
    if (busy || doneRef.current.has(word.id)) return;
    void speak(word);
    if (pickedMeaning) {
      judge(word.id, pickedMeaning);
      return;
    }
    setPickedWord((current) => (current === word.id ? null : word.id));
  };

  const pickMeaning = (word: LadderWord) => {
    if (busy || doneRef.current.has(word.id)) return;
    if (pickedWord) {
      judge(pickedWord, word.id);
      return;
    }
    setPickedMeaning((current) => (current === word.id ? null : word.id));
  };

  const stateOf = (id: string, side: "word" | "meaning"): TileState => {
    if (flash && (side === "word" ? flash.word : flash.meaning) === id) {
      return flash.right ? "right" : "wrong";
    }
    if (matched.includes(id)) return "done";
    if ((side === "word" ? pickedWord : pickedMeaning) === id) return "picked";
    return "idle";
  };

  return { meanings, stateOf, pickWord, pickMeaning, wordRefs, meaningRefs };
}

/**
 * The matching screen of a words round (permission wordsMatch): the round's words on the left,
 * their meanings shuffled on the right. A word and a meaning are tapped in either order (the word
 * is spoken when tapped). A right pair turns green with a soft bell that climbs a little with each
 * pair, the last one complete; a wrong pair shakes red with a soft low note. When every pair is
 * matched the round moves on.
 */
export function MatchScreen(props: MatchProps) {
  const { dir } = useLocale();
  const reducedMotion = useReducedMotion() ?? false;
  const { words } = props;
  const { meanings, stateOf, pickWord, pickMeaning, wordRefs, meaningRefs } = useMatchBoard(props);

  const tile = (word: LadderWord, side: "word" | "meaning") => {
    const state = stateOf(word.id, side);
    const refs = side === "word" ? wordRefs : meaningRefs;
    return (
      <motion.button
        key={`${side}:${word.id}`}
        ref={(element) => {
          if (element) refs.current.set(word.id, element);
          else refs.current.delete(word.id);
        }}
        type="button"
        disabled={state === "done"}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => (side === "word" ? pickWord(word) : pickMeaning(word))}
        data-press=""
        animate={
          reducedMotion
            ? undefined
            : state === "wrong"
              ? { x: SHAKE, scale: 1 }
              : state === "right"
                ? { x: 0, scale: [1, 1.05, 1] }
                : { x: 0, scale: 1 }
        }
        transition={{ duration: state === "right" ? 0.36 : 0.42, ease: "easeOut" }}
        aria-pressed={state === "picked"}
        className={cn(
          "flex min-h-[58px] w-full items-center justify-center rounded-xl border border-b-[3px] px-3 py-2.5 text-lg font-semibold transition-[color,background-color,border-color,opacity] duration-200 sm:min-h-[68px] sm:text-xl",
          state === "idle" && "border-border bg-card hover:border-primary/60",
          state === "picked" && "border-primary bg-primary/12 text-foreground",
          state === "right" && "border-success bg-success/10 text-success",
          state === "wrong" && "border-danger bg-danger/10 text-danger",
          state === "done" && "border-border bg-card text-muted-foreground border-b opacity-35",
        )}
      >
        <span dir={side === "word" ? "ltr" : dir} className="leading-snug">
          {side === "word" ? word.word : word.term}
        </span>
      </motion.button>
    );
  };

  return (
    <div className="grid w-full max-w-[620px] grid-cols-2 gap-3 sm:gap-4" dir="ltr">
      <div className="flex flex-col gap-3">{words.map((word) => tile(word, "word"))}</div>
      <div className="flex flex-col gap-3">{meanings.map((word) => tile(word, "meaning"))}</div>
    </div>
  );
}
