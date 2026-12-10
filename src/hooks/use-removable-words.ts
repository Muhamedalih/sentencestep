"use client";

import { useEffect, useRef, useState } from "react";

import { removeWordCardAction } from "@/lib/cards/actions";
import type { ShelfWord } from "@/lib/cards/shelves";

/** How long a removed word can be taken back before the removal is sent. */
const UNDO_MS = 5000;

interface PendingRemoval {
  word: ShelfWord;
  index: number;
  timer: number;
}

function insertAt(list: readonly ShelfWord[], word: ShelfWord, index: number): ShelfWord[] {
  const next = [...list];
  next.splice(Math.min(index, next.length), 0, word);
  return next;
}

/**
 * The saved words on the page, and taking one out: it leaves at once, waits UNDO_MS for a change of
 * mind, and only then is the removal sent (at the next removal or on leaving the page, if sooner). A
 * removal the server refuses puts the word back.
 */
export function useRemovableWords(initial: readonly ShelfWord[]) {
  const [words, setWords] = useState<readonly ShelfWord[]>(initial);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef<PendingRemoval | null>(null);

  function takePending(): PendingRemoval | null {
    const entry = pendingRef.current;
    if (!entry) return null;
    window.clearTimeout(entry.timer);
    pendingRef.current = null;
    setPending(false);
    return entry;
  }

  function flush() {
    const entry = takePending();
    if (!entry) return;
    void removeWordCardAction(entry.word.word)
      .catch(() => ({ ok: false }))
      .then((result) => {
        if (!result.ok) setWords((current) => insertAt(current, entry.word, entry.index));
      });
  }

  function remove(word: ShelfWord) {
    flush(); // a second removal finishes the first
    const index = words.findIndex((item) => item.word === word.word);
    if (index < 0) return;
    setWords((current) => current.filter((item) => item.word !== word.word));
    pendingRef.current = { word, index, timer: window.setTimeout(flush, UNDO_MS) };
    setPending(true);
  }

  function undo() {
    const entry = takePending();
    if (entry) setWords((current) => insertAt(current, entry.word, entry.index));
  }

  // Leaving the page finishes a removal that is still waiting.
  useEffect(
    () => () => {
      const entry = pendingRef.current;
      if (!entry) return;
      window.clearTimeout(entry.timer);
      pendingRef.current = null;
      void removeWordCardAction(entry.word.word).catch(() => undefined);
    },
    [],
  );

  return { words, pending, remove, undo };
}
