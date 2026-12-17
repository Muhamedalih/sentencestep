/**
 * The calm words step of the day's scene (permission sceneWordsCalm): no typing. Each word is met and
 * said aloud (optional), then picked into its line from four of the scene's words, then matched with
 * its meaning. These are the pure parts: the order of the pick screens, their choices, and the lenient
 * check of a word said aloud.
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

export type SpokenVerdict = "right" | "close" | "nothing";

function letters(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^a-z' -]+/g, " ")
    .trim();
}

function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = row[0]!;
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const above = row[j]!;
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length]!;
}

/** Letters a recogniser may get wrong in a word this long: none in a short word, one from five, two from ten. */
function allowedSlip(word: string): number {
  return word.length >= 10 ? 2 : word.length >= 5 ? 1 : 0;
}

/**
 * Whether what the recogniser heard is the word: the same word anywhere in it, or joined from its
 * parts ("snow plow" for "snowplow"), or a letter off (two in a long word: "laundrette" for
 * "launderette", "unauthorized" for "unauthorised"). Anything else heard is "close": the learner is never told it was
 * wrong. Nothing heard is "nothing".
 */
export function judgeSpokenWord(heard: string, word: string): SpokenVerdict {
  const target = letters(word).replace(/[\s-]+/g, "");
  const said = letters(heard);
  if (!said) return "nothing";
  if (!target) return "right";
  const tokens = said.split(/[\s-]+/).filter(Boolean);
  const joined = tokens.join("");
  if (joined === target) return "right";
  const near = (token: string) =>
    token === target ||
    token.replace(/'s$/, "") === target ||
    distance(token, target) <= allowedSlip(target);
  if (tokens.some(near)) return "right";
  // Two or three heard pieces joined ("in spector").
  for (let i = 0; i < tokens.length; i += 1) {
    for (let n = 2; n <= 3 && i + n <= tokens.length; n += 1) {
      if (near(tokens.slice(i, i + n).join(""))) return "right";
    }
  }
  return "close";
}
