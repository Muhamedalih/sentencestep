"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useWordProgress } from "@/hooks/use-word-progress";
import { readCoreLocal, writeCoreLocal, type CoreLocal } from "@/lib/core-1000/local";
import { knownCoreWords } from "@/lib/core-1000/model";

/**
 * Where the learner stands in «الأساس» (permission core1000): their finished words (the same Word Lists
 * progress every topic uses), what this browser remembers (the placement check, the finishes shown) and
 * the core words that makes known. Nothing else is read.
 */
export function useCoreProgress({ fromSession = false }: { fromSession?: boolean } = {}) {
  const { isLoaded, completedWordIds } = useWordProgress({ fromSession });
  const [local, setLocalState] = useState<CoreLocal | null>(null);
  useEffect(() => setLocalState(readCoreLocal()), []);

  const completed = useMemo(() => new Set(completedWordIds), [completedWordIds]);
  const passed = local?.passed ?? 0;
  const known = useMemo(() => knownCoreWords(completed, passed), [completed, passed]);
  const setLocal = useCallback(
    (change: Partial<CoreLocal>) => setLocalState(writeCoreLocal(change)),
    [],
  );

  return {
    isLoaded: isLoaded && local !== null,
    completed,
    known,
    local: local ?? { passed: 0, offered: false, celebrated: [] },
    setLocal,
  };
}
