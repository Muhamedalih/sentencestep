/**
 * The rules of «What happens next?» (permission seriesGuess): which episode asks, when the next one
 * opens and what the learner chose. Pure: no screen and no database here.
 */

import { SERIES_GUESSES, type SeriesGuess } from "@/data/passages/series-guesses";

export * from "./series-guess-local";

/** The guess made at the end of this episode, or null (no next episode written yet, or no series). */
export function guessAfter(passageId: string): SeriesGuess | null {
  return SERIES_GUESSES.find((guess) => guess.after === passageId) ?? null;
}

/** The guess this episode answers, or null. */
export function guessAnsweredBy(passageId: string): SeriesGuess | null {
  return SERIES_GUESSES.find((guess) => guess.next === passageId) ?? null;
}

/**
 * An episode opens the day after the one before it was finished, on the learner's own calendar. It is
 * closed only while that day lasts, and never once the learner has started reading it.
 */
export function opensTomorrow(args: {
  previousCompletedAt: string | null | undefined;
  /** Parts of THIS episode already finished. */
  sectionsDone: number;
  todayISO: string;
  dayOf: (iso: string) => string;
}): boolean {
  const { previousCompletedAt, sectionsDone, todayISO, dayOf } = args;
  if (sectionsDone > 0 || !previousCompletedAt) return false;
  return dayOf(previousCompletedAt) === todayISO;
}
