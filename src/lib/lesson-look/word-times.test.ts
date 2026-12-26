import assert from "node:assert/strict";
import { test } from "node:test";

import { estimateWordTimes, wordAt, wordTimesFor } from "./word-times";

const RAIN = "The rain falls softly.";

test("measured times are used only for the recording they were measured on", () => {
  const packed = [185, 7, 20, 25, 70, 78, 110, 115, 170];
  assert.deepEqual(wordTimesFor(RAIN, 1.86, packed)[1], [0.25, 0.7]);
  // another recording of the same sentence, or a text that was edited since
  assert.deepEqual(wordTimesFor(RAIN, 2.4, packed), estimateWordTimes(RAIN, 2.4));
  assert.deepEqual(
    wordTimesFor("The rain falls.", 1.85, packed),
    estimateWordTimes("The rain falls.", 1.85),
  );
  assert.deepEqual(wordTimesFor(RAIN, 1.85, undefined), estimateWordTimes(RAIN, 1.85));
});

test("a dash standing alone is never said", () => {
  assert.equal(wordTimesFor("Wait — now", 1, [100, 5, 30, -1, -1, 50, 80])[1], null);
  assert.equal(estimateWordTimes("Wait — now", 1)[1], null);
});

test("the estimate goes forward, inside the clip", () => {
  const times = estimateWordTimes("I wait... and wait, then I go home.", 3);
  let before = 0;
  for (const time of times) {
    assert.ok(time && time[0] >= before && time[1] > time[0] && time[1] <= 3);
    before = time[1];
  }
});

test("one word is lit at a time: to the next word, and out in a rest and at the end", () => {
  const times = [[0.1, 0.4], [0.5, 0.8], null, [1.6, 1.9]] as const;
  assert.equal(wordAt(times, 0), null);
  assert.equal(wordAt(times, 0.2), 0);
  assert.equal(wordAt(times, 0.44), 0);
  assert.equal(wordAt(times, 0.6), 1);
  assert.equal(wordAt(times, 1.2), null);
  assert.equal(wordAt(times, 1.7), 3);
  assert.equal(wordAt(times, 2.1), null);
});
