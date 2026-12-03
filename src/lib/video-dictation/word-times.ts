import wordTimes from "@/data/videos/word-times.json";

/**
 * When each word of a Video sentence starts, in seconds of the whole YouTube video, measured from the
 * voice itself (scripts/video-prep/word-times.ts: YouTube's word-by-word captions checked against the
 * loudness, or the forced aligner for a video file we hold). A sentence that could not be measured has
 * no entry, and then no word is lit: a guessed light that runs ahead of or behind the voice is worse
 * than none.
 */
const TIMES = wordTimes as Record<string, readonly number[]>;

/** The measured word starts of a sentence, or null when it has none (or its words changed since). */
export function wordStarts(sentence: {
  id: string;
  en: string;
  wordStarts?: readonly number[];
}): readonly number[] | null {
  const starts = sentence.wordStarts ?? TIMES[sentence.id];
  if (!starts) return null;
  const count = sentence.en.split(/\s+/).filter(Boolean).length;
  return starts.length === count ? starts : null;
}

/** How long after the sentence's end its last word stays lit (the sound fades a little after the stop). */
const LAST_WORD_TAIL = 0.25;

/**
 * The word being said at `time`: the last word that has started, -1 before the first one and once the
 * sentence is over (music or a pause after it lights nothing), and null when the sentence has no
 * measured times (light nothing).
 */
export function spokenWord(
  sentence: { id: string; en: string; endSeconds: number; wordStarts?: readonly number[] },
  time: number,
): number | null {
  const starts = wordStarts(sentence);
  if (!starts) return null;
  if (time > sentence.endSeconds + LAST_WORD_TAIL) return -1;
  let lit = -1;
  for (let at = 0; at < starts.length; at += 1) {
    if ((starts[at] ?? Infinity) <= time) lit = at;
    else break;
  }
  return lit;
}

/**
 * A smooth playhead for lighting words: YouTube's player reports its time in steps (a fresh value only
 * every few frames), so between two reports the time is carried forward by the clock at the playback
 * rate, never more than half a second past the last report and never backwards inside one report.
 */
export function smoothClock(): (reported: number, now: number, rate: number) => number {
  let base = Number.NaN;
  let at = 0;
  let last = Number.NaN;
  return (reported, now, rate) => {
    if (reported !== base) {
      base = reported;
      at = now;
    }
    const carried = base + Math.min(0.5, Math.max(0, ((now - at) / 1000) * rate));
    // A fresh report a little behind the carried time does not pull the light back a word.
    const out = Number.isFinite(last) && carried < last && last - carried < 0.12 ? last : carried;
    last = out;
    return out;
  };
}
