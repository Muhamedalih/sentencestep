/**
 * What this browser remembers of «الأساس» (permission core1000): the placement check's result (the
 * stages it counted for the learner), whether the check was offered, and the stage finishes already
 * shown. Kept here and nowhere else, so the path adds no read or write on the server.
 */

const KEY = "ss.core1000";

export interface CoreLocal {
  /** Stages the placement check counted (0: none). */
  passed: number;
  /** The check was offered (taken or declined): it is not offered again by itself. */
  offered: boolean;
  /** Stages whose finish screen was shown. */
  celebrated: number[];
  /**
   * The adaptive level check of the words road (permission wordsOneRoad) was offered: kept apart from
   * `offered`, so a learner who saw the old 40-word check is offered the new one once too.
   */
  offeredRoad: boolean;
}

const EMPTY: CoreLocal = { passed: 0, offered: false, celebrated: [], offeredRoad: false };

export function readCoreLocal(): CoreLocal {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const value = JSON.parse(raw) as Partial<CoreLocal>;
    return {
      passed: Number.isInteger(value.passed) ? Math.max(0, Math.min(10, value.passed!)) : 0,
      offered: value.offered === true,
      offeredRoad: value.offeredRoad === true,
      celebrated: Array.isArray(value.celebrated)
        ? value.celebrated.filter((n): n is number => Number.isInteger(n))
        : [],
    };
  } catch {
    return EMPTY;
  }
}

export function writeCoreLocal(change: Partial<CoreLocal>): CoreLocal {
  const next = { ...readCoreLocal(), ...change };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or full storage: the screens still work for this visit.
  }
  return next;
}
