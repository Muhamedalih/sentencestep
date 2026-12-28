import assert from "node:assert/strict";
import { test } from "node:test";

import {
  MATCH_CARD_ID,
  buildQueue,
  matchableWords,
  phaseOf,
  retryOf,
  withMatchCard,
  type SteppedWord,
} from "@/lib/word-ladder/sequence";
import {
  ANSWER_STREAK_IDLE_MS,
  currentAnswerStreak,
  flameLevel,
  recordAnswer,
  resetAnswerStreakForTests,
} from "@/lib/words-match/answer-streak";
import { pairStep, pairStepFromLast } from "@/lib/words-match/bells";
import { shuffledMeanings } from "@/lib/words-match/meanings";

const word = (id: string, term = `${id}-ar`): SteppedWord & { term: string } => ({
  id,
  word: id,
  term,
  meaningOptions: [term, "x", "y", "z"],
  spellingOptions: [id, `${id}e`, `${id}s`, `${id}y`],
});
const four = [word("aunt"), word("uncle"), word("cousin"), word("niece")];

test("the matching screen comes once, right after the learning part and before the hearing test", () => {
  const queue = withMatchCard(buildQueue(four, "r"), four);
  const at = queue.findIndex((card) => card.step === "match");
  assert.notEqual(at, -1);
  assert.equal(queue.filter((card) => card.step === "match").length, 1);
  assert.equal(queue[at]!.wordId, MATCH_CARD_ID);
  assert.ok(queue.slice(0, at).every((card) => phaseOf(card.step) === "learn"));
  assert.equal(queue[at + 1]!.step, "listen");
  assert.equal(queue.length, buildQueue(four, "r").length + 1);
  // Never twice.
  assert.equal(withMatchCard(queue, four).filter((card) => card.step === "match").length, 1);
});

test("no matching screen with fewer than three words that can be told apart by meaning", () => {
  const two = four.slice(0, 2);
  assert.ok(!withMatchCard(buildQueue(two, "r"), two).some((card) => card.step === "match"));
  const same = [word("a", "x1"), word("b", "x1"), word("c", "z1")];
  assert.equal(matchableWords(same).length, 1);
  assert.ok(!withMatchCard(buildQueue(same, "r"), same).some((card) => card.step === "match"));
  const three = four.slice(0, 3);
  assert.ok(withMatchCard(buildQueue(three, "r"), three).some((card) => card.step === "match"));
});

test("a wrong pair never brings the matching screen back", () => {
  assert.equal(retryOf({ wordId: MATCH_CARD_ID, step: "match", retry: false, tries: 0 }), null);
});

test("no meaning sits beside its own word, and the board is the same for the same seed", () => {
  for (let n = 0; n < 40; n++) {
    const order = shuffledMeanings(four, `s${n}`);
    assert.equal(order.length, 4);
    assert.ok(order.every((item, index) => item.id !== four[index]!.id));
    assert.deepEqual(order, shuffledMeanings(four, `s${n}`));
  }
});

test("the bells climb to the complete one on the last pair, with 3 or 4 pairs", () => {
  assert.deepEqual(
    [1, 2, 3, 4].map((n) => pairStep(n, 4)),
    [1, 2, 3, 4],
  );
  assert.deepEqual(
    [1, 2, 3].map((n) => pairStep(n, 3)),
    [2, 3, 4],
  );
});

test("on the quiet stage the bells are counted from the last pair, so only it sounds complete", () => {
  const steps = (n: number) =>
    Array.from({ length: n }, (_, index) => pairStepFromLast(index + 1, n));
  assert.deepEqual(steps(5), [1, 1, 2, 3, 4]);
  assert.deepEqual(steps(4), [1, 2, 3, 4]);
  assert.deepEqual(steps(3), [2, 3, 4]);
});

test("the flame: grows with right answers in a row, full from 4, out at a wrong one or a long pause", () => {
  resetAnswerStreakForTests();
  const t = 1_000_000;
  assert.equal(currentAnswerStreak(t), 0);
  assert.deepEqual(
    [1, 2, 3, 4, 5].map((n) => recordAnswer(true, t + n)),
    [1, 2, 3, 4, 5],
  );
  assert.deepEqual([0, 1, 2, 3, 4, 7].map(flameLevel), [0, 1, 2, 3, 4, 4]);
  assert.equal(recordAnswer(false, t + 10), 0);
  assert.equal(recordAnswer(true, t + 11), 1);
  assert.equal(currentAnswerStreak(t + 11 + ANSWER_STREAK_IDLE_MS + 1), 0);
  resetAnswerStreakForTests();
});
