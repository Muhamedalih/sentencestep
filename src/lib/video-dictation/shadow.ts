/**
 * Shadowing in a video lesson (the "videoShadowing" permission): the pure rules the screen follows.
 * Nothing here touches the player or the page, so the tests can read every rule.
 */

/**
 * How the learner practises a video: listen to each sentence and read it aloud into the microphone
 * ("shadow"), watch it run on without stopping with each sentence and its meaning on screen ("flow";
 * a pause lets them type or say the sentence in hand), or type each sentence (as before).
 */
export type PracticeMode = "shadow" | "flow" | "write";

export const PRACTICE_MODES: readonly PracticeMode[] = ["shadow", "flow", "write"];

/** The learner's last choice, remembered per browser (a convenience only). */
export const MODE_STORAGE_KEY = "sentencestep:video-practice-mode";

/** The part a learner reached in a video, per video id: `${PART_STORAGE_PREFIX}${id}`. */
export const PART_STORAGE_PREFIX = "sentencestep:video-part:";

/** The ways a video was practised to its end, per video id (read by the library card). */
export const DONE_STORAGE_PREFIX = "sentencestep:video-done:";

/** A video longer than this many sentences is cut into parts. */
export const PART_THRESHOLD = 14;

/** About this many sentences make one part. */
export const PART_SIZE = 10;

/** A stored way of practising; the old "mix" (said and typed) is read as Shadow. */
export function parseMode(raw: string | null | undefined): PracticeMode | null {
  if (raw === "mix") return "shadow";
  return raw === "shadow" || raw === "flow" || raw === "write" ? raw : null;
}

/** The next way of practising, for the switch in the bar: Shadow, Flow, Write, Shadow... */
export function nextMode(mode: PracticeMode): PracticeMode {
  const at = PRACTICE_MODES.indexOf(mode);
  return PRACTICE_MODES[(at + 1) % PRACTICE_MODES.length] ?? "shadow";
}

/** One part of a video: sentences from `start` up to (not including) `end`. */
export interface VideoPart {
  start: number;
  end: number;
}

/**
 * Cuts a video's sentences into parts of about PART_SIZE. A short video is one part. The parts are as
 * even as possible (23 sentences: 12, 11), so no part is a short leftover.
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
 * The longest the microphone listens for one sentence: twice the sentence and three seconds more (a
 * learner reads slower than a native speaker), at least six seconds and at most thirty. It stops sooner
 * by itself once the learner has spoken and gone quiet.
 */
export function recordSeconds(startSeconds: number, endSeconds: number): number {
  const spoken = Math.max(0, endSeconds - startSeconds);
  return Math.min(30, Math.max(6, spoken * 2 + 3));
}

/**
 * In Flow, the sentence to show at this moment of the video: the last one that has begun (so a sentence
 * stays up through the silence after it), or the first while the video is still before it. -1 when there
 * are no sentences.
 */
export function flowIndexAt(
  sentences: readonly { startSeconds: number }[],
  time: number,
  from = 0,
  to = sentences.length,
): number {
  if (to <= from) return -1;
  let found = from;
  for (let at = from; at < to; at += 1) {
    if ((sentences[at]?.startSeconds ?? Infinity) <= time + 0.05) found = at;
    else break;
  }
  return found;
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
