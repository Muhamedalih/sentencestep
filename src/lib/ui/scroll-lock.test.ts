import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import { lockBodyScroll } from "./scroll-lock";

const style = { overflow: "" };
beforeEach(() => {
  style.overflow = "";
  (globalThis as { document?: unknown }).document = { body: { style } };
});

test("one holder: the page is locked, then as it was", () => {
  style.overflow = "clip";
  const release = lockBodyScroll();
  assert.equal(style.overflow, "hidden");
  release();
  assert.equal(style.overflow, "clip");
});

test("a sheet that opened a pop-up and closed first does not leave the page frozen", () => {
  const sheet = lockBodyScroll();
  const popup = lockBodyScroll();
  sheet();
  assert.equal(style.overflow, "hidden", "the pop-up is still open");
  popup();
  assert.equal(style.overflow, "", "nothing is open: the page scrolls");
});

test("closed in the other order: the same", () => {
  const sheet = lockBodyScroll();
  const popup = lockBodyScroll();
  popup();
  assert.equal(style.overflow, "hidden", "the sheet is still open");
  sheet();
  assert.equal(style.overflow, "");
});

test("releasing twice does not take another holder's lock", () => {
  const first = lockBodyScroll();
  const second = lockBodyScroll();
  first();
  first();
  assert.equal(style.overflow, "hidden");
  second();
  assert.equal(style.overflow, "");
});
