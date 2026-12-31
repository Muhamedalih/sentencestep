import assert from "node:assert/strict";
import { test } from "node:test";

import { CORE_MAP } from "@/data/word-lists/core-1000-map";
import { CORE_NEXT_MAP } from "@/data/word-lists/core-next-map";
import { STAGE_PART_DRAWINGS } from "@/components/words/word-cover-scenes-stages";
import { JUMP_BANK, bankOf } from "@/lib/road-jump/bank";
import {
  keptNow,
  keptStages,
  ORDER_CHANGED_AT,
  ORDER_FINISHED_AT,
  stagesInside,
} from "./kept-stages";
import {
  CORE_WORDS,
  LONG_ROAD,
  SHORT_ROAD,
  currentStage,
  homeGroupId,
  knownCoreWords,
  placeOfGroup,
  roadFor,
  setHref,
  setOfHref,
  withStagePlace,
  type CoreSet,
  type WordsRoad,
} from "./model";
import { LESSON_DIFFICULTY } from "./lesson-difficulty";
import { MOVED_SINCE, MOVED_STAGES, orderFor, SINCE_FIRST } from "./road-order";

const LONG = { wordsLongRoad: true };
const homesOf = (road: WordsRoad, from = 17, to = 24) =>
  road.stages.slice(from - 1, to).map((stage) => stage.home);
const partsOf = (road: WordsRoad, home: number) =>
  road.stages.find((stage) => stage.home === home)!.parts.map((part) => part.groupId);
const written = (home: number) => [1, 2, 3, 4].map((part) => homeGroupId({ stage: home, part }));
const levelOf = (stage: number) =>
  stage <= 4 ? "A" : stage <= 16 ? "B1" : stage <= 24 ? "B2" : "C1";
/** The words of a stage's first lessons, as they were written. */
const lessons = (home: number, count: number, from = 0) =>
  CORE_WORDS.filter((word) => word.home === home)
    .slice(from * 5, (from + count) * 5)
    .map((word) => word.id);

/** A stage kept as it stood after the first change. */
const since = (home: number) => home + SINCE_FIRST;
const FIRST_ORDER = [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  ...[23, 21, 22, 19, 18, 20, 24, 17],
  ...[30, 28, 25, 29, 26, 27],
];

/** Every learner's road there can be: what a stage or a part is called never depends on where it stands. */
const KEPT: number[][] = [
  [],
  ...MOVED_SINCE.map((home) => [since(home)]),
  [since(6), since(7)],
  [17, since(23)],
  [9, since(5), since(10), since(17), since(30)],
  MOVED_SINCE.map(since),
  ...MOVED_STAGES.map((home) => [home]),
  [17, 18],
  [17, 19, 24],
  [9, 17],
  [21, 30],
  [...MOVED_STAGES],
];

