import assert from "node:assert/strict";
import { test } from "node:test";

import { createDayMemory } from "./day-memory";

test("a day is given back to its own learner, on its own day", () => {
  const memory = createDayMemory<{ left: number }>();
  assert.equal(memory.read("a", "2026-12-23"), undefined);
  memory.keep("a", "2026-12-23", { left: 3 });
  assert.equal(memory.read("a", "2026-12-23")?.left, 3);
  assert.equal(memory.read("b", "2026-12-23"), undefined);
  assert.equal(memory.read("a", "2026-12-24"), undefined);
});

test("nothing to review is an answer, not a wait", () => {
  const memory = createDayMemory<{ left: number }>();
  memory.keep("a", "2026-12-23", null);
  assert.equal(memory.read("a", "2026-12-23"), null);
});
