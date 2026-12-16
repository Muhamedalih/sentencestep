import assert from "node:assert/strict";
import test from "node:test";

import {
  episodeStates,
  levelOfCefr,
  levelSeries,
  mapLevel,
  seriesTextStops,
  spreadPlaces,
  withoutRepeats,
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
const text = (cefr: "A1" | "A2" | "B1" | "B2", n: number) => ({
  cefr,
  level: levelOfCefr(cefr),
  stop: stop("text", n),
});
const a1 = Array.from({ length: 8 }, (_, n) => text("A1", n + 1));
const automatic = seriesTextStops([{ id: "one", cefr: "A1" }], a1)["one"]!;

test("every stop is a text at the series' own level, shared between its series, never twice", () => {
  const texts = [...a1, text("A2", 20), text("B2", 30)];
  const stops = seriesTextStops(
    [
      { id: "one", cefr: "A1" },
      { id: "two", cefr: "A1" },
      { id: "b2", cefr: "B2" },
      { id: "b1", cefr: "B1" },
    ],
    texts,
  );
  const hrefs = (id: string) => stops[id]!.map((one) => one?.href ?? null);
  // Eight A1 texts for two series: four each, spread along the path, none repeated.
  assert.deepEqual(hrefs("one"), ["/text/1", null, "/text/2", "/text/3", null, "/text/4"]);
  assert.deepEqual(hrefs("two"), ["/text/5", null, "/text/6", "/text/7", null, "/text/8"]);
  // One B2 text: one stop in the middle of the path, not the same text six times.
  assert.deepEqual(hrefs("b2"), [null, null, null, "/text/30", null, null]);
  // No text at the level (and none at its map level): empty places.
  assert.deepEqual(stops["b1"], [null, null, null, null, null, null]);
});

test("texts spread along the path: one after every episode, every second one, or further apart", () => {
  assert.deepEqual(spreadPlaces(6), [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(spreadPlaces(3), [1, 3, 5]);
  assert.deepEqual(spreadPlaces(2), [1, 4]);
  assert.deepEqual(spreadPlaces(0), []);
  assert.deepEqual(spreadPlaces(9), [0, 1, 2, 3, 4, 5]);
});

test("enough texts: six of its own for each series; a level with none shares its map level's", () => {
  const many = Array.from({ length: 14 }, (_, n) => text("A1", n + 1));
  const full = seriesTextStops(
    [
      { id: "one", cefr: "A1" },
      { id: "two", cefr: "A1" },
    ],
    many,
  );
  assert.deepEqual(
    full["two"]!.map((one) => one?.href),
    ["/text/7", "/text/8", "/text/9", "/text/10", "/text/11", "/text/12"],
  );
  const a2 = seriesTextStops([{ id: "a2", cefr: "A2" }], a1.slice(0, 3));
  assert.deepEqual(
    a2["a2"]!.map((one) => one?.href ?? null),
    [null, "/text/1", null, "/text/2", null, "/text/3"],
  );
  // An A2 text of its own: the A1 texts stay with A1.
  const own = seriesTextStops([{ id: "a2", cefr: "A2" }], [text("A2", 20), ...a1]);
  assert.deepEqual(
    own["a2"]!.map((one) => one?.href ?? null),
    [null, null, null, "/text/20", null, null],
  );
});

test("the stop to take now is the one after the last finished episode, only when no episode is open", () => {
  const stops = automatic;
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
  const chosen = stop("text", 9);
  const result = pinStops(automatic, ["text:t9", "none", null, "story:gone", null, null], (key) =>
    key === "text:t9" ? chosen : null,
  );
  assert.equal(result[0], chosen);
  assert.equal(result[1], null);
  assert.deepEqual(result.slice(2), automatic.slice(2));
});

test("a text chosen by hand stands once: the automatic place with the same text is emptied", () => {
  const result = withoutRepeats(
    { one: [stop("text", 1), stop("text", 2)], two: [stop("text", 2), stop("text", 3)] },
    (id, index) => id === "two" && index === 0,
  );
  assert.deepEqual(
    result["one"]!.map((one) => one?.href ?? null),
    ["/text/1", null],
  );
  assert.deepEqual(
    result["two"]!.map((one) => one?.href ?? null),
    ["/text/2", "/text/3"],
  );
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
