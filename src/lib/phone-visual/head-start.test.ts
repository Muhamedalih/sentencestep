import assert from "node:assert/strict";
import test from "node:test";

import {
  readFirstWordsDay,
  writeFirstWordsDay,
  type FirstVisitStorage,
} from "@/lib/first-visit/saved";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import { easyWordFirst, headStart, saysWhatIsLeft } from "./head-start";

const day = {
  todayISO: "2027-01-01",
  activeDays: [] as string[],
  firstWordsOn: null,
  finishedBefore: false,
};

test("the step names what the learner really did", () => {
  assert.equal(headStart({ ...day, activeDays: ["2026-12-31"] }), "yesterday");
  assert.equal(headStart({ ...day, activeDays: ["2026-12-28"] }), "back");
  assert.equal(headStart({ ...day, finishedBefore: true }), "back");
  assert.equal(headStart({ ...day, firstWordsOn: "2027-01-01" }), "words");
});

test("yesterday comes before the first visit, and an old first visit counts for nothing", () => {
  const both = { ...day, activeDays: ["2026-12-31"], firstWordsOn: "2027-01-01" };
  assert.equal(headStart(both), "yesterday");
  assert.equal(headStart({ ...day, firstWordsOn: "2026-12-20" }), null);
});

test("nobody gets a step they did not earn", () => {
  assert.equal(headStart(day), null);
  // Today's own practice is not a head start.
  assert.equal(headStart({ ...day, activeDays: ["2027-01-01"] }), null);
});

test("what is left is said only near the end", () => {
  const said = [0, 1, 2, 3].map((done) => saysWhatIsLeft(done, 3));
  assert.deepEqual(said, [false, true, true, false]);
  assert.equal(saysWhatIsLeft(1, 5), false);
  assert.equal(saysWhatIsLeft(3, 5), true);
});

test("an easy word goes first and the others keep their order", () => {
  const missed = new Set(["pride", "horse"]);
  const words = ["pride", "referendum", "chicken", "horse"];
  const sorted = easyWordFirst(words, (word) => missed.has(word));
  assert.deepEqual(sorted, ["chicken", "pride", "referendum", "horse"]);
  assert.deepEqual(
    easyWordFirst(words, () => true),
    words,
  );
  assert.deepEqual(
    easyWordFirst([], () => false),
    [],
  );
});

test("the counted Arabic is right for one and two", () => {
  const ar = phoneVisualStrings("ar");
  assert.equal(ar.stage.left(1), "بقيت خطوة واحدة");
  assert.equal(ar.stage.left(2), "بقيت خطوتان");
  assert.equal(ar.box.left(1), "بقيت كلمة واحدة");
  assert.equal(ar.box.left(2), "بقيت كلمتان");
});

test("the day of the first visit's words is kept, and blocked storage does no harm", () => {
  const kept = new Map<string, string>();
  const storage: FirstVisitStorage = {
    getItem: (key) => kept.get(key) ?? null,
    setItem: (key, value) => void kept.set(key, value),
    removeItem: (key) => void kept.delete(key),
  };
  assert.equal(readFirstWordsDay(storage), null);
  writeFirstWordsDay(storage, "2027-01-01");
  assert.equal(readFirstWordsDay(storage), "2027-01-01");
  const blocked = () => {
    throw new Error("blocked");
  };
  const closed = { getItem: blocked, setItem: blocked, removeItem: blocked };
  writeFirstWordsDay(closed, "2027-01-01");
  assert.equal(readFirstWordsDay(closed), null);
});
