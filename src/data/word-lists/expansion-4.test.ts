import assert from "node:assert/strict";
import test from "node:test";

import { hasCoverScene } from "@/components/words/word-cover-art";
import { wordGroups } from "@/data/word-lists";
import { EXPANSION_3_GROUPS } from "@/data/word-lists/expansion-3";
import { EXPANSION_4_GROUPS } from "@/data/word-lists/expansion-4";
import { WORD_IPA } from "@/data/word-lists/ipa";
import { WORD_POS } from "@/data/word-lists/pos";
import { splitParts } from "@/lib/word-ladder/parts";
import { splitWordHint } from "@/lib/word-lists-hint";
import { BLANK_TOKEN } from "@/types/word-lists";

const ALL_WORDS = EXPANSION_4_GROUPS.flatMap((group) =>
  group.words.map((row) => ({ group, word: row[0], sentence: row[1] })),
);

test("8 topics, four beginner, two intermediate, two advanced, 25 words each: 200 words", () => {
  const perLevel = (level: number) => EXPANSION_4_GROUPS.filter((g) => g.level === level).length;
  assert.deepEqual([perLevel(1), perLevel(2), perLevel(3)], [4, 2, 2]);
  for (const group of EXPANSION_4_GROUPS) assert.equal(group.words.length, 25, group.id);
  assert.equal(ALL_WORDS.length, 200);
});

test("no word repeats inside the expansion, the seeded topics or the third expansion", () => {
  const taken = new Set([
    ...wordGroups.flatMap((group) => group.words.map((word) => word.targetWord.toLowerCase())),
    ...EXPANSION_3_GROUPS.flatMap((group) => group.words.map((row) => row[0])),
  ]);
  for (const { group, word } of ALL_WORDS) {
    assert.ok(!taken.has(word), `${group.id}/${word} is taught twice`);
    taken.add(word);
  }
});

test("every topic has its texts in the four languages, its own id and title, and a drawing", () => {
  const others = [...wordGroups, ...EXPANSION_3_GROUPS];
  const ids = new Set(others.map((group) => group.id));
  const titles = new Set(others.map((group) => group.title));
  for (const group of EXPANSION_4_GROUPS) {
    assert.match(group.id, /^[a-z]+(-[a-z]+)*$/, group.id);
    assert.ok(!ids.has(group.id) && !titles.has(group.title), `${group.id} is already a topic`);
    ids.add(group.id);
    titles.add(group.title);
    for (const text of [
      group.titleAr,
      group.titleEs,
      group.titleTr,
      group.description,
      group.descriptionAr,
      group.descriptionEs,
      group.descriptionTr,
    ]) {
      assert.ok(text.trim().length > 0, `${group.id} has an empty text`);
    }
    assert.ok(hasCoverScene(group.title), `${group.title} has no drawing`);
  }
});

test("each sentence has one blank inside it, never shows its word, and a / an fits the word", () => {
  for (const { group, word, sentence } of ALL_WORDS) {
    assert.match(word, /^[a-z]+$/, `${group.id}/${word}`);
    assert.equal(sentence.split(BLANK_TOKEN).length - 1, 1, `${word}: ${sentence}`);
    // The word is shown in lower case, so it can never open its sentence.
    assert.ok(!sentence.startsWith(BLANK_TOKEN), `${word} opens its sentence`);
    const around = sentence.replace(BLANK_TOKEN, " ").toLowerCase();
    assert.ok(!new RegExp(`\\b${word}\\b`).test(around), `${word} is visible in its own sentence`);
    const article = /\b(a|an) ___/i.exec(sentence)?.[1]?.toLowerCase();
    if (article) {
      const vowel = word === "hour" || /^[aeiou]/.test(word);
      assert.equal(article === "an", vowel, `${word}: ${sentence}`);
    }
  }
});

test("a topic's meanings are all different in each language, so a four-choice question has one right answer", () => {
  for (const group of EXPANSION_4_GROUPS) {
    for (const column of [2, 3, 4] as const) {
      const terms = group.words.map((row) => {
        const hint = row[column];
        assert.ok(hint.trim().length >= 3 && hint.endsWith("."), `${group.id}/${row[0]}: ${hint}`);
        return splitWordHint(hint).term.replace(/\.$/, "").toLocaleLowerCase("tr");
      });
      const twice = terms.filter((term, index) => terms.indexOf(term) !== index);
      assert.deepEqual(twice, [], `${group.id} column ${column}`);
    }
  }
});

test("every word has its pronunciation, and its type (linking words have none of the four)", () => {
  const linking = new Set(["although", "despite", "whereas"]);
  for (const { word } of ALL_WORDS) {
    assert.ok(WORD_IPA[word], `${word} has no IPA`);
    assert.equal(word in WORD_POS, !linking.has(word), word);
  }
});

test("a topic of 25 words makes seven parts on the words map (four fours, three threes)", () => {
  for (const group of EXPANSION_4_GROUPS) {
    assert.deepEqual(
      splitParts(group.words).map((part) => part.length),
      [4, 4, 4, 4, 3, 3, 3],
    );
  }
});
