import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { seasonEndFor } from "@/lib/passages/season-end-load";
import { seasonEndStrings } from "@/lib/passages/season-end-strings";
import {
  neighbourSeries,
  seasonFinaleOf,
  seasonTwoStart,
  startTimeLabel,
  timeLeft,
} from "@/lib/passages/season-two";

describe("season two", () => {
  it("counts the time left in whole days, hours and minutes, never below zero", () => {
    const now = new Date("2026-12-05T03:00:00Z");
    assert.deepEqual(timeLeft(new Date("2026-12-10T06:04:09Z"), now), {
      days: 5,
      hours: 3,
      minutes: 4,
      seconds: 9,
    });
    assert.deepEqual(timeLeft(new Date("2026-12-01T00:00:00Z"), now), {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });

  it("gives a start only while it is ahead", () => {
    assert.ok(seasonTwoStart("red-book", new Date("2026-12-05T00:00:00Z")));
    assert.equal(seasonTwoStart("red-book", new Date("2026-12-11T00:00:00Z")), null);
    assert.equal(seasonTwoStart("no-such-series", new Date("2026-12-05T00:00:00Z")), null);
  });

  it("offers the next level up, and the level below for the last one", () => {
    assert.equal(neighbourSeries("red-book")?.level, "A2");
    assert.equal(neighbourSeries("the-seventh-lock")?.level, "B1");
  });

  it("knows only the last episode of a full season", () => {
    assert.equal(seasonFinaleOf("eleven-past-four")?.id, "red-book");
    assert.equal(seasonFinaleOf("open-on-your-first-day"), null);
  });

  it("builds the finish page's counts from the episodes' own seeds", () => {
    const end = seasonEndFor("eleven-past-four", "ar");
    assert.ok(end);
    assert.equal(end.episodes, 7);
    assert.ok(end.scenes >= 7);
    assert.ok(end.words > 0);
    assert.equal(end.neighbour?.passageId, "the-light-in-the-window");
    assert.equal(seasonEndFor("a-letter-from-nora", "ar"), null);
  });

  it("says the start hour in Baghdad time, the Arabic way", () => {
    assert.equal(startTimeLabel(new Date("2026-12-10T06:00:00Z"), "ar"), "9:00 صباحاً");
    assert.equal(startTimeLabel(new Date("2026-12-10T15:30:00Z"), "ar"), "6:30 مساءً");
  });

  it("says days the Arabic way", () => {
    const ar = seasonEndStrings("ar");
    assert.equal(ar.cornerGo(1), "بعد يوم · ذكّرني");
    assert.equal(ar.cornerGo(2), "بعد يومين · ذكّرني");
    assert.equal(ar.cornerGo(5), "بعد 5 أيام · ذكّرني");
  });
});
