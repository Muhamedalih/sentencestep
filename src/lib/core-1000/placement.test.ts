import { test } from "node:test";
import assert from "node:assert/strict";

import { CONFUSABLE, confusableWith } from "./confusable";
import { MANY_MEANINGS, hasManyMeanings } from "./many-meanings";
import { LONG_ROAD, SHORT_ROAD } from "./model";
import { stageWords } from "./next-meanings";
import {
  PLACEMENT_START,
  PLACEMENT_TOTAL,
  meaningKind,
  meaningsFor,
  nextQuestion,
  placementOutcome,
  stageCheckQuestions,
  type PlacementAnswer,
} from "./placement";

const CORE = LONG_ROAD.stages;

/** Runs the check for a learner who knows every word up to stage `knows`; `slip`: the question missed anyway. */
function run(knows: number, slip = -1, avoid?: ReadonlySet<string>): PlacementAnswer[] {
  const answers: PlacementAnswer[] = [];
  for (;;) {
    const question = nextQuestion(answers, { avoid });
    if (!question) return answers;
    const ok = question.stage <= knows && answers.length !== slip;
    answers.push({ question, ok, picked: ok ? question.meaning : null });
  }
}

test("12 different words, starting low and never far above what was answered right", () => {
  for (let knows = 0; knows <= 10; knows += 1) {
    const answers = run(knows);
    assert.equal(answers.length, PLACEMENT_TOTAL);
    assert.equal(answers[0]!.question.stage, PLACEMENT_START);
    assert.equal(new Set(answers.map((one) => one.question.word.id)).size, answers.length);
    let highest = 0;
    for (const { question, ok } of answers) {
      assert.ok(question.stage <= Math.max(PLACEMENT_START, highest + 3));
      if (ok) highest = Math.max(highest, question.stage);
    }
  }
});

test("the stages counted follow what the learner knows", () => {
  for (let knows = 0; knows <= 10; knows += 1)
    assert.equal(placementOutcome(run(knows)).passed, knows);
});

test("one slip anywhere costs a stage at most", () => {
  for (let knows = 1; knows <= 10; knows += 1)
    for (let slip = 0; slip < PLACEMENT_TOTAL; slip += 1) {
      const { passed } = placementOutcome(run(knows, slip));
      assert.ok(passed >= knows - 1 && passed <= knows + 1, `${knows}, slip ${slip}: ${passed}`);
    }
});

test("wrong meanings picked lower the trust in the right ones", () => {
  const honest = run(6);
  const guessed = honest.map((one) => (one.ok ? one : { ...one, picked: "x" }));
  assert.ok(placementOutcome(guessed).passed <= placementOutcome(honest).passed);
});

test("every word asked is a real one with one plain meaning, its meaning among three choices", () => {
  for (const [stage, line] of Object.entries(MANY_MEANINGS)) {
    const words = CORE.find(({ home }) => home === Number(stage))!.words;
    for (const word of line.split(" "))
      assert.ok(
        words.some((one) => one.word === word),
        `${stage}: ${word}`,
      );
    assert.ok(words.filter((one) => !hasManyMeanings(one.word)).length >= 60, stage);
  }
  for (let knows = 0; knows <= 10; knows += 1)
    for (const { question } of run(knows)) {
      assert.ok(!hasManyMeanings(question.word.word), question.word.word);
      assert.equal(new Set(question.choices).size, 3);
      assert.ok(question.choices.includes(question.meaning));
    }
  for (const stage of SHORT_ROAD.stages)
    for (const one of stageCheckQuestions(stage)) assert.ok(!hasManyMeanings(one.word.word));
});

test("a check taken again asks no word of the one before", () => {
  const seen = new Set(run(5).map((one) => one.question.word.id));
  const again = run(5, -1, seen);
  assert.ok(again.every((one) => !seen.has(one.question.word.id)));
  assert.equal(placementOutcome(again).passed, 5);
  const all = new Set(CORE.flatMap((stage) => stage.words.map((word) => word.id)));
  assert.equal(run(5, -1, all).length, PLACEMENT_TOTAL);
});

test("the choices and the right meaning come in the learner's language, never twice the same", () => {
  const meanings = Object.fromEntries(
    CORE.flatMap((stage) => stage.words.map((word, n) => [word.id, `m${n % 40}`])),
  );
  const question = nextQuestion([], { meanings })!;
  assert.equal(question.meaning, meanings[question.word.id]);
  assert.ok(question.choices.includes(question.meaning));
  for (const stage of SHORT_ROAD.stages)
    for (const one of stageCheckQuestions(stage, { meanings })) {
      assert.equal(new Set(one.choices).size, 3);
      assert.ok(one.choices.every((choice) => choice.startsWith("m")));
      assert.ok(one.choices.includes(one.meaning));
    }
});

test("a stage's quick check taken again has other words", () => {
  const four = CORE[3]!;
  const first = new Set(stageCheckQuestions(four).map((one) => one.word.id));
  assert.ok(stageCheckQuestions(four, { avoid: first }).every((one) => !first.has(one.word.id)));
});

test("wrong meanings are the same kind of word; a stage check has 10 words", () => {
  assert.equal(meaningKind("يستبدل"), "verb");
  assert.equal(meaningKind("فعلاً"), "adverb");
  assert.equal(meaningKind("مؤلّف"), "name");
  const questions = stageCheckQuestions(CORE[8]!);
  assert.equal(questions.length, 10);
  for (const one of questions) {
    assert.ok(one.choices.includes(one.word.ar));
    const kinds = new Set(one.choices.map(meaningKind));
    assert.ok(kinds.size <= 2, one.choices.join(","));
  }
});

test("a meaning that could pass for the right one is never offered as a wrong one", () => {
  for (const [stage, lines] of Object.entries(CONFUSABLE)) {
    const words = new Set(
      CORE.find(({ home }) => home === Number(stage))!.words.map((word) => word.word),
    );
    for (const word of lines.join(" ").split(" ")) assert.ok(words.has(word), `${stage}: ${word}`);
  }
  CORE.forEach((one) => {
    const words = stageWords(one);
    for (const word of words) {
      const close = confusableWith(word);
      const bad = words.filter((other) => other !== word && close.has(other.word));
      for (const seed of [word.id, `c:${word.id}`]) {
        const choices = meaningsFor(word, words, seed);
        assert.equal(choices.length, 3);
        for (const other of bad)
          assert.ok(!choices.includes(other.ar), `${word.word}: ${other.ar}`);
      }
    }
  });
});
