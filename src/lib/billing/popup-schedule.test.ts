import { test } from "node:test";
import assert from "node:assert/strict";

import { subscribeReminderStrings } from "./subscribe-reminder-strings";
import { upgradeModalStrings } from "./upgrade-modal-strings";
import { topicName, wordsFinished } from "./words-result";
import {
  FINISH_PAGE_MS,
  PLAIN_FINISH_MS,
  POPUPS_PER_DAY,
  afterPopupShown,
  isLookingAround,
  parsePopupMoment,
  popupMayShow,
  popupToday,
  readPopupDay,
  watchFinish,
  wordsPageMayShow,
} from "./popup-schedule";
import type { FinishWatch, PopupMoment } from "./popup-schedule";
import { subscribeReminderOpen } from "./subscribe-reminder";
import { subscribePopupV2Strings } from "./subscribe-popup-v2-strings";
import { buildLibraryTotals, libraryFor } from "../stats/library-counts";

const TODAY = "2026-12-22";

/** The moments of one day, in order, and which of them opened the pop-up. */
function day(moments: PopupMoment[]): boolean[] {
  let state = readPopupDay(null, TODAY);
  return moments.map((moment) => {
    const show = popupMayShow(state, moment);
    if (show) state = afterPopupShown(state, moment);
    return show;
  });
}

test("the pop-up's day: the first opening, every word round, one other finish, three in all", () => {
  assert.deepEqual(day(["open", "open", "words", "words", "words"]), [
    true,
    false,
    true,
    true,
    false,
  ]);
  assert.deepEqual(day(["lesson", "lesson", "words", "open", "words"]), [
    true,
    false,
    true,
    false,
    true,
  ]);
  assert.equal(day(Array<PopupMoment>(9).fill("words")).filter(Boolean).length, POPUPS_PER_DAY);
});

test("the page after «Continue»: the day's first word round and a finished topic, three in all", () => {
  let state = readPopupDay(null, TODAY);
  const round = (topicDone: boolean) => {
    const show = wordsPageMayShow(state, topicDone);
    if (show) state = afterPopupShown(state, "words");
    return show;
  };
  assert.deepEqual(
    [false, false, true, false, true, true].map((topicDone) => round(topicDone)),
    [true, false, true, false, true, false],
  );
  // The site's own opening does not take the first round's place.
  assert.equal(wordsPageMayShow(afterPopupShown(readPopupDay(null, TODAY), "open"), false), true);
});

test("the pop-up's day is kept as text, and a new day or anything unreadable starts over", () => {
  const stored = JSON.stringify(afterPopupShown(readPopupDay(null, TODAY), "lesson"));
  assert.deepEqual(readPopupDay(stored, TODAY), {
    day: TODAY,
    shown: 1,
    lesson: true,
    words: false,
  });
  const fresh = { day: "2026-12-23", shown: 0, lesson: false, words: false };
  assert.deepEqual(readPopupDay(stored, "2026-12-23"), fresh);
  for (const bad of ["", "null", "7", "{", '{"day":"2026-12-23","shown":"x"}'])
    assert.deepEqual(readPopupDay(bad, "2026-12-23"), fresh, bad);
  assert.equal(popupToday(new Date(2026, 0, 5, 23, 59)), "2026-01-05");
  assert.equal(parsePopupMoment("words"), "words");
  assert.equal(parsePopupMoment("anything"), null);
});

/** Looks at the screen every 200 ms, as the pop-up does; says when it opened (ms after the finish), or that it let go. */
function run(
  screenAt: (ms: number) => { flame?: boolean; page?: boolean; otherDialog?: boolean },
): number | "stopped" | "waiting" {
  let watch: FinishWatch = { since: 0, page: false };
  for (let now = 200; now <= 60_000; now += 200) {
    const look = watchFinish(watch, {
      now,
      flame: false,
      page: false,
      otherDialog: false,
      ...screenAt(now),
    });
    watch = look.watch;
    if (look.next === "open") return now;
    if (look.next === "stop") return "stopped";
  }
  return "waiting";
}

