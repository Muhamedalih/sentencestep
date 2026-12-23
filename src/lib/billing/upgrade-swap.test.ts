import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import {
  enterSwapSheet,
  subscribeUpgrade,
  swapSheetOpen,
  upgradeClosed,
  upgradeLoading,
  upgradeOpened,
  upgradePhase,
} from "./upgrade-swap";

beforeEach(() => upgradeClosed());

test("a press, the pop-up drawn, the pop-up closed: a sheet hears each step once", () => {
  const seen: string[] = [];
  const stop = subscribeUpgrade(() => seen.push(upgradePhase()));
  upgradeLoading(() => undefined);
  upgradeOpened();
  upgradeOpened();
  upgradeClosed();
  stop();
  upgradeLoading(() => undefined);
  assert.deepEqual(seen, ["loading", "open", "idle"]);
});

test("closing the sheet while the pop-up is still being read cancels it", () => {
  let cancelled = 0;
  const leave = enterSwapSheet();
  assert.equal(swapSheetOpen(), true);
  upgradeLoading(() => (cancelled += 1));
  leave();
  leave();
  assert.equal(cancelled, 1);
  assert.equal(swapSheetOpen(), false);
});

test("the sheet leaving for the drawn pop-up does not close it", () => {
  let cancelled = 0;
  const leave = enterSwapSheet();
  upgradeLoading(() => (cancelled += 1));
  upgradeOpened();
  leave();
  assert.equal(cancelled, 0);
  assert.equal(upgradePhase(), "open");
});
