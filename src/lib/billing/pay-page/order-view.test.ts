import assert from "node:assert/strict";
import { giftChipText, orderDaysSplit, walletGiftDays } from "@/lib/billing/wallet-gift";
import { test } from "node:test";

import {
  formatUsd,
  groupEgyptNumber,
  isAndroidUserAgent,
  maskEmail,
  orderPageQrUrl,
  premiumEndIfPaidNow,
  shortOrderNumber,
  signInPathForOrder,
  vodafoneDialHref,
  vodafoneTransferCode,
} from "./order-view";
import { binancePageStrings, egyptPageStrings, fill, paySummaryStrings } from "./strings";
import { safeNextPath } from "@/lib/supabase/safe-redirect";

test("maskEmail keeps the first letter and the domain", () => {
  assert.equal(maskEmail("mohammed@gmail.com"), "m•••@gmail.com");
  assert.equal(maskEmail("a@b.co"), "a•••@b.co");
  assert.equal(maskEmail(null), null);
  assert.equal(maskEmail("@nothing.com"), null);
  assert.equal(maskEmail("no-at-sign"), null);
});

test("formatUsd drops zero cents", () => {
  assert.equal(formatUsd(700), "7");
  assert.equal(formatUsd(350), "3.5");
  assert.equal(formatUsd(1199), "11.99");
});

test("shortOrderNumber: the last six characters, upper case", () => {
  assert.equal(shortOrderNumber("ss_9c41e0f2a7b84d6e9f1a2b3c4d4f2a9c"), "#4F2A9C");
});

test("premiumEndIfPaidNow adds the days to a running Premium, otherwise to now", () => {
  const now = new Date("2026-12-17T10:00:00Z");
  assert.equal(premiumEndIfPaidNow(null, 195, now), "2027-06-30T10:00:00.000Z");
  assert.equal(premiumEndIfPaidNow("2027-01-01T00:00:00Z", 30, now), "2027-01-31T00:00:00.000Z");
  assert.equal(premiumEndIfPaidNow("2026-12-01T00:00:00Z", 30, now), "2027-01-16T10:00:00.000Z");
});

test("Vodafone Cash: the transfer code and its dial link", () => {
  assert.equal(vodafoneTransferCode("010 1234 5678", 379), "*9*7*01012345678*379#");
  assert.equal(vodafoneDialHref("01012345678", 379), "tel:*9*7*01012345678*379%23");
  assert.equal(groupEgyptNumber("01012345678"), "010 1234 5678");
  assert.equal(groupEgyptNumber("+201012345678"), "+201012345678");
});

test("only an Android browser gets the dial button", () => {
  assert.equal(
    isAndroidUserAgent(
      "Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 Chrome/131 Mobile",
    ),
    true,
  );
  assert.equal(
    isAndroidUserAgent(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15",
    ),
    false,
  );
  assert.equal(isAndroidUserAgent(null), false);
});

test("the QR address and the way back after signing in", () => {
  const reference = "ss_9c41e0f2a7b84d6e9f1a2b3c4d5e6f70";
  assert.equal(
    orderPageQrUrl("https://sentencestep.com/", "binance", reference),
    `https://sentencestep.com/billing/binance/${reference}?qr=1`,
  );
  const path = signInPathForOrder("egypt", reference, true);
  const next = new URL(path, "https://x.invalid").searchParams.get("next");
  assert.equal(next, `/billing/egypt/${reference}?qr=1`);
  assert.equal(safeNextPath(next), next, "the login page follows it");
  assert.equal(signInPathForOrder("binance", reference, false), "/login?next=/upgrade");
  assert.equal(signInPathForOrder("binance", "../evil", true), "/login?next=/upgrade");
});

test("every language has every line, and the placeholders are filled", () => {
  for (const locale of ["ar", "es", "tr", null] as const) {
    for (const strings of [
      paySummaryStrings(locale),
      binancePageStrings(locale),
      egyptPageStrings(locale),
    ]) {
      for (const [key, value] of Object.entries(strings))
        assert.ok(typeof value === "string" && value.trim() !== "", `${locale}: ${key}`);
    }
  }
  assert.equal(fill(paySummaryStrings("ar").productFull, { days: 195 }), "Premium لمدة 195 يوماً");
  assert.equal(fill("{a} {b}", { a: 1 }), "1 {b}");
});

test("the simpler page's words: none empty, and the placeholders each one needs", async () => {
  const { ALL_SIMPLE_PAY_STRINGS } = await import("./simple-strings");
  for (const x of ALL_SIMPLE_PAY_STRINGS) {
    for (const [key, value] of Object.entries(x)) {
      for (const line of [value].flat()) assert.ok(String(line).trim().length > 0, key);
    }
    assert.ok(x.title.includes("{amount}") && x.title.includes("{unit}"));
    assert.ok(x.binanceSub.includes("{path}") && x.binanceSub.includes("{days}"));
    assert.ok(x.egyptAlt.includes("{code}") && x.dialHint.includes("{wallet}"));
    assert.ok(x.binanceAmount.includes("{amount}") && x.fromPhone.includes("{phone}"));
  }
});

test("wallet gift: 7 days on one month, 15 on three and six, only for the two wallets and only when open", () => {
  assert.equal(walletGiftDays(true, "egypt", "1m"), 7);
  assert.equal(walletGiftDays(true, "binance", "3m"), 15);
  assert.equal(walletGiftDays(true, "binance", "6m"), 15);
  assert.equal(walletGiftDays(true, "card", "6m"), 0);
  assert.equal(walletGiftDays(false, "egypt", "6m"), 0);
});

test("wallet gift: an order's plan days and extra days come from its price snapshot", () => {
  assert.deepEqual(orderDaysSplit({ pricing_tier: "A", price_usd_cents: 700, premium_days: 195 }), {
    planDays: 180,
    extraDays: 15,
  });
  assert.deepEqual(orderDaysSplit({ pricing_tier: "B", price_usd_cents: 300, premium_days: 30 }), {
    planDays: 30,
    extraDays: 0,
  });
  // A sale price matches no plan: the page then shows the order's days as one number.
  assert.equal(
    orderDaysSplit({ pricing_tier: "B", price_usd_cents: 500, premium_days: 180 }),
    null,
  );
});

test("wallet gift: the chip reads naturally in Arabic for 7 and 15 days", () => {
  assert.equal(giftChipText("ar", 7), "\u2066+7\u2069 أيام هدية");
  assert.equal(giftChipText("ar", 15), "\u2066+15\u2069 يوماً هدية");
  assert.equal(giftChipText("en", 15), "+15 days free");
});
