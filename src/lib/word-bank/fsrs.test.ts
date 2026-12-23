import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  followRow,
  grade,
  groupOfRow,
  recallChance,
  reviewDay,
  type ReviewRow,
} from "@/lib/word-bank/fsrs";
import { LONG_ROAD, SHORT_ROAD } from "@/lib/core-1000/model";
import { daysUntil } from "@/lib/word-bank/shelves";

const DAY = "2026-12-01";

function row(over: Partial<ReviewRow> = {}): ReviewRow {
  return {
    word: "keep",
    strength: 2,
    lastOutcome: "clean",
    lastReviewedOn: DAY,
    firstSeenOn: DAY,
    misses: 0,
    lessonId: "wordlist:core-01-1",
    fsrs: null,
    ...over,
  };
}

test("a word always remembered comes back after longer and longer gaps", () => {
  let state = grade(null, "clean", DAY, 0);
  const gaps = [daysUntil(state.dueOn, state.lastOn)];
  for (let i = 0; i < 3; i++) {
    state = grade(state, "clean", state.dueOn, 0);
    gaps.push(daysUntil(state.dueOn, state.lastOn));
  }
  assert.deepEqual(gaps, [3, 14, 57, 196]);
});

test("a forgotten word comes back the next day, however strong it was", () => {
  let state = grade(null, "clean", DAY, 0);
  for (let i = 0; i < 4; i++) state = grade(state, "clean", state.dueOn, 0);
  const after = grade(state, "missed", state.dueOn, 1);
  assert.equal(daysUntil(after.dueOn, after.lastOn), 1);
  assert.ok(after.stability < state.stability);
});

test("the chance of remembering is about 90% on the due day and falls after it", () => {
  const state = grade(null, "clean", DAY, 0);
  assert.ok(Math.abs(recallChance(state, state.dueOn) - 0.9) < 0.05);
  assert.ok(recallChance(state, "2027-01-01") < recallChance(state, state.dueOn));
});

test("a row is followed once: the first answer, then only new ones", () => {
  const first = followRow(row());
  assert.equal(first.changed, true);
  assert.equal(first.state.dueOn, "2026-12-04");
  assert.equal(followRow(row({ fsrs: first.state })).changed, false);
  const later = followRow(row({ fsrs: first.state, lastReviewedOn: "2026-12-04" }));
  assert.equal(later.changed, true);
  assert.equal(later.state.dueOn, "2026-12-18");
});

test("a miss later the same day is still taken in, a second right answer is not", () => {
  const state = followRow(row()).state;
  const missed = followRow(row({ fsrs: state, misses: 1, lastOutcome: "missed" }));
  assert.equal(missed.state.dueOn, "2026-12-02");
  assert.equal(followRow(row({ fsrs: missed.state, misses: 1 })).changed, false);
});

test("a word stable on the old schedule comes back instead of never", () => {
  const state = followRow(row({ strength: 4, firstSeenOn: "2026-11-01" })).state;
  assert.equal(state.dueOn, "2026-12-17");
});

test("words are asked from their topic or from «الأساس»; story-only and German words are not", () => {
  assert.equal(groupOfRow({ word: "week", lessonId: "wordlist:time" }, SHORT_ROAD), "time");
  assert.equal(groupOfRow({ word: "keep", lessonId: "some-story" }, SHORT_ROAD), "core-01-1");
  assert.equal(groupOfRow({ word: "zzyzx", lessonId: "some-story" }, SHORT_ROAD), null);
  assert.equal(groupOfRow({ word: "hand", lessonId: "wordlist:de-body" }, SHORT_ROAD), null);
  // A word of the new stages only where the longer road is open.
  assert.equal(groupOfRow({ word: "resilient", lessonId: "some-story" }, SHORT_ROAD), null);
  assert.equal(groupOfRow({ word: "resilient", lessonId: "some-story" }, LONG_ROAD), "core-26-1");
});

test("the day: due words weakest first, what was reviewed today, and the next day", () => {
  const today = "2026-12-20";
  const make = (word: string, over: Partial<ReviewRow>) => {
    const base = row({ word, ...over });
    return { ...base, fsrs: followRow(base).state };
  };
  const day = reviewDay(
    [
      make("keep", { lastReviewedOn: "2026-12-10", firstSeenOn: "2026-12-10" }),
      make("leave", {
        lastReviewedOn: "2026-12-10",
        firstSeenOn: "2026-12-10",
        lastOutcome: "missed",
        misses: 1,
      }),
      make("need", { lastReviewedOn: today, firstSeenOn: "2026-12-01", strength: 3 }),
      make("call", { lastReviewedOn: today, firstSeenOn: today }),
    ],
    today,
    SHORT_ROAD,
  );
  assert.deepEqual(
    day.due.map((item) => item.word),
    ["leave", "keep"],
  );
  assert.equal(day.reviewed, 1);
  assert.equal(day.nextOn, "2026-12-23");
});

test("the migration only adds: nothing of the old schedule is written", () => {
  const sql = readFileSync(
    join(process.cwd(), "supabase/migrations/20250369000000_learner_words_fsrs.sql"),
    "utf8",
  );
  assert.doesNotMatch(sql, /\b(drop|delete|truncate)\b/i);
  const set = /\n  set ([\s\S]*?)\n  from/.exec(sql)![1]!;
  for (const line of set.split(",")) assert.match(line.trim(), /^fsrs_\w+ = r\.\w+$/);
});
