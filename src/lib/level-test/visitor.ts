/**
 * Permission fiveLevels (a first-time visitor feature, see src/lib/rollouts/catalog.ts): the first run
 * asks for one of five levels and then shows what three months bring, in place of the three levels and
 * the tips. Decided in the browser, like the short first run: `?levels=new` or `?levels=old` pins it, a
 * stored choice is kept, otherwise a share of new visitors is picked at random once (none while the
 * permission is "Admins only"). Free of window imports, for the tests; the browser half is visitor-browser.ts.
 */
export const FIVE_LEVELS_STORAGE_KEY = "looma:fiveLevels";
export const FIVE_LEVELS_SEARCH_PARAM = "levels";

export type LevelsLook = "new" | "old";

export function isLevelsLook(value: unknown): value is LevelsLook {
  return value === "new" || value === "old";
}

export function levelsLookFromSearch(search: string): LevelsLook | null {
  const value = new URLSearchParams(search).get(FIVE_LEVELS_SEARCH_PARAM);
  return isLevelsLook(value) ? value : null;
}

/** The share (0 to 100) the public config route reported, or 0 when missing. */
export function levelsShareFromConfig(config: unknown): number {
  const share = (config as { fiveLevels?: { share?: unknown } } | null)?.fiveLevels?.share;
  if (typeof share !== "number" || !Number.isFinite(share)) return 0;
  return Math.min(100, Math.max(0, share));
}

/** Which look this visitor gets, and whether to keep it: with no share open nobody is drawn or stored. */
export function decideLevelsLook(input: {
  pinned: LevelsLook | null;
  sharePercent: number;
  random: number;
}): { look: LevelsLook; remember: boolean } {
  if (input.pinned) return { look: input.pinned, remember: true };
  if (input.sharePercent <= 0) return { look: "old", remember: false };
  return { look: input.random < input.sharePercent / 100 ? "new" : "old", remember: true };
}
