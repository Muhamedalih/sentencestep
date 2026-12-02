// Run with `npm run test:billing`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { PLANS } from "./plans";
import { formatUsd, formatUsdExact, formatUsdPerDay, quotePrice, tierForCountry } from "./pricing";

const TIER_A_COUNTRIES = ["iq", "eg", "dz", "tn", "ma", "sd", "jo", "sy", "lb", "ps", "ye"];

test("tierForCountry: every listed country gets Tier A", () => {
  for (const country of TIER_A_COUNTRIES) {
    assert.equal(tierForCountry(country), "A", country);
  }
});

test("tierForCountry: everywhere else, and an unknown country, gets Tier B", () => {
  for (const country of ["us", "gb", "sa", "ae", "tr", "es", "de", "ly", "kw"]) {
    assert.equal(tierForCountry(country), "B", country);
  }
  assert.equal(tierForCountry(null), "B");
});

test("tierForCountry: only normalized lowercase codes match, so unexpected input falls back to Tier B", () => {
  assert.equal(tierForCountry("IQ"), "B");
  assert.equal(tierForCountry(""), "B");
  assert.equal(tierForCountry("iraq"), "B");
});

test("quotePrice: the one-month plan is $2 (Tier A) = 3040 IQD at the fixed 1520 rate", () => {
  const quote = quotePrice("A", "IQD", "1m");
  assert.deepEqual(quote, {
    tier: "A",
    planId: "1m",
    usdCents: 200,
    currency: "IQD",
    fxRatePerUsd: 1520,
    amount: 3040,
    premiumDays: 30,
  });
});

test("quotePrice: the one-month plan is $3 (Tier B) = 4560 IQD at the fixed 1520 rate", () => {
  const quote = quotePrice("B", "IQD", "1m");
  assert.equal(quote.amount, 4560);
  assert.equal(quote.fxRatePerUsd, 1520);
  assert.equal(quote.usdCents, 300);
});

test("quotePrice: every plan in every tier has its agreed price and days", () => {
  const expected = {
    A: { "1m": [200, 30], "3m": [400, 90], "6m": [700, 180] },
    B: { "1m": [300, 30], "3m": [600, 90], "6m": [1000, 180] },
  } as const;
  for (const tier of ["A", "B"] as const) {
    for (const plan of PLANS) {
      const quote = quotePrice(tier, "IQD", plan.id);
      assert.deepEqual(
        [quote.usdCents, quote.premiumDays],
        expected[tier][plan.id],
        `${tier} ${plan.id}`,
      );
    }
  }
});

test("quotePrice: every plan clears Wayl's 1000 IQD minimum with whole-number amounts", () => {
  for (const tier of ["A", "B"] as const) {
    for (const plan of PLANS) {
      const { amount } = quotePrice(tier, "IQD", plan.id);
      assert.ok(Number.isInteger(amount), `${tier} ${plan.id}`);
      assert.ok(amount >= 1000, `${tier} ${plan.id}`);
    }
  }
});

test("quotePrice: refuses a currency that has no fixed rate configured", () => {
  assert.throws(() => quotePrice("A", "EUR", "1m"), /No fixed exchange rate/);
  assert.throws(() => quotePrice("A", "constructor", "1m"), /No fixed exchange rate/);
});

test("formatUsd: whole dollars have no decimals", () => {
  assert.equal(formatUsd(200), "$2");
  assert.equal(formatUsd(300), "$3");
});

test("formatUsd: fractional dollars keep two decimals", () => {
  assert.equal(formatUsd(250), "$2.50");
});

test("formatUsdPerDay: spreads the price over the days, to the nearest cent", () => {
  assert.equal(formatUsdPerDay(200, 30), "$0.07");
  assert.equal(formatUsdPerDay(300, 30), "$0.10");
});

test("formatUsdExact: always two decimals so plans line up", () => {
  assert.equal(formatUsdExact(200), "$2.00");
  assert.equal(formatUsdExact(133), "$1.33");
});

