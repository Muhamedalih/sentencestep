/**
 * The calm words step of the day's scene (permission sceneWordsCalm): no typing. Each word is heard
 * and its meaning chosen from four, then picked into its line from four of the scene's words, then
 * matched with its meaning. These are the pure parts: the order of the pick screens and their choices.
 */

import { seededShuffle } from "@/lib/word-ladder/random";

/** A pick screen: the word to find, and whether it is the second go after a miss. */
export interface CalmPick {
  wordId: string;
  retry: boolean;
}

/** A missed pick comes back this many screens later (or at the end, when fewer are left). */
export const CALM_RETRY_GAP = 2;

/** The pick screens of a round: every word once, in a shuffled order. */
export function calmPicks(wordIds: readonly string[], seed: string): CalmPick[] {
  return seededShuffle(wordIds, `${seed}:pick`).map((wordId) => ({ wordId, retry: false }));
}

/**
 * The queue after a miss at `position`: the same word again a few screens later. A retry that is
 * missed again does not come back a third time.
 */
export function withCalmRetry(queue: readonly CalmPick[], position: number): CalmPick[] {
  const missed = queue[position];
  if (!missed || missed.retry) return [...queue];
  const at = Math.min(position + 1 + CALM_RETRY_GAP, queue.length);
  return [...queue.slice(0, at), { wordId: missed.wordId, retry: true }, ...queue.slice(at)];
}

/** The four (or fewer, in a smaller scene) words to pick from: the right one and others of the scene. */
export function calmChoices(
  wordId: string,
  wordIds: readonly string[],
  seed: string,
  size = 4,
): string[] {
  const others = seededShuffle(
    wordIds.filter((id) => id !== wordId),
    `${seed}:${wordId}:others`,
  ).slice(0, Math.max(0, size - 1));
  return seededShuffle([wordId, ...others], `${seed}:${wordId}:choices`);
}
