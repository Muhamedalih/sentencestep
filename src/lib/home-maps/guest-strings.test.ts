import assert from "node:assert/strict";
import { test } from "node:test";

import { guestGateEpisode } from "./guest-episode";
import { guestGateStrings, guestNextOf, guestTapOf } from "./guest-strings";

test("a tap on the day's tasks opens the episode sheet, the Words tab the words one, the path the series one", () => {
  assert.equal(guestTapOf({ href: "/learn/passages/abc?today=1", id: null }), "listen");
  assert.equal(guestTapOf({ href: "/learn/today/scene", id: null }), "listen");
  // The day's words task is one of the day's tasks, not the Words tab.
  assert.equal(guestTapOf({ href: "/learn/today/words", id: null }), "listen");
  assert.equal(guestTapOf({ href: null, id: "home-map-tab-words" }), "words");
  assert.equal(guestTapOf({ href: "/learn/word-lists/food?part=2", id: null }), "words");
  assert.equal(guestTapOf({ href: "/learn/passages/abc", id: null }), "episode");
  assert.equal(guestTapOf({ href: null, id: null }), "episode");
});

test("after signing up the visitor lands on what they tapped, never on another site", () => {
  assert.equal(guestNextOf("listen", "/learn/passages/abc?today=1"), "/learn/passages/abc?today=1");
  assert.equal(guestNextOf("words", null), "/learn?map=words");
  assert.equal(guestNextOf("episode", null), "/learn");
  assert.equal(guestNextOf("episode", "//evil.example"), "/learn");
  assert.equal(guestNextOf("episode", "https://evil.example"), "/learn");
});

test("every language has its sheet, English without one", () => {
  for (const locale of ["ar", "es", "tr", null] as const) {
    const s = guestGateStrings(locale);
    assert.ok(s.title.listen && s.title.episode && s.title.words && s.google && s.fine);
    assert.equal(s.gets.length, 3);
  }
  assert.equal(guestGateStrings(null).google, "Continue with Google");
});

test("the sheet's episode is the day's: its drawing, its series in the visitor's language and its minutes", () => {
  assert.equal(guestGateEpisode(null, "ar"), null);
  assert.equal(guestGateEpisode({ quests: [], allDone: false }, "ar"), null);
  const day = {
    quests: [
      {
        slot: 10,
        type: "passage" as never,
        target: 1,
        progress: 0,
        xp: 15,
        completed: false,
        today: {
          kind: "listen" as const,
          title: "Open on Your First Day",
          supportTitle: null,
          levelCode: "A1",
          minutes: 5,
          href: "/learn/passages/x?today=1",
          redoHref: null,
          accuracy: null,
          paid: false,
        },
      },
    ],
    allDone: false,
    episode: {
      seriesId: "red-book",
      number: 1,
      total: 7,
      finished: false,
      next: { en: "", ar: "", es: "", tr: "" },
      nextPassageId: null,
      episodes: [],
      detail: null,
    },
  };
  assert.deepEqual(guestGateEpisode(day, "ar"), {
    art: "/series-scenes/red-book-1.svg",
    series: "الكتاب الأحمر",
    number: 1,
    total: 7,
    minutes: 5,
    href: "/learn/passages/x?today=1",
  });
  assert.equal(guestGateEpisode(day, null)?.series, "The Red Book");
});
