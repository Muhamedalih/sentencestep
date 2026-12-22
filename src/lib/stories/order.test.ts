import assert from "node:assert/strict";
import test from "node:test";

import { findNextLesson } from "@/lib/content-helpers";
import { pickStory } from "@/lib/today/next";
import type { LessonUnit } from "@/types/content";

import {
  SECOND_LEVEL_START,
  STORY_ORDER,
  THIRD_LEVEL_START,
  keepsTodaysOrder,
  orderStories,
  storyStart,
} from "./order";

/** The free ones as they are live (2026-12-22). */
const FREE = new Set(["story-81", "story-80", "story-79", "story-139"]);
/** Today's order: story-81 is 81, story-80 is 82, story-82 is 84 ... and story-79 is 500. */
function todaysNumber(id: string): number {
  const n = Number(id.replace("story-", ""));
  if (n === 79) return 500;
  if (n === 80) return 82;
  return n === 81 ? 81 : n + 2;
}
const story = (id: string, level: number, order: number, isFree: boolean) =>
  ({
    id,
    mode: "stories",
    level,
    order,
    isFree,
    title: id,
    sentences: [],
  }) as unknown as LessonUnit;
const STORIES: LessonUnit[] = [
  ...[...STORY_ORDER].sort().map((id) => story(id, 1, todaysNumber(id), FREE.has(id))),
  story("story-99", 2, 101, true),
  story("de-story-81", 1, 1081, true),
];
const walk = (units: LessonUnit[], isPremium: boolean, count: number, done: string[] = []) => {
  const finished = [...done];
  for (let i = 0; i < count; i++) finished.push(pickStory(units, finished, isPremium, 1)!.id);
  return finished.slice(done.length);
};

test("the order holds 45 different stories", () => {
  assert.equal(STORY_ORDER.length, 45);
  assert.equal(new Set(STORY_ORDER).size, 45);
});

test("only the numbers change hands: same list, same numbers, other stories untouched", () => {
  for (const start of [1, SECOND_LEVEL_START, THIRD_LEVEL_START]) {
    const ordered = orderStories(STORIES, start);
    assert.deepEqual(
      ordered.map((unit) => unit.id),
      STORIES.map((unit) => unit.id),
    );
    const numbers = (units: LessonUnit[]) => units.map((unit) => unit.order).sort((a, b) => a - b);
    assert.deepEqual(numbers(ordered), numbers(STORIES));
    for (const id of ["story-99", "de-story-81"])
      assert.equal(
        ordered.find((unit) => unit.id === id),
        STORIES.find((unit) => unit.id === id),
      );
  }
});

test("a story missing from the list, or moved to another level, leaves no gap", () => {
  const fewer = STORIES.filter((unit) => unit.id !== STORY_ORDER[0]).map((unit) =>
    unit.id === STORY_ORDER[1] ? { ...unit, level: 2 } : unit,
  );
  const ordered = orderStories(fewer);
  assert.equal(pickStory(ordered, [], true, 1)?.id, STORY_ORDER[2]);
  assert.equal(ordered.find((unit) => unit.id === STORY_ORDER[1])?.order, 82);
});

test("the first level walks the whole order, then goes up a level", () => {
  assert.deepEqual(walk(orderStories(STORIES), true, 45), [...STORY_ORDER]);
  assert.equal(
    pickStory(orderStories(STORIES), [...STORY_ORDER, "de-story-81"], true, 1)?.id,
    "story-99",
  );
});

test("the third level starts at the 21st and meets the easier ones after the last", () => {
  const ordered = orderStories(STORIES, THIRD_LEVEL_START);
  assert.deepEqual(walk(ordered, true, 45), [
    ...STORY_ORDER.slice(20),
    ...STORY_ORDER.slice(0, 20),
  ]);
  assert.equal(findNextLesson(ordered, STORY_ORDER[44]!)?.id, STORY_ORDER[0]);
});

test("the free plan: the balloon before «Too Slow», and «Too Slow» first on the third level", () => {
  assert.deepEqual(walk(orderStories(STORIES), false, 4), [
    "story-81",
    "story-80",
    "story-79",
    "story-139",
  ]);
  assert.deepEqual(walk(orderStories(STORIES, THIRD_LEVEL_START), false, 4), [
    "story-139",
    "story-81",
    "story-80",
    "story-79",
  ]);
});

test("where each level starts", () => {
  const at = (tier: number | null, startingLevel: number | null, isPremium: boolean) =>
    storyStart({ tier, startingLevel, isPremium });
  assert.equal(at(1, 1, true), 1);
  assert.equal(at(2, 1, true), 6);
  assert.equal(at(2, 1, false), 1);
  assert.equal(at(3, 1, true), 21);
  assert.equal(at(3, 1, false), 21);
  // Only the old three-step level is known, or the learner has moved up since.
  assert.equal(at(null, 1, true), 1);
  assert.equal(at(3, 2, true), 1);
});

test("who keeps today's order", () => {
  const opened = "2027-01-01T00:00:00Z";
  const before = { lessonId: "story-81", completedAt: "2026-12-01T10:00:00Z" };
  const after = { lessonId: "story-81", completedAt: "2027-01-05T10:00:00Z" };
  assert.equal(keepsTodaysOrder([], opened), false);
  assert.equal(keepsTodaysOrder([before], opened), true);
  assert.equal(keepsTodaysOrder([after], opened), false);
  // Repeating a story moves its date; the first time is what counts.
  assert.equal(
    keepsTodaysOrder([{ ...after, firstCompletedAt: before.completedAt }], opened),
    true,
  );
  assert.equal(keepsTodaysOrder([{ ...before, lessonId: "story-99" }], opened), false);
  // Not opened to learners yet: whoever has begun stays as they are.
  assert.equal(keepsTodaysOrder([after], null), true);
});
