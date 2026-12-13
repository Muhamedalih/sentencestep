"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

import type { PronunciationButtonHandle } from "@/components/learning/pronunciation-button";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { getCurrentWordIndex } from "@/lib/typing";
import {
  LISTEN_FROM_HERE_IDLE_MS,
  LISTEN_FROM_HERE_MAX_AUTO,
  sentenceWords,
  startSecondsFor,
  tagWord,
} from "@/lib/listen-from-here";

const AUTO_KEY = "ss_listen_from_here_auto";

/**
 * Permission listenFromHere (Normal lessons and Stories; approved mock-up
 * reports/word-meaning-and-resume-audio-mockup-2026-12-13.html): the sentence's
 * own audio played again from the word the learner is on —
 *  - by itself after LISTEN_FROM_HERE_IDLE_MS without typing while nothing plays,
 *    mid-sentence, at most LISTEN_FROM_HERE_MAX_AUTO times a sentence, unless the
 *    learner turned it off in the lesson's settings (kept in this browser);
 *  - on «من موضعي» or Ctrl+Space, any time.
 * On the first word it is simply the whole sentence. The word's start comes from
 * the sentence's word timings when they exist (one cached lookup per sentence,
 * only when a replay is asked for), else from its share of the text.
 */
export function useListenFromHere(options: {
  enabled: boolean;
  sentenceId: string;
  text: string;
  voiceId: string | null | undefined;
  typedLength: number;
  complete: boolean;
  /** False while the phone's "tap to start" gate is still up. */
  started: boolean;
  handleRef: RefObject<PronunciationButtonHandle | null>;
}) {
  const { enabled, sentenceId, typedLength } = options;
  const { resolveWordTimings } = usePronunciationSettings();
  const [autoResume, setAutoResume] = useState(true);
  const [tag, setTag] = useState<{ word: string; auto: boolean } | null>(null);
  const autoCountRef = useRef(0);
  const lastActivityRef = useRef(0);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(AUTO_KEY) === "off") setAutoResume(false);
    } catch {
      // Storage blocked: the default (on) stays.
    }
  }, []);

  const toggleAutoResume = useCallback(() => {
    setAutoResume((previous) => {
      const next = !previous;
      try {
        window.localStorage.setItem(AUTO_KEY, next ? "on" : "off");
      } catch {
        // Storage blocked: the choice lasts for this page only.
      }
      return next;
    });
  }, []);

  useEffect(() => {
    autoCountRef.current = 0;
    lastActivityRef.current = Date.now();
    setTag(null);
  }, [sentenceId]);

  // Every letter typed (or taken back) restarts the quiet time.
  useEffect(() => {
    lastActivityRef.current = Date.now();
  }, [typedLength]);

  const playFromHere = useCallback(
    async (auto: boolean) => {
      const current = optionsRef.current;
      const handle = current.handleRef.current;
      if (!handle) return;
      const words = sentenceWords(current.text);
      if (words.length === 0) return;
      const index = Math.min(
        getCurrentWordIndex(current.text, current.typedLength),
        words.length - 1,
      );
      if (index <= 0) {
        setTag(null);
        handle.replay();
        return;
      }
      let seconds: number | undefined;
      if (current.voiceId) {
        const timings = await resolveWordTimings({
          contentType: "sentence",
          contentId: current.sentenceId,
          voiceId: current.voiceId,
        });
        // The learner moved on to another sentence while the lookup ran.
        if (optionsRef.current.sentenceId !== current.sentenceId) return;
        seconds = startSecondsFor(timings, words.length, index);
      }
      const word = words[index]!;
      setTag({ word: tagWord(word.word), auto });
      handle.playFrom({ charIndex: word.start, seconds });
    },
    [resolveWordTimings],
  );

  // The automatic replay: checked four times a second; audio playing counts as
  // activity, so it waits for two quiet seconds after the sentence stops too.
  useEffect(() => {
    if (!enabled || !autoResume) return;
    const id = window.setInterval(() => {
      const current = optionsRef.current;
      const handle = current.handleRef.current;
      if (!handle) return;
      if (handle.isBusy()) {
        lastActivityRef.current = Date.now();
        return;
      }
      if (!current.started || current.complete || current.typedLength === 0) return;
      if (document.hidden || autoCountRef.current >= LISTEN_FROM_HERE_MAX_AUTO) return;
      if (Date.now() - lastActivityRef.current < LISTEN_FROM_HERE_IDLE_MS) return;
      autoCountRef.current += 1;
      lastActivityRef.current = Date.now();
      void playFromHere(true);
    }, 250);
    return () => window.clearInterval(id);
  }, [enabled, autoResume, playFromHere]);

  // Ctrl+Space: «من موضعي» from the keyboard.
  useEffect(() => {
    if (!enabled) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (!event.ctrlKey || event.code !== "Space" || event.repeat) return;
      event.preventDefault();
      void playFromHere(false);
    }
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [enabled, playFromHere]);

  // The tag stays while that replay plays, then goes (or after 10 s at most).
  useEffect(() => {
    if (!tag) return;
    let heard = false;
    const startedAt = Date.now();
    const id = window.setInterval(() => {
      const busy = optionsRef.current.handleRef.current?.isBusy() ?? false;
      if (busy) heard = true;
      const waited = Date.now() - startedAt;
      if ((heard && !busy) || (!heard && waited > 2500) || waited > 10000) setTag(null);
    }, 200);
    return () => window.clearInterval(id);
  }, [tag]);

  return {
    tag: enabled ? tag : null,
    playFromHere: () => void playFromHere(false),
    autoResume,
    toggleAutoResume,
  };
}
