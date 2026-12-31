import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import { jumpOffer, lastRoundHard, recordRound } from "./easy-rounds";
import { claimCoreLocal, readCoreLocal, writeCoreLocal } from "./local";

let kept = new Map<string, string>();
beforeEach(() => {
  kept = new Map();
  const localStorage = {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => void kept.set(key, value),
    removeItem: (key: string) => void kept.delete(key),
  };
  Object.assign(globalThis, { localStorage, window: { localStorage } });
});

test("two accounts on one phone never share a level, and the guest sees neither", () => {
  writeCoreLocal("a", { passed: 9, offered: true, offeredRoad: true });
  assert.equal(claimCoreLocal("a", null).passed, 9);
  assert.deepEqual(claimCoreLocal("b", null), {
    passed: 0,
    offered: false,
    celebrated: [],
    offeredRoad: false,
    offeredTest: false,
    road: null,
    failed: null,
  });
  assert.equal(readCoreLocal(null).passed, 0);
});

test("the old copy, which named no one, is not given to anyone", () => {
  kept.set("ss.core1000", JSON.stringify({ passed: 9, offered: true, offeredRoad: true }));
  assert.equal(claimCoreLocal("b", null).passed, 0);
  assert.equal(readCoreLocal(null).offeredRoad, false);
});

test("a guest's result goes to the first account that signs in without one, once", () => {
  writeCoreLocal(null, { passed: 5, offered: true, offeredRoad: true });
  assert.equal(claimCoreLocal("old", 3).passed, 0);
  assert.equal(readCoreLocal(null).passed, 5);
  assert.equal(claimCoreLocal("new", null).passed, 5);
  assert.equal(claimCoreLocal("new", null).passed, 5);
  assert.equal(claimCoreLocal("other", null).passed, 0);
  assert.equal(readCoreLocal(null).passed, 0);
});

test("easy and hard rounds are each account's own", () => {
  recordRound("a", 4, 20, 20);
  recordRound("a", 4, 20, 20);
  recordRound("b", 4, 1, 20);
  assert.equal(jumpOffer("a"), 4);
  assert.equal(jumpOffer("b"), null);
  assert.equal(lastRoundHard("a", 4), false);
  assert.equal(lastRoundHard("b", 4), true);
});

test("a guest's place on the road and a failed jump read back the same", () => {
  const road = {
    level: 2,
    before: 9,
    message: true,
    proven: [7],
    noticed: false,
    long: false,
    kept: [17],
    looked: true,
  };
  writeCoreLocal(null, { road, failed: { stage: 5, words: 12 } });
  assert.deepEqual(readCoreLocal(null).road, road);
  assert.deepEqual(readCoreLocal(null).failed, { stage: 5, words: 12 });
  writeCoreLocal(null, { failed: null });
  assert.equal(readCoreLocal(null).failed, null);
  assert.deepEqual(readCoreLocal(null).road, road);
});
