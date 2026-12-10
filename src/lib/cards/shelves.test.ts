import assert from "node:assert/strict";
import test from "node:test";

import { savesStrings } from "@/lib/cards/saves-strings";
import {
  dealColumns,
  searchWords,
  shelveWords,
  splitAtWord,
  type ShelfWord,
} from "@/lib/cards/shelves";

function saved(word: string, lessonId: string, extra: Partial<ShelfWord> = {}): ShelfWord {
  return {
    word,
    meaning: `معنى ${word}`,
    mode: "stories",
    lessonId,
    lessonTitle: `Title ${lessonId}`,
    sentenceId: null,
    sentenceEn: `A ${word} here.`,
    wordIndex: 1,
    isDue: false,
    ...extra,
  };
}

test("words sit under their lesson, the lesson saved from last first", () => {
  const shelves = shelveWords([saved("rain", "b"), saved("sink", "a"), saved("alone", "b")]);
  assert.deepEqual(
    shelves.map((shelf) => [shelf.lessonId, shelf.words.map((word) => word.word)]),
    [
      ["b", ["rain", "alone"]],
      ["a", ["sink"]],
    ],
  );
});

test("a story and a lesson with the same id stay apart", () => {
  assert.equal(shelveWords([saved("a", "1"), saved("b", "1", { mode: "normal" })]).length, 2);
});

test("every shelf is dealt once, the first ones across the top, and keeps its order", () => {
  const shelves = shelveWords(["1", "2", "3", "4", "5"].map((id) => saved(`w${id}`, id)));
  const columns = dealColumns(shelves, 3, 6);
  assert.deepEqual(
    columns.map((column) => column.map((item) => item.order)),
    [[0, 3], [1, 4], [2]],
  );
  assert.equal(dealColumns(shelves, 0, 6).length, 1);
});

test("the search reads the word, its meaning and the lesson", () => {
  const words = [saved("rain", "a"), saved("sink", "b", { meaning: "مغسلة" })];
  assert.equal(searchWords(words, "  ").length, 2);
  assert.deepEqual(
    searchWords(words, "RAI").map((word) => word.word),
    ["rain"],
  );
  assert.deepEqual(
    searchWords(words, "مغسلة").map((word) => word.word),
    ["sink"],
  );
  assert.deepEqual(
    searchWords(words, "title a").map((word) => word.word),
    ["rain"],
  );
});

test("the sentence splits around the word, its punctuation outside", () => {
  assert.deepEqual(splitAtWord("The rain falls softly.", 3), {
    before: "The rain falls ",
    word: "softly",
    after: ".",
  });
  assert.deepEqual(splitAtWord('"Wait," she said', 0), {
    before: '"',
    word: "Wait",
    after: '," she said',
  });
  assert.deepEqual(splitAtWord("No bus comes.", 9), {
    before: "No bus comes.",
    word: "",
    after: "",
  });
});

test("the counts follow each language's plural", () => {
  const ar = savesStrings("ar");
  assert.equal(ar.words(1), "كلمة واحدة");
  assert.equal(ar.words(2), "كلمتان");
  assert.equal(ar.words(5), "5 كلمات");
  assert.equal(ar.words(11), "11 كلمة");
  assert.equal(ar.words(103), "103 كلمات");
  assert.equal(savesStrings(null).words(1), "1 word");
  assert.equal(savesStrings("es").words(4), "4 palabras");
  assert.equal(savesStrings("tr").words(4), "4 kelime");
});
