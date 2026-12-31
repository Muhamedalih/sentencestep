import assert from "node:assert/strict";
import test from "node:test";

import { LONG_ROAD, SHORT_ROAD } from "@/lib/core-1000/model";

import {
  isLastOfLevel,
  levelAfter,
  jumpTarget,
  packRoad,
  passProven,
  placeOf,
  provenStages,
  stageInLevel,
  studiedByStage,
  unpackRoad,
  type PlaceFacts,
} from "./place";

const NONE = LONG_ROAD.stages.map(() => 0);
const facts = (change: Partial<PlaceFacts> = {}): PlaceFacts => ({
  level: 1,
  passed: 0,
  tested: null,
  studied: NONE,
  proven: [],
  saved: null,
  road: SHORT_ROAD,
  ...change,
});
const at = (stage: number, words: number) => NONE.map((_, i) => (i + 1 === stage ? words : 0));

test("a new learner starts at the first stage of the level they chose", () => {
  assert.equal(placeOf(facts({ level: 0 })).passed, 0);
  assert.equal(placeOf(facts({ level: 1 })).passed, 0);
  assert.equal(placeOf(facts({ level: 2 })).passed, 4);
  assert.equal(placeOf(facts({ level: 3 })).passed, 8);
  assert.equal(placeOf(facts({ level: 2 })).road.message, false);
});

test("a learner already studying lower down is not moved up", () => {
  assert.equal(placeOf(facts({ level: 2, studied: at(1, 6) })).passed, 0);
  assert.equal(placeOf(facts({ level: 2, studied: at(1, 5) })).passed, 4);
});

test("who the test placed far goes back to their level, with the message and the old place", () => {
  const back = placeOf(facts({ level: 1, passed: 9, tested: 9 }));
  assert.deepEqual(back, {
    passed: 0,
    road: {
      level: 1,
      before: 9,
      message: true,
      proven: [],
      noticed: false,
      long: false,
      kept: [],
      looked: true,
    },
  });
  assert.equal(placeOf(facts({ level: 2, passed: 10, tested: 10 })).passed, 4);
  assert.equal(placeOf(facts({ level: 3, passed: 10, tested: 10 })).passed, 8);
});

test("who studies where the test put them stays, and so does who is at or under their level", () => {
  const stay = placeOf(facts({ passed: 6, tested: 6, studied: at(7, 6) }));
  assert.equal(stay.passed, 6);
  assert.equal(stay.road.message, false);
  assert.equal(placeOf(facts({ passed: 6, tested: 6, studied: at(7, 5) })).passed, 0);
  // Words studied in the stages it passed over are not a place of their own.
  assert.equal(placeOf(facts({ passed: 6, tested: 6, studied: at(1, 40) })).passed, 0);
  assert.equal(placeOf(facts({ level: 2, passed: 4, tested: 4 })).road.message, false);
  assert.equal(placeOf(facts({ level: 3, passed: 2, tested: 2 })).passed, 8);
});

test("a jump of their own after the test is theirs; so is a place no test gave", () => {
  assert.equal(placeOf(facts({ passed: 7, tested: 6 })).passed, 7);
  assert.equal(placeOf(facts({ passed: 7, tested: null })).passed, 7);
});

test("a stage proven by their own check is not asked again", () => {
  const near = placeOf(facts({ passed: 9, tested: 9, proven: [1, 2, 5] }));
  assert.equal(near.passed, 2);
  assert.deepEqual(near.road.proven, [5]);
  assert.equal(passProven(4, near.road.proven), 5);
  assert.equal(passProven(3, near.road.proven), 3);
  // Everything it gave was proven: nothing changes, and nothing is said.
  const all = placeOf(facts({ passed: 2, tested: 2, proven: [1, 2] }));
  assert.equal(all.passed, 2);
  assert.equal(all.road.message, false);
});

test("worked out once: later visits change nothing, only another level chosen does", () => {
  const saved = {
    level: 1,
    before: 9,
    message: false,
    proven: [],
    noticed: false,
    long: false,
    kept: [],
    looked: true,
  };
  assert.equal(placeOf(facts({ passed: 3, tested: 9, saved })).passed, 3);
  assert.equal(placeOf(facts({ level: 2, passed: 1, saved })).passed, 4);
  assert.equal(placeOf(facts({ level: 2, passed: 6, saved })).passed, 6);
  assert.equal(placeOf(facts({ level: 1, passed: 6, saved: { ...saved, level: 2 } })).passed, 0);
  assert.equal(placeOf(facts({ level: 1, passed: 6, saved: { ...saved, level: 0 } })).passed, 6);
  assert.equal(placeOf(facts({ level: 2, passed: 1, saved })).road.before, 9);
});

test("what is kept reads back the same, and anything else reads as nothing", () => {
  for (const road of [
    {
      level: 2,
      before: 9,
      message: true,
      proven: [6, 7],
      noticed: true,
      long: false,
      kept: [],
      looked: true,
    },
    {
      level: 3,
      before: 8,
      message: false,
      proven: [],
      noticed: false,
      long: true,
      kept: [],
      looked: true,
    },
    {
      level: 0,
      before: null,
      message: false,
      proven: [],
      noticed: false,
      long: false,
      kept: [],
      looked: true,
    },
  ])
    assert.deepEqual(unpackRoad(JSON.parse(JSON.stringify(packRoad(road)))), road);
  for (const bad of [null, 3, {}, { l: 9 }, { l: "1" }]) assert.equal(unpackRoad(bad), null);
  assert.deepEqual(unpackRoad({ l: 1, o: 44, k: [0, 3, "x"] })!.proven, [3]);
});