test("after a finish: over the finish page once it has been seen, never over the next round", () => {
  // The bug this replaces: the finish page is a dialog itself, so the pop-up never came after it.
  assert.equal(
    run(() => ({ page: true })),
    200 + Math.ceil(FINISH_PAGE_MS / 200) * 200,
  );
  assert.equal(
    run((ms) => ({ page: ms < 2000 })),
    "stopped",
  );
  // A finish without that page opens as before.
  assert.equal(
    run(() => ({})),
    PLAIN_FINISH_MS,
  );
  // The day's flame first, then the page, then the pop-up.
  const flamed = run((ms) => ({ flame: ms < 8000, page: true }));
  assert.ok(typeof flamed === "number" && flamed >= 8000 + FINISH_PAGE_MS, String(flamed));
  // A rating has the place.
  assert.equal(
    run((ms) => ({ page: true, otherDialog: ms > 1000 })),
    "stopped",
  );
  // The flame stays as long as the learner likes: the pop-up keeps waiting.
  assert.equal(
    run(() => ({ flame: true })),
    "waiting",
  );
});

test("opening by itself: on the pages one looks around in, never inside a lesson", () => {
  for (const path of [
    "/learn",
    "/learn/",
    "/learn/stories",
    "/learn/passages",
    "/learn/passages/series",
    "/learn/library/novels",
    "/learn/library/some-book",
    "/learn/word-lists",
    "/learn/word-lists/core",
    "/learn/word-lists/travel",
    "/learn/word-lists/travel/words",
    "/learn/words/saved",
  ])
    assert.equal(isLookingAround(path), true, path);
  for (const path of [
    "/learn/normal/normal-4",
    "/learn/story/story-9",
    "/learn/passages/the-red-book",
    "/learn/library/some-book/read",
    "/learn/video/abc",
    "/learn/rules/past-simple",
    "/learn/session",
    "/learn/recall",
    "/learn/word-drop",
    "/learn/german-letters",
    "/learn/today/words",
    "/learn/word-lists/travel/learn",
    "/learn/word-lists/travel/stop/2",
    "/learn/word-lists/word/w1",
    "/learn/word-lists/review",
    "/learn/words/set/3",
    "/learn/words/review",
    "/learn/cards/review",
    "/learn/saved/review",
    "/upgrade",
    "/",
  ])
    assert.equal(isLookingAround(path), false, path);
});

test("a word round says its topic's count; a mixed round or nothing learned has none", () => {
  const round = { title: "السفر", done: 10, total: 40, mixed: false };
  assert.deepEqual(wordsFinished(round), {
    kind: "words",
    result: { title: "السفر", saved: 10, total: 40 },
  });
  assert.deepEqual(wordsFinished({ ...round, done: 44 }), {
    kind: "words",
    result: { title: "السفر", saved: 40, total: 40 },
  });
  assert.deepEqual(wordsFinished({ ...round, mixed: true }), { kind: "words", result: null });
  assert.deepEqual(wordsFinished({ ...round, done: 0 }), { kind: "words", result: null });
});

test("the pop-up's Arabic counts words, sentences and days as Arabic does", () => {
  const s = subscribePopupV2Strings("ar");
  const saved = (n: number) => s.savedWords({ title: "السفر", saved: n, total: 40 });
  assert.equal(saved(10), "حفظت 10 كلمات من مجموعة السفر");
  assert.equal(saved(2), "حفظت كلمتين من مجموعة السفر");
  assert.equal(saved(25), "حفظت 25 كلمة من مجموعة السفر");
  assert.equal(s.wordsLeft(30), "باقي 30 كلمة وتكمل المجموعة");
  assert.equal(s.wroteSentences(127, 6), "كتبت 127 جملة في 6 أيام");
  assert.equal(s.wroteSentences(105, 12), "كتبت 105 جمل في 12 يومًا");
  assert.equal(s.wroteSentences(30, null), "كتبت 30 جملة");
});

