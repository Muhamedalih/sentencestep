/**
 * The order of the words road (2026-12-30): each level from its easiest stage to its hardest, and in stages 9,
 * 21 and 30 the parts too. The road had been written by how often a word is used, so B2 opened on its longest
 * and most abstract words (assess, evaluate, investigate) and ended on crawl, leap and slide. Measured by the
 * length and spelling of the words, their CEFR level, how common and how concrete they are:
 * reports/words-review-v6-2026-12-30.
 *
 * A stage and a part keep the number they were written with, their home: the topic in the database
 * (core-23-1), the pictures, the drawings, the jump questions, the stop sentences and a learner's kept results
 * are all under it. Everything else in the app speaks of places on the road (stage 17 is what stands
 * seventeenth). A learner's words are kept by word, so a stage that moves takes its ticks along. No stage may
 * leave its level: the stages counted for a learner are a number, and people stand only at the start of a level
 * past stage 10.
 */
const STAGES: readonly number[] = [
  ...[1, 2, 3, 4],
  ...[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  ...[23, 21, 22, 19, 18, 20, 24, 17],
  ...[30, 28, 25, 29, 26, 27],
];
/** By a stage's home: the homes of its parts, in road order. */
const PARTS: Readonly<Record<number, readonly number[]>> = {
  9: [4, 2, 3, 1],
  21: [4, 2, 3, 1],
  30: [3, 2, 4, 1],
};

export interface RoadSpot {
  stage: number;
  part: number;
}

/** The home of the stage that stands at this place. */
export const homeStage = (stage: number): number => STAGES[stage - 1] ?? stage;

/** The homes of a stage's four parts, in road order. */
export const homeParts = (stage: number): readonly number[] =>
  PARTS[homeStage(stage)] ?? [1, 2, 3, 4];

/** The home of the part that stands at this place. */
export const homeOf = ({ stage, part }: RoadSpot): RoadSpot => ({
  stage: homeStage(stage),
  part: homeParts(stage)[part - 1] ?? part,
});

/** Where the stage of this home stands. */
export const placeOfStage = (home: number): number => STAGES.indexOf(home) + 1 || home;

/** Where the part of this home stands. */
export function placeOfHome({ stage: home, part }: RoadSpot): RoadSpot {
  const stage = placeOfStage(home);
  return { stage, part: homeParts(stage).indexOf(part) + 1 || part };
}
