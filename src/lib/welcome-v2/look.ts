/**
 * Permission welcomeV2 (a first-time visitor feature, see src/lib/rollouts/catalog.ts): the start page
 * «فحمي هادئ» — soft charcoal instead of black, a Google button beside «Start the first lesson», the
 * typed intro-lesson card — and the same look on the steps after it and on the sign-in pages.
 *
 * Decided in the browser, like the short first run (src/lib/first-run/variant.ts): `?welcome=v2` or
 * `?welcome=old` pins it, a stored choice is kept, and otherwise a share of new visitors is picked at
 * random once — none while the permission is "Admins only". Kept free of window imports so tests can
 * use it; the browser half is browser.ts.
 */

export const WELCOME_V2_STORAGE_KEY = "looma:welcomeV2";
export const WELCOME_V2_SEARCH_PARAM = "welcome";

export type WelcomeLook = "v2" | "old";

export function isWelcomeLook(value: unknown): value is WelcomeLook {
  return value === "v2" || value === "old";
}

export function welcomeLookFromSearch(search: string): WelcomeLook | null {
  const value = new URLSearchParams(search).get(WELCOME_V2_SEARCH_PARAM);
  return isWelcomeLook(value) ? value : null;
}

/** The share (0 to 100) the public config route reported for welcomeV2, or 0 when missing. */
export function welcomeShareFromConfig(config: unknown): number {
  const share = (config as { welcomeV2?: { share?: unknown } } | null)?.welcomeV2?.share;
  if (typeof share !== "number" || !Number.isFinite(share)) return 0;
  return Math.min(100, Math.max(0, share));
}

/**
 * Which look this visitor gets and whether to remember it. The address wins, then a stored choice;
 * with no share switched on nobody is randomized and nothing is stored, so the day a share opens
 * every new visitor is assigned fresh.
 */
export function decideWelcomeLook(input: {
  forced: WelcomeLook | null;
  stored: WelcomeLook | null;
  sharePercent: number;
  random: number;
}): { look: WelcomeLook; remember: boolean } {
  if (input.forced) return { look: input.forced, remember: true };
  if (input.stored) return { look: input.stored, remember: true };
  if (input.sharePercent <= 0) return { look: "old", remember: false };
  return { look: input.random < input.sharePercent / 100 ? "v2" : "old", remember: true };
}
