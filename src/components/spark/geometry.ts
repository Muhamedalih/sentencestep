/**
 * «شرارة», the site's character (reports/spark-identity-2026-12-18.html): a pink flame-drop in a
 * 120 × 120 box standing on the line y = 108: a circle (r 32 at 60,78) with a flame tip leaning
 * right (63,15), a lighter core inside and two navy eyes on y = 80. Pure data, so a server page, a
 * client component and an SVG drawn inside another SVG all use the same shape.
 */

export const SPARK_PINK = "#FF3D6E";
export const SPARK_DEEP = "#FF2D63";
export const SPARK_SOFT = "#FF6F92";
export const SPARK_EDGE = "#C21F4C";
/** Text on a pink surface: white on #FF3D6E is only 3.4:1, this is 5.6:1. */
export const SPARK_INK = "#22070F";
export const SPARK_EYES = "#2B3268";
export const SPARK_CORE = "#FFB9CA";
/** The sleepy, dimmed spark (the streak is at risk). */
export const SPARK_DIM_LOW = "#C98A9B";
export const SPARK_DIM_HIGH = "#E6B8C4";

/** The body grows with the streak: one tongue, two tongues (14 days), the full flame (30 days). */
export type SparkShape = "front" | "two" | "big";

export const SPARK_BODY: Record<SparkShape, string> = {
  front:
    "M60 108C40 108 28 94 28 78C28 62 40 52 49 41C55 33 57 25 63 15C66 26 72 33 80 43C88 53 92 64 92 78C92 94 80 108 60 108Z",
  two: "M60 108C39 108 26 94 26 77C26 61 37 51 44 41C47 47 50 49 53 48C53 36 57 26 63 14C67 26 72 33 80 43C88 53 94 64 94 77C94 94 81 108 60 108Z",
  big: "M60 108C38 108 24 94 24 76C24 60 34 50 40 40C42 47 46 50 50 50C50 38 56 26 64 12C68 24 72 30 78 38C80 42 84 44 88 40C94 52 96 64 96 76C96 94 82 108 60 108Z",
};

export const SPARK_CORE_PATH =
  "M60 102C49 102 42 94 42 85C42 76 49 70 54 63C57 59 59 55 61 50C63 56 67 61 71 67C75 73 78 79 78 86C78 95 70 102 60 102Z";

/**
 * The ten faces, each tied to one place on the site: idle (logo, bars), happy (a lesson done), proud
 * (a new streak stage), excited (a record), wow (30 and 100 days), wink (notifications), think (empty
 * pages), sleepy (streak at risk), miss (back after a break), oops (page not found, offline).
 */
export type SparkFace =
  | "idle"
  | "happy"
  | "proud"
  | "excited"
  | "wow"
  | "wink"
  | "think"
  | "sleepy"
  | "miss"
  | "oops"
  | "none";

/** The box the character fills in its 120 grid (the big body is the widest, 24…96 by 12…108). */
export const SPARK_VIEWBOX = "20 8 80 104";
export const SPARK_ASPECT = 80 / 104;

/** Which body and how large for a streak of `days` (the growth stages 1 / 3 / 7 / 14 / 30 / 100). */
export function sparkStage(days: number): { shape: SparkShape; scale: number; halo: boolean } {
  if (days >= 100) return { shape: "big", scale: 1, halo: true };
  if (days >= 30) return { shape: "big", scale: 1, halo: false };
  if (days >= 14) return { shape: "two", scale: 1, halo: false };
  if (days >= 7) return { shape: "front", scale: 1, halo: false };
  if (days >= 3) return { shape: "front", scale: 0.8, halo: false };
  return { shape: "front", scale: 0.66, halo: false };
}
