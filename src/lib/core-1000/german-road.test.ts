import assert from "node:assert/strict";
import { test } from "node:test";

import { buildGermanRoad, germanPart, type GermanTopic } from "@/lib/core-1000/german-road";
import { isPartFree, isSetFree, partOn, setHref, stageSets } from "@/lib/core-1000/model";
import { learnedOnRoad, placeNow } from "@/lib/core-1000/one-road";

const topic = (
  id: string,
  level: number,
  order: number,
  size: number,
  free = false,
): GermanTopic => ({
  id: `de-${id}`,
  title: id,
  titleAr: id,
  level,
  order,
  isFree: free,
  coverUrl: null,
  words: Array.from({ length: size }, (_, i) => ({
    id: `de-${id}-${i}`,
    word: `Wort${i}`,
    meaning: "كلمة",
  })),
});
const topics = [
  topic("b", 1, 2, 30),
  topic("a", 1, 1, 25, true),
  ...["c", "d", "e"].map((id, i) => topic(id, 1, 3 + i, 25)),
  topic("f", 2, 9, 25, true),
  topic("empty", 3, 10, 0),
];
const road = buildGermanRoad(topics)!;

test("four topics to a stage, in their order, and a level's stages apart from the next level's", () => {
  assert.deepEqual(
    road.stages.map((stage) => stage.parts.map((part) => part.groupId)),
    [["de-a", "de-b", "de-c", "de-d"], ["de-e"], ["de-f"]],
  );
  assert.deepEqual(road.boxes, { 1: [1, 2], 2: [3] });
  assert.deepEqual(road.levels, [1, 2]);
  assert.equal(road.last, 3);
  assert.equal(road.words.length, 155);
  assert.equal(buildGermanRoad([]), null);
});

test("a set is five words of its topic and opens in it; a topic of thirty has six", () => {
  const part = germanPart(road, "de-b")!;
  assert.equal(part.sets.length, 6);
  assert.equal(partOn(road, part.sets[0]!) === road.stages[0]!.parts[1], true);
  assert.equal(setHref(part.sets[5]!), "/learn/word-lists/de-b?set=6");
  assert.equal(germanPart(road, "de-nothing"), null);
});

test("a topic is free by itself, whatever stands beside it", () => {
  const [first] = road.stages;
  assert.deepEqual(
    first!.parts.map((part) => isPartFree(first!, part)),
    [true, false, false, false],
  );
  assert.equal(isSetFree(road, { stage: 3, part: 1 }), true);
});

test("the place moves on by what was learned, and the words are counted once", () => {
  const known = new Set(Array.from({ length: 25 }, (_, i) => `de-a-${i}`));
  const at = placeNow(known, road)!;
  assert.equal(at.groupId, "de-b");
  assert.equal(at.n, 1);
  assert.equal(learnedOnRoad(known, known, [], road), 25);
  assert.equal(placeNow(new Set(road.words.map((word) => word.id)), road), null);
  assert.equal(stageSets(road.stages[0]!, known, known, false).length, 21);
});
