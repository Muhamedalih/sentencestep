"use client";

import { useEffect, useState } from "react";

import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { loadDeskClipsAction } from "@/lib/core-1000/desk-actions";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

/** Read once in a tab: word -> url, "" when it has no clip. */
const kept = new Map<string, string>();

/** The ready clips of a few words (nothing is generated). A word without one is said by the browser. */
export function useClips(words: readonly string[]): (word: string) => string | undefined {
  const [, drawn] = useState(0);
  const quiet = useQuietCalls();
  const wanted = words.filter((word) => !kept.has(word)).join("|");
  useEffect(() => {
    if (!wanted) return;
    let live = true;
    const asked = wanted.split("|");
    void (quiet ? quietCall("deskClips", asked) : loadDeskClipsAction(asked))
      .then((found) => {
        for (const word of asked) kept.set(word, found[word] ?? "");
        if (live) drawn((n) => n + 1);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [wanted, quiet]);
  return (word) => kept.get(word) || undefined;
}
