import assert from "node:assert/strict";
import { test } from "node:test";

import { CORE_MAP } from "@/data/word-lists/core-1000-map";
import { CORE_NEXT_MAP } from "@/data/word-lists/core-next-map";
import { STAGE_PART_DRAWINGS } from "@/components/words/word-cover-scenes-stages";
import { JUMP_BANK, bankOf } from "@/lib/road-jump/bank";
import { keptStages, ORDER_CHANGED_AT, stagesInside } from "./kept-stages";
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
  withStagePlace,
  type WordsRoad,
} from "./model";
import { MOVED_STAGES, orderFor } from "./road-order";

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

/** Every learner's road there can be: what a stage or a part is called never depends on where it stands. */
const KEPT: number[][] = [
  [],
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
      if (kept.includes(stage.home)) {
        assert.equal(stage.n, stage.home, `${name}: it stands where it was written`);
        assert.deepEqual(partsOf(road, stage.home), written(stage.home), name);
      }
      for (const part of stage.parts) {
        const spot = { stage: stage.n, part: part.n };
        const home = road.order.homeOf(spot);
        assert.equal(part.groupId, homeGroupId(home));
        assert.deepEqual(placeOfGroup(part.groupId, road), spot);
        assert.deepEqual(road.order.placeOfHome(home), spot);
        assert.deepEqual(
          part.sets.flatMap((set) => set.words.map((word) => word.word)),
          texts[home.stage - 1]!.parts[home.part - 1]!.words.map(([word]) => word),
        );
        assert.equal(setHref(part.sets[1]!), `/learn/word-lists/${part.groupId}?set=2`);
      }
    }
  }
});

test("without a stage of their own a learner walks from easy to hard", () => {
  assert.deepEqual(homesOf(LONG_ROAD), [23, 21, 22, 19, 18, 20, 24, 17]);
  assert.deepEqual(homesOf(LONG_ROAD, 25, 30), [30, 28, 25, 29, 26, 27]);
  assert.deepEqual(
    homesOf(LONG_ROAD, 1, 16),
    [...Array(16).keys()].map((at) => at + 1),
  );
  assert.deepEqual(MOVED_STAGES, [9, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]);
  assert.equal(roadFor(LONG, []), LONG_ROAD);
  // Nothing to keep in a stage that never moved.
  assert.equal(roadFor(LONG, [3, 12]), LONG_ROAD);
  assert.equal(roadFor(LONG, [17]), roadFor(LONG, [17]));
});

test("who is inside a stage keeps it where it was, and the ones after it go from easy to hard", () => {
  assert.deepEqual(homesOf(roadFor(LONG, [17])), [17, 23, 21, 22, 19, 18, 20, 24]);
  // The stage before it was finished: both stay.
  assert.deepEqual(homesOf(roadFor(LONG, [17, 18])), [17, 18, 23, 21, 22, 19, 20, 24]);
  assert.deepEqual(homesOf(roadFor(LONG, [17]), 25, 30), [30, 28, 25, 29, 26, 27]);
  // Stage 9 never moved, only its parts did.
  const nine = roadFor(LONG, [9]);
  assert.deepEqual(partsOf(nine, 9), written(9));
  assert.deepEqual(
    partsOf(LONG_ROAD, 9),
    [4, 2, 3, 1].map((n) => `core-09-${n}`),
  );
  assert.deepEqual(homesOf(nine), homesOf(LONG_ROAD));
  assert.deepEqual(partsOf(roadFor({ wordsLongRoad: false }, [9]), 9), written(9));
});

test("a stage is the learner's own from its second lesson, finished before the order changed", () => {
  const before = "2026-12-20T10:00:00Z";
  const done = (ids: string[], firstAt = before) => ids.map((wordId) => ({ wordId, firstAt }));
  assert.deepEqual(keptStages([]), []);
  assert.deepEqual(keptStages(done(lessons(17, 1))), []);
  assert.deepEqual(keptStages(done(lessons(17, 2))), [17]);
  // Two lessons begun and not finished are not two lessons.
  assert.deepEqual(keptStages(done(lessons(17, 2).slice(0, 9))), []);
  assert.deepEqual(keptStages(done([...lessons(17, 20), ...lessons(18, 3)])), [17, 18]);
  assert.deepEqual(keptStages(done([...lessons(17, 20), ...lessons(18, 1)])), [17]);
  // Stages that never moved have nothing to keep.
  assert.deepEqual(keptStages(done(lessons(5, 20))), []);
  // What came after the change never moves the road again.
  assert.deepEqual(keptStages(done(lessons(23, 4), "2026-12-30T09:00:00Z")), []);
  assert.deepEqual(
    keptStages([...done(lessons(17, 1)), ...done(lessons(17, 3, 1), ORDER_CHANGED_AT)]),
    [],
  );
  assert.deepEqual(stagesInside(new Set(lessons(23, 4))), [23]);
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
  // The same in stage 9, on the short road too.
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
