// Run with `npm run test:admin`.
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  dayKeyOf,
  daysBack,
  dayStart,
  percentText,
  toWindowDay,
  weekStartOf,
  windowFigures,
  windowViewKind,
} from "./subscribe-window";

const auto = (userId: string | null) => ({ userId, surface: "subscribe_reminder", src: null });
const press = (userId: string | null) => ({ userId, surface: "modal", src: null });

test("a day is a Baghdad day: it begins at 21:00 UTC", () => {
  assert.equal(dayKeyOf(Date.parse("2026-12-23T20:59:59Z")), "2026-12-23");
  assert.equal(dayKeyOf(Date.parse("2026-12-23T21:00:00Z")), "2026-12-24");
  assert.equal(new Date(dayStart("2026-12-24")).toISOString(), "2026-12-23T21:00:00.000Z");
});

test("days go back to the first whole day of the window and no further, across a new year", () => {
  assert.deepEqual(daysBack("2026-12-05", 42), ["2026-12-05", "2026-12-04", "2026-12-03"]);
  assert.deepEqual(daysBack("2027-01-01", 2), ["2027-01-01", "2026-12-31"]);
});

test("a week begins on Sunday", () => {
  assert.equal(weekStartOf("2026-12-24"), "2026-12-20");
  assert.equal(weekStartOf("2026-12-20"), "2026-12-20");
  assert.equal(weekStartOf("2026-12-19"), "2026-12-13");
});

test("the window appearing by itself is no press; opening it from a lock is", () => {
  assert.equal(windowViewKind({ surface: "subscribe_reminder", src: null }), "auto");
  assert.equal(windowViewKind({ surface: "subscribe_reminder", src: "episode_lock" }), "press");
  assert.equal(windowViewKind({ surface: "modal", src: "home_strip" }), "press");
  assert.equal(windowViewKind({ surface: null, src: null }), null);
  assert.equal(windowViewKind({ surface: "black_friday", src: null }), null);
});

test("someone who opens it, presses its button, and does both again is one person", () => {
  const day = toWindowDay("2026-12-24", {
    userIds: ["a", "a", "b", "c", "d"],
    views: [auto("a"), auto("b"), press("a"), press("a"), press("c"), press(null), auto(null)],
    buttons: ["a", "a", null],
  });
  assert.deepEqual(windowFigures([day], new Set()), {
    users: 4,
    shown: 2,
    button: 1,
    opened: 2,
    pressed: 2,
    guestPresses: 2,
  });
});

test("a week counts a person once, and the staff not at all", () => {
  const read = { userIds: ["a", "b", "owner"], views: [press("owner")], buttons: ["a", "owner"] };
  const days = [toWindowDay("2026-12-24", read), toWindowDay("2026-12-23", read)];
  const figures = windowFigures(days, new Set(["owner"]));
  assert.equal(figures.users, 2);
  assert.equal(figures.pressed, 1);
  assert.equal(figures.opened, 0);
});

test("the pressers can never be more than the users", () => {
  const day = toWindowDay("2026-12-24", { userIds: [], views: [], buttons: ["a"] });
  const figures = windowFigures([day], new Set());
  assert.equal(percentText(figures.pressed, figures.users), "\u2066100.0%\u2069");
});

test("the percentage has one decimal, and a dash when nobody came", () => {
  assert.equal(percentText(24, 812), "\u20663.0%\u2069");
  assert.equal(percentText(0, 0), "—");
});