test("quotePrice: bonus days lengthen the access and never change the price", () => {
  const plain = quotePrice("A", "IQD", "3m");
  const withBonus = quotePrice("A", "IQD", "3m", 7);

  assert.equal(withBonus.premiumDays, 97);
  assert.equal(plain.premiumDays, 90);
  assert.equal(withBonus.usdCents, plain.usdCents);
  assert.equal(withBonus.amount, plain.amount);
});

test("quotePrice: bonus days must be a whole, non-negative number of days", () => {
  for (const bad of [-1, 1.5, Number.NaN]) {
    assert.throws(() => quotePrice("A", "IQD", "1m", bad), /whole number of days/);
  }
});

test("quotePrice: USDT is one for one with the dollar price, always a whole number of coins", () => {
  const quote = quotePrice("B", "USDT", "3m");
  assert.deepEqual(quote, {
    tier: "B",
    planId: "3m",
    usdCents: 600,
    currency: "USDT",
    fxRatePerUsd: 1,
    amount: 6,
    premiumDays: 90,
  });
  for (const plan of PLANS) {
    for (const tier of ["A", "B"] as const) {
      const priced = quotePrice(tier, "USDT", plan.id);
      assert.equal(Number.isInteger(priced.amount), true, plan.id + " " + tier);
      assert.equal(priced.amount * 100, priced.usdCents);
    }
  }
});

test("Black Friday: half price in dinars, whole USDT rounded down, and the 1-month plan is never on sale", async () => {
  const { blackFridayCoversPlan, blackFridayPercent, discountedUsdCents } =
    await import("./black-friday");
  const { buildPlanViews } = await import("./plan-views");

  assert.equal(quotePrice("A", "IQD", "3m", 0, { discountPercent: 50 }).usdCents, 200);
  assert.equal(quotePrice("A", "IQD", "6m", 0, { discountPercent: 50 }).amount, 5320);
  assert.equal(quotePrice("B", "IQD", "6m", 0, { discountPercent: 50 }).usdCents, 500);
  // Binance Pay is charged in whole coins: $3.50 becomes 3 USDT, never more than half.
  const usdt = quotePrice("A", "USDT", "6m", 0, { discountPercent: 50 });
  assert.deepEqual([usdt.usdCents, usdt.amount], [300, 3]);
  assert.equal(quotePrice("B", "USDT", "3m", 0, { discountPercent: 50 }).amount, 3);
  assert.equal(
    quotePrice("A", "EGP", "6m", 0, { discountPercent: 50, ratePerUsd: 54 }).amount,
    189,
  );
  // Every sale price still clears Wayl's minimum and is a whole amount.
  for (const tier of ["A", "B"] as const) {
    for (const plan of ["3m", "6m"] as const) {
      const { amount } = quotePrice(tier, "IQD", plan, 0, { discountPercent: 50 });
      assert.ok(Number.isInteger(amount) && amount >= 1000, `${tier} ${plan}`);
    }
  }

  assert.equal(blackFridayCoversPlan("1m"), false);
  assert.equal(blackFridayCoversPlan("3m"), true);
  assert.equal(discountedUsdCents(700, 0), 700);
  assert.equal(blackFridayPercent(false, new Date("2026-11-29T12:00:00Z")), 0);
  assert.equal(blackFridayPercent(true, new Date("2026-11-29T12:00:00Z")), 50);
  assert.equal(blackFridayPercent(true, new Date("2026-12-01T21:00:00Z")), 0);
  assert.equal(blackFridayPercent(true, new Date("2026-12-01T21:05:00Z"), 10 * 60 * 1000), 50);
  assert.equal(blackFridayPercent(true, new Date("2026-11-27T23:59:00Z")), 0);

  const views = buildPlanViews("A", 0, { discountPercent: 50 });
  const byId = Object.fromEntries(views.map((view) => [view.id, view]));
  assert.equal(byId["1m"]!.price, "$2");
  assert.equal(byId["1m"]!.was, null);
  assert.equal(byId["3m"]!.price, "$2");
  assert.equal(byId["3m"]!.was?.price, "$4");
  assert.equal(byId["6m"]!.price, "$3.50");
  assert.equal(byId["6m"]!.usdt, "3");
  assert.equal(byId["6m"]!.was?.usdt, "7");
  assert.equal(byId["6m"]!.perMonth, "$0.58");
  assert.ok(buildPlanViews("A").every((view) => view.was === null));
});

