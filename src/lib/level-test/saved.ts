import { isTier } from "./levels";
import type { Tier } from "./engine";

/**
 * What is kept of the level test (permission levelTest): on a signed-in learner's account, in the data
 * every page already reads with the sign-in token (no table), and in this browser. Each account on a
 * shared phone has its own copy, and so does the guest.
 */
export interface SavedTest {
  /** Stages of the words road counted (0 to 10). */
  passed: number;
  /** Parts of the grammar course known (0 to 3), or null when no grammar was asked. */
  grammar: number | null;
  /** YYYY-MM-DD. */
  day: string;
}

/** As it is written in the account's data: short, because the sign-in token carries it. */
export type PackedTest = { p: number; g: number | null; d: string };

const within = (value: unknown, max: number): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= max;

export function packTest(test: SavedTest): PackedTest {
  return { p: test.passed, g: test.grammar, d: test.day };
}

/** The saved test, or null when there is none or it is not one. */
export function unpackTest(value: unknown): SavedTest | null {
  if (typeof value !== "object" || value === null) return null;
  const { p, g, d } = value as Partial<PackedTest>;
  if (!within(p, 10) || typeof d !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
  return { passed: p, grammar: within(g, 3) ? g : null, day: d };
}

/** The level of the grammar course to open (1 A1, 2 A2–B1, 3 B2) for the parts already known. */
export function grammarLevel(known: number): 1 | 2 | 3 {
  if (known <= 0) return 1;
  return known === 1 ? 2 : 3;
}

const tierKey = (owner: string | null) => `ss.level5.v1:${owner ?? "guest"}`;

/** The level chosen among the five in this browser. `owner`: the learner's id, or null for a guest. */
export function readTier(owner: string | null): Tier | null {
  try {
    const value: unknown = Number(window.localStorage.getItem(tierKey(owner)));
    return isTier(value) ? value : null;
  } catch {
    return null;
  }
}

export function writeTier(owner: string | null, tier: Tier | null): void {
  try {
    if (tier === null) window.localStorage.removeItem(tierKey(owner));
    else window.localStorage.setItem(tierKey(owner), String(tier));
  } catch {
    // Private mode: the three stored levels still work.
  }
}
