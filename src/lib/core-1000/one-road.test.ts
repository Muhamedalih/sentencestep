import { test } from "node:test";
import assert from "node:assert/strict";

import { CORE, CORE_WORDS, knownCoreWords } from "./model";
import {
  BOX_STAGES,
  boxOfStage,
  layoutRoad,
  learnedOnRoad,
  partPlaces,
  placeNow,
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

test("grammar stops: one after the second set of each part, then one after the fourth", () => {
  const stations = [
    { topicId: "a", stage: 2, afterSet: 3, shared: 5 },
    { topicId: "b", stage: 2, afterSet: 9, shared: 4 },
  ];
  const stops = roadStops(stations, (id) => (id === "a" ? 5 : 1));
  assert.deepEqual(
    stops.map((stop) => [stop.topicId, stop.n, stop.part, stop.after]),
    [
      ["a", 1, 1, 2],
      ["b", 1, 2, 2],
      ["a", 2, 3, 2],
      ["a", 3, 4, 2],
      ["a", 4, 1, 4],
      ["a", 5, 2, 4],
    ],
  );
  assert.equal(roadStops(stations, () => 9).length, 8);
  assert.deepEqual(
    roadStops([], () => 0),
    [],
  );
});

test("the road opens on the first set with a word to learn; a skipped set is never a finished one", () => {
  const stage3 = CORE[2]!;
  const studiedIds = stage3.parts[0]!.sets[0]!.words.map((word) => word.id);
  const known = knownCoreWords(new Set(studiedIds), 2);
  const studied = knownCoreWords(new Set(studiedIds), 0);
  const mine = placeNow(known);
  assert.deepEqual([mine?.stage, mine?.part, mine?.n], [3, 1, 2]);

  const states = (stage: number, part: number, locked = false, firstFree = false) =>
    partPlaces(CORE[stage - 1]!.parts[part - 1]!, mine, known, studied, locked, firstFree).map(
      (place) => place.state,
    );
  // Stage 1 was counted by the test (a word of it can still have been learned through a twin).
  assert.ok(states(1, 1).every((state) => state === "skip" || state === "done"));
  assert.ok(states(1, 1).includes("skip"));
  assert.deepEqual(states(3, 1), ["done", "now", "open", "open", "open"]);
  // Without Premium the place stays the learner's place, shut, and the rest is locked.
  assert.deepEqual(states(3, 1, true), ["done", "now", "locked", "locked", "locked"]);
  const shut = partPlaces(stage3.parts[0]!, mine, known, studied, true, true);
  assert.equal(shut[1]!.locked, true);
  assert.equal(shut[0]!.locked, false);

  assert.equal(placeNow(new Set(CORE_WORDS.map((word) => word.id))), null);
});

test("learned words: a word met on the road and in a topic counts once, tested ones not at all", () => {
  const twin = go.twins[0]!;
  const completed = new Set([go.id, twin, "family-aunt"]);
  const studied = knownCoreWords(completed, 0);
  assert.equal(
    learnedOnRoad(completed, studied, [{ wordIds: [twin, "family-aunt", "family-uncle"] }]),
    2,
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
