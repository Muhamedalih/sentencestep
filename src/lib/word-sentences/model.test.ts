import assert from "node:assert/strict";
import { test } from "node:test";

import { CORE_ALL_STAGES } from "@/data/word-lists/core-next";
import ar from "@/data/word-sentences/ar.json";
import corrected from "@/data/word-sentences/corrected.json";
import es from "@/data/word-sentences/es.json";
import tr from "@/data/word-sentences/tr.json";
import { splitAroundWord } from "@/lib/passages/text";
import { fillSentence } from "@/lib/word-ladder/build";
import type { LadderWord } from "@/lib/word-ladder/types";

import { sentenceKey, withSentence, type SentenceBook } from "./model";

const books: Record<string, Record<string, string>> = { ar, es, tr };
const book: SentenceBook = { meanings: ar, shown: true, corrected, storage: "https://site" };
const wordOf = (word: string, sentence: string): LadderWord => ({
  id: word,
  word,
  term: word,
  sentence,
  meaningOptions: [],
  spellingOptions: [],
});
const roadWords = CORE_ALL_STAGES.flatMap((stage) =>
  stage.parts.flatMap((part) =>
    part.words.map(([word, sentence]) => wordOf(word, fillSentence(sentence, word))),
  ),
);

test("every sentence is there in the three languages, and none is empty", () => {
  const keys = Object.keys(ar);
  assert.equal(keys.length, 3942);
  for (const [locale, meanings] of Object.entries(books)) {
    assert.deepEqual(Object.keys(meanings), keys, locale);
    for (const [key, text] of Object.entries(meanings)) assert.ok(text.trim(), `${locale} ${key}`);
  }
});

test("every word of the road has its sentence's recording and meaning", () => {
  const without = roadWords.filter((word) => !withSentence(word, book).sentenceAudio);
  assert.deepEqual(
    without.map((word) => `${word.word}: ${word.sentence}`),
    [],
  );
});

test("a key forgives spaces and a small first letter, and nothing else", () => {
  assert.equal(sentenceKey("  it is  late."), sentenceKey("It is late."));
  assert.notEqual(sentenceKey("It is late!"), sentenceKey("It is late."));
});

test("a sentence that is not in the book is left as it is", () => {
  const word = wordOf("zebra", "This one was written today: zebra.");
  assert.equal(withSentence(word, book), word);
});

test("who reads English alone hears the sentence and sees no other language", () => {
  const word = withSentence(roadWords[0]!, { ...book, shown: false });
  assert.match(
    word.sentenceAudio!,
    /^https:\/\/site\/storage\/v1\/object\/public\/voice-audio\/word-sentences\/[0-9a-f]{16}\.mp3$/,
  );
  assert.equal(word.sentenceMeaning, undefined);
});

test("a corrected sentence still holds its word, so it can be asked with the word missing", () => {
  const word = withSentence(wordOf("try", "This cake is very good. Try a piece!"), book);
  assert.ok(word.sentence.includes("Try a piece"));
  const keys = Object.keys(corrected);
  for (const key of keys) assert.ok(Object.hasOwn(ar, key), key);
  for (const one of roadWords.filter((word) => keys.includes(sentenceKey(word.sentence)))) {
    const shown = withSentence(one, book);
    assert.notEqual(shown.sentence, one.sentence);
    assert.ok(splitAroundWord(shown.sentence, shown.word), shown.sentence);
  }
});
