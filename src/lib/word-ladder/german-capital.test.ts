import assert from "node:assert/strict";
import test from "node:test";

import { buildLadderWords } from "@/lib/word-ladder/build";
import { buildQueue, canScramble } from "@/lib/word-ladder/sequence";
import type { VocabularyWord } from "@/types/word-lists";

const vocab = (id: string, targetWord: string, order: number, hint: string) =>
  ({ id, targetWord, order, hintAr: hint, sentence: "Das ist ___." }) as VocabularyWord;

const german = [
  vocab("de-family-aunt", "Tante", 1, "العمة."),
  vocab("de-family-uncle", "Onkel", 2, "العم."),
  vocab("de-emotions-proud", "stolz", 3, "فخور."),
  vocab("de-work-email", "E-Mail", 4, "بريد."),
];

test("a German noun keeps its capital in the round, another German word its small letters", () => {
  const built = buildLadderWords(german, { known: new Set() });
  assert.deepEqual(
    built.map((word) => word.word),
    ["Tante", "Onkel", "stolz", "E-Mail"],
  );
  assert.equal(built[0]!.sentence, "Das ist Tante.");
});

test("every spelling to choose from is written like the answer, so the capital gives nothing away", () => {
  const [tante, , stolz] = buildLadderWords(german, { known: new Set() });
  assert.ok(tante!.spellingOptions.includes("Tante"));
  assert.equal(tante!.spellingOptions.length, 4);
  assert.equal(new Set(tante!.spellingOptions).size, 4);
  assert.ok(tante!.spellingOptions.every((option) => /^[A-Z][a-z]+$/.test(option)));
  assert.ok(stolz!.spellingOptions.every((option) => /^[a-z]+$/.test(option)));
});

test("a noun keeps all five steps", () => {
  const built = buildLadderWords(german, { known: new Set() });
  assert.ok(canScramble("Tante"));
  const steps = buildQueue(built, "x").filter((card) => card.wordId === "de-family-aunt");
  assert.deepEqual(new Set(steps.map((card) => card.step)).size, 5);
});

test("an English word stays in small letters", () => {
  const [word] = buildLadderWords([vocab("family-aunt", "Aunt", 1, "العمة.")], {
    known: new Set(),
  });
  assert.equal(word!.word, "aunt");
  assert.ok(word!.spellingOptions.every((option) => option === option.toLowerCase()));
});
