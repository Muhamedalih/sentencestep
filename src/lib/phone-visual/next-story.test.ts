import assert from "node:assert/strict";
import { test } from "node:test";

import { nextStory } from "./next-story";

const story = (id: string, level: number, isFree = true) => ({ id, level, isFree });
const list = [story("a", 1), story("b", 2, false), story("c", 2), story("d", 3)];
const none = new Set<string>();

test("the first open story of the learner's own level comes next", () => {
  assert.equal(nextStory(list, { level: 2, finished: none, opensAll: false })?.id, "c");
  assert.equal(nextStory(list, { level: 2, finished: none, opensAll: true })?.id, "b");
});

test("a finished level gives way to the one above, then to the one below", () => {
  assert.equal(nextStory(list, { level: 2, finished: new Set(["c"]), opensAll: false })?.id, "d");
  assert.equal(
    nextStory(list, { level: 2, finished: new Set(["c", "d"]), opensAll: false })?.id,
    "a",
  );
});

test("no story is offered once every open one is finished", () => {
  assert.equal(
    nextStory(list, { level: 1, finished: new Set(["a", "c", "d"]), opensAll: false }),
    null,
  );
  assert.equal(nextStory([], { level: 1, finished: none, opensAll: true }), null);
});
