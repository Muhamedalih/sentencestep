/**
 * The order of the words road: each level from its easiest stage to its hardest, and inside a stage the
 * parts, and the lessons of a part, from the easiest to the hardest too. The road had been written by how
 * often a word is used, so B2 opened on its longest and most abstract words (assess, evaluate, investigate)
 * and ended on crawl, leap and slide. Measured by the length and spelling of the words, their CEFR level, how
 * common and how concrete they are: reports/words-review-v6-2026-12-30. It was changed twice: on 2026-12-30
 * the stages of B2 and C1, on 2026-12-31 the stages of B1 and everything inside a stage.
 *
 * A stage, a part and a lesson keep the number they were written with, their home: the topic in the database
 * (core-23-1), the pictures, the drawings, the jump questions, the address of a lesson and a learner's kept
 * results are all under it. Everything else in the app speaks of places on the road (stage 17 is what stands
 * seventeenth). A learner's words are kept by word, so what moves takes its ticks along. No stage may leave
 * its level: the stages counted for a learner are a number.
 *
 * A learner who was already inside a stage when the order changed keeps it where it was, and as it was inside
 * (`kept`, worked out once in kept-stages.ts and kept on the account); the others are put in order around it.
 * So a place means something only on one learner's road: ask WordsRoad.order, never a list here.
 */
const STAGES: readonly number[] = [
  ...[1, 2, 3, 4],
  ...[5, 7, 11, 6, 8, 9, 12, 13, 14, 15, 10, 16],
  ...[23, 21, 22, 19, 18, 20, 24, 17],
  ...[30, 28, 25, 29, 26, 27],
];
/**
 * By a stage's home: the homes of its parts in road order, and after each the homes of its five lessons.
 * What differs by less than a point stays as it was written, and Sunday comes before Friday.
 */
const INSIDE: Readonly<Record<number, string>> = {
  1: "1:13425 2:12453 4:21354 3:12453",
  2: "1:45123 3:25134 2:14523 4:41523",
  3: "3:15243 2:45123 1:24513 4:15432",
  4: "2:12543 4:32145 1:32145 3:45123",
  5: "3:21435 1:41253 4:12354 2:34215",
  6: "4:54132 1:35142 2:24153 3:51234",
  7: "2:24351 4:42513 1:43251 3:23415",
  8: "4:34125 1:34215 2:54231 3:35214",
  9: "4:41523 2:51342 3:21453 1:31524",
  10: "3:54132 2:31254 1:41352 4:25431",
  11: "1:32145 2:13452 3:21354 4:13254",
  12: "1:12435 4:41352 2:13245 3:15342",
  13: "1:45123 2:54123 3:32541 4:51243",
  14: "3:51243 4:14235 2:13425 1:24135",
  15: "3:23145 4:12345 2:14253 1:35124",
  16: "3:12435 2:52314 1:15432 4:31245",
  17: "1:25134 4:32154 2:34512 3:54123",
  18: "4:43521 2:34215 3:51342 1:35214",
  19: "3:21435 4:53412 2:25341 1:43512",
  20: "2:15243 1:23451 4:25431 3:42531",
  21: "4:52413 2:23451 3:54312 1:54123",
  22: "3:31254 1:34215 2:12345 4:35124",
  23: "1:12435 2:32514 4:12543 3:54231",
  24: "2:41325 1:42135 3:14523 4:51423",
  25: "1:32415 2:25143 3:54213 4:51342",
  26: "2:12435 3:15324 1:12354 4:12453",
  27: "3:51324 1:54321 2:23154 4:15243",
  28: "1:21453 2:14523 3:41235 4:13254",
  29: "1:15423 2:12435 4:12345 3:41532",
  30: "3:13254 2:43215 4:53124 1:54123",
};