test("on every learner's road each stage and part has one place, and no stage leaves its level", () => {
  assert.equal(STAGE_PART_DRAWINGS, 120);
  const texts = [...CORE_MAP, ...CORE_NEXT_MAP];
  for (const kept of KEPT) {
    const road = roadFor(LONG, kept);
    const name = `kept ${kept.join(",")}`;
    assert.equal(road.words.length, 3000, name);
    assert.equal(new Set(road.words.map((word) => word.id)).size, 3000, name);
    assert.equal(new Set(road.stages.map((stage) => stage.home)).size, 30, name);
    for (const stage of road.stages) {
      assert.equal(levelOf(stage.home), levelOf(stage.n), name);
      assert.equal(road.order.placeOfStage(stage.home), stage.n);
      assert.equal(bankOf(stage), JUMP_BANK[stage.home - 1]);
      const lessonsOf = stage.parts.map((part) => part.sets.map((set) => set.home).join(""));
      if (kept.includes(stage.home)) {
        assert.equal(stage.n, stage.home, `${name}: it stands where it was written`);
        assert.deepEqual(partsOf(road, stage.home), written(stage.home), name);
        assert.deepEqual(lessonsOf, Array(4).fill("12345"), name);
      } else if (kept.includes(since(stage.home))) {
        // Where the first change had put it, with the written stages this learner kept around it.
        assert.equal(stage.n, road.order.before.placeOfStage(stage.home), name);
        if (kept.every((one) => one > SINCE_FIRST))
          assert.equal(stage.n, FIRST_ORDER.indexOf(stage.home) + 1, name);
        assert.deepEqual(lessonsOf, Array(4).fill("12345"), name);
      }
      for (const part of stage.parts) {
        const spot = { stage: stage.n, part: part.n };
        const home = road.order.homeOf(spot);
        assert.equal(part.groupId, homeGroupId(home));
        assert.deepEqual(placeOfGroup(part.groupId, road), spot);
        assert.deepEqual(road.order.placeOfHome(home), spot);
        assert.deepEqual(
          part.sets.map((set) => set.n),
          [1, 2, 3, 4, 5],
        );
        for (const set of part.sets) {
          // The number in an address is the five words themselves, on every learner's road.
          assert.deepEqual(
            set.words.map((word) => word.word),
            texts[home.stage - 1]!.parts[home.part - 1]!.words.slice(
              (set.home - 1) * 5,
              set.home * 5,
            ).map(([word]) => word),
          );
          assert.ok(set.words.every((word) => word.set === set.n && word.stage === stage.n));
          assert.equal(set.index, (part.n - 1) * 5 + set.n);
          assert.equal(setHref(set), `/learn/word-lists/${part.groupId}?set=${set.home}`);
          assert.equal(setOfHref(part, set.home), set);
        }
      }
    }
  }
});

