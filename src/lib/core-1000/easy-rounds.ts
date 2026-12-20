/**
 * Step 2 of the words road («stay in level»): each core round's first-try score is kept per stage in
 * this browser. Two rounds in a row of the same stage above 90% offer the stage's jump test, once.
 */
const KEY = "ss.core1000.easy";
export const EASY_SHARE = 0.9;

interface EasyState {
  stage: number;
  streak: number;
  offered: number[];
}

function read(): EasyState {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<EasyState> | null;
    return {
      stage: Number(value?.stage) || 0,
      streak: Number(value?.streak) || 0,
      offered: Array.isArray(value?.offered) ? value.offered.map(Number) : [],
    };
  } catch {
    return { stage: 0, streak: 0, offered: [] };
  }
}

/** Keeps a finished round's score: the streak of easy rounds grows, or starts again. */
export function recordRound(stage: number, right: number, asked: number): void {
  if (asked === 0) return;
  const state = read();
  const easy = right / asked > EASY_SHARE;
  const streak = easy ? (state.stage === stage ? state.streak : 0) + 1 : 0;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...state, stage, streak }));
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
