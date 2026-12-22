import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";

import { SUPPORT_LOCALES } from "@/lib/i18n/locales";
import { TARGET_LANGUAGES } from "@/lib/learn-language";
import { TIERS } from "@/lib/level-test/engine";
import { reportOf, startRun } from "@/lib/level-test/run";
import { PASSAGE_SERIES } from "@/lib/passages/series";

import { STORY_SCENES } from "./art";
import { ACCOUNTS_BEFORE, VISITORS_BEFORE } from "./baseline";
import { FIRST_STORIES, FIVE_WORDS, OBJECTS, OBJECT_WORDS, lettersFor } from "./content";
import { GERMAN_SENTENCES, GERMAN_SHELVES, GERMAN_STORIES } from "./german";
import {
  accountRows,
  addDays,
  baghdadDay,
  countedUntil,
  dayStart,
  median,
  verdictOf,
  visitorRows,
  type NewAccount,
} from "./report";
import {
  claimSentences,
  readSentences,
  reminderChoices,
  takeReminder,
  writeReminder,
  writeSentences,
} from "./saved";
import {
  SENTENCE_BANK,
  afterSentence,
  levelOf,
  nextSentence,
  sentenceOf,
  startChances,
  type SentenceAnswer,
} from "./sentences";

function storage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => void map.set(key, value),
    removeItem: (key: string) => void map.delete(key),
  };
}

const VISITS = [
  { learn: "en", stories: FIRST_STORIES, bank: SENTENCE_BANK },
  { learn: "de", stories: GERMAN_STORIES, bank: GERMAN_SENTENCES },
] as const;
const file = (name: string) =>
  assert.equal(readdirSync("public/first-visit").includes(name), true, name);

test("every sentence, word and story of the visit has its recording and picture", () => {
  for (const { learn, stories, bank } of VISITS) {
    const clips = [
      ...FIVE_WORDS[learn].map((one) => one.clip),
      ...OBJECTS.map((name) => OBJECT_WORDS[learn][name].clip),
      ...Object.values(bank).flatMap((step) => step.map((one) => one.clip)),
      ...TIERS.flatMap((tier) => stories[tier].lines.map((line) => line.clip)),
    ];
    for (const clip of clips) file(`${clip}.mp3`);
  }
  file("key.wav");
  for (const tier of TIERS) {
    const { picture } = FIRST_STORIES[tier];
    assert.equal(
      PASSAGE_SERIES.some((one) => one.id === picture),
      true,
      picture,
    );
    assert.equal(Boolean(STORY_SCENES[picture]), true, picture);
    file(GERMAN_STORIES[tier].picture);
    const shelf = GERMAN_SHELVES[tier];
    if ("covers" in shelf) for (const [cover] of shelf.covers) file(cover);
  }
  for (const id of [...SUPPORT_LOCALES, ...TARGET_LANGUAGES]) file(`flag-${id}.svg`);
});

test("the word to write is in the second sentence once, and its keys can write it", () => {
  for (const { stories } of VISITS)
    for (const tier of TIERS) {
      const { word, lines } = stories[tier];
      assert.equal(lines[1].en.split(new RegExp(`\\b${word}\\b`)).length, 2, word);
      // The keys are plain letters: no capital, no ä ö ü ß.
      assert.equal(/^[a-z]+$/.test(word), true, word);
      for (const from of [0, 1]) {
        const keys = lettersFor(word, from, 2);
        assert.equal(new Set(keys).size, keys.length);
        for (const letter of word.slice(from)) assert.equal(keys.includes(letter), true);
      }
    }
});

test("each step has three different sentences, each with three different meanings", () => {
  for (const { bank } of VISITS)
    for (const step of Object.values(bank)) {
      assert.equal(new Set(step.map((one) => one.clip)).size, 3);
      for (const { right, wrong } of step) assert.equal(new Set([right, ...wrong]).size, 3, right);
    }
});

test("three sentences move the level up or down from the one chosen", () => {
  const sit = (claim: 2 | 3 | 5, right: boolean) => {
    let chances = startChances(claim);
    const asked: SentenceAnswer[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < 3; i += 1) {
      const k = nextSentence(chances, asked);
      seen.add(sentenceOf(k, asked).clip);
      chances = afterSentence(chances, k, right);
      asked.push({ k, out: right ? "right" : "idk" });
    }
    assert.equal(seen.size, 3);
    return levelOf(chances);
  };
  assert.equal(sit(3, true) > 3, true);
  assert.equal(sit(3, false) < 3, true);
  assert.equal(sit(5, false) < 5, true);
  assert.equal(sit(2, true) > 2, true);
});

test("the words test starts from what the first visit learned", () => {
  const start = (out: "right" | "idk") =>
    reportOf(
      startRun(3, false, { claim: 3, answers: ([2, 3, 4] as const).map((k) => ({ k, out })) }),
    ).words.mid;
  const plain = reportOf(startRun(3, false)).words.mid;
  assert.equal(start("right") > plain, true);
  assert.equal(start("idk") < plain, true);
});

