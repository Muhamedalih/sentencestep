import assert from "node:assert/strict";
import test from "node:test";

import {
  episodeStates,
  levelOfCefr,
  levelSeries,
  mapLevel,
  pickStops,
  pinStops,
  stopStates,
  type MapSeries,
  type MapStop,
  type StopKind,
} from "@/lib/home-maps/model";
import { sanitizePins, sanitizePlaces } from "@/lib/home-maps/pins";
import type { PassageLevel } from "@/lib/passages/types";

const make = (id: string, cefr: PassageLevel, finished: number, freeFirst = true): MapSeries => ({
  id,
  cefr,
  level: levelOfCefr(cefr),
  title: id,
  total: 7,
  episodes: Array.from({ length: 7 }, (_, index) => ({
    number: index + 1,
    passageId: `${id}-${index + 1}`,
    title: "",
    isFree: freeFirst && index === 0,
    done: index < finished,
  })),
});

const day = (seriesId: string, number: number, finished: boolean) => ({
  seriesId,
  episodes: Array.from({ length: 7 }, (_, index) => ({
    number: index + 1,
    state: (index + 1 < number || (finished && index + 1 === number)
      ? "done"
      : index + 1 === number
        ? "open"
        : finished && index === number
          ? "tomorrow"
          : "locked") as "done" | "open" | "tomorrow" | "locked",
    passageId: null,
    summary: null,
    newWords: 0,
    newFace: false,
    last: index === 6,
  })),
});

test("the level in Settings is one of the map's three", () => {
  assert.deepEqual([null, 0, 1, 2, 3, 4].map(mapLevel), [1, 1, 1, 2, 3, 3]);
  assert.deepEqual((["A1", "A2", "B1", "B2"] as const).map(levelOfCefr), [1, 1, 2, 3]);
});

test("the day's series follows the day: the open episode, then tomorrow's", () => {
  const series = make("red", "A1", 2);
  assert.deepEqual(episodeStates(series, day("red", 3, false), true), [
    "done",
    "done",
    "today",
    "later",
    "later",
    "later",
    "later",
  ]);
  assert.equal(episodeStates(series, day("red", 3, true), true)[3], "tomorrow");
});

test("a learner without a subscription meets the lock on the second episode, never a promise of tomorrow", () => {
  const series = make("red", "A1", 1);
  assert.equal(episodeStates(series, day("red", 1, true), false)[1], "premium");
  assert.equal(episodeStates(series, null, false)[1], "premium");
  assert.equal(episodeStates(series, null, false)[2], "later");
});

test("a series the learner only looks at opens on its first episode, and a Premium one is locked", () => {
  assert.equal(episodeStates(make("snow", "B1", 0), null, false)[0], "start");
  assert.equal(episodeStates(make("truck", "B1", 0, false), null, false)[0], "premium");
  assert.equal(episodeStates(make("truck", "B1", 0, false), null, true)[0], "start");
});

test("a level's path is the day's series, else the first not finished; the finished ones go last", () => {
  const all = [
    make("red", "A1", 7),
    make("me", "A1", 0),
    make("house", "A2", 3),
    make("snow", "B1", 0),
  ];
  const own = levelSeries(all, 1, null);
  assert.equal(own.active?.id, "me");
  assert.deepEqual(
    own.rest.map((series) => series.id),
    ["house", "red"],
  );
  assert.equal(levelSeries(all, 1, "house").active?.id, "house");
  assert.equal(levelSeries(all, 1, "snow").rest.length, 3);
  assert.equal(levelSeries(all, 3, null).active, null);
});

const stop = (kind: StopKind, n: number, done = false): MapStop => ({
  kind,
  href: `/${kind}/${n}`,
  title: "",
  isFree: true,
  done,
});
const lists = {
  story: [1, 2, 3, 4, 5, 6].map((n) => stop("story", n)),
  video: [1, 2, 3].map((n) => stop("video", n)),
  text: [stop("text", 1)],
};

test("the stops take each list in order, a second series goes on from there, and a short list leaves a gap", () => {
  assert.deepEqual(
    pickStops(lists, 0).map((one) => one?.href),
    ["/story/1", "/video/1", "/story/2", "/text/1", "/story/3", "/video/2"],
  );
  assert.deepEqual(
    pickStops(lists, 1).map((one) => one?.href),
    ["/story/4", "/video/3", "/story/5", undefined, "/story/6", undefined],
  );
});

test("the stop to take now is the one after the last finished episode, only when no episode is open", () => {
  const stops = pickStops(lists, 0);
  assert.deepEqual(
    stopStates(stops, ["done", "done", "today", "later", "later", "later", "later"]),
    ["open", "open", "quiet", "quiet", "quiet", "quiet"],
  );
  const waiting = stopStates(stops, [
    "done",
    "premium",
    "later",
    "later",
    "later",
    "later",
    "later",
  ]);
  assert.equal(waiting[0], "now");
  assert.equal(waiting[1], "quiet");
  assert.equal(stopStates([stop("story", 1, true)], ["done", "today"])[0], "done");
});

test("a stop chosen by hand stands, an emptied place is empty, a vanished one falls back to the automatic", () => {
  const automatic = pickStops(lists, 0);
  const chosen = stop("text", 9);
  const result = pinStops(automatic, ["text:t9", "none", null, "story:gone", null, null], (key) =>
    key === "text:t9" ? chosen : null,
  );
  assert.equal(result[0], chosen);
  assert.equal(result[1], null);
  assert.deepEqual(result.slice(2), automatic.slice(2));
});

test("saved stops: bad values read as automatic, one thing stands once, an all-automatic series is not kept", () => {
  assert.deepEqual(sanitizePlaces(["story:a", "story:a", "page:x", "none", 4]), [
    "story:a",
    null,
    null,
    "none",
    null,
    null,
  ]);
  assert.deepEqual(sanitizePins({ one: [null], "Bad Id": ["none"], two: ["none"] }), {
    two: ["none", null, null, null, null, null],
  });
  assert.deepEqual(sanitizePins("x"), {});
});
