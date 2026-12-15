/**
 * The lines of «Put the events in order» (permission microMotion, see components/passages/event-order.tsx):
 * pure, so they are tested on their own.
 */

import type { Passage } from "@/lib/passages/types";

/** One line of the card: its place in the episode (0 = first) and its text. */
export interface EventLine {
  id: string;
  rank: number;
  en: string;
}

const LINES = 4;
/** Lines short enough to read at a glance and long enough to say something. */
const MIN_CHARS = 24;
const MAX_CHARS = 120;
/** The order the four lines are dealt in: none of them starts in its own place. */
const DEAL = [2, 0, 3, 1];

/**
 * Four lines from across the episode, in the episode's order: the sentences are taken in reading
 * order (sections, then sentences), the ones of a readable length kept, and one is picked from each
 * quarter. Null when the episode has too few such lines.
 */
export function pickEventLines(passage: Pick<Passage, "sections">): EventLine[] | null {
  const lines = [...passage.sections]
    .sort((a, b) => a.order - b.order)
    .flatMap((section) => [...section.sentences].sort((a, b) => a.order - b.order))
    .filter((sentence) => {
      const length = sentence.en.trim().length;
      return length >= MIN_CHARS && length <= MAX_CHARS;
    });
  if (lines.length < LINES) return null;
  return Array.from({ length: LINES }, (_unused, rank) => {
    const sentence = lines[Math.floor(((rank + 0.5) * lines.length) / LINES)]!;
    return { id: sentence.id, rank, en: sentence.en.trim() };
  });
}

/** The lines as they are first shown: shuffled so that none is in its own place. */
export function dealEventLines(lines: EventLine[]): EventLine[] {
  return DEAL.map((index) => lines[index]!).filter(Boolean);
}
