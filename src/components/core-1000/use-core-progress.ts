"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useAccountCoreLevel, useAuthUserId } from "@/components/providers/auth-user-provider";
import { useWordProgress } from "@/hooks/use-word-progress";
import { saveCoreLevelAction } from "@/lib/core-1000/actions";
import { readCoreLocal, writeCoreLocal, type CoreLocal } from "@/lib/core-1000/local";
import { knownCoreWords } from "@/lib/core-1000/model";

/**
 * The «الأساس» stages the level check counted for the learner (0: none or not taken): on a signed-in
 * learner's account, else in this browser. Null until the browser's copy is read.
 */
export function useCorePassed(): number | null {
  const accountLevel = useAccountCoreLevel();
  const [local, setLocal] = useState<number | null>(null);
  useEffect(() => setLocal(readCoreLocal().passed), []);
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
  // A result saved in this visit, before the sign-in token carries it.
  const [savedNow, setSavedNow] = useState<number | null>(null);
  const [stored, setLocalState] = useState<CoreLocal | null>(null);
  useEffect(() => setLocalState(readCoreLocal()), []);

  const onAccount = savedNow ?? accountLevel;
  const local = useMemo<CoreLocal | null>(
    () =>
      stored && onAccount !== null ? { ...stored, passed: onAccount, offered: true, offeredRoad: true } : stored,
    [stored, onAccount],
  );
  const completed = useMemo(() => new Set(completedWordIds), [completedWordIds]);
  const passed = local?.passed ?? 0;
  const known = useMemo(() => knownCoreWords(completed, passed), [completed, passed]);
  const setLocal = useCallback(
    (change: Partial<CoreLocal>) => {
      setLocalState(writeCoreLocal(change));
      if (userId && change.passed !== undefined) {
        setSavedNow(change.passed);
        void saveCoreLevelAction(change.passed).catch(() => undefined);
      }
    },
    [userId],
  );

  return {
    isLoaded: isLoaded && local !== null,
    completed,
    known,
    local: local ?? { passed: 0, offered: false, celebrated: [], offeredRoad: false },
    setLocal,
  };
}
