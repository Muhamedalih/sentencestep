/**
 * The words the level check, the quick checks and the jump tests already asked in this browser. Every
 * answer is shown right after it is given, so a check taken again asks other words first.
 */
const KEY = "ss.core1000.asked";
const KEEP = 600;

export function readAsked(): ReadonlySet<string> {
  try {
    const ids: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return new Set(Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

export function rememberAsked(id: string): void {
  try {
    const ids = [...readAsked()].filter((one) => one !== id);
    window.localStorage.setItem(KEY, JSON.stringify([...ids, id].slice(-KEEP)));
  } catch {
    // Private mode: the next check may ask the same words.
  }
}
