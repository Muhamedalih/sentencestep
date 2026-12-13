/**
 * What this browser remembers of the grammar stops (permission wordStops): the stops skipped (the map draws
 * them dashed, still open) and the ones finished here, so the map shows a stop as done the moment the learner
 * is back, before the rule course's own record is read again. Client-only; every call is safe without storage.
 */

const KEY = "ss.wordStops.v1";

export interface LocalStops {
  done: string[];
  skipped: string[];
}

export const stopKey = (topicId: string, n: number) => `${topicId}:${n}`;

export function readLocalStops(): LocalStops {
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? "{}") as Partial<LocalStops>;
    return {
      done: Array.isArray(raw.done) ? raw.done.filter((one) => typeof one === "string") : [],
      skipped: Array.isArray(raw.skipped)
        ? raw.skipped.filter((one) => typeof one === "string")
        : [],
    };
  } catch {
    return { done: [], skipped: [] };
  }
}

function write(next: LocalStops) {
  try {
    window.localStorage.setItem(
      KEY,
      JSON.stringify({ done: next.done.slice(-300), skipped: next.skipped.slice(-300) }),
    );
  } catch {
    // Private mode or full storage: the map just shows the stop as open.
  }
}

export function markStopSkipped(key: string) {
  const now = readLocalStops();
  if (now.done.includes(key) || now.skipped.includes(key)) return;
  write({ ...now, skipped: [...now.skipped, key] });
}

export function markStopDone(key: string) {
  const now = readLocalStops();
  write({
    done: now.done.includes(key) ? now.done : [...now.done, key],
    skipped: now.skipped.filter((one) => one !== key),
  });
}
