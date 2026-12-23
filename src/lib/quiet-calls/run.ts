import type { QuietCalls, QuietName } from "./names";

export type QuietHandlers = QuietCalls;

/** Most arguments any of the calls takes. */
const MAX_ARGS = 3;

/** Reads `{ name, args }` and runs that call. Anything else is refused before a handler is reached. */
export async function runQuietCall(
  handlers: QuietHandlers,
  text: string | null,
): Promise<{ status: number; body: { value: unknown } | { error: string } }> {
  if (text === null) return { status: 413, body: { error: "too large" } };
  let asked: unknown;
  try {
    asked = JSON.parse(text);
  } catch {
    return { status: 400, body: { error: "bad request" } };
  }
  const { name, args } = (asked ?? {}) as { name?: unknown; args?: unknown };
  if (
    typeof name !== "string" ||
    !Object.hasOwn(handlers, name) ||
    !Array.isArray(args) ||
    args.length > MAX_ARGS
  )
    return { status: 400, body: { error: "bad request" } };
  try {
    const run = handlers[name as QuietName] as (...given: unknown[]) => Promise<unknown>;
    return { status: 200, body: { value: (await run(...args)) ?? null } };
  } catch (error) {
    console.error(`[quiet-call] ${name} failed`, error);
    return { status: 500, body: { error: "failed" } };
  }
}
