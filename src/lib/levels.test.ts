import assert from "node:assert/strict";
import { test } from "node:test";

import {
  cefrLevelCode,
  cefrTierCode,
  difficultyForLevel,
  roadLevelCode,
  splitLevelTitle,
  tierSupportLabel,
} from "./levels";

test("cefrLevels codes: A1–A2 / B1 / B2, the Stories' level 4 B2+, never C1", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 0].map(cefrLevelCode), [
    "A1–A2",
    "B1",
    "B2",
    "B2+",
    "B2+",
    "A1–A2",
  ]);
  assert.equal(cefrTierCode("intermediate"), "B1");
  assert.equal(cefrTierCode("expert"), "B2+");
});

test("the words road: the same codes, and its fourth level is C1", () => {
  assert.deepEqual([1, 2, 3, 4].map(roadLevelCode), ["A1–A2", "B1", "B2", "C1"]);
});

// --- difficultyForLevel: Stories level 4 is the Expert tier above Advanced ---

test("difficultyForLevel: levels 1-3 keep their tiers and level 4 and up is Expert", () => {
  assert.equal(difficultyForLevel(1), "beginner");
  assert.equal(difficultyForLevel(2), "intermediate");
  assert.equal(difficultyForLevel(3), "advanced");
  assert.equal(difficultyForLevel(4), "expert");
  assert.equal(difficultyForLevel(7), "expert");
});

test("tierSupportLabel: the Expert tier has a label in every support language", () => {
  assert.equal(tierSupportLabel("expert", "ar"), "خبير");
  assert.equal(tierSupportLabel("expert", "es"), "Experto");
  assert.equal(tierSupportLabel("expert", "tr"), "Uzman");
});

// --- tierSupportLabel (locale routing case 4/4) ---

test("tierSupportLabel: Arabic locale returns the Arabic tier label", () => {
  assert.equal(tierSupportLabel("beginner", "ar"), "مبتدئ");
});

test("tierSupportLabel: Spanish locale returns the Spanish tier label", () => {
  assert.equal(tierSupportLabel("beginner", "es"), "Principiante");
});

test("tierSupportLabel: Turkish locale returns the Turkish tier label", () => {
  assert.equal(tierSupportLabel("beginner", "tr"), "Başlangıç");
});

test("tierSupportLabel: an unrecognized locale throws instead of silently returning the wrong language", () => {
  // Simulates a future locale (e.g. "fr") reaching this function at
  // runtime before SupportLocale is widened to include it and TierConfig
  // gains a matching field — the type system normally prevents this call
  // from compiling at all (that's the point of the exhaustiveness switch,
  // which caught exactly this when Turkish was actually added — see the
  // Phase 2 verification report's finding on the original
  // locale === "ar" ? config.labelAr : config.labelEs ternary), but the
  // runtime behavior must still fail loudly, not silently return another
  // locale's label.
  assert.throws(() => tierSupportLabel("beginner", "fr" as never), /unhandled locale "fr"/);
});

// --- splitLevelTitle (RTL/bidi isolation for the admin level label — see the
// Admin Levels page, which renders the Arabic title in a dir="rtl" span) ---

test("splitLevelTitle: splits the trailing CEFR code off an em-dash-separated title", () => {
  assert.deepEqual(splitLevelTitle("متقدم — B2+"), { label: "متقدم", code: "B2+" });
});

test("splitLevelTitle: a title with no em-dash separator is returned unchanged, with a null code", () => {
  assert.deepEqual(splitLevelTitle("مبتدئ"), { label: "مبتدئ", code: null });
});

test("splitLevelTitle: splits on the LAST em-dash when the label itself contains one", () => {
  assert.deepEqual(splitLevelTitle("A — B — C2"), { label: "A — B", code: "C2" });
});
