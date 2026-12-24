// Run with `npm run test:admin`.
import { test } from "node:test";
import assert from "node:assert/strict";

import { SKIP_REASON_TEXT as BINANCE_REASONS } from "@/lib/billing/binance/matching";
import { SKIP_REASON_TEXT as VODAFONE_REASONS } from "@/lib/billing/egypt-wallet/matching";

import { agoAr, answerAr, dateAr, daysAr, durationAr } from "./arabic";

const NOW = Date.parse("2026-12-24T12:00:00Z");
const before = (minutes: number) => new Date(NOW - minutes * 60_000).toISOString();

test("counted days follow Arabic grammar", () => {
  assert.equal(daysAr(1), "يوم واحد");
  assert.equal(daysAr(2), "يومان");
  assert.equal(daysAr(7), "7 أيام");
  assert.equal(daysAr(30), "30 يومًا");
  assert.equal(daysAr(100), "100 يوم");
});

test("how long ago, from now to a date", () => {
  assert.equal(agoAr(before(0), NOW), "الآن");
  assert.equal(agoAr(before(14), NOW), "قبل 14 دقيقة");
  assert.equal(agoAr(before(60), NOW), "قبل ساعة");
  assert.equal(agoAr(before(120), NOW), "قبل ساعتين");
  assert.equal(agoAr(before(60 * 48), NOW), "قبل يومين");
  assert.equal(agoAr(before(60 * 24 * 90), NOW), dateAr(before(60 * 24 * 90)));
});

test("durations", () => {
  assert.equal(durationAr(45), "45 ثانية");
  assert.equal(durationAr(180), "3 دقائق");
  assert.equal(durationAr(3900), "1:05 ساعة");
});

test("every reason a transfer waits is said in Arabic", () => {
  for (const reason of [...Object.values(BINANCE_REASONS), ...Object.values(VODAFONE_REASONS)]) {
    assert.notEqual(answerAr(reason), reason, reason);
  }
});

test("answers that carry an email, a date or a number keep them", () => {
  assert.equal(
    answerAr("a@b.co has Premium until 5 Jan 2027 (+30 days, added to their current Premium)."),
    `أُعطي a@b.co بريميوم حتى ${dateAr("2027-01-05T12:00:00Z")} (+30 يومًا).`,
  );
  assert.equal(answerAr("a@b.co is back on the free plan."), "a@b.co رجع إلى المجاني.");
  assert.equal(answerAr("Reply sent to a@b.co."), "أُرسل الرد إلى a@b.co.");
});

test("a sentence it does not know is shown as it is, never hidden", () => {
  assert.equal(answerAr("Provider said 422"), "Provider said 422");
});
