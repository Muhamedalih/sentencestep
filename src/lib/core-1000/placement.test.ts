import { test } from "node:test";
import assert from "node:assert/strict";

import { CORE } from "./model";
import {
  PLACEMENT_START,
  PLACEMENT_TOTAL,
  PSEUDOWORDS,
  nextQuestion,
  placementOutcome,
  type PlacementAnswer,
} from "./placement";

/** Runs the check for a learner who knows every word up to stage `knows` and claims made-up words when `guesser`. */
function run(knows: number, guesser = false): PlacementAnswer[] {
  const answers: PlacementAnswer[] = [];
  for (;;) {
    const question = nextQuestion(answers);
    if (!question) return answers;
    if (question.pseudo) {
      const picked = guesser ? question.choices[0]! : null;
      answers.push({ question, ok: picked === null, picked });
    } else {
      const ok = question.stage <= knows;
      answers.push({ question, ok, picked: ok ? question.word.ar : null });
    }
  }
}

test("24 questions, 4 made-up; starts at stage 1, a stage up after a right answer and down after a miss", () => {
  const answers = run(5);
  assert.equal(answers.length, PLACEMENT_TOTAL);
  assert.equal(answers.filter((one) => one.question.pseudo).length, 4);
  assert.equal(answers[0]!.question.stage, PLACEMENT_START);
  assert.equal(answers[1]!.question.stage, PLACEMENT_START + 1);
  assert.equal(new Set(answers.map((one) => one.question.word.id)).size, answers.length);
});

test("the choices: three different meanings, the right one among them for a real word", () => {
  for (const one of run(4)) {
    assert.equal(one.question.choices.length, 3);
    assert.equal(new Set(one.question.choices).size, 3);
    if (!one.question.pseudo) assert.ok(one.question.choices.includes(one.question.word.ar));
    else assert.ok(!one.question.choices.includes(""));
  }
});

test("the made-up words are not words of the list", () => {
  const all = new Set(CORE.flatMap((stage) => stage.words.map((word) => word.word.toLowerCase())));
  for (const word of PSEUDOWORDS) assert.ok(!all.has(word), word);
});

test("the stages counted follow what the learner knows", () => {
  assert.equal(placementOutcome(run(0)).passed, 0);
  assert.equal(placementOutcome(run(2)).passed, 2);
  assert.equal(placementOutcome(run(5)).passed, 5);
  assert.equal(placementOutcome(run(7)).passed, 7);
  assert.equal(placementOutcome(run(10)).passed, 10);
});

test("each made-up word given a meaning takes a stage off", () => {
  const outcome = placementOutcome(run(6, true));
  assert.equal(outcome.guesses, 4);
  assert.equal(outcome.passed, 2);
});

test("wrong meanings are the same kind of word; a stage check has 10 words", async () => {
  const { meaningKind, stageCheckQuestions } = await import("./placement");
  assert.equal(meaningKind("يستبدل"), "verb");
  assert.equal(meaningKind("فعلاً"), "adverb");
  assert.equal(meaningKind("مؤلّف"), "name");
  const questions = stageCheckQuestions(9);
  assert.equal(questions.length, 10);
  for (const one of questions) {
    assert.ok(one.choices.includes(one.word.ar));
    const kinds = new Set(one.choices.map(meaningKind));
    assert.ok(kinds.size <= 2, one.choices.join(","));
  }
});

test("a stage asked once is not counted on its own, and one miss low down holds the count", () => {
  const word = (stage: number, n: number) => CORE[stage - 1]!.words[n]!;
  const ask = (stage: number, ok: boolean, n = 0): PlacementAnswer => ({
    question: { stage, word: word(stage, n), pseudo: false, choices: [] },
    ok,
    picked: ok ? word(stage, n).ar : "",
  });
  // Stages 1 to 4 right once each, then a miss at 5: nothing was asked twice, so nothing counts.
  const once = [ask(1, true), ask(2, true), ask(3, true), ask(4, true), ask(5, false)];
  assert.equal(placementOutcome(once).passed, 0);
  // Stage 3 asked twice and right, but a miss at stage 1 among 4 answers below it (75%): not counted.
  const slip = [ask(1, false), ask(2, true), ask(3, true), ask(3, true, 1)];
  assert.equal(placementOutcome(slip).passed, 0);
});
