import assert from "node:assert/strict";
import { test } from "node:test";

import { SUPPORT_LOCALES } from "@/lib/i18n/locales";

import { hasLongWord, hiddenWord } from "./free-end";
import { freeEndStrings } from "./free-end-strings";

test("the next word shows its first letter only", () => {
  assert.deepEqual(hiddenWord("load"), { first: "l", rest: ["letter", "letter", "letter"] });
  assert.deepEqual(hiddenWord("X-ray").rest, ["-", "letter", "letter", "letter"]);
  assert.deepEqual(hiddenWord("a lot").rest, [" ", "letter", "letter", "letter"]);
  assert.ok(!JSON.stringify(hiddenWord("knock")).includes("nock"));
});

test("a long word lays the phone's small staircase down", () => {
  assert.equal(hasLongWord([{ word: "dig" }, { word: "moreover" }]), false);
  assert.equal(hasLongWord([{ word: "dig" }, { word: "furthermore" }]), true);
});

test("the page speaks every language, with the numbers and the price in place", () => {
  const unlocks = new Set<string>();
  for (const locale of SUPPORT_LOCALES) {
    const s = freeEndStrings(locale);
    assert.match(s.left(95, 6), /95/);
    assert.match(s.left(95, 6), /6/);
    assert.match(s.stageDone(6), /6/);
    assert.match(s.price, /\{price\}/);
    unlocks.add(s.unlock);
  }
  assert.equal(unlocks.size, SUPPORT_LOCALES.length);
});

test("Arabic counts what is left", () => {
  const { left } = freeEndStrings("ar");
  assert.equal(left(1, 6), "بقيت كلمة واحدة في المرحلة 6");
  assert.equal(left(2, 6), "بقيت كلمتان في المرحلة 6");
  assert.equal(left(7, 6), "بقيت 7 كلمات في المرحلة 6");
  assert.equal(left(95, 6), "بقيت 95 كلمة في المرحلة 6");
});
