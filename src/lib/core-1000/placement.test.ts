import { test } from "node:test";
import assert from "node:assert/strict";

import { CONFUSABLE, confusableWith } from "./confusable";
import { CORE } from "./model";
import {
  PLACEMENT_START,
  PLACEMENT_TOTAL,
  PSEUDOWORDS,
  meaningKind,
  meaningsFor,
  nextQuestion,
  placementOutcome,
  stageCheckQuestions,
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

test("giving meanings to made-up words lowers the trust in the answers, not stage by stage", () => {
  const outcome = placementOutcome(run(6, true));
  assert.equal(outcome.guesses, 4);
  assert.ok(outcome.passed >= 4 && outcome.passed <= 6, String(outcome.passed));
});

test("a check taken again asks no word of the one before, real or made up", () => {
  const first = run(5);
  const seen = new Set(first.map((one) => one.question.word.id));
  const answers: PlacementAnswer[] = [];
  for (;;) {
    const question = nextQuestion(answers, { avoid: seen });
    if (!question) break;
    assert.ok(question.word.word);
    assert.ok(!seen.has(question.word.id), question.word.id);
    const ok = question.pseudo || question.stage <= 5;
    answers.push({ question, ok, picked: ok ? question.meaning : null });
  }
  assert.equal(answers.length, PLACEMENT_TOTAL);
  assert.equal(placementOutcome(answers).passed, 5);
  // Every word seen before: it still asks a full check.
  const all = new Set([
    ...CORE.flatMap((stage) => stage.words.map((word) => word.id)),
    ...PSEUDOWORDS.map((word) => `pseudo-${word}`),
  ]);
  assert.ok(nextQuestion([], { avoid: all }));
});

test("every made-up word asked is a real entry of the list, however many answers were right", () => {
  for (let knows = 0; knows <= 10; knows += 1)
    for (const one of run(knows)) assert.ok(one.question.word.word);
});

test("the choices and the right meaning come in the learner's language, never twice the same", () => {
  const meanings = Object.fromEntries(
    CORE.flatMap((stage) => stage.words.map((word, n) => [word.id, `m${n % 40}`])),
  );
  const question = nextQuestion([], { meanings })!;
  assert.equal(question.meaning, meanings[question.word.id]);
  assert.ok(question.choices.includes(question.meaning!));
  for (let stage = 1; stage <= 10; stage += 1)
    for (const one of stageCheckQuestions(stage, { meanings })) {
      assert.equal(new Set(one.choices).size, 3);
      assert.ok(one.choices.every((choice) => choice.startsWith("m")));
      assert.ok(one.choices.includes(one.meaning!));
    }
});

test("a stage's quick check taken again has other words", () => {
  const first = new Set(stageCheckQuestions(4).map((one) => one.word.id));
  assert.ok(stageCheckQuestions(4, { avoid: first }).every((one) => !first.has(one.word.id)));
});

test("wrong meanings are the same kind of word; a stage check has 10 words", () => {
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

test("a few answers are not enough to count a stage, and one early slip does not undo the check", () => {
  const word = (stage: number, n: number) => CORE[stage - 1]!.words[n]!;
  const ask = (stage: number, ok: boolean, n = 0): PlacementAnswer => ({
    question: {
      stage,
      word: word(stage, n),
      pseudo: false,
      meaning: word(stage, n).ar,
      choices: [],
    },
    ok,
    picked: ok ? word(stage, n).ar : "",
  });
  assert.equal(placementOutcome([ask(1, true), ask(2, true)]).passed, 0);
  // The learner of stage 5 who missed the very first word.
  const answers: PlacementAnswer[] = [];
  for (;;) {
    const question = nextQuestion(answers);
    if (!question) break;
    const ok = answers.length > 0 && (question.pseudo || question.stage <= 5);
    answers.push({ question, ok, picked: ok ? question.meaning : null });
  }
  assert.ok(placementOutcome(answers).passed >= 4);
});

test("a meaning that could pass for the right one is never offered as a wrong one", () => {
  for (const [stage, lines] of Object.entries(CONFUSABLE)) {
    const words = new Set(CORE[Number(stage) - 1]!.words.map((word) => word.word));
    for (const word of lines.join(" ").split(" ")) assert.ok(words.has(word), `${stage}: ${word}`);
  }
  CORE.forEach((one, index) => {
    for (const word of one.words) {
      const close = confusableWith(word.word, index + 1);
      const bad = one.words.filter((other) => other !== word && close.has(other.word));
      for (const seed of [word.id, `c:${word.id}`]) {
        const choices = meaningsFor(word, index + 1, seed);
        assert.equal(choices.length, 3);
        for (const other of bad)
          assert.ok(!choices.includes(other.ar), `${word.word}: ${other.ar}`);
      }
    }
  });
});
