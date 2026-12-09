/**
 * A topic cut into numbered parts of five words (the phone's words map, permission phoneTwoMaps):
 * part 1 is its first five words, part 2 the next five, and so on. A part is played as one round of
 * the ladder. Nothing is stored about parts: which of them are finished is worked out from the words
 * the learner has finished. Pure and client-safe.
 */

import type { RoundPlan } from "@/lib/word-ladder/rounds";

/** Words in a part. */
export const PART_SIZE = 5;

/** The topic's words cut into parts. A single word left over joins the part before it (31 words: the last part has six). */
export function splitParts<T>(words: readonly T[]): T[][] {
  const parts: T[][] = [];
  for (let from = 0; from < words.length; from += PART_SIZE)
    parts.push(words.slice(from, from + PART_SIZE));
  if (parts.length > 1 && parts[parts.length - 1]!.length === 1) {
    const [left] = parts.pop()!;
    parts[parts.length - 1]!.push(left!);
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
