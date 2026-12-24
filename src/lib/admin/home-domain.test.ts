// Run with `npm run test:admin`.
import { test } from "node:test";
import assert from "node:assert/strict";

import type { SubscriptionRow } from "@/lib/billing/domain";

import {
  CLAIM_WAIT_MS,
  countActivePayers,
  isUnansweredClaim,
  payMethodOf,
  summarizePaid,
} from "./home-domain";

const NOW = Date.parse("2026-12-24T12:00:00Z");
const HOUR = 60 * 60 * 1000;
const at = (hoursAgo: number) => new Date(NOW - hoursAgo * HOUR).toISOString();

const ORDERS = [
  { userId: "a", provider: "wayl", paidAt: at(2) },
  { userId: "a", provider: "vodafone_cash", paidAt: at(24 * 40) },
  { userId: "b", provider: "vodafone_cash", paidAt: at(24 * 3) },
  { userId: "c", provider: "binance_pay", paidAt: at(24 * 30) },
  { userId: "owner", provider: "wayl", paidAt: at(1) },
];

test("a person who paid twice is one subscriber but two payments", () => {
  const { subscribers, methods } = summarizePaid(ORDERS, new Set(["owner"]), NOW);
  assert.deepEqual(subscribers, { all: 3, last7d: 2, last24h: 1 });
  assert.deepEqual(methods.vodafone, { all: 2, last7d: 1, last24h: 0 });
  assert.deepEqual(methods.binance, { all: 1, last7d: 0, last24h: 0 });
  assert.deepEqual(methods.card, { all: 1, last7d: 1, last24h: 1 });
});

test("the owner's test accounts are counted nowhere", () => {
  assert.equal(summarizePaid(ORDERS, new Set(["owner"]), NOW).methods.card.all, 1);
  assert.equal(summarizePaid(ORDERS, new Set(), NOW).methods.card.all, 2);
});

test("every provider that is not a wallet is a card", () => {
  assert.equal(payMethodOf("vodafone_cash"), "vodafone");
  assert.equal(payMethodOf("binance_pay"), "binance");
  assert.equal(payMethodOf("wayl"), "card");
  assert.equal(payMethodOf("nass"), "card");
});

test("active counts those who paid and still have Premium, not gifts or ended ones", () => {
  const row = (end: string | null, status = "active"): SubscriptionRow =>
    ({
      plan: "premium",
      status,
      currentPeriodStart: at(24),
      currentPeriodEnd: end,
      cancelAtPeriodEnd: true,
      providerCustomerId: null,
      providerSubscriptionId: null,
    }) as SubscriptionRow;
  const active = countActivePayers(
    [
      { userId: "a", row: row(at(-48)) },
      { userId: "b", row: row(at(5)) },
      { userId: "gift", row: row(at(-48)) },
    ],
    new Set(["a", "b", "c"]),
    new Date(NOW),
  );
  assert.equal(active, 1);
});

test("a claim waits for the owner only after ten minutes without its transfer", () => {
  assert.equal(isUnansweredClaim(null, NOW), false);
  assert.equal(isUnansweredClaim(new Date(NOW - CLAIM_WAIT_MS + 1000).toISOString(), NOW), false);
  assert.equal(isUnansweredClaim(new Date(NOW - CLAIM_WAIT_MS).toISOString(), NOW), true);
});
