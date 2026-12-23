import { emptyProgressState, type ProgressState } from "./types";

/**
 * The signed-in learner's progress as this tab last saw it, so a section opened again draws at once and
 * its own read only corrects it (see useProgress). Never written to the device, and another account's is
 * never given.
 */
let kept: { userId: string; state: ProgressState } | null = null;

/** Keeps a whole state the server gave, or a change the learner just made to the one kept. */
export function keepProgress(userId: string, change: Partial<ProgressState>): void {
  const was = kept?.userId === userId ? kept.state : null;
  if (!was && !isWhole(change)) return;
  // What a lesson just earned is shown once, on its own finish page.
  kept = {
    userId,
    state: { ...(was ?? emptyProgressState), ...change, rewards: [], xpEarned: 0 },
  };
}

export const keptProgress = (userId: string): ProgressState | null =>
  kept?.userId === userId ? kept.state : null;

const isWhole = (change: Partial<ProgressState>) =>
  Object.keys(emptyProgressState).every((key) => key in change);
