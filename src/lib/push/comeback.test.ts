import assert from "node:assert/strict";
import { test } from "node:test";

import { dedupeKeyFor } from "@/lib/email/events";
import { comebackStage, comebackText, isComebackHour } from "@/lib/push/comeback";

test("one absence: five messages, at least three days apart, then silence", () => {
  const stages = Array.from({ length: 120 }, (_, day) => comebackStage(day));
  assert.deepEqual(
    [...new Set(stages.filter(Boolean))],
    ["days3", "week1", "week2", "week3", "last"],
  );
  assert.equal(comebackStage(2), null);
  // The latest day of one stage to the first day of the next.
  for (let day = 1; day < stages.length; day += 1) {
    if (!stages[day] || stages[day] === stages[day - 1]) continue;
    assert.ok(!stages[day - 1] && !stages[day - 2], `a quiet gap before day ${day}`);
  }
});

test("the ledger allows each message once an absence, and again after the learner came back", () => {
  const key = (stage: string, since: string, daysInactive: number) =>
    dedupeKeyFor({ type: "INACTIVE_LEARNER_PUSH", stage, since, daysInactive });
  assert.equal(key("last", "2026-11-01", 30), key("last", "2026-11-01", 90));
  assert.notEqual(key("days3", "2026-11-01", 3), key("week1", "2026-11-01", 7));
  assert.notEqual(key("days3", "2026-11-01", 3), key("days3", "2026-12-01", 3));
});

test("never at night", () => {
  assert.deepEqual([8, 9, 21, 22, 23, 0].map(isComebackHour), [
    false,
    true,
    true,
    false,
    false,
    false,
  ]);
});

test("every language has its own short text for every stage", () => {
  for (const stage of ["days3", "week1", "week2", "week3", "last"] as const) {
    const titles = (["ar", "en", "es", "tr"] as const).map((language) => {
      const { title, body } = comebackText(stage, language);
      assert.ok(title.length <= 45 && body.length <= 90, `${stage} ${language} fits a phone`);
      return title;
    });
    assert.equal(new Set(titles).size, 4);
  }
});
