"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  useAccountCoreLevel,
  useAccountLevel,
  useAuthUserId,
} from "@/components/providers/auth-user-provider";
import { useWordProgress } from "@/hooks/use-word-progress";
import { saveCoreLevelAction } from "@/lib/core-1000/actions";
import {
  claimCoreLocal,
  readCoreLocal,
  writeCoreLocal,
  type CoreLocal,
} from "@/lib/core-1000/local";
import { knownCoreWords } from "@/lib/core-1000/model";
import type { SavedTest } from "@/lib/level-test/saved";

const localOf = (userId: string | null, accountLevel: number | null) =>
  userId ? claimCoreLocal(userId, accountLevel) : readCoreLocal(null);

/** Accounts whose result kept here was sent to the account in this tab. */
const sent = new Set<string>();

/**
 * The «الأساس» stages the level check counted for the learner (0: none or not taken): on a signed-in
 * learner's account, else in this browser. Null until the browser's copy is read.
 */
export function useCorePassed(): number | null {
  const accountLevel = useAccountCoreLevel();
  const userId = useAuthUserId();
  const [local, setLocal] = useState<number | null>(null);
  useEffect(() => setLocal(localOf(userId, accountLevel).passed), [userId, accountLevel]);
  if (accountLevel !== null) return accountLevel;
  return local;
}

/**
 * Where the learner stands in «الأساس» (permission core1000): their finished words (the same Word Lists
 * progress every topic uses), the level check result (on a signed-in learner's account, else in this
 * browser), what this browser remembers (the finishes shown) and the core words that makes known.
 */
export function useCoreProgress({ fromSession = false }: { fromSession?: boolean } = {}) {
  const { isLoaded, completedWordIds } = useWordProgress({ fromSession });
  const userId = useAuthUserId();
  const accountLevel = useAccountCoreLevel();
  const tested = useAccountLevel().test !== null;
  // A result saved in this visit, before the sign-in token carries it.
  const [savedNow, setSavedNow] = useState<number | null>(null);
  const [stored, setLocalState] = useState<CoreLocal | null>(null);
  useEffect(() => {
    const mine = localOf(userId, accountLevel);
    setLocalState(mine);
    // Taken as a guest, or a save that failed: the account gets the result now, once.
    if (!userId || accountLevel !== null || mine.passed === 0 || sent.has(userId)) return;
    sent.add(userId);
    void saveCoreLevelAction(mine.passed).catch(() => undefined);
  }, [userId, accountLevel]);

  const onAccount = savedNow ?? accountLevel;
  const local = useMemo<CoreLocal | null>(
    () =>
      stored && onAccount !== null
        ? {
            ...stored,
            passed: onAccount,
            offered: true,
            offeredRoad: true,
            offeredTest: stored.offeredTest || tested,
          }
        : stored,
    [stored, onAccount, tested],
  );
  const completed = useMemo(() => new Set(completedWordIds), [completedWordIds]);
  const passed = local?.passed ?? 0;
  const known = useMemo(() => knownCoreWords(completed, passed), [completed, passed]);
  const setLocal = useCallback(
    /** `test`: the level test the change came from, kept on the account beside the result. */
    (change: Partial<CoreLocal>, test?: SavedTest) => {
      setLocalState(writeCoreLocal(userId, change));
      if (userId && change.passed !== undefined) {
        sent.add(userId);
        setSavedNow(change.passed);
        void saveCoreLevelAction(change.passed, test).catch(() => undefined);
      }
    },
    [userId],
  );

  return {
    isLoaded: isLoaded && local !== null,
    completed,
    known,
    local: local ?? {
      passed: 0,
      offered: false,
      celebrated: [],
      offeredRoad: false,
      offeredTest: false,
    },
    setLocal,
  };
}