test("the guest's answers go to the account once, and spoiled ones are never read", () => {
  const box = storage();
  const saved = {
    claim: 3 as const,
    answers: [{ k: 2 as const, out: "right" as const }],
    at: 1000,
  };
  writeSentences(box, null, saved);
  claimSentences(box, "u1", 2000);
  assert.deepEqual(readSentences(box, "u1", 2000), saved);
  assert.equal(readSentences(box, null, 2000), null);
  assert.equal(readSentences(box, "u2", 2000), null);
  assert.equal(readSentences(box, "u1", 1000 + 31 * 86_400_000), null);
  box.setItem("ss.firstVisit.v1:u1", '{"claim":3,"answers":[{"k":9,"out":"right"}],"at":1000}');
  assert.equal(readSentences(box, "u1", 2000), null);
});

test("tomorrow's reminder: this hour or 8 in the evening, never at night, taken once", () => {
  const at = (hour: number, minute = 5) => new Date(2026, 11, 22, hour, minute);
  const [now, evening] = reminderChoices(at(16));
  assert.equal(now.label, "4:05 م");
  assert.equal(now.at.getDate(), 23);
  assert.equal(evening.label, "8:00 م");
  assert.equal(reminderChoices(at(23))[0].label, "1:00 م");
  // After midnight «tomorrow» is the day that has begun: within the 40 hours a reminder may wait.
  assert.equal(reminderChoices(at(1))[1].at.getDate(), 22);
  for (let hour = 0; hour < 24; hour += 1)
    for (const { at: when } of reminderChoices(at(hour))) {
      const ahead = (when.getTime() - at(hour).getTime()) / 3_600_000;
      assert.equal(ahead >= 1 && ahead <= 40, true, `${hour}: ${ahead}`);
    }
  const box = storage();
  const wanted = { remindAt: now.at.toISOString(), lessonId: "onboarding-beginner" };
  writeReminder(box, wanted);
  assert.deepEqual(takeReminder(box, at(17).getTime()), wanted);
  assert.equal(takeReminder(box, at(17).getTime()), null);
  writeReminder(box, wanted);
  assert.equal(takeReminder(box, now.at.getTime()), null);
});

test("days are Baghdad's, and only whole ones are counted", () => {
  assert.equal(baghdadDay(Date.parse("2026-12-22T21:30:00Z")), "2026-12-23");
  assert.equal(dayStart("2026-12-23"), Date.parse("2026-12-22T21:00:00Z"));
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  const since = Date.parse("2026-12-22T12:00:00Z");
  assert.equal(countedUntil(since, Date.parse("2026-12-22T20:00:00Z")), null);
  assert.equal(countedUntil(since, Date.parse("2026-12-23T08:00:00Z")), dayStart("2026-12-23"));
  assert.equal(countedUntil(since, Date.parse("2027-03-01T08:00:00Z")), dayStart("2027-01-05"));
});

test("a difference is called one only when it is larger than chance", () => {
  assert.equal(verdictOf({ n: 300, of: 1000 }, { n: 40, of: 100 }), "waiting");
  assert.equal(verdictOf({ n: 300, of: 1000 }, { n: 310, of: 1000 }), "same");
  assert.equal(verdictOf({ n: 300, of: 1000 }, { n: 400, of: 1000 }), "up");
  assert.equal(verdictOf({ n: 300, of: 1000 }, { n: 200, of: 1000 }), "down");
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([]), null);
});

test("the days before add up, and an account waits until its time is over", () => {
  assert.equal(VISITORS_BEFORE.length, 14);
  assert.equal(ACCOUNTS_BEFORE.length, 18);
  const rows = visitorRows({ first: 1000, level: 600, wrote: 500, save: 450, accounts: 300 });
  assert.deepEqual(rows[0]!.after, { n: 600, of: 1000 });
  assert.equal(rows[0]!.before.of, 10891);
  const now = Date.parse("2026-12-26T09:00:00Z");
  const account = (created: string, days: string[] = []): NewAccount => ({
    createdAt: Date.parse(created),
    learned: true,
    word: false,
    days: new Set(days),
    paid: false,
  });
  const by = Object.fromEntries(
    accountRows(
      [
        account("2026-12-22T15:00:00Z", ["2026-12-22", "2026-12-24"]),
        account("2026-12-24T15:00:00Z", ["2026-12-25"]),
        account("2026-12-26T08:00:00Z"),
      ],
      now,
    ).map((row) => [row.id, row.after]),
  );
  assert.deepEqual(by.learned, { n: 2, of: 2 });
  assert.deepEqual(by.next, { n: 1, of: 2 });
  assert.deepEqual(by.three, { n: 1, of: 1 });
  assert.deepEqual(by.paid, { n: 0, of: 0 });
});
