import type { PlacementTier } from "@/lib/progress/starting-level";
import type { PassageLevel } from "@/lib/passages/types";

import type { Tier } from "./engine";

/**
 * The five levels a learner describes themself with (permissions firstVisit and levelTest), over the
 * three the site stores (profiles.starting_level): 1 to 3 are the first, 4 the second, 5 the third.
 * The choice itself is kept beside it, so level 3 can open on the A2 series and texts.
 */
export interface FiveLevel {
  n: Tier;
  cefr: PassageLevel;
  /** profiles.starting_level and the opening lesson. */
  startingLevel: 1 | 2 | 3;
  difficulty: PlacementTier;
  /** The stage of the words road the level usually starts in: for the three-month picture only. */
  stage: number;
  /** Four of the level's series, for their drawings. */
  series: readonly [string, string, string, string];
}

export const FIVE_LEVELS: readonly FiveLevel[] = [
  {
    n: 1,
    cefr: "A1",
    startingLevel: 1,
    difficulty: "beginner",
    stage: 1,
    series: ["red-book", "the-other-me", "six-penguins", "same-class"],
  },
  {
    n: 2,
    cefr: "A1",
    startingLevel: 1,
    difficulty: "beginner",
    stage: 2,
    series: ["red-book", "the-other-me", "six-penguins", "same-class"],
  },
  {
    n: 3,
    cefr: "A2",
    startingLevel: 1,
    difficulty: "beginner",
    stage: 4,
    series: ["painted-house", "a-car-called-betty", "one-goal-season", "the-house-on-palm-street"],
  },
  {
    n: 4,
    cefr: "B1",
    startingLevel: 2,
    difficulty: "intermediate",
    stage: 7,
    series: ["seven-days-of-snow", "dads-truck", "line-three", "no-signal"],
  },
  {
    n: 5,
    cefr: "B2",
    startingLevel: 3,
    difficulty: "advanced",
    stage: 9,
    series: ["the-seventh-lock", "the-ghostwriter", "employee-of-the-year", "second-opinion"],
  },
];

export function isTier(value: unknown): value is Tier {
  return value === 1 || value === 2 || value === 3 || value === 4 || value === 5;
}

export function fiveLevel(n: Tier): FiveLevel {
  return FIVE_LEVELS[n - 1]!;
}

/** The level whose content fits a learner who starts in this stage of the words road. */
export function tierOfStage(stage: number): Tier {
  if (stage <= 1) return 1;
  if (stage <= 2) return 2;
  if (stage <= 5) return 3;
  return stage <= 8 ? 4 : 5;
}

/** The nearest of the five for a learner who only has the stored level (1 to 3). */
export function tierOfStartingLevel(level: number | null | undefined): Tier | null {
  if (level === 1) return 2;
  if (level === 2) return 4;
  return level === 3 ? 5 : null;
}

/**
 * The level to use: the one chosen among the five while it still agrees with the stored level (a
 * learner may have changed that one since), else the nearest to the stored one.
 */
export function agreedTier(
  chosen: Tier | null,
  startingLevel: number | null | undefined,
): Tier | null {
  if (chosen && (!startingLevel || fiveLevel(chosen).startingLevel === startingLevel))
    return chosen;
  return tierOfStartingLevel(startingLevel);
}

/** Three months at five days a week. */
export const PLAN_DAYS = 65;
export const PACES = [5, 10] as const;
export type Pace = (typeof PACES)[number];

/** The stage reached in three months from this one. */
export function planGoal(stage: number, pace: Pace): number {
  return Math.min(10, stage + Math.floor((pace * PLAN_DAYS) / 100));
}