test("Black Friday: every country is on the standard list during the sale ($3 / $5 for 3 / 6 months)", async () => {
  const { tierDuringSale } = await import("./black-friday");
  assert.equal(tierDuringSale(true, tierForCountry("iq")), "B");
  assert.equal(tierDuringSale(true, tierForCountry("eg")), "B");
  assert.equal(tierDuringSale(false, tierForCountry("iq")), "A");
  const three = quotePrice(tierDuringSale(true, "A"), "IQD", "3m", 0, { discountPercent: 50 });
  const six = quotePrice(tierDuringSale(true, "A"), "USDT", "6m", 0, { discountPercent: 50 });
  assert.deepEqual([three.usdCents, three.amount], [300, 4560]);
  assert.deepEqual([six.usdCents, six.amount], [500, 5]);
});

test("Black Friday readout: counts each step, credits a payment after the press, leaves staff out", async () => {
  const { summarizeBlackFriday } = await import("../black-friday/readout");
  const readout = summarizeBlackFriday({
    shown: [
      { userId: "a", at: "2026-11-29T10:00:00Z", country: "iq" },
      { userId: "a", at: "2026-11-29T12:00:00Z" },
      { userId: "b", at: "2026-11-29T10:00:00Z", country: "eg" },
      { userId: null, at: "2026-11-29T10:00:00Z" },
      { userId: "admin", at: "2026-11-29T10:00:00Z" },
    ],
    pressed: [
      { userId: "a", at: "2026-11-29T10:01:00Z", plan: "6m" },
      { userId: "b", at: "2026-11-29T10:01:00Z", plan: "3m" },
      { userId: null, at: "2026-11-29T10:02:00Z", plan: "6m" },
    ],
    payPressed: [{ userId: "a", at: "2026-11-29T10:02:00Z", plan: "6m", method: "card" }],
    orders: [
      { userId: "a", at: "2026-11-29T10:02:01Z", status: "fulfilled", priceUsdCents: 500 },
      // Before b's press: not credited to the pop-up.
      { userId: "b", at: "2026-11-28T10:00:00Z", status: "fulfilled", priceUsdCents: 300 },
    ],
    staffIds: new Set(["admin"]),
  });
  assert.deepEqual(readout.shown, { total: 4, members: 2, guests: 1 });
  assert.deepEqual(readout.pressed, { total: 3, members: 2, guests: 1 });
  assert.deepEqual(readout.payPressed, { total: 1, members: 1, guests: 0 });
  assert.equal(readout.paidPeople, 1);
  assert.equal(readout.paidCents, 500);
  assert.equal(readout.staffRows, 1);
  const a = readout.people.find((person) => person.userId === "a")!;
  assert.deepEqual([a.outcome, a.plan, a.method, a.country], ["paid", "6m", "card", "iq"]);
  assert.equal(readout.people.find((person) => person.userId === "b")!.outcome, "pressed");
});

test("Subscribe reminder: open with its permission, never in Egypt or while Black Friday runs, at normal prices", async () => {
  const { subscribeReminderOpen } = await import("./subscribe-reminder");
  const { buildPlanViews } = await import("./plan-views");
  assert.equal(subscribeReminderOpen(true, "iq", false), true);
  assert.equal(subscribeReminderOpen(true, null, false), true);
  assert.equal(subscribeReminderOpen(false, "iq", false), false);
  assert.equal(subscribeReminderOpen(true, "eg", false), false);
  assert.equal(subscribeReminderOpen(true, "iq", true), false);
  // What the pop-up shows: three plans in order, nothing struck through, the 6-month plan's day price.
  const plans = buildPlanViews("B", 0);
  assert.deepEqual(
    plans.map((plan) => [plan.id, plan.price, plan.was, plan.savingsPercent]),
    [
      ["1m", "$3", null, null],
      ["3m", "$6", null, 33],
      ["6m", "$10", null, 44],
    ],
  );
  assert.equal(plans.find((plan) => plan.id === "6m")!.perDay, "$0.06");
});
