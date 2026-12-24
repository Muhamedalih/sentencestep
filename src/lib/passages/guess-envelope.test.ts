import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { envelopeColours, hueAndChroma } from "@/lib/passages/guess-envelope";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { DEFAULT_SCENE_ACCENT, SERIES_ACCENT } from "@/lib/passages/series-art";

describe("the sealed guess's colours", () => {
  it("reads a colour's hue", () => {
    assert.equal(hueAndChroma("#ff0000").hue, 29);
    assert.equal(hueAndChroma("#0000ff").hue, 264);
  });

  it("takes each series' own colour, and the calm blue outside a series", () => {
    for (const series of PASSAGE_SERIES) {
      const colours = envelopeColours(series.episodes[0]!.passageId);
      assert.equal(colours.accent, SERIES_ACCENT[series.id] ?? DEFAULT_SCENE_ACCENT);
      assert.match(colours.wax, /^oklch\(0\.46 0\.\d{3} \d+\)$/);
    }
    assert.equal(envelopeColours("no-such-episode").accent, DEFAULT_SCENE_ACCENT);
  });
});
