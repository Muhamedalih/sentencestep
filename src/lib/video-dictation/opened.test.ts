import assert from "node:assert/strict";
import { test } from "node:test";

import { parseOpened, withOpened } from "./opened";

test("the opened list reads back only strings and survives junk", () => {
  assert.deepEqual(parseOpened('["a","b",3]'), ["a", "b"]);
  assert.deepEqual(parseOpened("{"), []);
  assert.deepEqual(parseOpened(null), []);
  assert.deepEqual(parseOpened('{"a":1}'), []);
});

test("opening a video moves it to the front once", () => {
  assert.deepEqual(withOpened(["a", "b", "c"], "c"), ["c", "a", "b"]);
  assert.deepEqual(withOpened([], "x"), ["x"]);
});
