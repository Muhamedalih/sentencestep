import assert from "node:assert/strict";
import test from "node:test";

import { openedCardLately, planOfOrder } from "./card-way-out";

test("planOfOrder: the plan comes from the order's own price", () => {
  assert.equal(planOfOrder({ pricing_tier: "A", price_usd_cents: 700 }), "6m");
  assert.equal(planOfOrder({ pricing_tier: "A", price_usd_cents: 200 }), "1m");
  assert.equal(planOfOrder({ pricing_tier: "B", price_usd_cents: 600 }), "3m");
  // A sale price matches no plan: the card is then not offered rather than offered wrongly.
  assert.equal(planOfOrder({ pricing_tier: "A", price_usd_cents: 350 }), null);
});

test("openedCardLately: only a card order of the last 24 hours counts", () => {
  const now = new Date("2026-12-30T12:00:00Z");
  const at = (provider: string, created_at: string) => ({ provider, created_at });
  assert.ok(openedCardLately([at("wayl", "2026-12-29T13:00:00Z")], now));
  assert.ok(!openedCardLately([at("wayl", "2026-12-29T11:00:00Z")], now));
  assert.ok(
    !openedCardLately(
      [at("binance_pay", "2026-12-30T11:59:00Z"), at("vodafone_cash", "2026-12-30T11:00:00Z")],
      now,
    ),
  );
  assert.ok(!openedCardLately([], now));
});
