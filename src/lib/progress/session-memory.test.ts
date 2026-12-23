import assert from "node:assert/strict";
import { test } from "node:test";

import { keepProgress, keptProgress } from "./session-memory";
import { emptyProgressState } from "./types";

test("nothing is known before the server answered, not even after a change", () => {
  assert.equal(keptProgress("a"), null);
  keepProgress("a", { startingLevel: 2 });
  assert.equal(keptProgress("a"), null);
});

test("the last state is kept for its own account, without what a lesson just earned", () => {
  keepProgress("a", {
    ...emptyProgressState,
    xp: 40,
    xpEarned: 10,
    rewards: [{ type: "streakFreezeUsed", count: 1 } as never],
  });
  assert.deepEqual(keptProgress("a"), { ...emptyProgressState, xp: 40 });
  assert.equal(keptProgress("b"), null);
  keepProgress("a", { startingLevel: 3 });
  assert.equal(keptProgress("a")?.startingLevel, 3);
  assert.equal(keptProgress("a")?.xp, 40);
});

test("another account starts from its own state only", () => {
  keepProgress("b", { country: "iq" });
  assert.equal(keptProgress("b"), null);
  keepProgress("b", { ...emptyProgressState, xp: 7 });
  assert.equal(keptProgress("b")?.xp, 7);
  assert.equal(keptProgress("a"), null);
});
