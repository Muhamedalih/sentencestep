import { addDays } from "@/lib/features/streak-freeze";

/**
 * Home never starts from nothing (permission headStart; approved mock-up:
 * reports/head-start-2026-12-26/index.html): the day's stairs stand on one small green step, already
 * climbed, that names something the learner really did. Pure and client-safe.
 */

/** Yesterday's practice, the first visit's five words, or coming back after days away. */
export type HeadStart = "yesterday" | "words" | "back";

export function headStart(day: {
  todayISO: string;
  /** The days they practised lately; bridged days (a freeze, the grace day) are not among them. */
  activeDays: readonly string[];
  /** The day this browser finished the first visit, with its five words. */
  firstWordsOn: string | null;
  /** They finished an episode other than today's, whenever that was. */
  finishedBefore: boolean;
}): HeadStart | null {
  const { todayISO, activeDays, firstWordsOn, finishedBefore } = day;
  if (activeDays.includes(addDays(todayISO, -1))) return "yesterday";
  if (firstWordsOn === todayISO) return "words";
  // Nothing is made up for someone who has done nothing yet: their stairs stay as they are.
  return finishedBefore || activeDays.some((one) => one < todayISO) ? "back" : null;
}

/** What is left is said only near the end, once something is done: early on it would only weigh. */
export function saysWhatIsLeft(done: number, total: number): boolean {
  const left = total - done;
  return done > 0 && left > 0 && left <= 2;
}

/**
 * The day's words with an easy one first, so the bar moves at once: the likeliest remembered of them that
 * was not missed last time. The same words, and the others keep their order (the most likely forgotten
 * first). `words` come in that order.
 */
export function easyWordFirst<Word>(
  words: readonly Word[],
  missedLast: (word: Word) => boolean,
): Word[] {
  const at = words.findLastIndex((word) => !missedLast(word));
  if (at <= 0) return [...words];
  return [words[at]!, ...words.slice(0, at), ...words.slice(at + 1)];
}
