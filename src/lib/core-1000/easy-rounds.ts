/**
 * Step 2 of the words road («stay in level»): each core round's first-try score is kept per stage in
 * this browser. Two rounds in a row of the same stage above 90% offer the stage's jump test, once.
 */
const KEY = "ss.core1000.easy";
export const EASY_SHARE = 0.9;
/** Below this share right, the next rounds of the stage teach 3 new words instead of 5. */
export const HARD_SHARE = 0.6;
export const HARD_ROUND_SIZE = 3;

interface EasyState {
  stage: number;
  streak: number;
  offered: number[];
  /** The stage whose last round was hard (below 60%), or 0. */
  hard: number;
}

function read(): EasyState {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<EasyState> | null;
    return {
      stage: Number(value?.stage) || 0,
      streak: Number(value?.streak) || 0,
      offered: Array.isArray(value?.offered) ? value.offered.map(Number) : [],
      hard: Number(value?.hard) || 0,
    };
  } catch {
    return { stage: 0, streak: 0, offered: [], hard: 0 };
  }
}

/** Keeps a finished round's score: the streak of easy rounds grows, or starts again. */
export function recordRound(stage: number, right: number, asked: number): void {
  if (asked === 0) return;
  const state = read();
  const easy = right / asked > EASY_SHARE;
  const streak = easy ? (state.stage === stage ? state.streak : 0) + 1 : 0;
  try {
    const hard = right / asked < HARD_SHARE ? stage : 0;
    localStorage.setItem(KEY, JSON.stringify({ ...state, stage, streak, hard }));
  } catch {
    // Private mode: the offer is simply not made.
  }
}

/** The stage whose jump test should be offered now (two easy rounds in a row, not offered yet). */
export function jumpOffer(): number | null {
  const state = read();
  return state.streak >= 2 && !state.offered.includes(state.stage) ? state.stage : null;
}

export function markJumpOffered(stage: number): void {
  const state = read();
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...state, offered: [...state.offered, stage] }));
  } catch {
    // Nothing to keep.
  }
}

/** The last round of this stage was hard: its next rounds are smaller, until one goes better. */
export function lastRoundHard(stage: number): boolean {
  return read().hard === stage;
}
