/**
 * Right answers in a row in the words rounds (permission wordsMatch): kept for the open tab, so the
 * flame carries on from one round to the next. Any wrong answer puts it back to 0, and so does a
 * long pause (a learner coming back after half an hour starts a new run).
 */

/** After this long without an answer the run starts again. */
export const ANSWER_STREAK_IDLE_MS = 30 * 60 * 1000;

/** From this many right answers in a row the flame burns fully (it keeps that size after). */
export const ANSWER_STREAK_FULL = 4;

let count = 0;
let lastAt = 0;

/** The run as it stands now. */
export function currentAnswerStreak(now: number = Date.now()): number {
  if (count > 0 && now - lastAt > ANSWER_STREAK_IDLE_MS) count = 0;
  return count;
}

/** Counts one answer: a right one adds to the run, a wrong one ends it. Returns the new run. */
export function recordAnswer(correct: boolean, now: number = Date.now()): number {
  count = correct ? currentAnswerStreak(now) + 1 : 0;
  lastAt = now;
  return count;
}

/** How big the flame is for a run: 0 (hidden), 1 to 3 (growing), ANSWER_STREAK_FULL (burning fully). */
export function flameLevel(run: number): 0 | 1 | 2 | 3 | 4 {
  return Math.max(0, Math.min(ANSWER_STREAK_FULL, Math.floor(run))) as 0 | 1 | 2 | 3 | 4;
}

/** For tests only. */
export function resetAnswerStreakForTests(): void {
  count = 0;
  lastAt = 0;
}
