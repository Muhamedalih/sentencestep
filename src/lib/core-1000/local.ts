/**
 * What this browser remembers of «الأساس» (permission core1000): the placement check's result (the
 * stages it counted for the learner), whether the check was offered, and the stage finishes already
 * shown. Each account on a shared phone has its own copy, and so does the guest: a level must never
 * pass from one learner to the next. (The first key, "ss.core1000", named no one and is not read.)
 */

const keyOf = (owner: string | null) => `ss.core1000.v2:${owner ?? "guest"}`;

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
  /**
   * The level test (permission levelTest) was offered: kept apart again, so a learner with only a result
   * of the check before it is offered the test once too.
   */
  offeredTest: boolean;
}

const EMPTY: CoreLocal = {
  passed: 0,
  offered: false,
  celebrated: [],
  offeredRoad: false,
  offeredTest: false,
};

/** `owner`: the signed-in learner's id, or null for a guest. */
export function readCoreLocal(owner: string | null): CoreLocal {
  try {
    const raw = window.localStorage.getItem(keyOf(owner));
    if (!raw) return EMPTY;
    const value = JSON.parse(raw) as Partial<CoreLocal>;
    return {
      passed: Number.isInteger(value.passed) ? Math.max(0, Math.min(10, value.passed!)) : 0,
      offered: value.offered === true,
      offeredRoad: value.offeredRoad === true,
      offeredTest: value.offeredTest === true,
      celebrated: Array.isArray(value.celebrated)
        ? value.celebrated.filter((n): n is number => Number.isInteger(n))
        : [],
    };
  } catch {
    return EMPTY;
  }
}

export function writeCoreLocal(owner: string | null, change: Partial<CoreLocal>): CoreLocal {
  const next = { ...readCoreLocal(owner), ...change };
  try {
    window.localStorage.setItem(keyOf(owner), JSON.stringify(next));
  } catch {
    // Private mode or full storage: the screens still work for this visit.
  }
  return next;
}

/**
 * A guest who took the check and then signed in keeps the result: the guest's copy becomes this
 * account's, once, and only when neither the account nor its own copy has one. Answers its copy.
 */
export function claimCoreLocal(owner: string, accountLevel: number | null): CoreLocal {
  const mine = readCoreLocal(owner);
  if (accountLevel !== null || mine.offeredRoad || mine.offered) return mine;
  const guest = readCoreLocal(null);
  if (!guest.offeredRoad && !guest.offered) return mine;
  try {
    window.localStorage.removeItem(keyOf(null));
  } catch {
    return mine;
  }
  return writeCoreLocal(owner, guest);
}
