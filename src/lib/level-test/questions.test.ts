import assert from "node:assert/strict";
import { test } from "node:test";

import { CORE } from "@/lib/core-1000/model";
import { PASSAGE_SERIES } from "@/lib/passages/series";

import { FIVE_LEVELS, agreedTier, planGoal, tierOfStage } from "./levels";
import { CONTENT_FLOOR, sentencesOfTier, shownContent } from "./content";
import { FIRST_SENTENCE, GRAMMAR_QUESTIONS, SPEAK_SENTENCES, STAGE_QUESTIONS } from "./questions";
import { grammarLevel, packTest, unpackTest } from "./saved";
import { decideLevelsLook, levelsLookFromSearch, levelsShareFromConfig } from "./visitor";

const different = (list: readonly string[]) => new Set(list).size === list.length;

test("every word belongs to its stage of the road", () => {
  assert.equal(STAGE_QUESTIONS.length, 10);
  STAGE_QUESTIONS.forEach((stage, i) => {
    const own = new Set(CORE[i]!.words.map((word) => word.word));
    // A word may be in two kinds of question: one sitting never asks it twice (see run.test.ts).
    for (const words of [
      stage.meaning.map((row) => row[0]),
      stage.listen.map((row) => row[0]),
      stage.match.map((row) => row[0]),
      stage.fill.map((row) => row[1]),
    ]) {
      for (const word of words) assert.equal(own.has(word), true, `stage ${i + 1}: ${word}`);
      assert.equal(different(words), true, words.join());
    }
  });
});

test("three different choices, one gap, and enough questions for a second try", () => {
  STAGE_QUESTIONS.forEach((stage, i) => {
    const at = `stage ${i + 1}`;
    assert.equal(stage.meaning.length >= 6, true, at);
    assert.equal(stage.listen.length >= 2, true, at);
    assert.equal(stage.match.length >= 3, true, at);
    assert.equal(stage.fill.length >= 2, true, at);
    assert.equal(stage.write.length >= 2, true, at);
    for (const [, ...choices] of [...stage.meaning, ...stage.listen])
      assert.equal(different(choices), true, choices.join());
    for (const [sentence, ...rest] of stage.fill) {
      assert.equal(sentence.split("___").length, 2, sentence);
      assert.equal(different(rest.slice(0, 3)), true, sentence);
    }
  });
  assert.equal(GRAMMAR_QUESTIONS.length, 3);
  for (const band of GRAMMAR_QUESTIONS) {
    assert.equal(band.length >= 6, true);
    for (const [sentence, right, a, b] of band) {
      assert.equal(sentence.split("___").length, 2, sentence);
      assert.equal(different([right, a, b]), true, sentence);
    }
  }
  assert.equal(SPEAK_SENTENCES.length, 3);
});

test("a matching board never has two words with one meaning", () => {
  for (let from = 0; from + 5 <= 10; from += 1) {
    const board = STAGE_QUESTIONS.slice(from, from + 5).flatMap((stage) => stage.match);
    assert.equal(different(board.map((row) => row[0])), true);
    const meanings = board.map((row) => row[1]);
    const twice = meanings.filter((one, i) => meanings.indexOf(one) !== i);
    assert.deepEqual(twice, []);
  }
});

test("sentences to write have only letters, spaces and marks a keyboard writes by itself", () => {
  const all = STAGE_QUESTIONS.flatMap((stage) => stage.write);
  assert.equal(different(all.map((row) => row[0])), true);
  for (const [sentence] of [FIRST_SENTENCE, ...all])
    assert.match(sentence, /^[A-Za-z',.?! ]+$/, sentence);
});

test("the five levels sit over the three the site stores, with series that exist", () => {
  assert.deepEqual(
    FIVE_LEVELS.map((level) => level.startingLevel),
    [1, 1, 1, 2, 3],
  );
  for (const level of FIVE_LEVELS)
    for (const id of level.series) {
      const series = PASSAGE_SERIES.find((one) => one.id === id);
      assert.equal(series?.level, level.cefr, id);
    }
  assert.deepEqual([1, 2, 3, 5, 6, 8, 9, 10].map(tierOfStage), [1, 2, 3, 3, 4, 4, 5, 5]);
  assert.equal(agreedTier(3, 1), 3);
  // Changed since in the old three-level setting: that one wins.
  assert.equal(agreedTier(3, 2), 4);
  assert.equal(agreedTier(null, 3), 5);
  assert.equal(agreedTier(2, null), 2);
  assert.equal(agreedTier(null, null), null);
  assert.equal(planGoal(4, 5), 7);
  assert.equal(planGoal(4, 10), 10);
});

test("content numbers are rounded down and never under what was counted", () => {
  assert.deepEqual(shownContent(null), CONTENT_FLOOR);
  const more = shownContent({
    sentences: { A1: 1779, A2: 12, B1: Number.NaN, B2: 1601 },
    allSentences: 9250,
    words: 2407,
  });
  assert.deepEqual(more, {
    sentences: { A1: 1700, A2: 1500, B1: 1500, B2: 1600 },
    allSentences: 9200,
    words: 2400,
  });
  assert.equal(sentencesOfTier(more, 2), 1700);
  assert.equal(sentencesOfTier(more, 5), 1600);
});

test("the saved result comes back as it was, and nothing else does", () => {
  const saved = { passed: 4, grammar: 1, day: "2026-12-22" };
  assert.deepEqual(unpackTest(packTest(saved)), saved);
  assert.deepEqual(unpackTest({ p: 4, d: "2026-12-22" })?.grammar, null);
  for (const bad of [null, 3, {}, { p: 11, g: 1, d: "2026-12-22" }, { p: 4, g: 1, d: "today" }])
    assert.equal(unpackTest(bad), null);
  assert.deepEqual([0, 1, 2, 3].map(grammarLevel), [1, 2, 3, 3]);
});

test("the five levels are only for whoever has the link until a share is open", () => {
  assert.equal(levelsLookFromSearch("?levels=new"), "new");
  assert.equal(levelsLookFromSearch("?levels=x"), null);
  assert.equal(levelsShareFromConfig({ fiveLevels: { share: 250 } }), 100);
  assert.equal(levelsShareFromConfig(null), 0);
  assert.deepEqual(decideLevelsLook({ pinned: null, sharePercent: 0, random: 0 }), {
    look: "old",
    remember: false,
  });
  assert.deepEqual(decideLevelsLook({ pinned: "new", sharePercent: 0, random: 0.9 }), {
    look: "new",
    remember: true,
  });
  assert.equal(decideLevelsLook({ pinned: null, sharePercent: 50, random: 0.4 }).look, "new");
});
