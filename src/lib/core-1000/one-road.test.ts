import { test } from "node:test";
import assert from "node:assert/strict";

import { CORE_WORDS } from "./model";
import {
  BOX_STAGES,
  boxOfStage,
  layoutRoad,
  roadStops,
  stationCounts,
  withCoreTwins,
} from "./one-road";

const go = CORE_WORDS.find((word) => word.word === "go" && word.twins.length > 0)!;

test("the boxes hold stages 1–4, 5–8 and 9–10", () => {
  assert.deepEqual(
    [...BOX_STAGES[1], ...BOX_STAGES[2], ...BOX_STAGES[3]],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
  assert.equal(boxOfStage(4), 1);
  assert.equal(boxOfStage(5), 2);
  assert.equal(boxOfStage(9), 3);
});

test("ticks go both ways: a core word ticks its topic twins, a topic word ticks the core word", () => {
  const fromCore = new Set(withCoreTwins([go.id], 0));
  for (const twin of go.twins) assert.ok(fromCore.has(twin));
  const fromTopic = new Set(withCoreTwins([go.twins[0]!], 0));
  assert.ok(fromTopic.has(go.id));
  // A stage the level check counted ticks its words' twins too.
  assert.ok(new Set(withCoreTwins([], go.stage)).has(go.twins[0]!));
  // Nothing added: the same array back.
  const none: string[] = ["nothing-here"];
  assert.equal(withCoreTwins(none, 0), none);
});

test("a topic stands beside the stage it shares the most words with; one sharing none goes to its level's end", () => {
  const topicId = go.twins[0]!.slice(0, -("-" + go.word).length);
  const wordIds = CORE_WORDS.filter((word) => word.stage === 1)
    .slice(0, 6)
    .map((word) => `${topicId}-x-${word.word}`);
  const shared = [go.twins[0]!, ...wordIds];
  const layout = layoutRoad([
    { id: topicId, level: 1, order: 1, wordIds: shared },
    { id: "made-up-topic", level: 2, order: 1, wordIds: ["made-up-topic-zz"] },
  ]);
  const station = layout.byStage.get(go.stage)?.[0];
  assert.equal(station?.topicId, topicId);
  assert.ok(station!.afterSet >= 1 && station!.afterSet <= 20);
  assert.deepEqual(layout.extras.get(2), ["made-up-topic"]);
});

test("a station's words: known, in a later stage, the topic's own", () => {
  const ids = [go.twins[0]!, "family-aunt", "family-uncle"];
  assert.deepEqual(stationCounts(ids, new Set()), { known: 0, later: 1, own: 2, total: 3 });
  assert.deepEqual(stationCounts(ids, new Set([go.twins[0]!])), {
    known: 1,
    later: 0,
    own: 2,
    total: 3,
  });
});

test("one grammar stop after each part, taken in turn from the stations", () => {
  const stations = [
    { topicId: "a", stage: 2, afterSet: 3, shared: 5 },
    { topicId: "b", stage: 2, afterSet: 9, shared: 4 },
  ];
  const stops = roadStops(stations, (id) => (id === "a" ? 3 : 1));
  assert.deepEqual(
    stops.map((stop) => [stop.topicId, stop.n, stop.afterPart]),
    [
      ["a", 1, 1],
      ["b", 1, 2],
      ["a", 2, 3],
      ["a", 3, 4],
    ],
  );
  assert.deepEqual(
    roadStops([], () => 0),
    [],
  );
});

test("two easy rounds in a row offer the jump once", async () => {
  const store = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  };
  const { recordRound, jumpOffer, markJumpOffered } = await import("./easy-rounds");
  recordRound("a", 4, 19, 20);
  assert.equal(jumpOffer("a"), null);
  recordRound("a", 4, 10, 20);
  recordRound("a", 4, 20, 20);
  assert.equal(jumpOffer("a"), null);
  recordRound("a", 4, 20, 20);
  assert.equal(jumpOffer("a"), 4);
  markJumpOffered("a", 4);
  assert.equal(jumpOffer("a"), null);
});

test("a round below 60% makes the stage's next rounds smaller, until one goes better", async () => {
  const { recordRound, lastRoundHard } = await import("./easy-rounds");
  recordRound("a", 5, 5, 10);
  assert.equal(lastRoundHard("a", 5), true);
  assert.equal(lastRoundHard("a", 6), false);
  recordRound("a", 5, 8, 10);
  assert.equal(lastRoundHard("a", 5), false);
});
