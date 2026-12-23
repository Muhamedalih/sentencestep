"use client";

import { useCallback, useEffect, useState } from "react";

import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { quietCall } from "@/lib/quiet-calls/quiet-call";
import { fetchWordProgressAction, recordWordCompletionAction } from "@/lib/word-progress/actions";
import { readWordProgress, recordWordCompletion } from "@/lib/word-progress/store";
import { emptyWordProgressState } from "@/lib/word-progress/types";
import type { WordProgressState } from "@/lib/word-progress/types";

/**
 * The signed-in learner's last known word progress in this tab, kept between page changes, and the
 * read that is on its way. Every instance of the hook writes what the server returns here; only a
 * caller that asks for `fromSession` (the phone Home's words map) starts from it, so it can draw at
 * once when the learner comes back, while its usual read still runs and replaces it. Nothing extra is
 * read: a preload only starts the read the hook would make anyway a moment later.
 */
let session: { userId: string; state: WordProgressState } | null = null;
let inflight: { userId: string; promise: Promise<WordProgressState> } | null = null;

function remember(userId: string, state: WordProgressState) {
  session = { userId, state };
}

const ask = (quiet: boolean) => (quiet ? quietCall("wordProgress") : fetchWordProgressAction());

function readFromServer(userId: string, quiet = false): Promise<WordProgressState> {
  if (inflight?.userId === userId) return inflight.promise;
  const promise = ask(quiet)
    .then((state) => {
      remember(userId, state);
      return state;
    })
    .finally(() => {
      if (inflight?.promise === promise) inflight = null;
    });
  inflight = { userId, promise };
  return promise;
}

/**
 * Starts the signed-in learner's word-progress read early (the finger is on the Words tab), so the
 * hook that mounts right after takes the same request instead of making its own.
 */
export function preloadWordProgress(userId: string | null): void {
  if (!userId) return;
  readFromServer(userId).catch(() => {
    // The hook that mounts next makes the read again and reports a failure itself.
  });
}

function sameIds(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((id, index) => id === b[index]);
}

/**
 * Tracks which vocabulary words a learner has completed. Same signed-in
 * (Supabase) vs guest (localStorage) split as useProgress, but this is
 * its own hook rather than an extension of that one — Word Lists progress
 * has no XP/streak/daily-goal dimension, so folding it into useProgress
 * would mean every lesson-completion caller starts carrying word-list
 * state it never needed.
 */
export function useWordProgress({ fromSession = false }: { fromSession?: boolean } = {}) {
  const userId = useAuthUserId();
  const quiet = useQuietCalls();
  const cached = fromSession && userId && session?.userId === userId ? session.state : null;
  const [state, setState] = useState<WordProgressState>(cached ?? emptyWordProgressState);
  const [isLoaded, setIsLoaded] = useState(cached !== null);

  useEffect(() => {
    let cancelled = false;
    const kept = fromSession && userId && session?.userId === userId;
    if (!kept) setIsLoaded(false);

    async function load() {
      const next = userId
        ? await (fromSession ? readFromServer(userId, quiet) : ask(quiet))
        : readWordProgress();
      if (userId && !fromSession) remember(userId, next);
      if (!cancelled) {
        // The same words as already drawn: keep the old state, so the page is not drawn again.
        setState((prev) => (sameIds(prev.completedWordIds, next.completedWordIds) ? prev : next));
        setIsLoaded(true);
      }
    }

    // Same reasoning as useProgress's identical load effect: a signed-in
    // fetchWordProgressAction() call is a real network request fired on
    // every mount with nothing awaiting it, so a dropped connection or a
    // navigation-aborted request would otherwise surface as an uncaught
    // "Failed to fetch" instead of the graceful degraded state this already
    // falls back to. Silent only when already `cancelled` (a superseded
    // load, or Strict Mode's dev-only double-invoke) — logged when it's
    // still the relevant, current load.
    load().catch((error: unknown) => {
      if (!cancelled) console.error("[word-progress] fetchWordProgressAction failed", error);
    });
    return () => {
      cancelled = true;
    };
  }, [userId, fromSession, quiet]);

  const markWordComplete = useCallback(
    (groupId: string, wordId: string) => {
      if (userId) {
        void recordWordCompletionAction(groupId, wordId)
          .then((next) => {
            remember(userId, next);
            setState(next);
          })
          .catch((error: unknown) => {
            console.error("[word-progress] recordWordCompletionAction failed", error);
          });
      } else {
        setState((prev) => recordWordCompletion(prev, wordId));
      }
    },
    [userId],
  );

  const isWordCompleted = useCallback(
    (wordId: string) => state.completedWordIds.includes(wordId),
    [state.completedWordIds],
  );

  const completedCountIn = useCallback(
    (wordIds: readonly string[]) =>
      wordIds.filter((id) => state.completedWordIds.includes(id)).length,
    [state.completedWordIds],
  );

  return {
    isLoaded,
    completedWordIds: state.completedWordIds,
    isWordCompleted,
    completedCountIn,
    markWordComplete,
  };
}
