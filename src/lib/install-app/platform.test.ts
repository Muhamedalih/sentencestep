import assert from "node:assert/strict";
import { test } from "node:test";

import {
  detectInstallPlatform,
  inviteDue,
  isInAppBrowserAgent,
  parseInviteMemory,
} from "./platform";

const IPHONE_SAFARI =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const IPHONE_CHROME =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1";
const IPHONE_FIREFOX =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/133.0 Mobile/15E148 Safari/605.1.15";
const IPAD_DESKTOP =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";
const ANDROID_CHROME =
  "Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const INSTAGRAM =
  "Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 Instagram 358.0.0.39.81 Android";
const LAPTOP =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

test("detectInstallPlatform: iPhone browsers", () => {
  assert.equal(detectInstallPlatform(IPHONE_SAFARI, 5, false), "ios-safari");
  assert.equal(detectInstallPlatform(IPHONE_CHROME, 5, false), "ios-chrome");
  assert.equal(detectInstallPlatform(IPHONE_FIREFOX, 5, false), "ios-other");
  assert.equal(detectInstallPlatform(IPAD_DESKTOP, 5, false), "ios-safari");
  assert.equal(detectInstallPlatform(IPAD_DESKTOP, 0, false), "mac-safari");
});

test("detectInstallPlatform: Android depends on Chrome's install window", () => {
  assert.equal(detectInstallPlatform(ANDROID_CHROME, 5, true), "android");
  assert.equal(detectInstallPlatform(ANDROID_CHROME, 5, false), "android-other");
});

const MAC_SAFARI =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";
const MAC_SAFARI_16 =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Safari/605.1.15";
const EDGE =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0";
const FIREFOX = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0";

test("detectInstallPlatform: laptops", () => {
  assert.equal(detectInstallPlatform(LAPTOP, 0, true), "desktop-chrome");
  assert.equal(detectInstallPlatform(EDGE, 0, false), "desktop-chrome");
  assert.equal(detectInstallPlatform(MAC_SAFARI, 0, false), "mac-safari");
  assert.equal(detectInstallPlatform(MAC_SAFARI_16, 0, false), null);
  assert.equal(detectInstallPlatform(FIREFOX, 0, false), null);
});

test("isInAppBrowserAgent", () => {
  assert.equal(isInAppBrowserAgent(INSTAGRAM), true);
  assert.equal(isInAppBrowserAgent("… FBAN/FBIOS;FBAV/450.0 …"), true);
  assert.equal(isInAppBrowserAgent(ANDROID_CHROME), false);
});

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 15);

test("inviteDue: fresh browser shows it", () => {
  assert.equal(inviteDue({ later: [] }, NOW), true);
});

test("inviteDue: «Not now» waits 7 days, twice at most", () => {
  assert.equal(inviteDue({ later: [NOW - 6 * DAY] }, NOW), false);
  assert.equal(inviteDue({ later: [NOW - 7 * DAY] }, NOW), true);
  assert.equal(inviteDue({ later: [NOW - 30 * DAY, NOW - 20 * DAY] }, NOW), false);
});

test("inviteDue: a drag without install waits 3 days; an install ends it", () => {
  assert.equal(inviteDue({ later: [], draggedAt: NOW - 2 * DAY }, NOW), false);
  assert.equal(inviteDue({ later: [], draggedAt: NOW - 3 * DAY }, NOW), true);
  assert.equal(inviteDue({ later: [], installed: true }, NOW), false);
});

test("parseInviteMemory is lenient", () => {
  assert.deepEqual(parseInviteMemory(null), { later: [] });
  assert.deepEqual(parseInviteMemory("not json"), { later: [] });
  assert.deepEqual(parseInviteMemory('{"later":[1,"x",2],"draggedAt":5,"installed":true}'), {
    later: [1, 2],
    draggedAt: 5,
    installed: true,
  });
});
