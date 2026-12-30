import assert from "node:assert/strict";
import test from "node:test";

import { LONG_ROAD, SHORT_ROAD } from "@/lib/core-1000/model";
import { stageWords } from "@/lib/core-1000/next-meanings";

import {
  askable,
  canGap,
  canHear,
  makeJump,
  stageOfQuestion,
  tooClose,
  type JumpRequest,
} from "./questions";
import { JUMP_PLAN } from "./plan";
import {
  heartsLeft,
  jumpState,
  lettersOf,
  rightTiles,
  solutionOf,
  typeLetter,
  type Mark,
} from "./run";
import type { JumpQuestion } from "./types";

const ask = (change: Partial<JumpRequest> = {}): JumpRequest => ({
  from: 1,
  to: 1,
  size: 15,
  seed: "one",
  speech: true,
  ...change,
});

const WORDS = new Map(
  LONG_ROAD.stages.flatMap((stage) => stageWords(stage).map((word) => [word.id, word] as const)),
);

/** Whether this question, answered as it says itself, is right; and that nothing else in it is. */
function check(question: JumpQuestion) {
  switch (question.kind) {
    case "meaning":
    case "listen": {
      const word = WORDS.get(question.id)!;
      assert.equal(question.right, word.ar);
      assert.equal(question.word, word.word);
      assert.equal(new Set(question.choices).size, 3, question.word);
      assert.ok(question.choices.includes(question.right));
      for (const choice of question.choices)
        if (choice !== word.ar)
          for (const other of stageWords(LONG_ROAD.stages[word.stage - 1]!))
            // Whichever word the wrong meaning belongs to, it is not close to the word asked.
            if (other.ar === choice && other.id !== word.id)
              assert.ok(!tooClose(word, other), `${word.word} / ${other.word}`);
      if (question.kind === "listen") assert.ok(canHear(word));
      break;
    }
    case "translate": {
      const word = WORDS.get(question.id)!;
      assert.equal(question.right, word.word);
      assert.equal(new Set(question.choices).size, 3, question.word);
      assert.ok(question.choices.includes(word.word));
      for (const choice of question.choices) {
        if (choice === word.word) continue;
        const other = stageWords(LONG_ROAD.stages[word.stage - 1]!).find(
          (one) => one.word === choice,
        )!;
        assert.ok(!tooClose(word, other) && !tooClose(other, word), `${word.word} / ${choice}`);
        assert.notEqual(other.ar, word.ar);
      }
      break;
    }
    case "grammar":
      assert.equal(question.choices.length, 2);
      assert.equal(question.choices.filter((one) => one === question.right).length, 1);
      break;
    case "gap": {
      const word = WORDS.get(question.id)!;
      const letters = lettersOf(question.word);
      assert.equal(question.word.toLowerCase(), word.word.toLowerCase());
      // The first letter is given; the rest finish it.
      let now = { at: 1, wrong: 0 };
      letters.slice(1).forEach((letter, at) => {
        const step = typeLetter(letters, now, letter.char);
        assert.equal(step.end, at === letters.length - 2 ? "right" : null, question.word);
        now = step;
      });
      assert.ok(question.before.length + question.after.length > 3, question.word);
      break;
    }
    case "tiles":
      assert.ok(rightTiles(question.orders, question.orders[0]!.split(" ")));
      assert.ok(!rightTiles(question.orders, [...question.tiles]), question.en);
      assert.ok(!rightTiles(question.orders, []));
      break;
    case "match": {
      assert.equal(question.pairs.length, 4);
      assert.equal(new Set(question.pairs.map((one) => one.id)).size, 4);
      assert.deepEqual([...question.left].sort(), [0, 1, 2, 3]);
      assert.deepEqual([...question.right].sort(), [0, 1, 2, 3]);
      for (const a of question.pairs)
        for (const b of question.pairs)
          if (a !== b)
            assert.ok(!tooClose(WORDS.get(a.id)!, WORDS.get(b.id)!), `${a.word}/${b.word}`);
      break;
    }
    default:
      assert.ok(question.en && question.ar);
  }
  const { en, note } = solutionOf(question);
  assert.ok(en && note && !en.includes("___"), en);
}

test("all the right answers of every question of every stage are counted right", () => {
  for (let stage = 1; stage <= 10; stage += 1)
    for (let turn = 0; turn < 60; turn += 1) {
      const { questions, silent } = makeJump(
        ask({ from: stage, to: stage, seed: `s${stage}-${turn}` }),
        LONG_ROAD,
      );
      assert.equal(questions.length, 15);
      questions.forEach(check);
      Object.values(silent).forEach(check);
      assert.ok(questions.every((one) => one.stage === stage));
    }
});

