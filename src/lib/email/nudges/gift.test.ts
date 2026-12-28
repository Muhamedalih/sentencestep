// Run with `npm run test:email`.

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  CHECKOUT_GIFT_DAYS,
  giftDaysOwed,
  isCheckoutGiftOpen,
  planOfDays,
} from "@/lib/billing/checkout-gift";
import type { NudgeLanguage } from "./copy";
import { GIFT_COPY, checkoutGiftEmail } from "./gift-copy";
import { giftVerdict, giftWindow } from "./gift-select";

const ORIGIN = "https://sentencestep.com";
const LANGUAGES: NudgeLanguage[] = ["ar", "es", "tr", "en"];

test("checkoutGiftEmail: own language first, the English once, the number, and an escaped name", () => {
  for (const language of LANGUAGES) {
    const email = checkoutGiftEmail({ origin: ORIGIN, displayName: "<b>Sara</b>", language });
    assert.ok(email.html.includes('<span dir="ltr">+964 770 822 8706</span>'), language);
    assert.ok(email.text.includes("\n\u200e+964 770 822 8706\n"), language);
    assert.ok(email.html.includes("https://wa.me/9647708228706?text="), language);
    assert.equal(email.html.includes("<b>Sara"), false, language);
    assert.equal(email.text.split(GIFT_COPY.en.close).length - 1, 1, language);
    assert.ok(email.text.startsWith(GIFT_COPY[language].greeting("<b>Sara</b>")), language);
    assert.ok(email.html.includes(`${ORIGIN}/learn/settings`), language);
  }
});

test("the days the email promises are the days the checkout gives", () => {
  for (const language of LANGUAGES) {
    assert.deepEqual(
      GIFT_COPY[language].gifts.map(([, days]) => Number.parseInt(days, 10)),
      [CHECKOUT_GIFT_DAYS["1m"], CHECKOUT_GIFT_DAYS["3m"], CHECKOUT_GIFT_DAYS["6m"]],
    );
  }
});

const person = {
  unpaidAt: "2026-12-22T10:00:00Z",
  paidAt: [],
  premium: false,
  needsReview: false,
  claimedPaid: false,
  isAdmin: false,
  optedOut: false,
  alreadyGifted: false,
};

test("giftVerdict: anyone who paid, before or after the unpaid try, is never written to", () => {
  assert.equal(giftVerdict(person), "send");
  assert.equal(giftVerdict({ ...person, paidAt: ["2026-12-22T10:05:00Z"] }), "paid");
  assert.equal(giftVerdict({ ...person, paidAt: ["2026-12-20T10:00:00Z"] }), "paid");
  assert.equal(giftVerdict({ ...person, paidAt: [null] }), "paid");
  // An old subscription that ran out is not this payment.
  assert.equal(giftVerdict({ ...person, paidAt: ["2026-10-01T10:00:00Z"] }), "send");
  assert.equal(giftVerdict({ ...person, premium: true }), "premium");
  assert.equal(giftVerdict({ ...person, needsReview: true }), "review");
  assert.equal(giftVerdict({ ...person, claimedPaid: true }), "claimed");
  assert.equal(giftVerdict({ ...person, isAdmin: true }), "admin");
  assert.equal(giftVerdict({ ...person, optedOut: true }), "optedOut");
  assert.equal(giftVerdict({ ...person, alreadyGifted: true }), "handled");
});

test("giftWindow: a week or three hours back, never the last ten minutes", () => {
  const now = new Date("2026-12-24T18:00:00Z");
  assert.equal(giftWindow("week", now).from, "2026-12-17T18:00:00.000Z");
  assert.equal(giftWindow("soon", now).from, "2026-12-24T15:00:00.000Z");
  assert.equal(giftWindow("soon", now).to, "2026-12-24T17:50:00.000Z");
});

test("the gift is good for one purchase, and an older order gets it once paid", () => {
  const giftAt = "2026-12-24T18:00:00Z";
  assert.equal(isCheckoutGiftOpen(null, []), false);
  assert.equal(isCheckoutGiftOpen(giftAt, ["2026-10-01T00:00:00Z"]), true);
  assert.equal(isCheckoutGiftOpen(giftAt, ["2026-12-25T00:00:00Z"]), false);
  const older = { orderCreatedAt: "2026-12-24T17:45:00Z", giftAt, otherFulfilledAt: [] };
  assert.equal(giftDaysOwed({ ...older, premiumDays: 210 }), 30);
  assert.equal(giftDaysOwed({ ...older, premiumDays: 105 }), 15);
  assert.equal(giftDaysOwed({ ...older, premiumDays: 37 }), 7);
  assert.equal(giftDaysOwed({ ...older, premiumDays: 37, giftAt: null }), 0);
  // Opened after the promise: its own days already carry the gift.
  assert.equal(
    giftDaysOwed({ ...older, orderCreatedAt: "2026-12-24T19:00:00Z", premiumDays: 44 }),
    0,
  );
  assert.equal(
    giftDaysOwed({ ...older, premiumDays: 37, otherFulfilledAt: ["2026-12-24T20:00:00Z"] }),
    0,
  );
  assert.equal(planOfDays(150), "3m");
});
