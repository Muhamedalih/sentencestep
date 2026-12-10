import assert from "node:assert/strict";
import test from "node:test";

import { availableTabs, parseListsTab, showsTabs, tabHref } from "@/lib/words-hub/tabs";

test("Topics is always a tab; Core comes only with what it shows", () => {
  assert.deepEqual(availableTabs({ core: false }), ["groups"]);
  assert.deepEqual(availableTabs({ core: true }), ["groups", "core"]);
  assert.deepEqual(availableTabs({ core: true, series: true }), ["groups", "core", "series"]);
});

test("the Map tab takes Core's place, and ?tab=map opens it only when it is offered", () => {
  assert.deepEqual(availableTabs({ core: true, map: true }), ["groups", "map"]);
  assert.deepEqual(availableTabs({ core: false, map: true }), ["groups", "map"]);
  assert.equal(tabHref("map"), "/learn/word-lists?tab=map");
  assert.equal(parseListsTab("map", { core: true, map: true }), "map");
  assert.equal(parseListsTab("map", { core: true }), "groups");
  assert.equal(parseListsTab("core", { core: true, map: true }), "groups");
});

test("a page with a single tab draws no tab bar", () => {
  assert.equal(showsTabs({ core: false }), false);
  assert.equal(showsTabs({ core: true }), true);
});

test("each tab leads to its own address, and Topics keeps the Word Lists address", () => {
  assert.equal(tabHref("groups"), "/learn/word-lists");
  assert.equal(tabHref("core"), "/learn/word-lists?tab=core");
});

test("?tab=core opens Core only for a learner who has it; anything else is Topics", () => {
  const core = { core: true };
  assert.equal(parseListsTab("core", core), "core");
  assert.equal(parseListsTab(["core", "x"], core), "core");
  assert.equal(parseListsTab("core", { core: false }), "groups");
  assert.equal(parseListsTab("saved", core), "groups");
  assert.equal(parseListsTab(undefined, core), "groups");
  assert.equal(parseListsTab("CORE", core), "groups");
});
