import assert from "node:assert/strict";
import { test } from "node:test";

import { appExit, embeddedAppFrom, googleStartPath, parseGoogleStart } from "./exit";

const HREF = "https://sentencestep.com/auth/google?lang=ar&out=instagram";

test("the three apps are known by their browsers, and a browser of its own is none", () => {
  const phone = "Mozilla/5.0 (Linux; Android 14; SM-A546B; wv) AppleWebKit/537.36 Chrome/143.0";
  assert.equal(embeddedAppFrom(`${phone} Instagram 410.0.0.0 Android`), "instagram");
  assert.equal(embeddedAppFrom(`${phone} [FB_IAB/FB4A;FBAV/540.0;]`), "facebook");
  assert.equal(embeddedAppFrom(`${phone} musical_ly_2024 BytedanceWebview`), "tiktok");
  assert.equal(embeddedAppFrom(phone), null);
  assert.equal(embeddedAppFrom(null), null);
});

test("Android: Chrome opens the address, and nothing but a touch may leave this page for it", () => {
  const exit = (app: "instagram" | "tiktok", tapped: boolean) =>
    appExit({ app, platform: "android", href: HREF, tapped });
  assert.match(exit("instagram", true)!.address, /^intent:\/\/sentencestep\.com\/auth\/google\?/);
  assert.equal(exit("instagram", true)!.framed, false);
  assert.equal(exit("instagram", false)!.framed, true);
  assert.equal(exit("tiktok", true)!.framed, true);
});

test("iPhone: only after a touch, and Instagram has its own way", () => {
  const exit = (app: "instagram" | "facebook", tapped: boolean) =>
    appExit({ app, platform: "ios", href: HREF, tapped });
  assert.equal(exit("instagram", false), null);
  assert.equal(
    exit("instagram", true)!.address,
    `instagram://extbrowser/?url=${encodeURIComponent(HREF)}`,
  );
  assert.equal(exit("facebook", true)!.address, `x-safari-${HREF}`);
  assert.equal(
    appExit({ app: "facebook", platform: "ios", href: "javascript:alert(1)", tapped: true }),
    null,
  );
  assert.equal(appExit({ app: "facebook", platform: "other", href: HREF, tapped: true }), null);
});

test("what was chosen inside the app reaches the other browser, and nothing else does", () => {
  const start = { language: "es", learn: "de", tier: 3, app: "tiktok" } as const;
  const read = (path: string) =>
    parseGoogleStart(new URL(path, "https://sentencestep.com").searchParams);
  assert.deepEqual(read(googleStartPath(start)), start);
  const none = { language: null, learn: null, tier: null, app: null };
  assert.deepEqual(read(googleStartPath(none)), none);
  assert.deepEqual(read("/auth/google?lang=xx&learn=fr&tier=9&out=evil&next=//evil.com"), none);
});
