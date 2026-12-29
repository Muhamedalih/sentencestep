import assert from "node:assert/strict";
import { test } from "node:test";

import { MARKED_SENTENCES } from "@/data/lessons/marks";
import { normalLessons } from "@/data/lessons/normal";
import { withMarks } from "@/lib/lessons/marks";
import { shownText } from "@/lib/lessons/shown-text";
import { advanceAutoSkip, isAutoSkipChar } from "@/lib/typing";
import type { Sentence } from "@/types/content";

const plain = (text: string) => text.replace(/[^\p{L}\p{N}\s'-]/gu, "");
const sentence = (en: string, id = "normal-1-1"): Sentence => ({ id, en, ar: "" });

test("every daily sentence is found by its words and only gains marks", () => {
  for (const marked of MARKED_SENTENCES) {
    const stored = sentence(plain(marked).toLowerCase());
    const [found] = withMarks([stored]);
    assert.equal(shownText(found!), marked);
    // The stored text, which the recordings are found by, is untouched.
    assert.equal(found!.en, stored.en);
    assert.equal(marked.split(" ").length, stored.en.split(" ").length, marked);
    assert.match(marked, /[.!?]"?$/);
    // No mark stands alone between two words.
    assert.ok(
      marked.split(" ").every((word) => /[\p{L}\p{N}]/u.test(word)),
      marked,
    );
  }
  assert.equal(new Set(MARKED_SENTENCES).size, MARKED_SENTENCES.length);
});

test("a learner types the same letters as before, never a mark", () => {
  for (const marked of MARKED_SENTENCES) {
    let typed = advanceAutoSkip(marked, "");
    let keys = "";
    while (typed.length < marked.length) {
      const char = marked.charAt(typed.length);
      assert.ok(!isAutoSkipChar(char), marked);
      keys += char;
      typed = advanceAutoSkip(marked, typed + char);
    }
    assert.equal(keys.toLowerCase(), marked.replace(/[^\p{L}\p{N}\s]/gu, "").toLowerCase());
  }
});

test("a reworded sentence, and one with its marks already, are shown as they are", () => {
  const own = [sentence("I walked into a big cafe near my office"), sentence("Hello there!")];
  assert.deepEqual(withMarks(own), own);
  const already = sentence("I walked into a small cafe near my office.");
  assert.deepEqual(withMarks([already]), [already]);
});

test("the lessons kept in the code get their marks too", () => {
  const all = withMarks(normalLessons.flatMap((lesson) => lesson.sentences));
  // Two were reworded in the database since («She», not «He»).
  assert.deepEqual(
    all.filter((one) => !one.marked).map((one) => one.id),
    ["normal-3-s3", "normal-3-s7"],
  );
});
