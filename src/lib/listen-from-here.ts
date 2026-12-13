import type { WordTiming } from "@/lib/voice/word-timing";

/** Seconds of silence (no typing, nothing playing) before the sentence plays again by itself. */
export const LISTEN_FROM_HERE_IDLE_MS = 2000;
/** The most automatic replays one sentence gets; the buttons always work. */
export const LISTEN_FROM_HERE_MAX_AUTO = 3;
/** How much earlier than the word's known start the clip begins, so its first sound is never cut. */
export const LISTEN_FROM_HERE_LEAD_SECONDS = 0.15;

/** Every word of the sentence with where it starts (the same words, in the same order, as getCurrentWordIndex counts). */
export function sentenceWords(text: string): { start: number; word: string }[] {
  return [...text.matchAll(/\S+/g)].map((match) => ({ start: match.index ?? 0, word: match[0] }));
}

/**
 * Where to start the clip for the word at `index`: its real start (minus a small
 * lead) when the sentence's word timings line up with its words, else undefined
 * (the caller then estimates from the word's place in the text).
 */
export function startSecondsFor(
  timings: readonly WordTiming[] | null | undefined,
  wordCount: number,
  index: number,
): number | undefined {
  if (!timings || timings.length !== wordCount) return undefined;
  const timing = timings[index];
  if (!timing || !Number.isFinite(timing.start)) return undefined;
  return Math.max(0, timing.start - LISTEN_FROM_HERE_LEAD_SECONDS);
}

/** The word as shown in the «يُعاد من …» tag: letters, digits and apostrophes only. */
export function tagWord(word: string): string {
  return word.replace(/[^\p{L}\p{N}'’-]/gu, "");
}
