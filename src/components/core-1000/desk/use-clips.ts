"use client";

import { useEffect, useState } from "react";

import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { loadDeskClipsAction } from "@/lib/core-1000/desk-actions";
import type { CoreSet } from "@/lib/core-1000/model";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

/** Read once in a tab: topic and word -> url, "" when it has no clip. */
const kept = new Map<string, string>();

/**
 * The ready clips of a few words (nothing is generated). A word without one is silent. `topic`: the German
 * topic they are read in, whose own voices say them.
 */
export function useClips(
  words: readonly string[],
  topic?: string,
): (word: string) => string | undefined {
  const [, drawn] = useState(0);
  const quiet = useQuietCalls();
  const keyOf = (word: string) => (topic ? `${topic}:${word}` : word);
  const wanted = words.filter((word) => !kept.has(keyOf(word))).join("|");
  useEffect(() => {
    if (!wanted) return;
    let live = true;
    const asked = wanted.split("|");
    void (quiet ? quietCall("deskClips", asked, topic) : loadDeskClipsAction(asked, topic))
      .then((found) => {
        for (const word of asked) kept.set(topic ? `${topic}:${word}` : word, found[word] ?? "");
        if (live) drawn((n) => n + 1);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [wanted, quiet, topic]);
  return (word) => kept.get(keyOf(word)) || undefined;
}

/** The clips of a set's words, asked as they are written. */
export function useSetClips(set: CoreSet): (word: string) => string | undefined {
  // English clips are kept under the small letters; a German noun is not the same word without its capital.
  const spelt = (word: string) => (set.groupId ? word : word.toLowerCase());
  const clip = useClips(
    set.words.map((word) => spelt(word.word)),
    set.groupId,
  );
  return (word) => clip(spelt(word));
}
