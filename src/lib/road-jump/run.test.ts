import assert from "node:assert/strict";
import test from "node:test";

import {
  attemptsOf,
  heartsLeft,
  inARow,
  jumpScore,
  jumpState,
  lettersOf,
  rightTiles,
  typeLetter,
} from "./run";

test("reading aloud passed over takes no heart and counts for nothing", () => {
  assert.equal(heartsLeft(["right", "skip", "skip", "skip", "skip"]), 3);
  assert.equal(jumpState(["skip", "right"], 2), "passed");
  assert.deepEqual(jumpScore(["right", "skip", "wrong"]), { right: 1, of: 2 });
  assert.equal(inARow(["right", "right", "skip", "right"]), 3);
});

test("a mistake breaks the row", () => {
  assert.equal(inARow([]), 0);
  assert.equal(inARow(["right", "wrong"]), 0);
  assert.equal(inARow(["wrong", "right", "right"]), 2);
});

test("letters: marks and spaces come by themselves", () => {
  assert.equal(
    lettersOf("What's in the box?")
      .map((one) => one.char)
      .join(""),
    "Whatsinthebox",
  );
});

test("a wrong letter is turned away; the third in a row ends it, and a right one clears the count", () => {
  const letters = lettersOf("go on");
  let now = typeLetter(letters, { at: 0, wrong: 0 }, "x");
  assert.deepEqual(now, { at: 0, wrong: 1, end: null });
  now = typeLetter(letters, now, "x");
  assert.deepEqual(now, { at: 0, wrong: 2, end: null });
  now = typeLetter(letters, now, "G");
  assert.deepEqual(now, { at: 1, wrong: 0, end: null });
  now = typeLetter(letters, typeLetter(letters, now, "p"), "p");
  assert.equal(now.end, null);
  assert.equal(typeLetter(letters, now, "p").end, "wrong");
  assert.equal(typeLetter(letters, { at: 3, wrong: 2 }, "n").end, "right");
  assert.equal(typeLetter(letters, { at: 4, wrong: 0 }, "n").end, null);
});

test("the British spelling is right too, and only there", () => {
  const all = (word: string, typed: string) => {
    const letters = lettersOf(word);
    let now: ReturnType<typeof typeLetter> = { at: 0, wrong: 0, end: null };
    for (const key of typed) now = typeLetter(letters, now, key);
    return now;
  };
  assert.equal(all("organize", "organise").end, "right");
  assert.equal(all("recognize", "recognize").end, "right");
  assert.equal(all("size", "sise").end, null);
});

test("tiles are compared without capitals", () => {
  assert.ok(rightTiles(["i drink water every day"], ["I", "drink", "water", "every", "day"]));
  assert.ok(!rightTiles(["i drink water every day"], ["I", "drink", "water", "every"]));
});

test("answers about words are kept; sentences and what was passed over are not", () => {
  const word = { id: "core-go", stage: 1, word: "go", ar: "يذهب" };
  const pairs = ["a", "b", "c", "d"].map((id) => ({ id, word: id, ar: id }));
  const kept = attemptsOf([
    { question: { kind: "meaning", ...word, right: "يذهب", choices: [] }, mark: "right", ms: 900 },
    { question: { kind: "gap", ...word, before: "I ", after: "." }, mark: "wrong", ms: 5 },
    {
      question: { kind: "match", id: "a+b", stage: 1, pairs, left: [], right: [] },
      mark: "wrong",
      missed: "b",
      ms: 7,
    },
    { question: { kind: "speak", id: "s1-1", stage: 1, en: "x", ar: "x" }, mark: "skip", ms: 1 },
    { question: { kind: "write", id: "s1-2", stage: 1, en: "x", ar: "x" }, mark: "right", ms: 1 },
  ]);
  assert.deepEqual(
    kept.map((one) => [one.wordId, one.kind, one.ok, one.source]),
    [
      ["core-go", "meaning", true, "jump"],
      ["core-go", "type", false, "jump"],
      ["b", "match", false, "jump"],
    ],
  );
});
