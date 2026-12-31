import assert from "node:assert/strict";
import { test } from "node:test";

import { progressPageStrings } from "./strings";

test("the Arabic counts are said the Arabic way", () => {
  const s = progressPageStrings("ar");
  assert.deepEqual([1, 2, 5].map(s.left), ["بقي يوم واحد", "بقي يومان", "بقيت 5 أيام"]);
  assert.equal(s.thisWeekMinutes(38), "38 دقيقة هذا الأسبوع");
  assert.equal(s.thisWeekMinutes(0), "0 دقيقة هذا الأسبوع");
  assert.equal(s.more(2), "أكثر من الأسبوع الماضي بـ دقيقتين");
  assert.equal(s.more(7), "أكثر من الأسبوع الماضي بـ 7 دقائق");
  assert.deepEqual([0, 1, 2, 5].map(s.endsIn), [
    "اشتراكك ينتهي اليوم",
    "اشتراكك ينتهي غداً",
    "اشتراكك ينتهي بعد يومين",
    "اشتراكك ينتهي بعد 5 أيام",
  ]);
  assert.deepEqual([7, 96, 214, 103].map(s.units.stories), ["قصص", "قصة", "قصة", "قصص"]);
});

test("everyone else reads English", () => {
  const s = progressPageStrings("tr");
  assert.equal(s.left(1), "1 day to go");
  assert.equal(s.units.words(1), "word");
  assert.equal(progressPageStrings(null).title, "My progress");
});
