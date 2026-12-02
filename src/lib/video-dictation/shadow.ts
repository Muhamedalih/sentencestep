/**
 * Shadowing in a video lesson (the "videoShadowing" permission): the pure rules the screen follows.
 * Nothing here touches the player or the page, so the tests can read every rule.
 */

/** How the learner practises a video: say each sentence, type it (as before), or both mixed. */
export type PracticeMode = "shadow" | "write" | "mix";

export const PRACTICE_MODES: readonly PracticeMode[] = ["shadow", "write", "mix"];

/** The learner's last choice, remembered per browser (a convenience only). */
export const MODE_STORAGE_KEY = "sentencestep:video-practice-mode";

/** The part a learner reached in a video, per video id: `${PART_STORAGE_PREFIX}${id}`. */
export const PART_STORAGE_PREFIX = "sentencestep:video-part:";

/** The ways a video was practised to its end, per video id (read by the library card). */
export const DONE_STORAGE_PREFIX = "sentencestep:video-done:";

/** In Mix, every fifth sentence (the 5th, 10th, ...) is typed; the others are said. */
export const MIX_WRITE_EVERY = 5;

/** A video longer than this many sentences is cut into parts. */
export const PART_THRESHOLD = 14;

/** About this many sentences make one part. */
export const PART_SIZE = 10;

/** The three steps of one sentence in Shadow: hear it with the words, hear it without them, say it with the speaker. */
export type ShadowStep = 0 | 1 | 2;

export function parseMode(raw: string | null | undefined): PracticeMode | null {
  return raw === "shadow" || raw === "write" || raw === "mix" ? raw : null;
}

/** The next way of practising, for the switch in the bar: Shadow, Write, Mix, Shadow... */
export function nextMode(mode: PracticeMode): PracticeMode {
  const at = PRACTICE_MODES.indexOf(mode);
  return PRACTICE_MODES[(at + 1) % PRACTICE_MODES.length] ?? "shadow";
}

/** Whether the sentence at this index (0-based) is said aloud (true) or typed (false). */
export function isSpoken(mode: PracticeMode, index: number): boolean {
  if (mode === "shadow") return true;
  if (mode === "write") return false;
  return (index + 1) % MIX_WRITE_EVERY !== 0;
}

/** One part of a video: sentences from `start` up to (not including) `end`. */
export interface VideoPart {
  start: number;
  end: number;
}

/**
 * Cuts a video's sentences into parts of about PART_SIZE. A short video is one part. The parts are as
 * even as possible (23 sentences: 8, 8, 7), so no part is a short leftover.
 */
export function splitParts(count: number): VideoPart[] {
  if (count <= 0) return [];
  if (count <= PART_THRESHOLD) return [{ start: 0, end: count }];
  const parts = Math.round(count / PART_SIZE);
  const base = Math.floor(count / parts);
  const extra = count % parts;
  const result: VideoPart[] = [];
  let start = 0;
  for (let at = 0; at < parts; at += 1) {
    const size = base + (at < extra ? 1 : 0);
    result.push({ start, end: start + size });
    start += size;
  }
  return result;
}

/** The part a sentence belongs to (0 when out of range). */
export function partOf(parts: readonly VideoPart[], index: number): number {
  const at = parts.findIndex((part) => index >= part.start && index < part.end);
  return at < 0 ? 0 : at;
}

/** A remembered part number, checked against the video's parts (a bad or old value starts at part 0). */
export function parseStoredPart(raw: string | null | undefined, parts: number): number {
  const value = Number(raw);
  return Number.isInteger(value) && value >= 0 && value < parts ? value : 0;
}

/**
 * How long the learner's turn lasts after a sentence: half as long again as the sentence itself, at
 * least two seconds and at most twelve, and longer when the video plays slower.
 */
export function turnSeconds(startSeconds: number, endSeconds: number, rate = 1): number {
  const spoken = Math.max(0, endSeconds - startSeconds) / Math.max(0.25, rate);
  return Math.min(12, Math.max(2, spoken * 1.5));
}

/**
 * The next sentence to go to. With a list (only the hard sentences) it is the next one of the list;
 * otherwise the next sentence of the part. `null` when the part (or the list) is finished.
 */
export function nextIndex(
  current: number,
  part: VideoPart,
  only: readonly number[] | null,
): number | null {
  if (only) {
    const at = only.indexOf(current);
    const next = at < 0 ? only.find((candidate) => candidate > current) : only[at + 1];
    return next === undefined ? null : next;
  }
  const next = current + 1;
  return next < part.end ? next : null;
}

/** The word being said at this moment of a sentence, by its letters (an estimate: speech is not even). */
export function spokenWordIndex(
  text: string,
  startSeconds: number,
  endSeconds: number,
  time: number,
): number {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return -1;
  const length = endSeconds - startSeconds;
  if (length <= 0 || time < startSeconds) return -1;
  const share = Math.min(1, (time - startSeconds) / length);
  const total = words.reduce((sum, word) => sum + word.length + 1, 0);
  const target = share * total;
  let passed = 0;
  for (let at = 0; at < words.length; at += 1) {
    passed += (words[at]?.length ?? 0) + 1;
    if (passed >= target) return at;
  }
  return words.length - 1;
}

/** Whole minutes spoken, rounded up from the seconds (never "0 min" after speaking). */
export function spokenMinutes(seconds: number): number {
  return seconds <= 0 ? 0 : Math.max(1, Math.round(seconds / 60));
}
