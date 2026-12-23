/**
 * What the server last said of a learner's day, kept for this tab only: a page opened again draws it at
 * once while its own read runs. Null is an answer too (nothing to review). Another account, or another
 * day, starts from nothing (undefined).
 */
export function createDayMemory<Day>() {
  let kept: { userId: string; todayISO: string; day: Day | null } | null = null;
  return {
    keep(userId: string, todayISO: string, day: Day | null): void {
      kept = { userId, todayISO, day };
    },
    read: (userId: string, todayISO: string): Day | null | undefined =>
      kept?.userId === userId && kept.todayISO === todayISO ? kept.day : undefined,
  };
}
