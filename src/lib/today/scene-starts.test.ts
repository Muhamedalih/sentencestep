import assert from "node:assert/strict";
import test from "node:test";

import clipStarts from "@/data/passages/clip-starts.json";
import type { Scene, SceneStep } from "@/lib/today/scene";
import { clipName, clipStartOf, withClipStarts } from "@/lib/today/scene-starts";

const URL = "https://files.example/voice-audio/generated/elevenlabs/ellie/3f1c-aa.mp3";
const starts = { "3f1c-aa": { "14": 2.31 } };

const step = (before: string, audioUrl: string | null): SceneStep => ({
  line: {
    id: before || "whole",
    index: 0,
    speaker: null,
    en: `${before}type this`,
    ar: "",
    audioUrl,
  },
  before,
  typed: "type this",
  after: "",
  words: [],
});

test("a recording is known by its file name alone", () => {
  assert.equal(clipName(URL), "3f1c-aa");
  assert.equal(clipName(`${URL}?v=2`), "3f1c-aa");
});

test("a partly typed line starts at its measured second", () => {
  assert.equal(clipStartOf(URL, "Heard, not it ", starts), 2.31);
});

test("a line typed whole, a silent line, an unknown recording or another cut plays as before", () => {
  assert.equal(clipStartOf(URL, "", starts), undefined);
  assert.equal(clipStartOf(null, "Heard, not it ", starts), undefined);
  assert.equal(clipStartOf(URL.replace("3f1c", "new1"), "Heard, not it ", starts), undefined);
  assert.equal(clipStartOf(URL, "Another cut of it ", starts), undefined);
});

test("only the lines with a known start change", () => {
  const scene: Scene = {
    lines: [],
    words: [],
    steps: [step("Heard, not it ", URL), step("", URL), step("Unknown cut ", URL)],
  };
  const out = withClipStarts(scene, starts);
  assert.deepEqual(
    out.steps.map((entry) => entry.startAt),
    [2.31, undefined, undefined],
  );
  assert.equal(out.steps[1], scene.steps[1]);
  assert.equal(scene.steps[0]!.startAt, undefined);
});

test("every measured start is a sensible second", () => {
  const all = Object.values(clipStarts as Record<string, Record<string, number>>).flatMap((entry) =>
    Object.entries(entry),
  );
  assert.ok(all.length > 0);
  for (const [letters, second] of all) {
    assert.ok(Number(letters) > 0);
    assert.ok(second > 0 && second < 30, `${letters}: ${second}`);
  }
});
