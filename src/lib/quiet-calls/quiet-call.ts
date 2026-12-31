import { QUIET_PATH, type QuietCalls, type QuietName } from "./names";

/** The calls that keep something on the account. */
const SAVES: ReadonlySet<QuietName> = new Set([
  "bankWord",
  "attempts",
  "roadSeen",
  "coreLevel",
  "studyTime",
]);
/** The answers still being saved: what is read next must already count them. */
const saving = new Set<Promise<unknown>>();

/**
 * Runs a server function without Next's router knowing (permission phoneVisual). A Server Action goes
 * through the router's own queue: a tap on a tab while one is still running throws that action's state
 * away and then *refreshes* the whole page, which empties the router's cache, so every section warmed
 * for an instant tap has to be fetched again. The phone's pages ask for several things as they open, so
 * nearly every quick tap paid that price. An action that writes a cookie (a renewed sign-in token) empties
 * it too, even with no tap at all. A plain request to our own route leaves the cache alone, and
 * the calls no longer wait for one another either.
 */
export async function quietCall<Name extends QuietName>(
  name: Name,
  ...args: Parameters<QuietCalls[Name]>
): Promise<Awaited<ReturnType<QuietCalls[Name]>>> {
  const saves = SAVES.has(name);
  if (!saves) await Promise.allSettled(saving);
  const sending = fetch(QUIET_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    // An answer is saved even when the page is left right after it.
    keepalive: saves,
    body: JSON.stringify({ name, args }),
  });
  if (saves) {
    saving.add(sending);
    const over = () => saving.delete(sending);
    sending.then(over, over);
  }
  const response = await sending;
  if (!response.ok) throw new Error(`quiet call ${name} answered ${response.status}`);
  const { value } = (await response.json()) as { value: Awaited<ReturnType<QuietCalls[Name]>> };
  return value;
}
