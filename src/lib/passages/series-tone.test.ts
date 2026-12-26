import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";

import { PASSAGE_SERIES } from "@/lib/passages/series";
import { episodeTone, SERIES_TONE } from "@/lib/passages/series-tone";

/** WCAG contrast between two "#rrggbb" colours. */
function contrast(one: string, other: string): number {
  const light = (hex: string) =>
    [1, 3, 5]
      .map((at) => {
        const value = parseInt(hex.slice(at, at + 2), 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      })
      .reduce((sum, value, at) => sum + value * [0.2126, 0.7152, 0.0722][at]!, 0);
  const [a, b] = [light(one), light(other)].sort((x, y) => y - x) as [number, number];
  return (a + 0.05) / (b + 0.05);
}

describe("the series' tones", () => {
  it("gives every series one of the five tones", () => {
    for (const series of PASSAGE_SERIES) assert.ok(SERIES_TONE[series.id], series.id);
    assert.ok(new Set(Object.values(SERIES_TONE)).size <= 5);
  });

  it("reads on the dark page and under dark text", () => {
    for (const tone of new Set(Object.values(SERIES_TONE))) {
      assert.ok(contrast(tone, "#131417") >= 5.5, `${tone} on the page`);
      assert.ok(contrast(tone, "#17110f") >= 5.5, `dark text on ${tone}`);
    }
  });

  it("finds the tone from an episode, and the calm blue outside a series", () => {
    for (const series of PASSAGE_SERIES) {
      for (const episode of series.episodes)
        assert.equal(episodeTone(episode.passageId), SERIES_TONE[series.id]);
    }
    assert.equal(episodeTone("no-such-episode"), "#6ea6f6");
  });

  it("has the envelope's pictures", () => {
    for (const name of ["front", "flap", "inner", "back", "wax", "card"])
      assert.ok(existsSync(`public/series-envelope/${name}.webp`), name);
  });
});
