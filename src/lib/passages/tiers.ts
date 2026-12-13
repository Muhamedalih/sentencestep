/**
 * The level tabs of the Passages and Series lists on a phone (see PhoneLevelBar): which tab a
 * passage level, or the learner's chosen level, falls under. Plain functions, so a server page can
 * use them too.
 */

import type { Difficulty } from "@/lib/levels";
import type { PassageLevel } from "@/lib/passages/types";

/** The three tabs a passage or a series can fall under (there is nothing above B2). */
export type PassageTier = Extract<Difficulty, "beginner" | "intermediate" | "advanced">;

export const PASSAGE_TIERS: readonly PassageTier[] = ["beginner", "intermediate", "advanced"];

/** A1 and A2 are Beginner, B1 Intermediate, B2 Advanced (the cefrLevels naming). */
export function tierOfPassageLevel(level: PassageLevel): PassageTier {
  if (level === "B2") return "advanced";
  if (level === "B1") return "intermediate";
  return "beginner";
}

/** The learner's chosen level (1-4, or none) as a tab: 3 and 4 are Advanced, none is Beginner. */
export function tierOfChosenLevel(level: number | null | undefined): PassageTier {
  if (level === 2) return "intermediate";
  if (level === 3 || level === 4) return "advanced";
  return "beginner";
}

/** The tabs that have something in them, in order. */
export function tiersPresent(levels: readonly PassageLevel[]): PassageTier[] {
  const present = new Set(levels.map(tierOfPassageLevel));
  return PASSAGE_TIERS.filter((tier) => present.has(tier));
}