test("a level's jump: 20 questions from every stage left", () => {
  for (const [from, to] of [
    [1, 4],
    [2, 4],
    [3, 4],
    [5, 8],
    [6, 8],
    [9, 10],
  ] as const)
    for (let turn = 0; turn < 30; turn += 1) {
      const { questions } = makeJump(
        ask({ from, to, size: 20, seed: `${from}${to}${turn}` }),
        LONG_ROAD,
      );
      assert.equal(questions.length, 20);
      questions.forEach(check);
      const stages = new Set(questions.map((one) => one.stage));
      assert.equal(stages.size, to - from + 1);
      assert.ok(Math.min(...stages) === from && Math.max(...stages) === to);
    }
});

test("the kinds: a third is written by hand, and reading aloud is asked once or not at all", () => {
  const count = (questions: JumpQuestion[], ...kinds: string[]) =>
    questions.filter((one) => kinds.includes(one.kind)).length;
  const spoken = makeJump(ask(), LONG_ROAD).questions;
  assert.equal(count(spoken, "gap", "write"), 5);
  assert.equal(count(spoken, "speak"), 1);
  const quiet = makeJump(ask({ speech: false }), LONG_ROAD).questions;
  assert.equal(count(quiet, "speak"), 0);
  assert.equal(count(quiet, "gap", "write"), 6);
  assert.equal(quiet.length, 15);
  assert.equal(JUMP_PLAN[15].length, 15);
  assert.equal(JUMP_PLAN[20].length, 20);
  // Reading aloud is never the last step, so passing it over never ends the jump by itself.
  assert.notEqual(JUMP_PLAN[15].at(-1), "s");
});

test("nothing is asked twice in one jump, not even for a learner without sound", () => {
  for (let turn = 0; turn < 200; turn += 1) {
    const stage = (turn % 10) + 1;
    const { questions, silent } = makeJump(
      ask({ from: stage, to: stage, seed: `t${turn}` }),
      LONG_ROAD,
    );
    const ids = [...questions, ...Object.values(silent)].flatMap((one) => one.id.split("+"));
    assert.equal(new Set(ids).size, ids.length, `${stage}: ${ids.join(" ")}`);
  }
});

test("every question that needs the ear has one without it", () => {
  const { questions, silent } = makeJump(ask({ seed: "ear" }), LONG_ROAD);
  questions.forEach((one, at) => {
    const needs = one.kind === "listen" || one.kind === "write";
    assert.equal(at in silent, needs, one.kind);
    if (needs) assert.equal(silent[at]!.stage, one.stage);
  });
});

test("a jump taken again asks other words first", () => {
  const first = makeJump(ask({ seed: "a" }), LONG_ROAD);
  const asked = new Set(first.questions.flatMap((one) => one.id.split("+")));
  const again = makeJump(ask({ seed: "b", avoid: asked }), LONG_ROAD);
  const words = again.questions
    .filter((one) => /^core-/.test(one.id))
    .flatMap((one) => one.id.split("+"));
  assert.deepEqual(
    words.filter((id) => asked.has(id)),
    [],
  );
});

test("each stage has words enough for its questions", () => {
  for (const stage of SHORT_ROAD.stages) {
    assert.ok(askable(stage).length >= 60, `${stage.n}`);
    assert.ok(askable(stage).filter(canGap).length >= 40, `gap ${stage.n}`);
    assert.ok(askable(stage).filter(canHear).length >= 40, `ear ${stage.n}`);
  }
});

test("the stage of a question goes evenly over the stages", () => {
  const request = ask({ from: 5, to: 8, size: 20 });
  const stages = Array.from({ length: 20 }, (_, at) => stageOfQuestion(at, request));
  for (const stage of [5, 6, 7, 8]) assert.equal(stages.filter((one) => one === stage).length, 5);
});

test("played whole: all right passes, two mistakes pass, the third ends it wherever it comes", () => {
  const play = (wrong: readonly number[], total = 15): { state: string; asked: number } => {
    const marks: Mark[] = [];
    while (jumpState(marks, total) === "going")
      marks.push(wrong.includes(marks.length) ? "wrong" : "right");
    return { state: jumpState(marks, total), asked: marks.length };
  };
  assert.deepEqual(play([]), { state: "passed", asked: 15 });
  assert.deepEqual(play([], 20), { state: "passed", asked: 20 });
  for (let a = 0; a < 15; a += 1)
    for (let b = a + 1; b < 15; b += 1) {
      assert.deepEqual(play([a, b]), { state: "passed", asked: 15 });
      for (let c = b + 1; c < 15; c += 1)
        assert.deepEqual(play([a, b, c]), { state: "failed", asked: c + 1 });
    }
  assert.equal(heartsLeft(["wrong", "right", "wrong"]), 1);
});
