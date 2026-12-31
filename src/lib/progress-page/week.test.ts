import assert from "node:assert/strict";
import { test } from "node:test";

import { compareWeeks, daysOf, fitsThisWeek, goalOf, minutesOf, weekAround } from "./week";

// 2026-12-31 is a Thursday.
const TODAY = "2026-12-31";
const SATURDAY = 6;
const MONDAY = 1;

test("the week begins on Saturday in Arabic and on Monday elsewhere", () => {
  assert.deepEqual(weekAround(TODAY, SATURDAY, null), {
    start: "2026-12-26",
    end: "2027-01-01",
    first: false,
  });
  assert.equal(weekAround(TODAY, MONDAY, "2026-01-01").start, "2026-12-28");
  assert.equal(weekAround("2026-12-26", SATURDAY, null).start, "2026-12-26");
});

test("the first week begins the day the account was made", () => {
  assert.deepEqual(weekAround(TODAY, SATURDAY, TODAY), {
    start: TODAY,
    end: "2027-01-06",
    first: true,
  });
  assert.equal(weekAround(TODAY, SATURDAY, "2026-12-25").start, "2026-12-25");
  // The eighth day is in the usual week.
  assert.equal(weekAround(TODAY, SATURDAY, "2026-12-24").first, false);
  // An account of tomorrow (another time zone) is not a first week.
  assert.equal(weekAround(TODAY, SATURDAY, "2027-01-01").first, false);
});

const week = weekAround(TODAY, SATURDAY, null);
const days = (practised: string[], today = TODAY) =>
  daysOf(week, today, new Set(practised), new Map([["2026-12-27", 480]]));

test("each day is practised, today, missed or still ahead", () => {
  const list = days(["2026-12-26", "2026-12-27"]);
  assert.equal(list.map((day) => day.state).join(" "), "done done miss miss miss today future");
  assert.deepEqual([list[0]?.weekday, list[1]?.seconds, list[2]?.seconds], [6, 480, 0]);
  assert.equal(days([TODAY])[5]?.state, "done");
});

test("a goal fits when enough days are left this week", () => {
  const list = days(["2026-12-26", "2026-12-27"]);
  assert.equal(fitsThisWeek(4, list), true);
  assert.equal(fitsThisWeek(5, list), false);
  assert.equal(fitsThisWeek(7, days(["2026-12-26"], "2026-12-27")), true);
});

test("the goal is the latest that has started, 3 days at first, and one may wait for next week", () => {
  assert.deepEqual(goalOf([], week), { goal: 3, next: null });
  const rows = [
    { week: "2027-01-02", days: 7 },
    { week: "2026-12-12", days: 5 },
    { week: "2026-11-07", days: 4 },
  ];
  assert.deepEqual(goalOf(rows, week), { goal: 5, next: 7 });
  assert.deepEqual(goalOf(rows, weekAround("2027-01-02", SATURDAY, null)), { goal: 7, next: null });
  // A goal set in Arabic (from Saturday) still counts for a week that begins on Monday.
  assert.equal(goalOf([{ week: "2026-12-26", days: 4 }], weekAround(TODAY, MONDAY, null)).goal, 4);
  assert.equal(goalOf([{ week: "2026-12-26", days: 6 }], week).goal, 3);
});

test("any practice is a minute at least", () => {
  assert.deepEqual([0, 5, 89, 90, 1080].map(minutesOf), [0, 1, 1, 2, 18]);
});

test("the week is compared only with a week that was counted whole", () => {
  const against = (thisWeek: number, lastWeek: number, countedFrom: string | null) =>
    compareWeeks({ week, thisWeek, lastWeek, countedFrom });
  assert.deepEqual(against(2280, 1860, "2026-12-01"), { kind: "more", minutes: 7 });
  assert.deepEqual(against(600, 1860, "2026-12-01"), { kind: "last", minutes: 31 });
  assert.deepEqual(against(600, 610, "2026-12-19"), { kind: "same" });
  assert.deepEqual(against(600, 60, "2026-12-20"), { kind: "counting" });
  assert.deepEqual(against(0, 0, null), { kind: "counting" });
  assert.deepEqual(
    compareWeeks({ week: { ...week, first: true }, thisWeek: 9, lastWeek: 0, countedFrom: null }),
    { kind: "first" },
  );
});
