import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { PASSAGE_SERIES } from "@/lib/passages/series";
import { SCENE_GROUNDS } from "@/lib/phone-visual/scene-grounds";
import { sceneUrl } from "@/lib/phone-visual/scene-url";

import { readGrounds } from "../../../scripts/series-scene-grounds.mjs";

test("the grounds are the ones in the drawings (run: node scripts/series-scene-grounds.mjs)", () => {
  assert.deepEqual(SCENE_GROUNDS, readGrounds());
});

test("every written episode has its drawing and its ground", () => {
  for (const series of PASSAGE_SERIES)
    for (const [index] of series.episodes.entries()) {
      const key = `${series.id}-${index + 1}`;
      assert.ok(SCENE_GROUNDS[key], key);
      assert.ok(existsSync(join(process.cwd(), "public", sceneUrl(series.id, index + 1))), key);
    }
});
