import { test } from "node:test";
import assert from "node:assert/strict";

import { CORE_STAGES } from "@/data/word-lists/core-1000";
import { CORE_ALL_STAGES } from "@/data/word-lists/core-next";
import { NEXT_MEANINGS } from "@/lib/core-1000/next-meanings";
import {
  CORE_WORDS,
  LONG_ROAD,
  SHORT_ROAD,
  coverageAfterStage,
  coverageOf,
  homeGroupId,
  homeOfGroup,
  knownCoreWords,
  placeOfGroup,
  stageSets,
  twinTopicId,
} from "./model";
import { CORE_FEMALE_VOICE_ID, CORE_MALE_VOICE_ID, stepVoiceFor } from "../voice/german-voice-pair";

const CORE = LONG_ROAD.stages;

test("3,000 distinct words: 30 stages of 4 parts of 5 sets of 5", () => {
  assert.equal(CORE.length, 30);
  for (const stage of CORE) {
    assert.equal(stage.parts.length, 4);
    for (const part of stage.parts) {
      assert.equal(part.sets.length, 5);
      for (const set of part.sets) assert.equal(set.words.length, 5);
    }
  }
  assert.equal(CORE_WORDS.length, 3000);
  assert.equal(new Set(CORE_WORDS.map((word) => word.id)).size, 3000);
  assert.deepEqual([SHORT_ROAD.last, SHORT_ROAD.words.length], [10, 1000]);
  assert.deepEqual([LONG_ROAD.last, LONG_ROAD.words.length], [30, 3000]);
});

test("the full rows and the map list the same words in the same order", () => {
  assert.deepEqual(CORE_ALL_STAGES.slice(0, 10), CORE_STAGES);
  for (const stage of CORE_ALL_STAGES)
    for (const part of stage.parts) {
      const place = placeOfGroup(homeGroupId({ stage: stage.n, part: part.n }), LONG_ROAD)!;
      assert.deepEqual(
        part.words.map((row) => row[0]),
        [...CORE[place.stage - 1]!.parts[place.part - 1]!.sets]
          .sort((a, b) => a.home - b.home)
          .flatMap((set) => set.words.map((word) => word.word)),
        `home ${stage.n}-${part.n}`,
      );
    }
  for (const stage of CORE_ALL_STAGES)
    for (const part of stage.parts)
      for (const [word, sentence] of part.words)
        assert.equal(sentence.split("___").length, 2, `${word}: one blank`);
});

test("a part's Arabic meanings are all different (they are the meaning step's choices)", () => {
  for (const stage of CORE)
    for (const part of stage.parts) {
      const terms = part.sets.flatMap((set) =>
        set.words.map((word) => NEXT_MEANINGS[word.id] ?? word.ar),
      );
      assert.equal(new Set(terms).size, terms.length, `stage ${stage.n} part ${part.n}`);
      assert.ok(terms.every(Boolean), `stage ${stage.n} part ${part.n}: every word has its Arabic`);
    }
});

test("ids", () => {
  assert.equal(homeGroupId({ stage: 2, part: 3 }), "core-02-3");
  assert.deepEqual(homeOfGroup("core-10-4"), { stage: 10, part: 4 });
  // A topic keeps the name it was written with; the road says where it stands (road-order.ts).
  assert.equal(CORE[16]!.parts[0]!.groupId, "core-23-1");
  assert.deepEqual(placeOfGroup("core-23-1", LONG_ROAD), { stage: 17, part: 1 });
  assert.deepEqual(placeOfGroup("core-17-1", LONG_ROAD), { stage: 24, part: 1 });
  assert.deepEqual(placeOfGroup("core-09-1", LONG_ROAD), { stage: 10, part: 4 });
  assert.equal(placeOfGroup("core-31-1", LONG_ROAD), null);
  assert.equal(placeOfGroup("family", LONG_ROAD), null);
  assert.equal(twinTopicId("everyday-actions-go", "go"), "everyday-actions");
});

test("coverage grows from the grammar words to every stage, as in the plan", () => {
  assert.equal(coverageAfterStage(0, LONG_ROAD), 54.8);
  assert.equal(coverageAfterStage(1, LONG_ROAD), 68.1);
  assert.equal(coverageAfterStage(2, LONG_ROAD), 73.9);
  assert.equal(coverageAfterStage(10, SHORT_ROAD), 88.3);
  assert.equal(coverageAfterStage(10, LONG_ROAD), 89);
  assert.equal(coverageOf(new Set()), 54.8);
  assert.equal(coverageOf(new Set(SHORT_ROAD.words.map((word) => word.id))), 88.3);
  for (let n = 11; n <= 30; n += 1)
    assert.ok(
      coverageAfterStage(n, LONG_ROAD) >= coverageAfterStage(n - 1, LONG_ROAD),
      `stage ${n}`,
    );
  assert.equal(coverageAfterStage(30, LONG_ROAD), 91.5);
});

test("a word finished in a topic is known here; a counted stage is known whole", () => {
  const twin = CORE_WORDS.find((word) => word.twins.length > 0)!;
  const known = knownCoreWords(new Set([twin.twins[0]!]), 0, SHORT_ROAD);
  assert.ok(known.has(twin.id));
  assert.equal(knownCoreWords(new Set(), 2, SHORT_ROAD).size, 200);
});

test("the road: done, known from topics, now, next and locked", () => {
  const stage = CORE[0]!;
  const first = stage.parts[0]!.sets[0]!;
  const completed = new Set(first.words.map((word) => word.id));
  const views = stageSets(stage, completed, knownCoreWords(completed, 0, SHORT_ROAD), false);
  assert.equal(views.length, 20);
  assert.equal(views[0]!.state, "done");
  assert.equal(views.filter((view) => view.state === "now").length, 1);
  assert.ok(stageSets(stage, new Set(), new Set(), true).every((view) => view.state === "locked"));
});

test("the core topic's question steps are the man's voice", () => {
  assert.equal(stepVoiceFor(CORE_FEMALE_VOICE_ID), CORE_MALE_VOICE_ID);
  assert.equal(stepVoiceFor(CORE_MALE_VOICE_ID), null);
  assert.equal(stepVoiceFor(null), null);
});

test("a locked stage with a free first station opens that one set only", () => {
  const stage = CORE[4]!;
  const none = new Set<string>();
  const views = stageSets(stage, none, none, true, true);
  assert.equal(views[0]!.state, "now");
  assert.ok(views.slice(1).every((view) => view.state === "locked"));
  const five = new Set(stage.parts[0]!.sets[0]!.words.map((word) => word.id));
  const after = stageSets(stage, five, five, true, true);
  assert.equal(after[0]!.state, "done");
  assert.ok(after.slice(1).every((view) => view.state === "locked"));
  assert.ok(stageSets(stage, none, none, true).every((view) => view.state === "locked"));
});
