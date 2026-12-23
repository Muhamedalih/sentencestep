// Run with `npm test`.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

import { lockedPress } from "./locked-press";

test("lockedPress: a locked card names its page and its title", () => {
  assert.deepEqual(lockedPress(true, "/learn/stories/story-6", "Loose Dog"), {
    "data-upgrade-next": "/learn/stories/story-6",
    "data-upgrade-title": "Loose Dog",
  });
});

test("lockedPress: an open card stays a plain link", () => {
  assert.deepEqual(lockedPress(false, "/learn/stories/story-6", "Loose Dog"), {});
  assert.deepEqual(lockedPress(true, "/learn/stories/story-6", undefined), {});
});

/**
 * Every section's locked card opens the subscribe pop-up (the owner's order, 2026-12-23: the Stories
 * covers had been left out and still led to the old lock page).
 */
const LOCKED_CARDS = [
  "app/home-lesson-card.tsx",
  "app/lesson-list-view.tsx",
  "app/story-card.tsx",
  "app/word-group-card.tsx",
  "home-maps/series-map.tsx",
  "home-maps/words-map.tsx",
  "words/words-banner.tsx",
  "passages/growing-episode.tsx",
  "passages/passage-card.tsx",
  "passages/series-library.tsx",
  "path/path-view.tsx",
  "phone-visual/ui.tsx",
  "stories/story-cover-card.tsx",
  "words/core-words-shelf.tsx",
  "words/map/words-map-view.tsx",
  "words/word-topic-card.tsx",
  "words/words-topic-grid.tsx",
  // The locked «next» of the finish pages.
  "glow-finish/glow-finish.tsx",
  "learning/lesson-completion.tsx",
  "learning/session-end.tsx",
  "learning/story-finish.tsx",
];

test("the locked card of every section opens the subscribe pop-up", () => {
  const plain = LOCKED_CARDS.filter(
    (file) =>
      !/\.\.\.lockedPress\(|data-upgrade-next=/.test(
        readFileSync(join(process.cwd(), "src", "components", file), "utf8"),
      ),
  );
  assert.deepEqual(plain, []);
});

test("every lock page asks for the pop-up's own offer first", () => {
  for (const file of [
    "src/app/(app)/learn/[mode]/[lessonId]/page.tsx",
    "src/app/(app)/learn/passages/[passageId]/page.tsx",
    "src/app/(app)/learn/words/set/[n]/page.tsx",
    "src/components/learning/word-group-lock-screen.tsx",
  ]) {
    const source = readFileSync(join(process.cwd(), file), "utf8");
    assert.ok(source.includes("getLockOffer(") && source.includes("<LockedOffer"), file);
  }
});
