import assert from "node:assert/strict";
import test from "node:test";

import { guestTaskHref } from "./guest-episode";

test("a visitor's first task opens outside the day's run", () => {
  assert.equal(
    guestTaskHref("/learn/passages/open-on-your-first-day?today=1"),
    "/learn/passages/open-on-your-first-day",
  );
  assert.equal(
    guestTaskHref("/learn/stories/story-81?today=1&open=now"),
    "/learn/stories/story-81?open=now",
  );
});

test("the steps that need an account lead to the free account, then to the step", () => {
  assert.equal(guestTaskHref("/learn/today/scene"), "/register?next=%2Flearn%2Ftoday%2Fscene");
  assert.equal(guestTaskHref("/learn/today/words"), "/register?next=%2Flearn%2Ftoday%2Fwords");
});
