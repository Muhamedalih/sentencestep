import assert from "node:assert/strict";
import test from "node:test";

import { videoLessons } from "@/data/videos/index";
import wordTimes from "@/data/videos/word-times.json";

import { smoothClock, spokenWord, wordStarts } from "./word-times";

const sentences = new Map(videoLessons.flatMap((lesson) => lesson.sentences.map((s) => [s.id, s])));
const TIMES = wordTimes as Record<string, number[]>;

test("every measured sentence exists, has one start per word, in order, inside the sentence", () => {
  assert.ok(Object.keys(TIMES).length > 100);
  for (const [id, starts] of Object.entries(TIMES)) {
    const sentence = sentences.get(id);
    assert.ok(sentence, `${id} is not a sentence of any lesson`);
    assert.equal(starts.length, sentence.en.split(/\s+/).filter(Boolean).length, id);
    for (let at = 1; at < starts.length; at += 1)
      assert.ok(starts[at]! >= starts[at - 1]!, `${id}: word ${at + 1} starts before word ${at}`);
    assert.ok(starts[0]! >= sentence.startSeconds - 0.4, `${id}: first word before the sentence`);
    assert.ok(starts.at(-1)! <= sentence.endSeconds, `${id}: last word after the sentence`);
  }
});

test("the word lit is the last one that has started; none without measured times", () => {
  const sentence = { id: "x", en: "one two three", endSeconds: 3 };
  assert.equal(spokenWord(sentence, 1), null);
  const [id, starts] = Object.entries(TIMES)[0]!;
  const real = sentences.get(id)!;
  assert.deepEqual(wordStarts(real), starts);
  assert.equal(spokenWord(real, starts[0]! - 0.01), -1);
  assert.equal(spokenWord(real, starts[0]!), 0);
  assert.equal(spokenWord(real, starts.at(-1)!), starts.length - 1);
  assert.equal(spokenWord(real, real.endSeconds + 0.2), starts.length - 1);
  // Once the sentence is over nothing stays lit.
  assert.equal(spokenWord(real, real.endSeconds + 0.3), -1);
  // Edited words (another count) no longer use the old times.
  assert.equal(wordStarts({ id, en: `${real.en} extra` }), null);
});

test("a factory lesson's own word starts are used (and dropped when the words no longer match)", () => {
  const sentence = {
    id: "factory-s1",
    en: "one two three",
    endSeconds: 3,
    wordStarts: [0.5, 1, 1.6],
  };
  assert.deepEqual(wordStarts(sentence), [0.5, 1, 1.6]);
  assert.equal(spokenWord(sentence, 1.2), 1);
  assert.equal(wordStarts({ ...sentence, en: "one two" }), null);
});

test("the smooth clock carries the time between reports and never steps back a little", () => {
  const clock = smoothClock();
  assert.equal(clock(10, 0, 1), 10);
  assert.ok(Math.abs(clock(10, 100, 1) - 10.1) < 1e-9);
  assert.ok(Math.abs(clock(10, 200, 0.75) - 10.15) < 1e-9);
  // Never more than half a second past the last report.
  assert.equal(clock(10, 5000, 1), 10.5);
  // A fresh report slightly behind does not pull back; a seek back does.
  assert.equal(clock(10.45, 5001, 1), 10.5);
  assert.equal(clock(3, 5002, 1), 3);
});
