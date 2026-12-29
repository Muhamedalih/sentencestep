import assert from "node:assert/strict";
import { test } from "node:test";

import { buildLibraryTotals } from "../stats/library-counts";
import { premiumShelf } from "./after-payment-shelf";
import { afterPaymentStrings } from "./after-payment-strings";

const row = (id: string, is_free = false) => ({ id, is_free });
const totals = buildLibraryTotals({
  lessons: [
    { ...row("normal-1", true), mode: "normal" },
    { ...row("story-1"), mode: "stories" },
    { ...row("story-2"), mode: "stories" },
    { ...row("de-story-1"), mode: "stories" },
  ],
  words: [row("travel")],
  texts: [row("coffee", true), row("rain"), row("zoo"), row("red-1"), row("red-2"), row("de-zoo")],
  episodeIds: ["red-1", "red-2", "red-3-draft"],
});

test("the steps count texts, episodes and stories apart, and leave German and drafts out", () => {
  assert.deepEqual(premiumShelf({ language: "en", totals, roadWords: 3000 }), [
    { key: "texts", count: 3 },
    { key: "episodes", count: 2 },
    { key: "stories", count: 2 },
    { key: "words", count: 3000 },
  ]);
});

test("what cannot be counted keeps its step without a number", () => {
  assert.deepEqual(
    premiumShelf({ language: "en", totals: null, roadWords: null }).map((step) => step.count),
    [null, null, null, null],
  );
  assert.equal(
    premiumShelf({ language: "en", totals: { ...totals, episodes: 0 }, roadWords: 3000 })[1]!.count,
    null,
  );
});

test("German has no series and no figures", () => {
  assert.deepEqual(premiumShelf({ language: "de", totals, roadWords: 3000 }), [
    { key: "texts", count: null },
    { key: "stories", count: null },
    { key: "words", count: null },
  ]);
});

test("an Arabic number takes the right form of its noun", () => {
  const { unit } = afterPaymentStrings("ar");
  assert.equal(unit("texts", 53), "نصاً");
  assert.equal(unit("texts", 105), "نصوص");
  assert.equal(unit("texts", 100), "نص");
  assert.equal(unit("stories", 132), "قصة");
  assert.equal(unit("episodes", 7), "حلقات");
  assert.equal(unit("words", 3000), "كلمة");
});

test("every language has every text, with the same placeholders", () => {
  const flat = (strings: object) =>
    Object.fromEntries(
      Object.entries(strings)
        .filter(([, value]) => typeof value !== "function")
        .map(([key, value]) => [key, JSON.stringify(value)]),
    );
  const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
  const english = flat(afterPaymentStrings(null));
  for (const language of ["ar", "es", "tr"] as const) {
    const translated = flat(afterPaymentStrings(language));
    assert.deepEqual(Object.keys(translated).sort(), Object.keys(english).sort());
    for (const [key, text] of Object.entries(english)) {
      assert.deepEqual(holes(translated[key]!), holes(text), `${key} (${language})`);
      assert.notEqual(translated[key], text, `${key} (${language}) is still English`);
    }
  }
});
