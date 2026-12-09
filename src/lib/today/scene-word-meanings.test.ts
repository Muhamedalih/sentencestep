import assert from "node:assert/strict";
import test from "node:test";

import { SERIES_WORD_MEANINGS } from "@/data/passages/series-word-meanings";

test("series word meanings: every typed word has a meaning in Arabic, Spanish and Turkish", () => {
  const lines = Object.entries(SERIES_WORD_MEANINGS);
  assert.ok(lines.length > 200);
  for (const [line, words] of lines) {
    for (const [word, meanings] of Object.entries(words)) {
      assert.equal(word, word.toLowerCase(), `${line}: ${word}`);
      assert.equal(meanings.length, 3, `${line}: ${word}`);
      for (const meaning of meanings) assert.ok(meaning.trim(), `${line}: ${word}`);
    }
  }
});
