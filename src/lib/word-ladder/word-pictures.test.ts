import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { wordPictureUrl } from "@/lib/word-pictures";

test("a word with a drawing gets its address, whatever its case or spaces", () => {
  assert.equal(wordPictureUrl("aunt"), "/word-pictures/aunt.webp");
  assert.equal(wordPictureUrl(" Uncle "), "/word-pictures/uncle.webp");
  assert.equal(wordPictureUrl("in-laws"), "/word-pictures/in-laws.webp");
});

test("a word without a drawing gets none", () => {
  assert.equal(wordPictureUrl("father-in-law"), null);
  assert.equal(wordPictureUrl(""), null);
});

test("every listed drawing exists in public/word-pictures", () => {
  for (const word of [
    "aunt",
    "uncle",
    "cousin",
    "niece",
    "nephew",
    "grandmother",
    "grandfather",
    "parents",
    "twin",
    "husband",
    "in-laws",
    "relative",
  ]) {
    const url = wordPictureUrl(word);
    assert.ok(url);
    assert.ok(existsSync(join(process.cwd(), "public", url)), `${url} is missing`);
  }
});
