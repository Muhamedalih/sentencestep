import type { Tier } from "./engine";
import { fiveLevel } from "./levels";

/**
 * How much the site holds, for the level cards and the three-month page: always "more than", rounded
 * down to the hundred. The floors were counted on the live site on 2026-12-22; the counted numbers take
 * their place as they grow, so a page that could not read them still says something true.
 */
export interface LevelContent {
  /** Sentences to hear and write, by CEFR level of the learner's content. */
  sentences: Record<"A1" | "A2" | "B1" | "B2", number>;
  /** Every published sentence: texts, series, stories, lessons and books. */
  allSentences: number;
  /** Different words in the published word lists. */
  words: number;
}

export const CONTENT_FLOOR: LevelContent = {
  sentences: { A1: 1500, A2: 1500, B1: 1500, B2: 1500 },
  allSentences: 8000,
  words: 2400,
};

const down = (n: number) => Math.floor(n / 100) * 100;

/** Counted numbers as they are shown: never under the floor. */
export function shownContent(counted: LevelContent | null): LevelContent {
  if (!counted) return CONTENT_FLOOR;
  const at = (n: unknown, floor: number) =>
    typeof n === "number" && Number.isFinite(n) ? Math.max(floor, down(n)) : floor;
  const floor = CONTENT_FLOOR;
  return {
    sentences: {
      A1: at(counted.sentences?.A1, floor.sentences.A1),
      A2: at(counted.sentences?.A2, floor.sentences.A2),
      B1: at(counted.sentences?.B1, floor.sentences.B1),
      B2: at(counted.sentences?.B2, floor.sentences.B2),
    },
    allSentences: at(counted.allSentences, floor.allSentences),
    words: at(counted.words, floor.words),
  };
}

export function sentencesOfTier(content: LevelContent, tier: Tier): number {
  const { cefr } = fiveLevel(tier);
  return content.sentences[cefr === "B1" || cefr === "B2" || cefr === "A2" ? cefr : "A1"];
}

/**
 * Sentences heard and written in three months at one a day, five days a week (65): the level's 39 to 43
 * episodes and texts, of about 25 sentences each, then stories of 8. Rounded down: 1,241 and 1,173.
 */
export function sentencesInThreeMonths(tier: Tier): number {
  return tier === 5 ? 1100 : 1200;
}
