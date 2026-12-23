import assert from "node:assert/strict";
import { test } from "node:test";

import { streakDays, weekOf } from "./week";

// 2026-12-23 is a Wednesday.
const TODAY = "2026-12-23";
const streak = (currentStreak: number, lastActiveDate: string | null) => ({
  currentStreak,
  longestStreak: currentStreak,
  lastActiveDate,
});
const states = (first: number, kept: string[]) =>
  weekOf(TODAY, first, kept).map((day) => day.state ?? "-");

test("the week starts on Saturday in Arabic and shows no day ahead as done", () => {
  assert.deepEqual(
    weekOf(TODAY, 6, []).map((day) => day.weekday),
    [6, 0, 1, 2, 3, 4, 5],
  );
  assert.deepEqual(states(6, ["2026-12-19", "2026-12-22", "2026-12-24"]), [
    "done",
    "-",
    "-",
    "done",
    "today",
    "-",
    "-",
  ]);
});

test("today is ticked once it is practised", () => {
  assert.equal(states(1, [TODAY])[2], "done");
  assert.equal(states(1, [])[2], "today");
});

test("without the calendar a running streak gives its own days", () => {
  assert.deepEqual(streakDays(streak(3, TODAY), TODAY), [TODAY, "2026-12-22", "2026-12-21"]);
  assert.deepEqual(streakDays(streak(40, "2026-12-22"), TODAY).length, 7);
  assert.deepEqual(streakDays(streak(5, "2026-12-01"), TODAY), []);
  assert.deepEqual(streakDays(null, TODAY), []);
});
