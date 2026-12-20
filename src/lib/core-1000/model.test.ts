import { test } from "node:test";
import assert from "node:assert/strict";

import { CORE_STAGES } from "@/data/word-lists/core-1000";
import {
  CORE,
  CORE_WORDS,
  coreGroupId,
  coverageAfterStage,
  coverageOf,
  knownCoreWords,
  parseCoreGroupId,
  stageSets,
  twinTopicId,
} from "./model";
import { placementCanStop, placementQuestions, placementResult } from "./placement";
import { CORE_FEMALE_VOICE_ID, CORE_MALE_VOICE_ID, stepVoiceFor } from "../voice/german-voice-pair";

test("1,000 distinct words: 10 stages of 4 parts of 5 sets of 5", () => {
  assert.equal(CORE.length, 10);
  for (const stage of CORE) {
    assert.equal(stage.parts.length, 4);
    for (const part of stage.parts) {
      assert.equal(part.sets.length, 5);
      for (const set of part.sets) assert.equal(set.words.length, 5);
    }
  }
  assert.equal(CORE_WORDS.length, 1000);
  assert.equal(new Set(CORE_WORDS.map((word) => word.id)).size, 1000);
});

test("the full rows and the map list the same words in the same order", () => {
  const full = CORE_STAGES.flatMap((stage) =>
    stage.parts.flatMap((part) => part.words.map((row) => row[0])),
  );
  assert.deepEqual(
    full,
    CORE_WORDS.map((word) => word.word),
  );
  for (const stage of CORE_STAGES)
    for (const part of stage.parts)
      for (const [word, sentence] of part.words)
        assert.equal(sentence.split("___").length, 2, `${word}: one blank`);
});

test("a part's Arabic meanings are all different (they are the meaning step's choices)", () => {
  for (const stage of CORE)
    for (const part of stage.parts) {
      const terms = part.sets.flatMap((set) => set.words.map((word) => word.ar));
      assert.equal(new Set(terms).size, terms.length, `stage ${stage.n} part ${part.n}`);
    }
});

test("ids", () => {
  assert.equal(coreGroupId(2, 3), "core-02-3");
  assert.deepEqual(parseCoreGroupId("core-10-4"), { stage: 10, part: 4 });
  assert.equal(parseCoreGroupId("core-11-1"), null);
  assert.equal(parseCoreGroupId("family"), null);
  assert.equal(twinTopicId("everyday-actions-go", "go"), "everyday-actions");
});

test("coverage grows from the grammar words to every stage, as in the plan", () => {
  assert.equal(coverageAfterStage(0), 54.8);
  assert.equal(coverageAfterStage(1), 68.1);
  assert.equal(coverageAfterStage(2), 73.9);
  assert.equal(coverageAfterStage(10), 88.3);
  assert.equal(coverageOf(new Set()), 54.8);
  assert.equal(coverageOf(new Set(CORE_WORDS.map((word) => word.id))), 88.3);
});

test("a word finished in a topic is known here; a counted stage is known whole", () => {
  const twin = CORE_WORDS.find((word) => word.twins.length > 0)!;
  const known = knownCoreWords(new Set([twin.twins[0]!]), 0);
  assert.ok(known.has(twin.id));
  assert.equal(knownCoreWords(new Set(), 2).size, 200);
});

test("the road: done, known from topics, now, next and locked", () => {
  const stage = CORE[0]!;
  const first = stage.parts[0]!.sets[0]!;
  const completed = new Set(first.words.map((word) => word.id));
  const views = stageSets(stage, completed, knownCoreWords(completed, 0), false);
  assert.equal(views.length, 20);
  assert.equal(views[0]!.state, "done");
  assert.equal(views.filter((view) => view.state === "now").length, 1);
  assert.ok(stageSets(stage, new Set(), new Set(), true).every((view) => view.state === "locked"));
});

test("placement: 40 questions, the right meaning among three; stages count in a row from 1", () => {
  const questions = placementQuestions();
  assert.equal(questions.length, 40);
  for (const question of questions) {
    assert.equal(question.choices.length, 3);
    assert.ok(question.choices.includes(question.word.ar));
    assert.equal(new Set(question.choices).size, 3);
  }
  const all = questions.map(() => true);
  assert.equal(placementResult(questions, all), 10);
  const missThird = questions.map((question) => question.stage !== 3);
  assert.equal(placementResult(questions, missThird), 2);
  assert.equal(placementCanStop(questions, missThird.slice(0, 12)), true);
  assert.equal(placementCanStop(questions, all.slice(0, 8)), false);
});

test("the core topic's question steps are the man's voice", () => {
  assert.equal(stepVoiceFor(CORE_FEMALE_VOICE_ID), CORE_MALE_VOICE_ID);
  assert.equal(stepVoiceFor(CORE_MALE_VOICE_ID), null);
  assert.equal(stepVoiceFor(null), null);
});
