import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";

import {
  clarityPageOpened,
  clarityPayDone,
  clarityPayError,
  clarityPayStarted,
  clarityRating,
  sendToClarity,
} from "./clarity";

const calls: string[][] = [];
const globals = globalThis as unknown as Record<string, unknown>;

beforeEach(() => {
  calls.length = 0;
  const store = new Map<string, string>();
  globals.window = { clarity: (...args: string[]) => calls.push(args) };
  globals.sessionStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  };
});

const events = () => calls.map((call) => call[1]);

test("only a rating of 1 or 2 is marked", () => {
  for (const rating of [0, 1, 2, 3, 4, 5]) clarityRating(rating);
  assert.deepEqual(events(), ["rating_low", "rating_low"]);
});

test("a payment left behind is told once, and its own pages do not count as leaving", () => {
  clarityPayStarted();
  clarityPageOpened("/billing/binance/abc");
  clarityPageOpened("/upgrade");
  clarityPageOpened("/learn");
  assert.deepEqual(events(), ["pay_started", "pay_left"]);
});

test("a finished payment is told once and never as left", () => {
  clarityPayStarted();
  clarityPayDone();
  clarityPayDone();
  clarityPageOpened("/learn");
  assert.deepEqual(events(), ["pay_started", "pay_done"]);
});

test("a checkout error ends the payment", () => {
  clarityPayStarted();
  clarityPayError();
  clarityPageOpened("/learn");
  assert.deepEqual(events(), ["pay_started", "pay_error"]);
});

test("pages opened with no payment under way say nothing", () => {
  clarityPageOpened("/learn");
  clarityPayDone();
  assert.deepEqual(events(), []);
});

test("a missing, broken or storage-less Clarity never throws", () => {
  globals.window = {};
  sendToClarity("event", "x");
  globals.window = {
    clarity: () => {
      throw new Error("blocked");
    },
  };
  globals.sessionStorage = undefined;
  clarityPayStarted();
  clarityPageOpened("/learn");
});
