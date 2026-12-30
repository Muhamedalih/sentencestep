import assert from "node:assert/strict";
import test from "node:test";

import { binanceClarityStrings } from "./clarity-strings";
import { binanceNeedText } from "./need";
import { stopReasonLinks, verifyStopToken } from "./stop-reason-link";
import { handleStopReason } from "./stop-reason-service";
import type { StopAnswer, StopReasonDeps } from "./stop-reason-service";
import {
  MAX_ANSWERS_PER_ORDER,
  STOP_REASONS,
  STOP_REASON_ADMIN_TEXT,
  isStopReason,
  latestReasonByOrder,
} from "./stop-reasons";

const LOCALES = ["ar", "en", "es", "tr"] as const;
const SECRET = "a-test-secret";
const REF = "ss_0123456789abcdef0123456789abcdef";

const count = (text: string, char: string) => text.split(char).length - 1;

test("every language has every answer, and isolates its Latin runs in pairs", () => {
  for (const locale of LOCALES) {
    const s = binanceClarityStrings(locale);
    const all = [
      ...Object.values(s.answers),
      ...Object.values(s).filter((v) => typeof v === "string"),
    ];
    assert.equal(new Set(Object.values(s.answers)).size, STOP_REASONS.length, locale);
    for (const text of all as string[]) {
      assert.ok(text.length > 1, locale);
      assert.equal(count(text, "\u2066"), count(text, "\u2069"), `${locale}: ${text}`);
    }
    assert.ok(s.cardLine.includes("{price}") && s.cardLine.includes("{days}"), locale);
    assert.match(binanceNeedText(locale === "en" ? null : locale, "7"), /7 USDT/);
  }
  for (const reason of STOP_REASONS) assert.ok(STOP_REASON_ADMIN_TEXT[reason].length > 3);
});

test("the approved Arabic words", () => {
  assert.equal(
    binanceNeedText("ar", "7"),
    "تحتاج حساب باينانس فيه \u20667 USDT\u2069، وتحوّل بنفسك من تطبيقه.",
  );
  const s = binanceClarityStrings("ar");
  assert.equal(s.askTitle, "ما الذي أوقفك؟");
  assert.equal(s.cardButton, "ادفع بالبطاقة");
});

test("latestReasonByOrder: the newest answer of each order wins, and rows that are not answers are skipped", () => {
  const map = latestReasonByOrder([
    { event_properties: { orderId: "a", reason: "no_usdt" }, created_at: "2026-12-30T10:05:00Z" },
    {
      event_properties: { orderId: "a", reason: "no_account" },
      created_at: "2026-12-30T10:00:00Z",
    },
    {
      event_properties: { orderId: "b", reason: "just_looking" },
      created_at: "2026-12-30T09:00:00Z",
    },
    {
      event_properties: { orderId: "c", reason: "something else" },
      created_at: "2026-12-30T09:00:00Z",
    },
    { event_properties: null, created_at: "2026-12-30T09:00:00Z" },
  ]);
  assert.deepEqual([...map].sort(), [
    ["a", "no_usdt"],
    ["b", "just_looking"],
  ]);
});

test("the email links are signed for their own order only", () => {
  const link = stopReasonLinks("https://sentencestep.com", REF, "ar", SECRET)!;
  const url = new URL(link("no_usdt"));
  assert.equal(url.pathname, "/payment-question");
  assert.equal(url.searchParams.get("o"), REF);
  assert.ok(isStopReason(url.searchParams.get("r")));
  const token = url.searchParams.get("t");
  assert.ok(verifyStopToken(REF, token, SECRET));
  assert.ok(!verifyStopToken(`${REF}0`, token, SECRET));
  assert.ok(!verifyStopToken(REF, token, "another-secret"));
  assert.ok(!verifyStopToken(REF, token, undefined));
  assert.ok(!verifyStopToken(REF, "", SECRET));
  assert.ok(!verifyStopToken([REF], token, SECRET));
  assert.equal(stopReasonLinks("https://sentencestep.com", REF, "ar", undefined), null);
});

function deps(over: Partial<StopReasonDeps> = {}) {
  const saved: StopAnswer[] = [];
  const lookups: (string | null)[] = [];
  const value: StopReasonDeps = {
    getUser: async () => ({ id: "learner" }),
    findOrder: async (reference, userId) => {
      lookups.push(userId);
      return reference === REF && (userId === null || userId === "learner")
        ? { id: "order", userId: "learner" }
        : null;
    },
    verifyToken: (_reference, token) => token === "good",
    countAnswers: async () => 0,
    saveAnswer: async (answer) => void saved.push(answer),
    ...over,
  };
  return { value, saved, lookups };
}

test("an answer on the page is saved for the learner's own order", async () => {
  const d = deps();
  assert.equal(await handleStopReason(d.value, { reference: REF, reason: "no_usdt" }), 204);
  assert.deepEqual(d.saved, [
    { orderId: "order", userId: "learner", reason: "no_usdt", via: "page" },
  ]);
  assert.deepEqual(d.lookups, ["learner"]);
});

test("an answer from the email needs its signature, not a session", async () => {
  const d = deps({ getUser: async () => null });
  const body = { reference: REF, reason: "no_account" };
  assert.equal(await handleStopReason(d.value, { ...body, token: "good" }), 204);
  assert.equal(d.saved[0]?.via, "email");
  assert.equal(await handleStopReason(d.value, { ...body, token: "bad" }), 401);
  assert.equal(await handleStopReason(d.value, { ...body, token: 5 }), 401);
  assert.equal(await handleStopReason(d.value, body), 401);
  assert.equal(d.saved.length, 1);
});

test("what is not an answer, or not theirs, or one too many, is never saved", async () => {
  const d = deps();
  assert.equal(await handleStopReason(d.value, null), 400);
  assert.equal(await handleStopReason(d.value, { reference: REF, reason: "because" }), 400);
  assert.equal(await handleStopReason(d.value, { reference: "", reason: "no_usdt" }), 400);
  assert.equal(await handleStopReason(d.value, { reference: "ss_other", reason: "no_usdt" }), 404);
  const stranger = deps({ getUser: async () => ({ id: "stranger" }) });
  assert.equal(await handleStopReason(stranger.value, { reference: REF, reason: "no_usdt" }), 404);
  const full = deps({ countAnswers: async () => MAX_ANSWERS_PER_ORDER });
  assert.equal(await handleStopReason(full.value, { reference: REF, reason: "no_usdt" }), 429);
  assert.equal(d.saved.length + stranger.saved.length + full.saved.length, 0);
});
