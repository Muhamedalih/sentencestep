"use client";

import { useCallback, useEffect, useRef } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import { logWordAttemptsAction, type WordAttempt } from "@/lib/core-1000/attempts";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

/**
 * Phase 1 of the words plan (permission wordsOneRoad): the answers of a word round, kept here and sent
 * together. `flush` is called when a round ends; what is left is sent when the screen closes or the
 * page goes to the background (a learner who leaves the app on the finish page keeps the round).
 */
export function useAttemptLog(source: WordAttempt["source"]) {
  const { rollouts } = useFeatures();
  const open = rollouts.wordsOneRoad;
  const quiet = rollouts.phoneVisual;
  const attempts = useRef<WordAttempt[]>([]);
  const lastAt = useRef<number | null>(null);

  const flush = useCallback(() => {
    const batch = attempts.current;
    attempts.current = [];
    lastAt.current = null;
    if (batch.length > 0 && open)
      void (quiet ? quietCall("attempts", batch) : logWordAttemptsAction(batch)).catch(() => {});
  }, [open, quiet]);

  useEffect(() => {
    const hidden = () => {
      if (document.visibilityState === "hidden") flush();
    };
    document.addEventListener("visibilitychange", hidden);
    return () => {
      document.removeEventListener("visibilitychange", hidden);
      flush();
    };
  }, [flush]);

  /** An answer of a kind, and from a part of the round, the caller names (permission wordsFinal). */
  const put = useCallback(
    (wordId: string, kind: WordAttempt["kind"], ok: boolean, from: WordAttempt["source"]) => {
      const now = Date.now();
      const ms = lastAt.current === null ? null : now - lastAt.current;
      attempts.current.push({ wordId, kind, ok, ms, source: from });
      lastAt.current = now;
    },
    [],
  );

  const note = useCallback(
    (correct: boolean, wordId: string | null, step: string | null) => {
      if (wordId) put(wordId, attemptKind(step), correct, source);
      else lastAt.current = Date.now();
    },
    [put, source],
  );

  return { note, put, flush };
}

/** The kind of question a ladder step is, as word_attempts keeps it. */
function attemptKind(step: string | null): WordAttempt["kind"] {
  return step === "meaning" ||
    step === "listen" ||
    step === "type" ||
    step === "letters" ||
    step === "match"
    ? step
    : "other";
}