/** The first change: the learners inside a stage since then keep it so, and the ten-stage road still has it. */
const FIRST_STAGES: readonly number[] = [
  ...[1, 2, 3, 4],
  ...[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  ...[23, 21, 22, 19, 18, 20, 24, 17],
  ...[30, 28, 25, 29, 26, 27],
];
const FIRST_PARTS: Readonly<Record<number, readonly number[]>> = {
  9: [4, 2, 3, 1],
  21: [4, 2, 3, 1],
  30: [3, 2, 4, 1],
};

/** A stage from the inside: the homes of its parts in road order, and of the lessons of each. */
interface Inside {
  parts: readonly number[];
  /** By the part's home. */
  sets: Readonly<Record<number, readonly number[]>>;
}
const FIVE: readonly number[] = [1, 2, 3, 4, 5];
const unmoved = (parts: readonly number[]): Inside => ({
  parts,
  sets: Object.fromEntries(parts.map((part) => [part, FIVE])),
});
const WRITTEN = unmoved([1, 2, 3, 4]);
const FIRST: Readonly<Record<number, Inside>> = Object.fromEntries(
  FIRST_STAGES.map((home) => {
    const parts = FIRST_PARTS[home];
    return [home, parts ? unmoved(parts) : WRITTEN];
  }),
);
const NOW: Readonly<Record<number, Inside>> = Object.fromEntries(
  Object.entries(INSIDE).map(([home, line]) => {
    const parts = line.split(" ").map((one) => one.split(":").map((list) => [...list].map(Number)));
    return [
      home,
      {
        parts: parts.map(([part]) => part![0]!),
        sets: Object.fromEntries(parts.map(([part, sets]) => [part![0]!, sets!])),
      },
    ];
  }),
);

/** Every stage written. */
export const STAGE_COUNT = STAGES.length;

/**
 * A stage a learner keeps is named by its home: as it was written, or, with this added, as it stood after
 * the first change.
 */
export const SINCE_FIRST = 100;

const homes = FIRST_STAGES.map((_home, at) => at + 1);
/** The homes the first change moved, or whose parts it did: only these can be kept as they were written. */
export const MOVED_STAGES: readonly number[] = homes.filter(
  (home) => FIRST_STAGES[home - 1] !== home || home in FIRST_PARTS,
);
/** The homes the second change moved, or what is inside them: only these can be kept as they stood before it. */
export const MOVED_SINCE: readonly number[] = homes.filter(
  (home) =>
    STAGES.indexOf(home) !== FIRST_STAGES.indexOf(home) ||
    JSON.stringify(NOW[home]) !== JSON.stringify(FIRST[home]),
);

export interface RoadSpot {
  stage: number;
  part: number;
}

export interface RoadOrder {
  /** The stages this learner keeps as they were (see SINCE_FIRST). */
  kept: readonly number[];
  /** The home of the stage that stands at this place. */
  homeStage: (stage: number) => number;
  /** The homes of a stage's four parts, in road order. */
  homeParts: (stage: number) => readonly number[];
  /** The homes of the five lessons of the part that stands at this place, in road order. */
  homeSets: (spot: RoadSpot) => readonly number[];
  /** The home of the part that stands at this place. */
  homeOf: (spot: RoadSpot) => RoadSpot;
  /** Where the stage of this home stands. */
  placeOfStage: (home: number) => number;
  /** Where the part of this home stands. */
  placeOfHome: (home: RoadSpot) => RoadSpot;
  /** What this learner had after the first change; the order itself when it is that one. */
  before: RoadOrder;
}

function makeOrder(
  kept: readonly number[],
  line: readonly number[],
  /** Home to place: the stages that are kept. */
  fixed: ReadonlyMap<number, number>,
  insideOf: (home: number) => Inside,
  before: RoadOrder | null,
): RoadOrder {
  const at = new Map([...fixed].map(([home, place]) => [place, home]));
  const rest = line.filter((home) => !fixed.has(home));
  let next = 0;
  // A kept stage stands where it stood; the others fill the places left, in their order. As many of a level
  // are kept as places of it are taken, so every stage stays in its level.
  const stages = line.map((_home, i) => at.get(i + 1) ?? rest[next++]!);
  const homeStage = (stage: number) => stages[stage - 1] ?? stage;
  const placeOfStage = (home: number) => stages.indexOf(home) + 1 || home;
  const homeParts = (stage: number) => insideOf(homeStage(stage)).parts;
  const order: Omit<RoadOrder, "before"> = {
    kept,
    homeStage,
    homeParts,
    homeSets: ({ stage, part }) =>
      insideOf(homeStage(stage)).sets[homeParts(stage)[part - 1] ?? part] ?? FIVE,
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
  const made = order as RoadOrder;
  made.before = before ?? made;
  return made;
}

function orderWith(written: readonly number[], since: readonly number[]): RoadOrder {
  const kept = [...written, ...since.map((home) => home + SINCE_FIRST)];
  const asWritten = new Map(written.map((home) => [home, home]));
  const before = makeOrder(
    kept,
    FIRST_STAGES,
    asWritten,
    (home) => (asWritten.has(home) ? WRITTEN : FIRST[home]!) ?? WRITTEN,
    null,
  );
  return makeOrder(
    kept,
    STAGES,
    new Map([...asWritten, ...since.map((home) => [home, before.placeOfStage(home)] as const)]),
    (home) =>
      (asWritten.has(home) ? WRITTEN : since.includes(home) ? FIRST[home] : NOW[home]) ?? WRITTEN,
    before,
  );
}

const AS_ORDERED = orderWith([], []);
const orders = new Map<string, RoadOrder>();
/** The orders remembered at once: a learner's list is on their own account, so a server must not keep every one. */
const REMEMBERED = 60;

/** The order for a learner who keeps these stages as they were: the same object for the same ones. */
export function orderFor(kept: readonly number[] = []): RoadOrder {
  const written = MOVED_STAGES.filter((home) => kept.includes(home));
  const since = MOVED_SINCE.filter(
    (home) => kept.includes(home + SINCE_FIRST) && !written.includes(home),
  );
  if (written.length + since.length === 0) return AS_ORDERED;
  const key = `${written.join(",")}+${since.join(",")}`;
  const order = orders.get(key) ?? orderWith(written, since);
  // The one asked for last is forgotten last.
  orders.delete(key);
  orders.set(key, order);
  if (orders.size > REMEMBERED) orders.delete(orders.keys().next().value!);
  return order;
}
