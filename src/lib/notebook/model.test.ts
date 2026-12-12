import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { ActivityDay } from "@/lib/features/activity-queries";
import { awayDaysSince, buildLines, lastLines, pickSentence } from "@/lib/notebook/model";

const row = (day: string, kind: ActivityDay["kind"] = "active"): ActivityDay => ({
  day,
  kind,
  sentences: 5,
});

describe("buildLines", () => {
  it("draws written, saved, grace, empty and today lines, oldest first", () => {
    const lines = buildLines(
      [
        row("2026-12-08"),
        row("2026-12-09", "frozen"),
        row("2026-12-10", "grace"),
        row("2026-12-12"),
      ],
      new Map([["2026-12-08", "She left the keys on the table."]]),
      "2026-12-01",
      "2026-12-13",
    );
    assert.deepEqual(
      lines.map((line) => [line.day, line.kind]),
      [
        ["2026-12-08", "written"],
        ["2026-12-09", "saved"],
        ["2026-12-10", "grace"],
        ["2026-12-11", "empty"],
        ["2026-12-12", "written"],
        ["2026-12-13", "today"],
      ],
    );
    assert.equal(lines[0]?.sentence, "She left the keys on the table.");
    assert.equal(lines[4]?.sentence, undefined);
    assert.equal(lines[5]?.isToday, true);
  });

  it("marks today written once the learner practised", () => {
    const lines = buildLines([row("2026-12-13")], new Map(), "2026-12-01", "2026-12-13");
    assert.deepEqual(lines, [
      { day: "2026-12-13", kind: "written", sentence: undefined, isToday: true },
    ]);
  });

  it("shows only today for a learner with no activity in the window", () => {
    const lines = buildLines([row("2026-10-01")], new Map(), "2026-12-01", "2026-12-13");
    assert.deepEqual(
      lines.map((line) => line.kind),
      ["today"],
    );
  });

  it("crosses a month end", () => {
    const lines = buildLines([row("2026-11-30")], new Map(), "2026-11-25", "2026-12-02");
    assert.deepEqual(
      lines.map((line) => line.day),
      ["2026-11-30", "2026-12-01", "2026-12-02"],
    );
  });
});

describe("awayDaysSince", () => {
  it("is null under 14 days and the gap from 14 on", () => {
    assert.equal(awayDaysSince(null, "2026-12-13"), null);
    assert.equal(awayDaysSince("2026-12-01", "2026-12-13"), null);
    assert.equal(awayDaysSince("2026-11-29", "2026-12-13"), 14);
    assert.equal(awayDaysSince("2026-11-27", "2026-12-13"), 16);
  });
});

describe("pickSentence", () => {
  const lesson = [
    "Hi.",
    "I can't find my phone anywhere in this house.",
    "He is late again.",
    "Nobody answered the call.",
    "This is a very long sentence that should never be chosen for one line.",
  ];

  it("picks a one-line sentence and the same one for the same day", () => {
    const first = pickSentence(lesson, "2026-12-13");
    assert.ok(
      first === "He is late again." ||
        first === "Nobody answered the call." ||
        first === "I can't find my phone anywhere in this house.",
    );
    assert.equal(pickSentence(lesson, "2026-12-13"), first);
  });

  it("falls back to the shortest when nothing fits, and undefined for none", () => {
    assert.equal(pickSentence(["Hi.", "Yes!"], "2026-12-13"), "Hi.");
    assert.equal(pickSentence([], "2026-12-13"), undefined);
  });
});

describe("lastLines", () => {
  it("keeps the last lines", () => {
    const lines = buildLines([row("2026-12-01")], new Map(), "2026-12-01", "2026-12-13");
    assert.equal(lastLines(lines, 5).length, 5);
    assert.equal(lastLines(lines, 5).at(-1)?.day, "2026-12-13");
    assert.equal(lastLines(lines.slice(0, 2), 5).length, 2);
  });
});
