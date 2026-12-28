import assert from "node:assert/strict";
import { test } from "node:test";

import { SHORT_ROAD, type CoreStage } from "./model";
import { setAfter } from "./next-set";

const road = SHORT_ROAD;
const stageOf = (n: number) => road.stages[n - 1]!;
const setsOf = (stage: CoreStage) => stage.parts.flatMap((part) => part.sets);
/** Every word of the first `n` stages. */
const learned = (n: number) =>
  new Set(road.words.filter((word) => word.stage <= n).map((word) => word.id));

const after = (
  stage: CoreStage,
  at: number,
  known: ReadonlySet<string>,
  more: { repeat?: boolean; premium?: boolean } = {},
) =>
  setAfter({
    road,
    stage,
    set: setsOf(stage)[at]!,
    completed: known,
    known,
    repeat: false,
    premium: true,
    ...more,
  })?.set ?? null;

test("«Continue» leads to the same set's leftover words, then to the stage's next set", () => {
  const stage = stageOf(2);
  const [first, second] = setsOf(stage);
  const known = learned(1);
  first!.words.slice(0, 3).forEach((word) => known.add(word.id));
  assert.equal(after(stage, 0, known), first);
  first!.words.forEach((word) => known.add(word.id));
  assert.equal(after(stage, 0, known), second);
});

test("a stage finished just now goes back to the road, where its end is shown", () => {
  assert.equal(after(stageOf(1), 19, learned(1)), null);
});

test("an old lesson played again goes on to where the learner stands, unless that is locked", () => {
  const old = stageOf(1);
  assert.equal(after(old, 4, learned(4), { repeat: true }), setsOf(stageOf(5))[0]);
  assert.equal(after(old, 4, learned(1), { repeat: true, premium: false }), setsOf(stageOf(2))[0]);
  assert.equal(after(old, 4, learned(2), { repeat: true, premium: false }), null);
  assert.equal(after(old, 4, learned(road.last), { repeat: true }), null);
});
