"use client";

import { useEffect, useMemo, useState } from "react";

import type { Pic } from "@/data/word-acts/kit";
import { PICTURE_PARTS } from "@/data/word-acts";
import { CORE_WORDS, coreGroupId } from "@/lib/core-1000/model";
import { calmMove, type MoveName } from "@/lib/word-acts/moves";

/** Where a word's picture is: its own id or its twin's in a topic (the same word in the same sense). */
let places: Map<string, { part: string; word: string }> | null = null;
function placeOf(id: string) {
  places ??= new Map(
    CORE_WORDS.flatMap((entry) =>
      [entry.id, ...entry.twins].map(
        (one) => [one, { part: coreGroupId(entry.stage, entry.part), word: entry.word }] as const,
      ),
    ),
  );
  return places.get(id) ?? null;
}

const loaded = new Map<string, Readonly<Record<string, Pic>>>();
let moves: ReadonlyMap<string, MoveName> | null = null;

export interface Acts {
  /** The word's picture, or null when it is not drawn (or not here yet). */
  pic: (id: string) => Pic | null;
  move: (word: string) => MoveName;
}

/** The pictures and moves of these words; they load in the background and nothing waits for them. */
export function useActs(words: readonly { id: string }[], on: boolean): Acts {
  const [version, setVersion] = useState(0);
  const parts = useMemo(
    () =>
      [...new Set(words.map((word) => placeOf(word.id)?.part))].filter(
        (part): part is string => part !== undefined && part in PICTURE_PARTS,
      ),
    [words],
  );
  useEffect(() => {
    if (!on) return;
    let here = true;
    const arrived = () => here && setVersion((n) => n + 1);
    for (const part of parts) {
      if (loaded.has(part)) continue;
      PICTURE_PARTS[part]!()
        .then(({ PICS }) => {
          loaded.set(part, PICS);
          arrived();
        })
        .catch((error: unknown) => console.error("[word-acts] pictures failed to load", error));
    }
    if (!moves)
      import("@/data/word-acts/word-moves")
        .then(({ WORD_MOVES }) => {
          moves = WORD_MOVES;
          arrived();
        })
        .catch(() => {});
    return () => {
      here = false;
    };
  }, [parts, on]);

  return useMemo(
    () => ({
      pic: (id) => {
        const place = on ? placeOf(id) : null;
        return (place && loaded.get(place.part)?.[place.word]) ?? null;
      },
      move: (word) => moves?.get(word.toLowerCase()) ?? calmMove(word),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `version` says that something has loaded
    [on, version],
  );
}
