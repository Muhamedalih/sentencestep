import assert from "node:assert/strict";
import { test } from "node:test";

import { applyLevelOrder, decodeStored, encodeStored, sanitizeArrangement } from "./arrange";

test("the level order puts the listed videos first, the rest after in their own order", () => {
  assert.deepEqual(applyLevelOrder(["a", "b", "c", "d"], ["c", "a"]), ["c", "a", "b", "d"]);
  assert.deepEqual(applyLevelOrder(["a", "b"], undefined), ["a", "b"]);
});

test("the level order survives the stored column and drops unknown ids", () => {
  const stored = encodeStored({ sections: [], removed: ["x"], levelOrder: ["b", "zz", "a"] });
  const back = sanitizeArrangement(decodeStored(stored), new Set(["a", "b", "x"]));
  assert.deepEqual(back, { sections: [], removed: ["x"], levelOrder: ["b", "a"] });
});
