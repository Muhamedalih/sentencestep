/**
 * The stops and exams the learner put off with «later» (permission wordsFinal), kept in this browser: they
 * stay open in their place on the road, and the road stops offering them first.
 */

const keyOf = (userId: string) => `looma:words-later:${userId}`;

export function readLater(userId: string | null): ReadonlySet<string> {
  if (!userId) return new Set();
  try {
    const kept: unknown = JSON.parse(window.localStorage.getItem(keyOf(userId)) ?? "[]");
    return new Set(Array.isArray(kept) ? kept.filter((one) => typeof one === "string") : []);
  } catch {
    return new Set();
  }
}

export function putLater(userId: string, check: string): void {
  try {
    window.localStorage.setItem(
      keyOf(userId),
      JSON.stringify([...new Set([...readLater(userId), check])]),
    );
  } catch {
    // No storage: it is offered again on the next visit.
  }
}
