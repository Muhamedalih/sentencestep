import { PASSAGE_SERIES } from "@/lib/passages/series";
import { DEFAULT_SCENE_ACCENT, SERIES_ACCENT } from "@/lib/passages/series-art";

/**
 * The colours of the sealed guess (permission guessEnvelope): the paper is the same for every series,
 * the wax, the envelope's lining and the main button take the series' own colour.
 */
export interface EnvelopeColours {
  accent: string;
  /** The accent for words on the dark page. */
  accentLight: string;
  wax: string;
  waxFace: string;
  waxInk: string;
  lining: string;
}

/** The OKLCH hue (whole degrees) and chroma of a "#rrggbb" colour. */
export function hueAndChroma(hex: string): { hue: number; chroma: number } {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    hue: Math.round((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
    chroma: Math.hypot(x, y),
  };
}

/** The colours for the series this episode belongs to. */
export function envelopeColours(passageId: string): EnvelopeColours {
  const series = PASSAGE_SERIES.find((one) =>
    one.episodes.some((episode) => episode.passageId === passageId),
  );
  const accent = (series && SERIES_ACCENT[series.id]) || DEFAULT_SCENE_ACCENT;
  // Deeper than the accent, and as calm as it is: a quiet green gets a quiet green wax.
  const { hue, chroma } = hueAndChroma(accent);
  const tone = (lightness: number, times: number) =>
    `oklch(${lightness} ${(chroma * times).toFixed(3)} ${hue})`;
  return {
    accent,
    accentLight: tone(0.79, 1),
    wax: tone(0.46, 1.5),
    waxFace: tone(0.52, 1.55),
    waxInk: tone(0.92, 0.27),
    lining: tone(0.58, 1.2),
  };
}
