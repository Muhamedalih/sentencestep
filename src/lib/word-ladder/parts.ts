/**
 * A topic cut into numbered parts of four words, three only where the count needs it (the phone's
 * words map, permission phoneTwoMaps): the same split as the laptop's rounds (roundSizes), which the
 * order of a round is built for (five words gave every lesson 25 screens or more, and the fifth word
 * met its letters right after meeting it). A part is played as one round of the ladder. Nothing is
 * stored about parts: which of them are finished is worked out from the words the learner has
 * finished. Pure and client-safe.
 */

import { LADDER_ROUND_SIZE, roundSizes, type RoundPlan } from "@/lib/word-ladder/rounds";

/** Words in a part (a few parts have three). */
export const PART_SIZE = LADDER_ROUND_SIZE;

/** The topic's words cut into parts, in order: fours, then the threes the count needs (25 words: four fours and three threes; 5 words: a three and a two). */
export function splitParts<T>(words: readonly T[]): T[][] {
  const parts: T[][] = [];
  let from = 0;
  for (const size of roundSizes(words.length)) {
    parts.push(words.slice(from, from + size));
    from += size;
  }
  return parts;
}

export interface PartProgress {
  /** From 1. */
  number: number;
  met: number;
  total: number;
  done: boolean;
}

/** Each part of a topic with how many of its words are finished. */
export function partProgress(
  wordIds: readonly string[],
  completed: ReadonlySet<string>,
): PartProgress[] {
  return splitParts(wordIds).map((ids, index) => {
    const met = ids.reduce((n, id) => n + (completed.has(id) ? 1 : 0), 0);
    return { number: index + 1, met, total: ids.length, done: met === ids.length };
  });
}

/** The first part with a word not finished yet, from 1; null when the topic is finished. */
export function openPart(
  wordIds: readonly string[],
  completed: ReadonlySet<string>,
): number | null {
  return partProgress(wordIds, completed).find((part) => !part.done)?.number ?? null;
}

/**
 * Part `number` as a round, all of its words in it (a part is always played whole). `done` counts the
 * topic's finished words outside it, so the finish page's "N of M" is right. Null when there is no
 * such part.
 */
export function planPart<T extends { id: string }>(
  words: readonly T[],
  number: number,
  completed: ReadonlySet<string>,
): RoundPlan<T> | null {
  const parts = splitParts(words);
  const part = parts[number - 1];
  if (!part) return null;
  const inPart = new Set(part.map((word) => word.id));
  const done = words.reduce(
    (n, word) => n + (completed.has(word.id) && !inPart.has(word.id) ? 1 : 0),
    0,
  );
  return { words: part, number, count: parts.length, done, total: words.length };
}