test("checks: the last ten answers decide, 8 for a check and 9 for a jump", () => {
  const ten = (stage: number, right: number, source: string) =>
    LONG_ROAD.stages[stage - 1]!.words.slice(0, 10).map((word, i) => ({
      word_id: word.id,
      ok: i < right,
      source,
    }));
  assert.deepEqual(provenStages(ten(3, 8, "stage-check"), LONG_ROAD), [3]);
  assert.deepEqual(provenStages(ten(3, 7, "stage-check"), LONG_ROAD), []);
  assert.deepEqual(provenStages(ten(3, 8, "jump"), LONG_ROAD), []);
  assert.deepEqual(provenStages(ten(3, 9, "jump"), LONG_ROAD), [3]);
  assert.deepEqual(provenStages(ten(3, 10, "round"), LONG_ROAD), []);
  assert.deepEqual(provenStages([...ten(3, 9, "jump"), ...ten(3, 2, "jump")], LONG_ROAD), []);
});

test("words studied are counted in their own stage", () => {
  const words = [
    ...LONG_ROAD.stages[0]!.words.slice(0, 3),
    ...LONG_ROAD.stages[6]!.words.slice(0, 2),
  ];
  const counts = studiedByStage(new Set(words.map((word) => word.id)), LONG_ROAD);
  assert.equal(counts[0], 3);
  assert.equal(counts[6], 2);
});

test("a jump: over one stage, or what is left of the level", () => {
  assert.deepEqual(jumpTarget(1, false, SHORT_ROAD), { from: 1, to: 1, size: 15, opens: null });
  assert.deepEqual(jumpTarget(2, true, SHORT_ROAD), { from: 2, to: 4, size: 20, opens: 2 });
  assert.deepEqual(jumpTarget(4, false, SHORT_ROAD), { from: 4, to: 4, size: 15, opens: 2 });
  assert.deepEqual(jumpTarget(4, true, SHORT_ROAD), { from: 4, to: 4, size: 15, opens: 2 });
  assert.deepEqual(jumpTarget(8, false, SHORT_ROAD).opens, 3);
  assert.deepEqual(jumpTarget(10, false, SHORT_ROAD), { from: 10, to: 10, size: 15, opens: null });
  assert.equal(stageInLevel(5, SHORT_ROAD), 1);
  assert.equal(stageInLevel(10, SHORT_ROAD), 2);
  assert.deepEqual(
    [1, 4, 8, 9, 10].map((n) => isLastOfLevel(n, SHORT_ROAD)),
    [false, true, true, false, true],
  );
});

/* ---------- the longer road (permission wordsLongRoad) ---------- */

const long = (change: Partial<PlaceFacts> = {}) => facts({ road: LONG_ROAD, ...change });
const kept = (level: number, change: Partial<NonNullable<PlaceFacts["saved"]>> = {}) => ({
  level,
  before: null,
  message: false,
  proven: [],
  noticed: true,
  long: false,
  kept: [],
  looked: true,
  ...change,
});

test("longer road: a new learner starts at the first stage of their level on it", () => {
  assert.equal(placeOf(long({ level: 1 })).passed, 0);
  assert.equal(placeOf(long({ level: 2 })).passed, 4);
  assert.equal(placeOf(long({ level: 3 })).passed, 16);
  assert.equal(placeOf(long({ level: 3 })).road.long, true);
});

test("longer road: who chose B2 moves on to its new start once, and nobody goes back", () => {
  const moved = placeOf(long({ level: 3, passed: 8, saved: kept(3) }));
  assert.equal(moved.passed, 16);
  assert.equal(moved.road.before, 8);
  assert.equal(moved.road.message, false);
  // Once: from then on only the learner moves.
  assert.equal(placeOf(long({ level: 3, passed: 16, saved: moved.road })).passed, 16);
  assert.equal(placeOf(long({ level: 3, passed: 9, saved: kept(3, { long: true }) })).passed, 9);
  // Studying where they are: they stay.
  const own = placeOf(long({ level: 3, passed: 8, saved: kept(3), studied: at(9, 6) }));
  assert.equal(own.passed, 8);
  assert.equal(own.road.long, true);
  for (const level of [0, 1, 2, 3])
    for (let passed = 0; passed <= 10; passed += 1)
      assert.ok(placeOf(long({ level, passed, saved: kept(level) })).passed >= passed);
});

test("longer road closed again: the place they had comes back, inside the ten stages", () => {
  const saved = kept(3, { long: true, before: 8 });
  assert.equal(placeOf(facts({ level: 3, passed: 16, saved })).passed, 8);
  assert.equal(placeOf(facts({ level: 3, passed: 16, saved })).road.long, false);
  assert.equal(placeOf(facts({ level: 3, passed: 16, saved: kept(3, { long: true }) })).passed, 8);
  for (let passed = 0; passed <= 30; passed += 1)
    for (const level of [0, 1, 2, 3])
      assert.ok(placeOf(facts({ level, passed, saved: kept(level, { long: true }) })).passed <= 10);
});

test("longer road: jumps end their levels at 4, 16, 24 and 30", () => {
  assert.deepEqual(jumpTarget(9, true, LONG_ROAD), { from: 9, to: 16, size: 20, opens: 3 });
  assert.deepEqual(jumpTarget(10, false, LONG_ROAD), { from: 10, to: 10, size: 15, opens: null });
  assert.equal(jumpTarget(24, false, LONG_ROAD).opens, 4);
  assert.equal(jumpTarget(30, false, LONG_ROAD).opens, null);
  assert.deepEqual(
    [5, 16, 17, 25, 30].map((n) => stageInLevel(n, LONG_ROAD)),
    [1, 12, 1, 1, 6],
  );
  assert.deepEqual([levelAfter(3, SHORT_ROAD), levelAfter(3, LONG_ROAD)], [null, 4]);
  assert.equal(levelAfter(4, LONG_ROAD), null);
});
