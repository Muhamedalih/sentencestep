import assert from "node:assert/strict";
import { test } from "node:test";

import { compareSpelling, isWhole, readSpelling, slipOf } from "./spelling";

const kinds = (word: string, written: string) =>
  compareSpelling(word, written)
    .map((op) => op.kind[0])
    .join("");

test("a written word is compared letter by letter", () => {
  assert.equal(kinds("enterprise", "enterprise"), "rrrrrrrrrr");
  assert.equal(kinds("enterprise", "enterprize"), "rrrrrrrrsr");
  assert.equal(kinds("enterprise", "enterpise"), "rrrrrrmrrr");
  assert.equal(kinds("climb", "climbb").replace(/r/g, ""), "e");
  assert.equal(kinds("climb", "clmib"), "rrssr");
  assert.equal(kinds("climb", ""), "mmmmm");
  assert.equal(kinds("Haus", "haus"), "rrrr");
  // Whatever was written, the word's own letters are all there, in order, and so are the written ones.
  for (const [word, written] of [
    ["friend", "freind"],
    ["look", "xyz"],
    ["ice cream", "icecream"],
  ] as const) {
    const ops = compareSpelling(word, written);
    assert.equal(ops.map((op) => op.letter).join(""), word);
    assert.equal(ops.map((op) => op.written).join(""), written);
  }
});

test("one wrong letter is named, more are counted", () => {
  const slip = (word: string, written: string) => slipOf(compareSpelling(word, written));
  assert.equal(slip("climb", "climb"), null);
  assert.deepEqual(slip("enterprise", "enterprize"), { kind: "swap", letter: "s", written: "z" });
  assert.deepEqual(slip("enterprise", "enterpise"), { kind: "missing", letter: "r" });
  assert.deepEqual(slip("look", "loook"), { kind: "extra", written: "o" });
  assert.deepEqual(slip("climb", "clmib"), { kind: "many", count: 2 });
});

test("a word that has little to do with the right one is replaced whole, not letter by letter", () => {
  assert.deepEqual(readSpelling("regard", "table"), [
    { kind: "swap", letter: "regard", written: "table" },
  ]);
  assert.ok(isWhole(readSpelling("regard", "table")));
  assert.deepEqual(
    readSpelling("assumption", "assumtion"),
    compareSpelling("assumption", "assumtion"),
  );
  assert.equal(isWhole(readSpelling("assumption", "assumtion")), false);
  // One letter of a one-letter word is a letter, not a word.
  assert.equal(isWhole(readSpelling("I", "a")), false);
});
