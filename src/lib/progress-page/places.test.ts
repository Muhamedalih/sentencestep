import assert from "node:assert/strict";
import { test } from "node:test";

import { streakFlameStrings, streakFlameSubline } from "@/components/streak-flame/strings";

import { daysOf, weekAround, weekGoalOf, type GoalChoice } from "./week";

// The Arabic week of Saturday 2026-12-26 to Friday 2027-01-01.
const week = (practised: string[], today: string, goal: GoalChoice) =>
  weekGoalOf(daysOf(weekAround(today, 6, null), today, new Set(practised), new Map()), goal);

test("the week in a few words: the days, what is left, and whether it still fits", () => {
  assert.deepEqual(week(["2026-12-27", "2026-12-29"], "2026-12-29", 3), {
    days: ["miss", "done", "miss", "done", "future", "future", "future"],
    done: 2,
    goal: 3,
    left: 1,
    fits: true,
  });
  // Passing the goal leaves nothing, not less than nothing.
  assert.equal(
    week(["2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29"], "2026-12-29", 3).left,
    0,
  );
  // Two days still to come and three to go.
  assert.equal(week([], "2026-12-31", 3).fits, false);
  assert.equal(week(["2026-12-26"], "2026-12-31", 3).fits, true);
});

const ar = streakFlameStrings("ar");
const TODAY = "2026-12-29";

test("the flame page says what is left of the goal", () => {
  assert.equal(
    streakFlameSubline(ar, 1, 0, week([TODAY], TODAY, 3)),
    "ارجع غداً. بقي يومان على هدفك.",
  );
  assert.equal(
    streakFlameSubline(ar, 2, 0, week(["2026-12-28", TODAY], TODAY, 3)),
    "بقي يوم واحد على هدف الأسبوع.",
  );
  assert.equal(
    streakFlameSubline(ar, 3, 0, week(["2026-12-27", "2026-12-28", TODAY], TODAY, 3)),
    "أكملت هدف الأسبوع.",
  );
});

test("a freeze day and the big days keep their words, whatever the goal", () => {
  const near = week([TODAY], TODAY, 3);
  assert.equal(streakFlameSubline(ar, 4, 1, near), ar.frozen);
  assert.equal(streakFlameSubline(ar, 7, 0, near), ar.week);
  assert.equal(streakFlameSubline(ar, 30, 0, undefined), ar.month);
  assert.equal(streakFlameSubline(ar, 100, 0, undefined), ar.hundred);
});

test("without a goal to speak of the usual line stands, and an answer on its way is waited for", () => {
  assert.equal(streakFlameSubline(ar, 1, 0, null), ar.first);
  assert.equal(streakFlameSubline(ar, 5, 0, null), ar.normal);
  assert.equal(streakFlameSubline(ar, 5, 0, undefined), "");
  // Friday, the week's last day, with two more to go.
  assert.equal(streakFlameSubline(ar, 1, 0, week(["2027-01-01"], "2027-01-01", 3)), ar.first);
});

test("every language has the goal's lines", () => {
  for (const locale of ["ar", "es", "tr", null] as const) {
    const s = streakFlameStrings(locale);
    for (const line of [s.goalFirst(2), s.goalLeft(1), s.goalReached, s.seeProgress])
      assert.ok(line.length > 5 && !line.includes("undefined"), line);
  }
});
