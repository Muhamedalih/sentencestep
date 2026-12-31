import assert from "node:assert/strict";
import { test } from "node:test";

import { EMPTY_BADGE_METRICS } from "@/lib/features/badges";

import { comingMedals, medalsOf, nearestMedal, shownMedals } from "./medals";

const of = (over: Partial<Parameters<typeof medalsOf>[0]> = {}) =>
  medalsOf({
    metrics: EMPTY_BADGE_METRICS,
    given: new Set(),
    passagesFinished: 0,
    savedWords: 0,
    hidden: new Set(),
    ...over,
  });
const earned = (medals: ReturnType<typeof of>) =>
  medals.filter((medal) => medal.earned).map((medal) => medal.id);

test("a new learner has every achievement ahead, and none is called earned", () => {
  const medals = of();
  assert.deepEqual(earned(medals), []);
  assert.equal(shownMedals(medals).length, 4);
  assert.ok(nearestMedal(medals));
});

test("what was done before the page existed counts", () => {
  const medals = of({ passagesFinished: 6, savedWords: 2 });
  assert.deepEqual(earned(medals).sort(), ["firstCard", "firstPassage", "passages5"]);
  const ten = medals.find((medal) => medal.id === "passages10");
  assert.deepEqual([ten?.current, ten?.target], [6, 10]);
});

test("one that was given stays, whatever the numbers and the switches say", () => {
  const medals = of({ given: new Set(["passages10"]), hidden: new Set(["passages10"]) });
  assert.deepEqual(earned(medals), ["passages10"]);
});

test("one of a feature that is closed to the learner is not shown", () => {
  assert.ok(of().some((medal) => medal.id === "firstFromMemory"));
  assert.ok(
    !of({ hidden: new Set(["firstFromMemory"]) }).some((medal) => medal.id === "firstFromMemory"),
  );
});

test("the nearest comes first, and the page never shows it twice", () => {
  const medals = of({ passagesFinished: 4 });
  assert.equal(nearestMedal(medals)?.id, "passages5");
  assert.equal(comingMedals(medals)[1]?.id, "passages10");
  assert.ok(!shownMedals(medals).some((medal) => medal.id === "passages5"));
});

test("the highest of a kind stands for the lower ones", () => {
  const shown = shownMedals(of({ passagesFinished: 10 })).map((medal) => medal.id);
  assert.equal(shown[0], "passages10");
  assert.ok(!shown.includes("firstPassage") && !shown.includes("passages5"));
});
