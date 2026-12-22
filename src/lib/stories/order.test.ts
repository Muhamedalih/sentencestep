import assert from "node:assert/strict";
import test from "node:test";

import { findNextLesson } from "@/lib/content-helpers";
import { pickStory } from "@/lib/today/next";
import type { LessonUnit } from "@/types/content";

import {
  FREE_AT_START,
  SECOND_LEVEL_START,
  STORY_ORDERS,
  THIRD_LEVEL_START,
  levelsBegunBefore,
  orderStories,
  storyStart,
} from "./order";

const STORY_ORDER = STORY_ORDERS[1];
const LEVELS = [1, 2, 3, 4] as const;
/** The free ones: what scripts/stories-free-first.ts writes. */
const FREE = new Set(LEVELS.flatMap((level) => STORY_ORDERS[level].slice(0, FREE_AT_START[level])));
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
  ...Object.entries(STORY_ORDERS).flatMap(([level, ids]) =>
    [...ids].sort().map((id) => story(id, Number(level), todaysNumber(id), FREE.has(id))),
  ),
  // A story published later, not in the order yet.
  story("story-900", 2, 902, false),
  story("de-story-81", 1, 1081, true),
];
const walk = (units: LessonUnit[], isPremium: boolean, count: number, level = 1) => {
  const finished: string[] = [];
  for (let i = 0; i < count; i++) finished.push(pickStory(units, finished, isPremium, level)!.id);
  return finished;
};

test("each level holds its own stories, none twice", () => {
  assert.deepEqual(
    Object.values(STORY_ORDERS).map((ids) => ids.length),
    [45, 45, 45, 10],
  );
  assert.equal(new Set(Object.values(STORY_ORDERS).flat()).size, 145);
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
    for (const id of ["story-900", "de-story-81"])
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
    STORY_ORDERS[2][0],
  );
});

test("the other levels walk their own order from its first, wherever the Beginner one starts", () => {
  for (const start of [1, THIRD_LEVEL_START]) {
    const ordered = orderStories(STORIES, start);
    // The story that is not in the order yet comes after the listed ones.
    assert.deepEqual(walk(ordered, true, 46, 2), [...STORY_ORDERS[2], "story-900"]);
    assert.deepEqual(walk(ordered, true, 45, 3), [...STORY_ORDERS[3]]);
    assert.deepEqual(walk(ordered, true, 10, 4), [...STORY_ORDERS[4]]);
  }
});

test("the third level starts at the 21st and meets the easier ones after the last", () => {
  const ordered = orderStories(STORIES, THIRD_LEVEL_START);
  assert.deepEqual(walk(ordered, true, 45), [
    ...STORY_ORDER.slice(20),
    ...STORY_ORDER.slice(0, 20),
  ]);
  assert.equal(findNextLesson(ordered, STORY_ORDER[44]!)?.id, STORY_ORDER[0]);
});

test("the free ones are the first of every level, in this order and in the one before it", () => {
  assert.deepEqual([...FREE], ["story-81", "story-80", "story-99", "story-119", "story-215"]);
  for (const level of LEVELS) {
    const free = STORY_ORDERS[level].slice(0, FREE_AT_START[level]);
    assert.deepEqual(walk(orderStories(STORIES), false, free.length, level), free);
    // Expert is the exception, and only for an account that had finished an Expert story: those had Premium.
    if (level === 4) continue;
    const before = STORIES.filter((unit) => STORY_ORDERS[level].includes(unit.id));
    before.sort((a, b) => a.order - b.order);
    assert.deepEqual(
      before.slice(0, free.length).map((unit) => unit.id),
      free,
    );
  }
});

test("a level begun before the opening keeps its order, the others get the new one", () => {
  const ordered = orderStories(STORIES, 1, [1]);
  assert.equal(findNextLesson(ordered, "story-80")?.id, "story-82");
  assert.equal(findNextLesson(ordered, "story-99")?.id, STORY_ORDERS[2][1]);
  assert.deepEqual(orderStories(STORIES, THIRD_LEVEL_START, [1, 2, 3, 4]), STORIES);
});

test("where each level starts", () => {
  const at = (tier: number | null, startingLevel: number | null, isPremium: boolean) =>
    storyStart({ tier, startingLevel, isPremium });
  assert.equal(at(1, 1, true), 1);
  assert.equal(at(2, 1, true), 6);
  assert.equal(at(2, 1, false), 1);
  assert.equal(at(3, 1, true), 21);
  assert.equal(at(3, 1, false), 1);
  // Only the old three-step level is known, or the learner has moved up since.
  assert.equal(at(null, 1, true), 1);
  assert.equal(at(3, 2, true), 1);
});

test("which levels keep the order they had", () => {
  const opened = "2027-01-01T00:00:00Z";
  const before = { lessonId: "story-81", completedAt: "2026-12-01T10:00:00Z" };
  const after = { lessonId: "story-81", completedAt: "2027-01-05T10:00:00Z" };
  assert.deepEqual(levelsBegunBefore([], opened), []);
  assert.deepEqual(levelsBegunBefore([before], opened), [1]);
  assert.deepEqual(levelsBegunBefore([after], opened), []);
  // Repeating a story moves its date; the first time is what counts.
  assert.deepEqual(
    levelsBegunBefore([{ ...after, firstCompletedAt: before.completedAt }], opened),
    [1],
  );
  assert.deepEqual(
    levelsBegunBefore([before, { ...before, lessonId: "story-119" }], opened),
    [1, 3],
  );
  // A German story does not count.
  assert.deepEqual(levelsBegunBefore([{ ...before, lessonId: "de-story-81" }], opened), []);
  // Not opened to learners: whoever has begun stays as they are.
  assert.deepEqual(levelsBegunBefore([after], null), [1]);
});
