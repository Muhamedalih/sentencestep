/**
 * The videos this browser opened, most recent first: what the library's «Continue» card picks from
 * (permission videoLevelLibrary). Kept per browser, like a video's reached part (see shadow.ts); the
 * site sends nothing for it.
 */
export const OPENED_STORAGE_KEY = "sentencestep:video-opened";
const MAX_REMEMBERED = 40;

/** The stored list read back, anything malformed dropped. */
export function parseOpened(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter((id): id is string => typeof id === "string").slice(0, MAX_REMEMBERED)
      : [];
  } catch {
    return [];
  }
}

/** The list with `id` moved to the front. */
export function withOpened(list: readonly string[], id: string): string[] {
  return [id, ...list.filter((other) => other !== id)].slice(0, MAX_REMEMBERED);
}

/** Remembers that this browser opened the video; storage that is blocked is ignored. */
export function rememberOpenedVideo(id: string): void {
  try {
    const list = parseOpened(window.localStorage.getItem(OPENED_STORAGE_KEY));
    window.localStorage.setItem(OPENED_STORAGE_KEY, JSON.stringify(withOpened(list, id)));
  } catch {
    // Storage is blocked: the library simply has no «Continue» for this browser.
  }
}
