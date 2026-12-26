/**
 * Permission lessonLook: when each word of a story's sentence is said inside its own clip, so the word being
 * said can be lit while the voice reads.
 *
 * The times were measured from the clips themselves (src/data/story-word-times.json, by sentence id, in
 * hundredths of a second: the clip's length, then each word's start and end). They belong to one recording:
 * a clip of another length is another recording, and its times are then estimated from the words' lengths.
 */

/** One word: its start and its end, in seconds. Null for a word nobody says (a dash standing alone). */
export type WordTime = readonly [start: number, end: number] | null;

/** As kept in the file: [clip, start, end, start, end, …]; -1, -1 for a word that is not said. */
export type PackedWordTimes = readonly number[];

/** Two lengths of one recording never differ by more than this (each decoder rounds the last frame its own way). */
const SAME_CLIP_SECONDS = 0.15;
/** A word stays lit up to the next one, unless the voice rests longer than this between them. */
const REST_SECONDS = 0.3;
/** After its last word, or before a rest, the light goes out this much after the word's end. */
const LINGER_SECONDS = 0.12;
/** The light comes this much before the sound: the page needs a moment to draw it. */
const LEAD_SECONDS = 0.04;

export function sentenceWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

/** The words' times by their lengths, with the pauses a comma and a full stop make. */
export function estimateWordTimes(text: string, clipSeconds: number): WordTime[] {
  const words = sentenceWords(text);
  const weights = words.map((word) => {
    const letters = word.replace(/[^\p{L}\p{N}]/gu, "").length;
    return letters === 0 ? 0 : letters + 1.6;
  });
  const pauses = words.map((word, index) =>
    index === words.length - 1
      ? 0
      : /[.!?…]["'”’»]*$/.test(word)
        ? 5
        : /[,;:—–]["'”’»]*$/.test(word)
          ? 3
          : 0,
  );
  const total = [...weights, ...pauses].reduce((sum, value) => sum + value, 0);
  const lead = 0.06;
  const unit = Math.max(0.1, clipSeconds - lead - 0.25) / Math.max(1, total);
  let at = lead;
  return weights.map((weight, index) => {
    const start = at;
    const end = start + weight * unit;
    at = end + pauses[index]! * unit;
    return weight === 0 ? null : ([start, end] as const);
  });
}

/** The measured times when they are this very clip's, else the estimate. */
export function wordTimesFor(
  text: string,
  clipSeconds: number,
  packed: PackedWordTimes | undefined,
): WordTime[] {
  const count = sentenceWords(text).length;
  const measured =
    packed !== undefined &&
    packed.length === 1 + count * 2 &&
    Math.abs(packed[0]! / 100 - clipSeconds) <= SAME_CLIP_SECONDS;
  if (!measured) return estimateWordTimes(text, clipSeconds);
  return Array.from({ length: count }, (_, index) => {
    const start = packed[1 + index * 2]!;
    return start < 0 ? null : ([start / 100, packed[2 + index * 2]! / 100] as const);
  });
}

/** The word being said this many seconds into the clip, or null in a rest. */
export function wordAt(times: readonly WordTime[], seconds: number): number | null {
  const now = seconds + LEAD_SECONDS;
  let said: number | null = null;
  let nextStart = Infinity;
  for (let index = 0; index < times.length; index += 1) {
    const time = times[index];
    if (!time) continue;
    if (time[0] > now) {
      nextStart = time[0];
      break;
    }
    said = index;
  }
  if (said === null) return null;
  const end = times[said]![1];
  const holds = nextStart - end <= REST_SECONDS;
  return holds || now <= end + LINGER_SECONDS ? said : null;
}
