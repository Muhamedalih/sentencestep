import assert from "node:assert/strict";
import { test } from "node:test";

import { getCurrentWordIndex } from "@/lib/typing";
import {
  LISTEN_FROM_HERE_LEAD_SECONDS,
  sentenceWords,
  startSecondsFor,
  tagWord,
} from "@/lib/listen-from-here";

const SENTENCE = "I will call you when I get home tonight.";

test("sentenceWords lists each word with where it starts", () => {
  const words = sentenceWords(SENTENCE);
  assert.equal(words.length, 9);
  assert.deepEqual(words[3], { start: 12, word: "you" });
  assert.deepEqual(words[8], { start: 32, word: "tonight." });
});

test("its words are the ones getCurrentWordIndex counts", () => {
  const words = sentenceWords(SENTENCE);
  // Typed "I will call " (a space after call): the learner is on "you".
  assert.equal(words[getCurrentWordIndex(SENTENCE, "I will call ".length)]?.word, "you");
  // Half-way through "home": still "home".
  assert.equal(
    words[getCurrentWordIndex(SENTENCE, "I will call you when I get ho".length)]?.word,
    "home",
  );
});

test("startSecondsFor uses the word's timing a little early, only when the timings line up", () => {
  const timings = sentenceWords(SENTENCE).map((w, i) => ({
    word: w.word,
    start: i * 0.4,
    end: i * 0.4 + 0.3,
  }));
  assert.ok(
    Math.abs(startSecondsFor(timings, 9, 3)! - (1.2 - LISTEN_FROM_HERE_LEAD_SECONDS)) < 1e-9,
  );
  assert.equal(startSecondsFor(timings, 9, 0), 0);
  assert.equal(startSecondsFor(timings.slice(1), 9, 3), undefined);
  assert.equal(startSecondsFor(null, 9, 3), undefined);
});

test("tagWord keeps letters and apostrophes only", () => {
  assert.equal(tagWord("tonight."), "tonight");
  assert.equal(tagWord("don't,"), "don't");
  assert.equal(tagWord("“Hello!”"), "Hello");
});
