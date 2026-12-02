import assert from "node:assert/strict";
import test from "node:test";

import {
  isSpoken,
  nextIndex,
  nextMode,
  parseMode,
  parseStoredPart,
  partOf,
  splitParts,
  spokenMinutes,
  spokenWordIndex,
  turnSeconds,
} from "./shadow";

test("a short video is one part; a long one is cut into even parts", () => {
  assert.deepEqual(splitParts(0), []);
  assert.deepEqual(splitParts(12), [{ start: 0, end: 12 }]);
  assert.deepEqual(splitParts(14), [{ start: 0, end: 14 }]);
  assert.deepEqual(
    splitParts(23).map((part) => part.end - part.start),
    [12, 11],
  );
  assert.deepEqual(
    splitParts(48).map((part) => part.end - part.start),
    [10, 10, 10, 9, 9],
  );
  const parts = splitParts(48);
  assert.equal(parts.at(-1)?.end, 48);
  assert.equal(partOf(parts, 0), 0);
  assert.equal(partOf(parts, 10), 1);
  assert.equal(partOf(parts, 47), 4);
});

test("mix types every fifth sentence and says the rest", () => {
  const typed = Array.from({ length: 12 }, (_, at) => !isSpoken("mix", at));
  assert.deepEqual(
    typed.map((value, at) => (value ? at : -1)).filter((at) => at >= 0),
    [4, 9],
  );
  assert.equal(isSpoken("shadow", 4), true);
  assert.equal(isSpoken("write", 0), false);
});

test("modes are read safely and cycle in order", () => {
  assert.equal(parseMode("mix"), "mix");
  assert.equal(parseMode("x"), null);
  assert.equal(parseMode(null), null);
  assert.equal(nextMode("shadow"), "write");
  assert.equal(nextMode("write"), "mix");
  assert.equal(nextMode("mix"), "shadow");
});

test("a stored part outside the video starts at the first part", () => {
  assert.equal(parseStoredPart("2", 5), 2);
  assert.equal(parseStoredPart("5", 5), 0);
  assert.equal(parseStoredPart("-1", 5), 0);
  assert.equal(parseStoredPart("x", 5), 0);
  assert.equal(parseStoredPart(null, 5), 0);
});

test("the turn is half as long again as the sentence, between 2 and 12 seconds", () => {
  assert.equal(turnSeconds(10, 12), 3);
  assert.equal(turnSeconds(10, 10.5), 2);
  assert.equal(turnSeconds(0, 20), 12);
  assert.equal(turnSeconds(10, 12, 0.75), 4);
});

test("next sentence stays inside the part, or follows the hard list", () => {
  const part = { start: 10, end: 20 };
  assert.equal(nextIndex(10, part, null), 11);
  assert.equal(nextIndex(19, part, null), null);
  assert.equal(nextIndex(3, part, [3, 7, 15]), 7);
  assert.equal(nextIndex(15, part, [3, 7, 15]), null);
  assert.equal(nextIndex(5, part, [3, 7, 15]), 7);
});

test("the word being said moves with the time", () => {
  const text = "one two three four";
  assert.equal(spokenWordIndex(text, 0, 4, -1), -1);
  assert.equal(spokenWordIndex(text, 0, 4, 0.1), 0);
  assert.equal(spokenWordIndex(text, 0, 4, 4), 3);
  assert.equal(spokenWordIndex(text, 0, 4, 9), 3);
  assert.ok(spokenWordIndex(text, 0, 4, 2) >= 1);
});

test("spoken minutes never show zero after speaking", () => {
  assert.equal(spokenMinutes(0), 0);
  assert.equal(spokenMinutes(5), 1);
  assert.equal(spokenMinutes(150), 3);
});
