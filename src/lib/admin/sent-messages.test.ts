// Run with `npm run test:admin`.
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  countPay,
  ledgerDetail,
  MESSAGE_BOXES,
  messageBox,
  messageKind,
  payDetail,
  payMessages,
  type PayEvent,
  type PayOrder,
} from "./sent-messages";
import { messageTexts } from "./sent-messages-texts";

const order = (over: Partial<PayOrder>): PayOrder => ({
  user_id: "u1",
  reference_id: "r1",
  provider: "vodafone_cash",
  status: "expired",
  created_at: "2026-12-20T10:00:00Z",
  fulfilled_at: null,
  premium_days: 115,
  price_usd_cents: 400,
  charge_amount: 216,
  ...over,
});
const event = (over: Partial<PayEvent>): PayEvent => ({
  id: "e1",
  user_id: "u1",
  type: "CHECKOUT_GIFT",
  payload: {},
  email_status: "sent",
  created_at: "2026-12-20T10:12:00Z",
  ...over,
});
const nobody = new Set<string>();

test("an unfinished-payment email belongs to the way to pay of the newest order before it", () => {
  const orders = [
    order({ reference_id: "card", provider: "wayl", created_at: "2026-12-20T09:00:00Z" }),
    order({ reference_id: "wallet", created_at: "2026-12-20T10:00:00Z" }),
    order({ reference_id: "later", provider: "binance_pay", created_at: "2026-12-21T10:00:00Z" }),
  ];
  const [message] = payMessages(orders, [event({})], nobody);
  assert.equal(message?.method, "vodafone");
  assert.equal(message?.kind, "unpaid");
  assert.equal(message?.outcome, "unpaid");
  assert.equal(payDetail(message!), "رسالة الهدية · 216 جنيه");
});

test("whoever pays after the message is marked, by any way to pay, and counted once", () => {
  const orders = [
    order({}),
    order({
      reference_id: "r2",
      provider: "wayl",
      status: "fulfilled",
      created_at: "2026-12-20T11:00:00Z",
      fulfilled_at: "2026-12-20T11:05:00Z",
    }),
  ];
  const events = [
    event({}),
    event({ id: "e0", type: "CHECKOUT_ABANDONED", created_at: "2026-12-20T10:11:00Z" }),
  ];
  const messages = payMessages(orders, events, nobody);
  assert.deepEqual(countPay(messages, "vodafone", "unpaid", Date.parse("2026-12-21T00:00:00Z")), {
    all: 2,
    last7d: 2,
    people: 1,
    paidAfter: 1,
  });
  assert.equal(countPay(messages, "card", "paid", Date.parse("2026-12-29T00:00:00Z")).last7d, 0);
});

test("a payment made before the message is not a result of it", () => {
  const orders = [
    order({
      reference_id: "old",
      status: "fulfilled",
      created_at: "2026-10-20T10:00:00Z",
      fulfilled_at: "2026-10-20T10:05:00Z",
    }),
    order({}),
  ];
  const sent = payMessages(orders, [event({})], nobody).find((m) => m.kind === "unpaid");
  assert.equal(sent?.outcome, "unpaid");
});

test("'not received' goes by the order it names, and the promise inside it is not a second email", () => {
  const events = [
    event({ type: "PAYMENT_NOT_RECEIVED", payload: { reference: "r1" } }),
    event({ id: "e2", payload: { via: "not_received" } }),
  ];
  const orders = [
    order({}),
    order({ reference_id: "r9", provider: "wayl", created_at: "2026-12-20T10:05:00Z" }),
  ];
  const messages = payMessages(orders, events, nobody);
  assert.deepEqual(
    messages.map((m) => [m.method, m.kind]),
    [["vodafone", "claimed"]],
  );
});

test("every payment has one line: receipt sent, failed, or from before receipts were recorded", () => {
  const paid = (reference_id: string, fulfilled_at: string) =>
    order({ reference_id, status: "fulfilled", fulfilled_at });
  const orders = [
    paid("a", "2026-12-20T10:01:00Z"),
    paid("b", "2026-12-20T10:02:00Z"),
    paid("c", "2026-12-20T10:03:00Z"),
  ];
  const events = [
    event({ type: "PREMIUM_RECEIPT", payload: { reference: "b" }, email_status: "queued" }),
    event({ id: "e2", type: "PREMIUM_RECEIPT", payload: { reference: "c" } }),
  ];
  assert.deepEqual(
    payMessages(orders, events, nobody).map((m) => [m.order.reference_id, m.outcome]),
    [
      ["c", "receipt"],
      ["b", "receipt_failed"],
      ["a", "receipt_unknown"],
    ],
  );
});

test("what was held back or failed is not a sent message, and the test accounts are left out", () => {
  const held = [event({ email_status: "skipped" }), event({ id: "e2", email_status: "queued" })];
  assert.equal(payMessages([order({})], held, nobody).length, 0);
  assert.equal(payMessages([order({})], [event({})], new Set(["u1"])).length, 0);
});

test("the boxes: no name twice, no ledger type in two kinds, unknown addresses handled", () => {
  assert.equal(new Set(MESSAGE_BOXES.map((box) => box.id)).size, MESSAGE_BOXES.length);
  const types = MESSAGE_BOXES.flatMap((box) =>
    box.kinds.flatMap(({ source }) =>
      source.from === "ledger" ? source.types.map((t) => `${t}${source.stage ?? ""}`) : [],
    ),
  );
  assert.equal(new Set(types).size, types.length);
  assert.equal(messageBox("nope"), null);
  const box = messageBox("vodafone")!;
  assert.equal(messageKind(box, "nope").id, "paid");
  assert.equal(messageKind(box, "claimed").id, "claimed");
});

test("the text of every kind can be shown, without the English under it", () => {
  for (const box of MESSAGE_BOXES) {
    for (const kind of box.kinds) {
      for (const text of messageTexts(box, kind)) {
        assert.ok(text.title && text.body, `${box.id}/${kind.id}`);
        assert.doesNotMatch(text.body, /\n---\n|undefined|null/);
        assert.doesNotMatch(text.body, /%[0-9A-F]{2}/, "no coded text from behind a link");
      }
    }
  }
  const binance = messageBox("binance")!;
  assert.match(messageTexts(binance, messageKind(binance, "claimed"))[0]!.body, /USDT/);
});

test("a ledger row says what it was about", () => {
  assert.equal(ledgerDetail("INACTIVE_LEARNER", { daysInactive: 5 }), "أيام الغياب: 5");
  assert.equal(
    ledgerDetail("LEVEL_COMPLETED", { mode: "stories", level: 2 }),
    "أكمل المستوى 2 في القصص",
  );
  assert.equal(ledgerDetail("DAY_ONE_NUDGE", {}), null);
  assert.equal(ledgerDetail("STREAK_MILESTONE", null), null);
});