test("the redesigned pop-up opens in Egypt too, never while the sale runs; the first one never does", () => {
  assert.equal(subscribeReminderOpen(true, "eg", false, true), true);
  assert.equal(subscribeReminderOpen(true, "iq", false, true), true);
  assert.equal(subscribeReminderOpen(true, "eg", true, true), false);
  assert.equal(subscribeReminderOpen(false, "eg", false, true), false);
  assert.equal(subscribeReminderOpen(true, "eg", false), false);
});

test("the library's figures leave German out, and the words road out where it is closed", () => {
  const row = (id: string, is_free = false) => ({ id, is_free });
  const totals = buildLibraryTotals({
    lessons: [
      { ...row("normal-1", true), mode: "normal" },
      { ...row("story-2"), mode: "stories" },
      { ...row("de-story-1"), mode: "stories" },
    ],
    words: [row("travel"), row("food", true), row("core-01-1", true), row("de-food", true)],
    texts: [row("zero-goals", true), row("de-zero-goals")],
    episodeIds: [],
  });
  assert.deepEqual(libraryFor(totals, true), {
    lessons: { all: 2, free: 1 },
    words: { all: 3, free: 2 },
    texts: { all: 1, free: 1 },
  });
  assert.deepEqual(libraryFor(totals, false)!.words, { all: 2, free: 1 });
  assert.equal(libraryFor({ ...totals, texts: { all: 0, free: 0 } }, true), null);
});

test("the pop-up is in Spanish and Turkish too, in both steps, with the English placeholders", () => {
  // The reminder's `unlocks` is a list, so every value is compared as its JSON text.
  const texts = (strings: object) =>
    Object.fromEntries(
      Object.entries(strings)
        .filter(([, value]) => typeof value !== "function")
        .map(([key, value]) => [key, JSON.stringify(value)]),
    );
  const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
  for (const [name, strings] of Object.entries({
    popup: subscribePopupV2Strings,
    reminder: subscribeReminderStrings,
    upgrade: upgradeModalStrings,
  })) {
    const english = texts(strings(null));
    for (const language of ["es", "tr"] as const) {
      const translated = texts(strings(language));
      for (const [key, text] of Object.entries(english)) {
        const where = `${name}.${key} (${language})`;
        assert.deepEqual(holes(translated[key]!), holes(text), where);
        // The pound's code is the same word in all three.
        if (key !== "egpUnit") assert.notEqual(translated[key], text, `${where} is still English`);
      }
    }
  }
});

test("the pop-up's first line in Turkish and Spanish", () => {
  const travel = { title: "Seyahat", saved: 10, total: 40 };
  const tr = subscribePopupV2Strings("tr");
  assert.equal(tr.savedWords(travel), "Seyahat: 10 kelime öğrendin");
  assert.equal(tr.wordsLeft(30), "Konuyu bitirmene 30 kelime kaldı");
  assert.equal(tr.topicDone("Seyahat"), "Seyahat konusunu bitirdin");
  assert.equal(tr.wroteSentences(127, 6), "6 günde 127 cümle yazdın");
  assert.equal(tr.wroteSentences(30, null), "30 cümle yazdın");
  assert.equal(tr.cta.replace("{plan}", "6 ay"), "6 aylık abone ol");
  const es = subscribePopupV2Strings("es");
  assert.equal(es.savedWords({ ...travel, title: "Viajes" }), "Ya sabes 10 palabras de Viajes");
  assert.equal(es.wordsLeft(1), "Falta 1 palabra para terminar el tema");
});

test("a topic without a translation keeps its Arabic name for Arabic readers only", () => {
  const arabicOnly = { title: "Body", supportTitle: "الجسم" };
  assert.equal(topicName(arabicOnly, "ar"), "الجسم");
  assert.equal(topicName(arabicOnly, "tr"), "Body");
  assert.equal(topicName(arabicOnly, "es"), "Body");
  assert.equal(topicName({ title: "Kitchen", supportTitle: "Mutfak" }, "tr"), "Mutfak");
  assert.equal(topicName({ title: "Kitchen" }, null), "Kitchen");
});
