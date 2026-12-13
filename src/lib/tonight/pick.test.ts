import assert from "node:assert/strict";
import { test } from "node:test";

import {
  cadenceAllows,
  inSendSlot,
  openUrl,
  pickTonight,
  safeInternalPath,
  sendHour,
  type TonightFacts,
} from "@/lib/tonight/pick";

const episode2 = {
  passageId: "a-letter-from-nora",
  number: 2,
  seriesTitle: "الكتاب الأحمر",
  question: "من كتب لسارة قبل عشرين عاماً؟",
  free: false,
  teaser: { before: "Your", after: "wrote it." },
};

function facts(over: Partial<TonightFacts> = {}): TonightFacts {
  return {
    language: "ar",
    today: "2026-12-13",
    lastActiveDay: "2026-12-12",
    ownReminderToday: false,
    sent: [],
    premium: true,
    next: episode2,
    guess: "جدتها",
    mistakeWord: "granddaughter",
    shortSentence: "It was raining again.",
    ...over,
  };
}

test("nothing on a day the learner studied, or when their own reminder is due", () => {
  assert.equal(pickTonight(facts({ lastActiveDay: "2026-12-13" })), null);
  assert.equal(pickTonight(facts({ ownReminderToday: true })), null);
});

test("the guess comes first, then the episode's line, opening the episode", () => {
  const first = pickTonight(facts());
  assert.equal(first?.kind, "guess");
  assert.equal(first?.title, "تخمينك: «جدتها»");
  assert.equal(first?.path, "/learn/passages/a-letter-from-nora");
  const noGuess = pickTonight(facts({ guess: null }));
  assert.equal(noGuess?.kind, "line");
  assert.match(noGuess?.body ?? "", /“Your ___ wrote it\.”/);
});

test("a locked episode for a free learner names the question, never a price or a plan", () => {
  const message = pickTonight(facts({ premium: false }));
  assert.equal(message?.kind, "locked");
  assert.doesNotMatch(`${message?.title} ${message?.body}`, /اشتراك|سعر|\$|premium/i);
});

test("a free episode is open to everyone", () => {
  const message = pickTonight(facts({ premium: false, next: { ...episode2, free: true } }));
  assert.equal(message?.kind, "guess");
});

test("without a series: the word, then the short sentence", () => {
  assert.equal(pickTonight(facts({ next: null }))?.kind, "word");
  const short = pickTonight(facts({ next: null, mistakeWord: null }));
  assert.equal(short?.kind, "short");
  assert.match(short?.body ?? "", /4 كلمات فقط/);
  assert.equal(pickTonight(facts({ next: null, mistakeWord: null, shortSentence: null })), null);
});

test("never the same kind two evenings running when another is there", () => {
  const message = pickTonight(facts({ sent: [{ day: "2026-12-12", kind: "guess" }] }));
  assert.equal(message?.kind, "line");
  const only = pickTonight(
    facts({ next: null, mistakeWord: null, sent: [{ day: "2026-12-12", kind: "short" }] }),
  );
  assert.equal(only?.kind, "short");
});

test("after 14 days away the single «من حيث توقفت», then the usual ones", () => {
  const back = pickTonight(facts({ lastActiveDay: "2026-11-29" }));
  assert.equal(back?.kind, "back");
  assert.equal(back?.title, "من حيث توقفت");
  const after = pickTonight(
    facts({ lastActiveDay: "2026-11-29", sent: [{ day: "2026-12-11", kind: "back" }] }),
  );
  assert.equal(after?.kind, "guess");
});

test("fewer messages to a learner who does not come", () => {
  const day = (d: number) => ({
    day: `2026-12-${String(d).padStart(2, "0")}`,
    kind: "word" as const,
  });
  assert.equal(cadenceAllows([day(12)], "2026-12-13"), true);
  assert.equal(cadenceAllows([day(13)], "2026-12-13"), false);
  assert.equal(cadenceAllows([day(10), day(11), day(12)], "2026-12-13"), false);
  assert.equal(cadenceAllows([day(10), day(11), day(12)], "2026-12-14"), true);
  const seven = [1, 2, 3, 4, 5, 6, 7].map(day);
  assert.equal(cadenceAllows(seven, "2026-12-13"), false);
  assert.equal(cadenceAllows(seven, "2026-12-14"), true);
});

test("the hour stays out of the night and starts at twenty past", () => {
  assert.equal(sendHour(null), 20);
  assert.equal(sendHour(23), 22);
  assert.equal(sendHour(6), 8);
  assert.equal(inSendSlot({ hour: 20, minute: 19 }, 20), false);
  assert.equal(inSendSlot({ hour: 20, minute: 20 }, 20), true);
  assert.equal(inSendSlot({ hour: 21, minute: 30 }, 20), false);
});

test("the tap address counts the kind and only ever leads inside the site", () => {
  assert.equal(openUrl("word", "/learn/session"), "/api/push/open?k=word&to=%2Flearn%2Fsession");
  assert.equal(
    safeInternalPath("/learn/passages/a-letter-from-nora"),
    "/learn/passages/a-letter-from-nora",
  );
  assert.equal(safeInternalPath("//evil.example"), null);
  assert.equal(safeInternalPath("https://evil.example"), null);
  assert.equal(safeInternalPath("/\\evil.example"), null);
  assert.equal(safeInternalPath(null), null);
});

test("every language has its words", () => {
  for (const language of ["ar", "en", "es", "tr"] as const) {
    for (const over of [
      {},
      { guess: null },
      { premium: false },
      { next: null },
      { next: null, mistakeWord: null },
    ]) {
      const message = pickTonight(facts({ language, ...over }));
      assert.ok(message && message.title.length > 0 && message.body.length > 0);
      assert.doesNotMatch(`${message.title}${message.body}`, /undefined|NaN/);
    }
  }
});

test("the hidden word sits between single spaces, and before punctuation with none", () => {
  const spaced = pickTonight(
    facts({
      guess: null,
      next: { ...episode2, teaser: { before: "Mr. ", after: " studied the pen" } },
    }),
  );
  assert.match(spaced?.body ?? "", /^“Mr\. ___ studied the pen”/);
  const stop = pickTonight(
    facts({ guess: null, next: { ...episode2, teaser: { before: "Look, a", after: "." } } }),
  );
  assert.match(stop?.body ?? "", /^“Look, a ___\.”/);
});
