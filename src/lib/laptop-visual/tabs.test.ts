import assert from "node:assert/strict";
import { test } from "node:test";

import { laptopTabs } from "./tabs";

const all = { series: true, seriesWords: true, rules: true };
const keys = (path: string, tab: string | null = null, open = all) => {
  const { active, tabs } = laptopTabs(path, tab, open);
  return [active, tabs.map((one) => one.key).join(" ")];
};

test("a section's pages share one row of tabs, the open one marked", () => {
  assert.deepEqual(keys("/learn/stories"), ["stories", "stories lessons"]);
  assert.deepEqual(keys("/learn/path"), ["lessons", "stories lessons"]);
  assert.deepEqual(keys("/learn/normal"), ["lessons", "stories lessons"]);
  assert.deepEqual(keys("/learn/passages"), ["texts", "texts series"]);
  assert.deepEqual(keys("/learn/passages/series"), ["series", "texts series"]);
});

test("the rules are a tab of the words, and so are the series words", () => {
  const words = "road topics seriesWords rules";
  assert.deepEqual(keys("/learn/word-lists"), ["road", words]);
  assert.deepEqual(keys("/learn/word-lists", "topics"), ["topics", words]);
  assert.deepEqual(keys("/learn/word-lists", "series"), ["seriesWords", words]);
  assert.deepEqual(keys("/learn/word-lists/food/words"), ["topics", words]);
  assert.deepEqual(keys("/learn/rules"), ["rules", words]);
  assert.deepEqual(keys("/learn/words/saved"), [null, words]);
});

test("what is closed to the learner has no tab, and a section of one page has its name alone", () => {
  const none = { series: false, seriesWords: false, rules: false };
  assert.deepEqual(keys("/learn/word-lists", "series", none), ["road", "road topics"]);
  assert.deepEqual(keys("/learn/passages", null, none), ["texts", "texts"]);
  assert.deepEqual(keys("/learn", null, none), ["home", "home"]);
  assert.deepEqual(keys("/learn/video"), ["video", "video"]);
  assert.deepEqual(keys("/learn/progress"), ["progress", "progress"]);
});

test("a page with a head of its own has none here", () => {
  assert.deepEqual(keys("/learn/saved"), [null, ""]);
  assert.deepEqual(keys("/learn/settings"), [null, ""]);
});
