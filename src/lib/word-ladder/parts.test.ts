import assert from "node:assert/strict";
import test from "node:test";

import { openPart, partProgress, planPart, splitParts } from "@/lib/word-ladder/parts";
import { buildQueue } from "@/lib/word-ladder/sequence";

const ids = (n: number) => Array.from({ length: n }, (_, i) => `w${i + 1}`);
const sizes = (n: number) => splitParts(ids(n)).map((part) => part.length);

test("a topic is cut into parts of five, and a lone last word joins the part before", () => {
  assert.deepEqual(sizes(0), []);
  assert.deepEqual(sizes(1), [1]);
  assert.deepEqual(sizes(25), [5, 5, 5, 5, 5]);
  assert.deepEqual(sizes(30), [5, 5, 5, 5, 5, 5]);
  assert.deepEqual(sizes(31), [5, 5, 5, 5, 5, 6]);
  assert.deepEqual(sizes(28), [5, 5, 5, 5, 5, 3]);
  assert.deepEqual(splitParts(ids(31)).flat(), ids(31));
});

test("parts read their state from the finished words, and the open one is the first with a word left", () => {
  const met = new Set(["w1", "w2", "w3", "w4", "w5", "w6", "w11"]);
  const parts = partProgress(ids(25), met);
  assert.deepEqual(
    parts.map((part) => [part.met, part.done]),
    [
      [5, true],
      [1, false],
      [1, false],
      [0, false],
      [0, false],
    ],
  );
  assert.equal(openPart(ids(25), met), 2);
  assert.equal(openPart(ids(25), new Set(ids(25))), null);
});

test("a part is played whole, and the topic's count leaves its own words out", () => {
  const words = ids(25).map((id) => ({ id }));
  const plan = planPart(words, 2, new Set(["w1", "w2", "w3", "w4", "w5", "w6", "other"]));
  assert.deepEqual(
    plan?.words.map((word) => word.id),
    ["w6", "w7", "w8", "w9", "w10"],
  );
  assert.deepEqual([plan?.number, plan?.count, plan?.done, plan?.total], [2, 5, 5, 25]);
  assert.equal(planPart(words, 6, new Set()), null);
});

test("a part's five words are all met, spelled, heard and typed, and no word follows itself into a test", () => {
  for (const size of [5, 6]) {
    const words = ids(size).map((id, index) => ({
      id,
      word: ["apple", "bread", "cheese", "butter", "honey", "grape"][index]!,
      meaningOptions: ["a", "b", "c", "d"],
      spellingOptions: ["a", "b", "c", "d"],
    }));
    const queue = buildQueue(words, "seed");
    for (const step of ["meet", "meaning", "letters", "listen", "type"])
      assert.equal(queue.filter((card) => card.step === step).length, size, step);
    const firstTest = queue.findIndex((card) => card.step === "listen");
    assert.notEqual(queue[firstTest]!.wordId, queue[firstTest - 1]!.wordId);
  }
});
