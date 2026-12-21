import type { Tier } from "./engine";
import { grammarLevel, type SavedTest } from "./saved";

/**
 * How the chosen level reads as a CEFR one: false, the old steps; true, the "cefrLevels" permission (A1–A2,
 * B1, B2); "a2", the same for a Beginner who said the third of the five levels (permission levelTest), who
 * holds a simple conversation: their texts and series start from A2, not A1.
 */
export type CefrReading = boolean | "a2";

export function cefrReading(
  rollouts: { cefrLevels: boolean; levelTest: boolean },
  tier: Tier | null | undefined,
): CefrReading {
  if (!rollouts.cefrLevels) return false;
  return rollouts.levelTest && tier === 3 ? "a2" : true;
}

/** The part of the grammar course to open: from the level test when it asked about grammar, else the chosen level. */
export function rulesLevel(
  open: boolean,
  test: SavedTest | null | undefined,
  startingLevel: number | null | undefined,
): number {
  if (open && test && test.grammar !== null) return grammarLevel(test.grammar);
  return startingLevel ?? 1;
}
