/**
 * The order of the words road (2026-12-30): each level from its easiest stage to its hardest, and in stages 9,
 * 21 and 30 the parts too. The road had been written by how often a word is used, so B2 opened on its longest
 * and most abstract words (assess, evaluate, investigate) and ended on crawl, leap and slide. Measured by the
 * length and spelling of the words, their CEFR level, how common and how concrete they are:
 * reports/words-review-v6-2026-12-30.
 *
 * A stage and a part keep the number they were written with, their home: the topic in the database
 * (core-23-1), the pictures, the drawings, the jump questions and a learner's kept results are all under it.
 * Everything else in the app speaks of places on the road (stage 17 is what stands seventeenth). A learner's
 * words are kept by word, so a stage that moves takes its ticks along. No stage may leave its level: the
 * stages counted for a learner are a number.
 *
 * A learner who was already inside a stage when the order changed keeps it where it was, with its parts as
 * they were (`kept`, worked out once in kept-stages.ts and kept on the account); the others are put in order
 * around it. So a place means something only on one learner's road: ask WordsRoad.order, never a list here.
 */
const STAGES: readonly number[] = [
  ...[1, 2, 3, 4],
  ...[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  ...[23, 21, 22, 19, 18, 20, 24, 17],
  ...[30, 28, 25, 29, 26, 27],
];
const AS_WRITTEN: readonly number[] = [1, 2, 3, 4];
/** By a stage's home: the homes of its parts, in road order. */
const PARTS: Readonly<Record<number, readonly number[]>> = {
  9: [4, 2, 3, 1],
  21: [4, 2, 3, 1],
  30: [3, 2, 4, 1],
};

/** Every stage written. */
export const STAGE_COUNT = STAGES.length;

/** The homes of the stages that moved, or whose parts did: only these can be kept as they were. */
export const MOVED_STAGES: readonly number[] = STAGES.map((_home, at) => at + 1).filter(
  (home) => STAGES[home - 1] !== home || home in PARTS,
);

export interface RoadSpot {
  stage: number;
  part: number;
}

export interface RoadOrder {
  /** The homes of the stages that stand as they were written, for a learner who was inside them. */
  kept: readonly number[];
  /** The home of the stage that stands at this place. */
  homeStage: (stage: number) => number;
  /** The homes of a stage's four parts, in road order. */
  homeParts: (stage: number) => readonly number[];
  /** The home of the part that stands at this place. */
  homeOf: (spot: RoadSpot) => RoadSpot;
  /** Where the stage of this home stands. */
  placeOfStage: (home: number) => number;
  /** Where the part of this home stands. */
  placeOfHome: (home: RoadSpot) => RoadSpot;
}

function makeOrder(kept: readonly number[]): RoadOrder {
  const rest = STAGES.filter((home) => !kept.includes(home));
  let next = 0;
  // A kept stage stands where it was written; the others fill the places left, in their order. As many of a
  // level are kept as places of it are taken, so every stage stays in its level.
  const stages = STAGES.map((_home, at) => (kept.includes(at + 1) ? at + 1 : rest[next++]!));
  const homeStage = (stage: number) => stages[stage - 1] ?? stage;
  const placeOfStage = (home: number) => stages.indexOf(home) + 1 || home;
  const homeParts = (stage: number) => {
    const home = homeStage(stage);
    return (kept.includes(home) ? undefined : PARTS[home]) ?? AS_WRITTEN;
  };
  return {
    kept,
    homeStage,
    homeParts,
    homeOf: ({ stage, part }) => ({
      stage: homeStage(stage),
      part: homeParts(stage)[part - 1] ?? part,
    }),
    placeOfStage,
    placeOfHome: ({ stage: home, part }) => {
      const stage = placeOfStage(home);
      return { stage, part: homeParts(stage).indexOf(part) + 1 || part };
    },
  };
}

const AS_ORDERED = makeOrder([]);
const orders = new Map<string, RoadOrder>();
/** The orders remembered at once: a learner's list is on their own account, so a server must not keep every one. */
const REMEMBERED = 40;

/** The order for a learner who keeps these stages (by home) as they were: the same object for the same ones. */
export function orderFor(kept: readonly number[] = []): RoadOrder {
  const own = MOVED_STAGES.filter((home) => kept.includes(home));
  if (own.length === 0) return AS_ORDERED;
  const key = own.join(",");
  let order = orders.get(key);
  if (!order) {
    if (orders.size >= REMEMBERED) orders.delete(orders.keys().next().value!);
    orders.set(key, (order = makeOrder(own)));
  }
  return order;
}
