// Run with `npm run test:email`.

import { test } from "node:test";
import assert from "node:assert/strict";

import { buildPaymentReportMessage, paymentReportPagePath } from "@/lib/billing/payment-report";
import type { PaymentReportCategory } from "@/lib/billing/payment-report";
import type { NudgeLanguage } from "./copy";
import { GIFT_COPY } from "./gift-copy";
import { NOT_RECEIVED_COPY, paymentNotReceivedEmail } from "./not-received-copy";
import {
  isUnpaidOrder,
  notReceivedVerdict,
  orderOfReport,
  reportClaim,
} from "./not-received-select";

const report = (path: string, category: PaymentReportCategory) => ({
  user_id: "u1",
  created_at: "2026-12-25T12:00:00+00:00",
  page_path: paymentReportPagePath(path),
  message: buildPaymentReportMessage({
    category,
    note: "help",
    access: { isPremium: false, plan: "free", status: "active", expiresAt: null },
    orders: [],
  }),
});

const order = (reference: string, provider: string, createdAt: string, status = "pending") => ({
  id: reference,
  user_id: "u1",
  reference_id: reference,
  provider,
  status,
  failure_reason: null,
  created_at: createdAt,
});

test("the email: own language first, the number, the order in the WhatsApp text, an escaped name", () => {
  for (const language of ["ar", "es", "tr", "en"] as NudgeLanguage[]) {
    for (const method of ["vodafone", "binance"] as const) {
      const email = paymentNotReceivedEmail({
        origin: "https://sentencestep.com",
        displayName: "<b>Sara</b>",
        language,
        method,
        amount: 107,
        reference: "ss-ref-1",
        gift: method === "vodafone",
      });
      assert.equal(email.text.includes(GIFT_COPY[language].giftTitle), method === "vodafone");
      assert.equal(email.html.includes("🎁"), method === "vodafone");
      assert.ok(email.html.includes('<span dir="ltr">+964 770 822 8706</span>'));
      assert.ok(email.text.includes("\n\u200e+964 770 822 8706\n"));
      assert.ok(email.html.includes("https://wa.me/9647708228706?text="));
      assert.ok(email.html.includes("ss-ref-1"));
      assert.ok(email.text.includes("107"));
      assert.equal(email.html.includes("<b>Sara"), false);
      assert.ok(email.text.startsWith(NOT_RECEIVED_COPY[language].greeting("<b>Sara</b>")));
      assert.equal(email.text.split(NOT_RECEIVED_COPY.en.meaning).length - 1, 1);
    }
  }
});

test("reportClaim: only a report that says the money was sent, from a Vodafone or Binance page", () => {
  assert.deepEqual(reportClaim(report("/billing/egypt/r1", "paid_not_active")), {
    method: "vodafone",
    reference: "r1",
  });
  assert.deepEqual(reportClaim(report("/billing/binance/r2", "binance_no_note")), {
    method: "binance",
    reference: "r2",
  });
  assert.deepEqual(reportClaim(report("/upgrade?method=binance", "paid_not_active")), {
    method: "binance",
    reference: null,
  });
  assert.equal(reportClaim(report("/billing/binance/r2", "binance_cant_send")), null);
  assert.equal(reportClaim(report("/billing/egypt/r1", "wrong_price")), null);
  assert.equal(reportClaim(report("/billing/return", "paid_not_active")), null);
  const ordinary = { ...report("/", "paid_not_active"), page_path: "/billing/binance/r2" };
  assert.equal(reportClaim(ordinary), null);
});

test("orderOfReport: the order it names, else the newest before it, and never a paid one", () => {
  const orders = [
    order("old", "binance_pay", "2026-12-25T09:00:00Z"),
    order("new", "binance_pay", "2026-12-25T11:00:00Z"),
    order("later", "binance_pay", "2026-12-25T13:00:00Z"),
    order("egypt", "vodafone_cash", "2026-12-25T11:30:00Z"),
  ];
  const upgrade = report("/upgrade?method=binance", "paid_not_active");
  assert.equal(orderOfReport(orders, upgrade)?.id, "new");
  assert.equal(orderOfReport(orders, report("/billing/binance/old", "paid_not_active"))?.id, "old");
  assert.equal(orderOfReport(orders, { ...upgrade, user_id: "u2" }), null);
  const paid = [orders[0]!, { ...orders[1]!, status: "fulfilled" }];
  assert.equal(orderOfReport(paid, upgrade), null);
});

test("isUnpaidOrder: a cancelled order counts only when the owner closed it", () => {
  assert.equal(isUnpaidOrder({ status: "expired", failure_reason: null }), true);
  assert.equal(isUnpaidOrder({ status: "cancelled", failure_reason: null }), false);
  assert.equal(isUnpaidOrder({ status: "cancelled", failure_reason: "closed_by_admin" }), true);
  assert.equal(isUnpaidOrder({ status: "needs_review", failure_reason: null }), false);
});

test("notReceivedVerdict: whoever paid, by any way, is never told the money did not come", () => {
  const person = {
    orderCreatedAt: "2026-12-25T10:00:00Z",
    paidAt: [],
    premium: false,
    needsReview: false,
    isAdmin: false,
    alreadySent: false,
  };
  assert.equal(notReceivedVerdict(person), "send");
  assert.equal(notReceivedVerdict({ ...person, paidAt: ["2026-12-25T10:20:00Z"] }), "paid");
  assert.equal(notReceivedVerdict({ ...person, paidAt: [null] }), "paid");
  assert.equal(notReceivedVerdict({ ...person, paidAt: ["2026-10-01T10:00:00Z"] }), "send");
  assert.equal(notReceivedVerdict({ ...person, premium: true }), "premium");
  assert.equal(notReceivedVerdict({ ...person, needsReview: true }), "review");
  assert.equal(notReceivedVerdict({ ...person, isAdmin: true }), "admin");
  assert.equal(notReceivedVerdict({ ...person, alreadySent: true }), "handled");
});
