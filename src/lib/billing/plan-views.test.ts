// Run with `npm run test:billing`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { buildPlanViews, cheapestPerMonth } from "./plan-views";
import { quotePrice } from "./pricing";

test("buildPlanViews: Tier A shows $2, $4 and $7 with their per-month and saving figures", () => {
  assert.deepEqual(buildPlanViews("A"), [
    {
      id: "1m",
      days: 30,
      bonusDays: 0,
      price: "$2",
      usdt: "2",
      egp: "108",
      perMonth: "$2.00",
      perDay: "$0.07",
      savingsPercent: null,
      badge: null,
      preselected: false,
      was: null,
    },
    {
      id: "3m",
      days: 90,
      bonusDays: 0,
      price: "$4",
      usdt: "4",
      egp: "216",
      perMonth: "$1.33",
      perDay: "$0.04",
      savingsPercent: 33,
      badge: "recommended",
      preselected: true,
      was: null,
    },
    {
      id: "6m",
      days: 180,
      bonusDays: 0,
      price: "$7",
      usdt: "7",
      egp: "378",
      perMonth: "$1.17",
      perDay: "$0.04",
      savingsPercent: 42,
      badge: "best-value",
      preselected: false,
      was: null,
    },
  ]);
});

test("buildPlanViews: Tier B shows $3, $6 and $10", () => {
  const views = buildPlanViews("B");
  assert.deepEqual(
    views.map((view) => [view.price, view.perMonth, view.savingsPercent]),
    [
      ["$3", "$3.00", null],
      ["$6", "$2.00", 33],
      ["$10", "$1.67", 44],
    ],
  );
});

test("buildPlanViews: exactly one plan is pre-selected and it carries the recommended badge", () => {
  for (const tier of ["A", "B"] as const) {
    const selected = buildPlanViews(tier).filter((view) => view.preselected);
    assert.equal(selected.length, 1);
    assert.equal(selected[0]!.badge, "recommended");
  }
});

test("buildPlanViews: shows dollars only", () => {
  for (const tier of ["A", "B"] as const) {
    for (const view of buildPlanViews(tier)) {
      for (const text of [view.price, view.perMonth, view.perDay]) {
        assert.match(text, /^\$\d+(\.\d{2})?$/);
      }
    }
  }
});

test("buildPlanViews: the USDT amount is the dollar price as a plain number, one USDT for each dollar", () => {
  for (const tier of ["A", "B"] as const) {
    for (const view of buildPlanViews(tier)) {
      assert.match(view.usdt, /^\d+$/);
      assert.equal(view.price, `$${view.usdt}`);
    }
  }
});

test("cheapestPerMonth: the longest plan's monthly price in each tier", () => {
  assert.equal(cheapestPerMonth("A"), "$1.17");
  assert.equal(cheapestPerMonth("B"), "$1.67");
});

test("buildPlanViews: an offer with different days per plan puts each plan's own days on its card", () => {
  const views = buildPlanViews("A", { "1m": 7, "3m": 10, "6m": 15 });
  assert.deepEqual(
    views.map((view) => [view.id, view.days, view.bonusDays]),
    [
      ["1m", 37, 7],
      ["3m", 100, 10],
      ["6m", 195, 15],
    ],
  );
  // Prices and comparison figures are the plain ones.
  const plain = buildPlanViews("A");
  assert.deepEqual(
    views.map((view) => [view.price, view.perMonth, view.savingsPercent]),
    plain.map((view) => [view.price, view.perMonth, view.savingsPercent]),
  );
});

test("buildPlanViews: a launch offer adds its days to every plan and changes no price, saving or per-month figure", () => {
  const plain = buildPlanViews("A");
  const offer = buildPlanViews("A", 7);

  assert.deepEqual(
    offer.map((view) => [view.days, view.bonusDays]),
    [
      [37, 7],
      [97, 7],
      [187, 7],
    ],
  );
  assert.deepEqual(
    offer.map((view) => [view.price, view.perMonth, view.savingsPercent]),
    plain.map((view) => [view.price, view.perMonth, view.savingsPercent]),
  );
  // Spread over the extra days, so the per-day figure can only get smaller.
  assert.equal(offer[1]!.perDay, "$0.04");
});

test("buildPlanViews: the dinar figure is there only for a buyer whose card button leads to Nass", () => {
  for (const view of [...buildPlanViews("A"), ...buildPlanViews("B", 7, { cardInDinars: false })]) {
    assert.ok(!("dinars" in view), view.id);
  }
  assert.deepEqual(
    buildPlanViews("A", 0, { cardInDinars: true }).map((view) => [view.price, view.dinars]),
    [
      ["$2", "IQD 3,040"],
      ["$4", "IQD 6,080"],
      ["$7", "IQD 10,640"],
    ],
  );
});

test("buildPlanViews: the dinar figure is the amount the checkout charges, in a sale and with bonus days too", () => {
  for (const tier of ["A", "B"] as const) {
    for (const view of buildPlanViews(tier, 7, { cardInDinars: true, discountPercent: 50 })) {
      const discountPercent = view.was ? 50 : 0;
      const { amount } = quotePrice(tier, "IQD", view.id, 7, { discountPercent });
      assert.equal(Number(view.dinars?.replace(/\D/g, "")), amount, `${tier} ${view.id}`);
    }
  }
});
