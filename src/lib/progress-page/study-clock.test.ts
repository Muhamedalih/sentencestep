import assert from "node:assert/strict";
import { test } from "node:test";

import { isPracticePath, StudyClock } from "./study-clock";

const S = 1000;

test("the time between answers counts, and a long pause does not", () => {
  const clock = new StudyClock();
  for (const at of [0, 10, 25, 26]) clock.act(at * S);
  assert.equal(clock.seconds, 26);
  clock.act(100 * S);
  assert.equal(clock.seconds, 26);
  clock.act(130 * S);
  assert.equal(clock.seconds, 56);
});

test("the clock does not run by itself unless something plays", () => {
  const clock = new StudyClock();
  clock.act(0);
  for (let at = 10; at <= 100; at += 10) clock.tick(at * S);
  assert.equal(clock.seconds, 0);
  clock.play(true, 100 * S);
  for (let at = 110; at <= 200; at += 10) clock.tick(at * S);
  clock.play(false, 205 * S);
  assert.equal(clock.seconds, 105);
  clock.tick(300 * S);
  assert.equal(clock.seconds, 105);
});

test("a hidden page and a computer that slept count nothing", () => {
  const clock = new StudyClock();
  clock.play(true, 0);
  clock.stop(20 * S);
  clock.tick(400 * S);
  clock.tick(410 * S);
  assert.equal(clock.seconds, 30);
  clock.tick(9000 * S);
  assert.equal(clock.seconds, 30);
});

test("what is taken is not counted twice, and the part of a second stays", () => {
  const clock = new StudyClock();
  clock.act(0);
  clock.act(1600);
  assert.equal(clock.take(), 1);
  assert.equal(clock.take(), 0);
  clock.act(2000);
  assert.equal(clock.take(), 1);
});

test("minutes are counted where a learner practises, not in lists, totals and settings", () => {
  for (const path of [
    "/learn/stories/airport",
    "/learn/normal/first-steps-1/",
    "/learn/video/abc",
    "/learn/passages/red-book-1",
    "/learn/words/set/12",
    "/learn/words/review",
    "/learn/word-lists/food/learn",
    "/learn/word-lists/stop",
    "/learn/word-lists/stage-exam",
    "/learn/today/words",
    "/learn/library/emma/read",
    "/learn/session",
    "/learn/word-drop",
  ])
    assert.equal(isPracticePath(path), true, path);
  for (const path of [
    "/learn",
    "/learn/stories",
    "/learn/progress",
    "/learn/settings",
    "/learn/passages/series",
    "/learn/word-lists",
    "/learn/word-lists/food/words",
    "/learn/word-lists/mine",
    "/learn/words/saved",
    "/learn/library/novels",
    "/learn/library/emma",
    "/upgrade",
  ])
    assert.equal(isPracticePath(path), false, path);
});
