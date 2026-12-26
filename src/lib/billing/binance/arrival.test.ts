// Run with `npm run test:billing`. Fakes only: no database, no network.

import { test } from "node:test";
import assert from "node:assert/strict";

import type { PaymentAlert } from "@/lib/billing/payments/fulfillment";

import { plainAmount, transferArrivalAlert } from "./arrival";
import type { TransferArrival } from "./arrival";
import { handleIngest, INGEST_PATH } from "./ingest";
import type { RelayDeps } from "./ingest";
import { RELAY_SIGNATURE_HEADER, RELAY_TIMESTAMP_HEADER, signRelayRequest } from "./relay-auth";
import { InMemoryBinancePayStore, makeTransfer, MINUTE, NOW } from "./test-support";

const SECRET = "0123456789abcdef0123456789abcdef0123456789abcdef";

function setup() {
  const store = new InMemoryBinancePayStore();
  const alerts: PaymentAlert[] = [];
  const announced: TransferArrival[][] = [];
  const deps: RelayDeps = {
    secret: SECRET,
    store,
    providerEnv: "test",
    now: () => NOW,
    fulfill: async () => ({ outcome: "fulfilled", premiumUntil: null }),
    report: (alert) => void alerts.push(alert),
    announce: async (arrivals) => void announced.push(arrivals),
  };
  return { store, alerts, announced, deps };
}

const record = (overrides: Record<string, unknown> = {}) => ({
  orderType: "C2C",
  transactionId: "P_A1B2C3D4",
  transactionTime: NOW - 2 * MINUTE,
  amount: "6.00000000",
  currency: "USDT",
  note: "SS-7K3Q2",
  payerInfo: { name: "Sara A.", binanceId: "987654321" },
  ...overrides,
});

function ingest(deps: RelayDeps, records: unknown[]) {
  const body = JSON.stringify({ records });
  const headers = new Map([
    [RELAY_TIMESTAMP_HEADER, String(NOW)],
    [RELAY_SIGNATURE_HEADER, signRelayRequest(SECRET, NOW, "POST", INGEST_PATH, body)],
  ]);
  return handleIngest(deps, { body, headers: { get: (name) => headers.get(name) ?? null } });
}

test("a transfer that activates its order is announced once, however often the relay re-reads it", async () => {
  const { store, announced, alerts, deps } = setup();
  store.addOrder();
  await ingest(deps, [record()]);
  await ingest(deps, [record()]);
  assert.equal(announced.length, 1);
  assert.equal(announced[0]![0]!.state, "activated");
  assert.equal(announced[0]![0]!.orderCode, "SS-7K3Q2");
  assert.equal(alerts.length, 0);
});

test("an unmatched transfer is one message with the reason in it, not an arrival and an alert", async () => {
  const { store, announced, alerts, deps } = setup();
  store.addOrder();
  await ingest(deps, [record({ amount: "5.00000000" })]);
  await ingest(deps, []);
  assert.equal(announced.length, 1);
  assert.equal(announced[0]![0]!.state, "unmatched");
  assert.match(announced[0]![0]!.reason ?? "", /lower than the order's price/);
  assert.equal(alerts.length, 0);
});

test("a transfer with no code and nobody waiting is announced too", async () => {
  const { announced, deps } = setup();
  await ingest(deps, [record({ note: "" })]);
  assert.equal(announced[0]![0]!.state, "unmatched");
});

test("money going out is not announced", async () => {
  const { announced, deps } = setup();
  await ingest(deps, [record({ amount: "-6.00000000" })]);
  assert.equal(announced.length, 0);
});

test("a transfer whose activation failed is still announced, as waiting", async () => {
  const { store, announced, deps } = setup();
  store.addOrder();
  store.failNext = "linkTransfer";
  await ingest(deps, [record()]);
  assert.equal(announced[0]![0]!.state, "waiting");
});

test("the message names the amount, the sender and the account, and escapes what strangers typed", () => {
  const arrival: TransferArrival = {
    transfer: makeTransfer({ payerName: "<b>Sara</b>", amount: "18.30000000" }),
    state: "activated",
    orderCode: "SS-7K3Q2",
    referenceId: "ss_ref1",
    reason: null,
  };
  const { email, push } = transferArrivalAlert(
    "https://example.com",
    [arrival],
    new Map([["ss_ref1", "learner@example.com"]]),
  );
  assert.match(push.title, /18\.3 USDT/);
  assert.match(push.body, /Sara/);
  assert.equal(push.url, "/admin/binance-pay");
  assert.match(email.text, /learner@example\.com/);
  assert.ok(!email.html.includes("<b>Sara</b>"));
});

test("plainAmount drops only the empty decimals", () => {
  assert.equal(plainAmount("6.00000000"), "6");
  assert.equal(plainAmount("10.00000000"), "10");
  assert.equal(plainAmount("0.10000000"), "0.1");
  assert.equal(plainAmount("100"), "100");
});