test("without a stage of their own a learner walks from easy to hard", () => {
  assert.deepEqual(homesOf(LONG_ROAD), [23, 21, 22, 19, 18, 20, 24, 17]);
  assert.deepEqual(homesOf(LONG_ROAD, 25, 30), [30, 28, 25, 29, 26, 27]);
  assert.deepEqual(
    homesOf(LONG_ROAD, 1, 16),
    [1, 2, 3, 4, 5, 7, 11, 6, 8, 9, 12, 13, 14, 15, 10, 16],
  );
  // The ten-stage road keeps the first order: its stages must all be of the first ten.
  assert.deepEqual(homesOf(SHORT_ROAD, 1, 10), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.ok(
    SHORT_ROAD.stages.every((stage) => stage.parts.every((part) => part.sets[1]!.home === 2)),
  );
  assert.deepEqual(MOVED_STAGES, [9, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]);
  assert.equal(roadFor(LONG, []), LONG_ROAD);
  assert.equal(MOVED_SINCE.length, 30);
  // Nothing to keep as written in a stage the first change did not touch, and nothing unknown.
  assert.equal(roadFor(LONG, [3, 12, 77, 131]), LONG_ROAD);
  assert.equal(roadFor(LONG, [17]), roadFor(LONG, [17]));
});

test("who is inside a stage keeps it where it was, and the ones after it go from easy to hard", () => {
  assert.deepEqual(homesOf(roadFor(LONG, [17])), [17, 23, 21, 22, 19, 18, 20, 24]);
  // The stage before it was finished: both stay.
  assert.deepEqual(homesOf(roadFor(LONG, [17, 18])), [17, 18, 23, 21, 22, 19, 20, 24]);
  assert.deepEqual(homesOf(roadFor(LONG, [17]), 25, 30), [30, 28, 25, 29, 26, 27]);
  // Inside a stage of the second change: it stays where it stood, and as it was inside.
  assert.deepEqual(
    homesOf(roadFor(LONG, [since(6)]), 5, 16),
    [5, 6, 7, 11, 8, 9, 12, 13, 14, 15, 10, 16],
  );
  // Both changes on one road: 17 as written, and 23 where it stood after that.
  assert.deepEqual(homesOf(roadFor(LONG, [17, since(23)])), [17, 23, 21, 22, 19, 18, 20, 24]);
  // As it was written: only its parts moved in the first change, and it stands ninth as it did.
  const nine = roadFor(LONG, [9]);
  assert.deepEqual(partsOf(nine, 9), written(9));
  assert.deepEqual(
    partsOf(LONG_ROAD, 9),
    [4, 2, 3, 1].map((n) => `core-09-${n}`),
  );
  assert.equal(nine.stages[8]!.home, 9);
  assert.deepEqual(homesOf(nine), homesOf(LONG_ROAD));
  assert.deepEqual(partsOf(roadFor({ wordsLongRoad: false }, [9]), 9), written(9));
});

/** Sunday before Friday, whatever is easier. */
const TOGETHER = [{ home: 2, part: 4 }];

test("easy to hard: stages in a level, parts in a stage, lessons in a part", () => {
  const mean = (list: readonly number[]) => list.reduce((a, b) => a + b, 0) / list.length;
  const hard = (sets: readonly CoreSet[]) =>
    mean(
      sets.map((set) => {
        const { stage, part } = LONG_ROAD.order.homeOf(set);
        return LESSON_DIFFICULTY[`${stage}-${part}`]![set.home - 1]!;
      }),
    );
  const climbs = (list: readonly number[], name: string) =>
    list.forEach((one, at) => {
      // Less than a point is no difference (with room for the rounding of the means).
      if (at > 0) assert.ok(one > list[at - 1]! - 1.1, `${name}: ${list.map((n) => n.toFixed(1))}`);
    });
  for (const box of LONG_ROAD.levels)
    climbs(
      LONG_ROAD.boxes[box]!.map((n) =>
        hard(LONG_ROAD.stages[n - 1]!.parts.flatMap((part) => part.sets)),
      ),
      `level ${box}`,
    );
  for (const stage of LONG_ROAD.stages) {
    climbs(
      stage.parts.map((part) => hard(part.sets)),
      `stage ${stage.home}`,
    );
    for (const part of stage.parts) {
      const home = LONG_ROAD.order.homeOf({ stage: stage.n, part: part.n });
      if (TOGETHER.some((one) => one.home === home.stage && one.part === home.part)) continue;
      climbs(
        part.sets.map((set) => hard([set])),
        part.groupId,
      );
    }
  }
});

test("a stage is the learner's own from its second lesson, finished before the order changed", () => {
  const done = (ids: string[], firstAt = "2026-12-20T10:00:00Z") =>
    ids.map((wordId) => ({ wordId, firstAt }));
  const between = "2026-12-30T09:00:00Z";
  assert.deepEqual(keptStages([]), []);
  assert.deepEqual(keptStages(done(lessons(17, 1))), []);
  assert.deepEqual(keptStages(done(lessons(17, 2))), [17]);
  // Two lessons begun and not finished are not two lessons.
  assert.deepEqual(keptStages(done(lessons(17, 2).slice(0, 9))), []);
  assert.deepEqual(keptStages(done([...lessons(17, 20), ...lessons(18, 3)])), [17, 18]);
  assert.deepEqual(keptStages(done([...lessons(17, 20), ...lessons(18, 1)])), [17]);
  // A stage the first change did not touch, and one begun after it: as they stood since then.
  assert.deepEqual(keptStages(done(lessons(5, 20))), [since(5)]);
  assert.deepEqual(keptStages(done(lessons(23, 4), between)), [since(23)]);
  assert.deepEqual(
    keptStages([...done(lessons(17, 1)), ...done(lessons(17, 3, 1), ORDER_CHANGED_AT)]),
    [since(17)],
  );
  // What came after the second change never moves the road again.
  assert.deepEqual(keptStages(done(lessons(23, 4), ORDER_FINISHED_AT)), []);
  assert.deepEqual(
    keptStages([...done(lessons(6, 1), between), ...done(lessons(6, 3, 1), ORDER_FINISHED_AT)]),
    [],
  );
  assert.deepEqual(stagesInside(new Set(lessons(23, 4))), [23]);
  // What was worked out at the first change stays, whatever the words say now.
  assert.deepEqual(keptStages([], 16, [17]), [17]);
  assert.deepEqual(keptStages(done(lessons(18, 3)), 16, [17]), [17, since(18)]);
  // The same from what a browser knows.
  assert.deepEqual(keptNow(new Set(lessons(6, 2)), 0), [since(6)]);
  assert.deepEqual(keptNow(new Set(lessons(17, 3)), 16, [17]), [17]);
  assert.deepEqual(keptNow(new Set(lessons(6, 1)), 4), []);
});

test("stages counted for a learner are the same stages after the change", () => {
  for (let passed = 0; passed <= 30; passed += 1)
    for (const saved of [null, [17], [17, 18], [9, 25]]) {
      const kept = keptStages([], passed, saved);
      const road = roadFor(LONG, kept);
      const before = new Set<number>();
      for (let n = 1; n <= passed; n += 1) before.add(road.order.before.homeStage(n));
      const now = new Set(road.stages.slice(0, passed).map((stage) => stage.home));
      assert.deepEqual([...now].sort(), [...before].sort(), `${passed} counted`);
      // The start of a level holds nothing in its place.
      if ([0, 4, 16, 24, 30].includes(passed)) assert.ok(kept.every((one) => one < SINCE_FIRST));
    }
});

test("a topic's description names the stage by where it stands for this learner", () => {
  const text = "The Core, stage 23: Home";
  assert.equal(withStagePlace("core-23-1", text, LONG_ROAD), "The Core, stage 17: Home");
  assert.equal(withStagePlace("core-23-1", text, roadFor(LONG, [17])), "The Core, stage 18: Home");
  assert.equal(withStagePlace("core-23-1", text, roadFor(LONG, [23])), text);
  assert.equal(withStagePlace("family", "The 7 people at home", LONG_ROAD), "The 7 people at home");
});

/** The state people were in on the day the order changed (2026-12-30), and where they stand after it. */
test("nobody moves to another stage, and what was learned stays learned", () => {
  // Counted up to the start of a level: they stand at its first stage, as before.
  for (const [passed, stands] of [
    [4, 5],
    [8, 9],
    [16, 17],
    [24, 25],
  ] as const)
    for (const kept of KEPT) {
      const road = roadFor(LONG, kept);
      assert.equal(currentStage(knownCoreWords(new Set(), passed, road), road)!.n, stands);
    }
  // The first five words of what stood first (assess, evaluate …) are still known, now in stage 24.
  const known = knownCoreWords(new Set(lessons(17, 1)), 16, LONG_ROAD);
  assert.equal(known.size, 1605);
  assert.equal(currentStage(known, LONG_ROAD)!.home, 23);
  // Two lessons of it: the learner goes on where they were, at the third.
  const inside = roadFor(
    LONG,
    keptStages(lessons(17, 2).map((wordId) => ({ wordId, firstAt: "2026-12-10T00:00:00Z" }))),
  );
  const own = knownCoreWords(new Set(lessons(17, 2)), 16, inside);
  assert.equal(own.size, 1610);
  assert.deepEqual([currentStage(own, inside)!.n, currentStage(own, inside)!.home], [17, 17]);
  assert.ok(own.has(inside.stages[16]!.parts[0]!.sets[1]!.words[4]!.id));
  assert.ok(!own.has(inside.stages[16]!.parts[0]!.sets[2]!.words[0]!.id));
  // In stage 9, on the short road too.
  const nine = knownCoreWords(new Set(lessons(9, 1)), 8, SHORT_ROAD);
  assert.equal(nine.size, 805);
  assert.equal(currentStage(nine, SHORT_ROAD)!.n, 9);
});

test("a list on somebody's account cannot fill the memory", () => {
  const first = orderFor([17]);
  for (let bits = 1; bits < 400; bits += 1)
    orderFor(MOVED_STAGES.filter((_home, at) => bits & (1 << at)));
  assert.notEqual(orderFor([17]), first);
  assert.deepEqual(orderFor([17]).kept, [17]);
  assert.equal(orderFor([]), orderFor());
});
