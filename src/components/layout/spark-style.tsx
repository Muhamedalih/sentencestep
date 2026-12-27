/**
 * The "sparkIdentity" permission: the site takes the identity of «شرارة»
 * (reports/spark-identity-2026-12-18.html), a pink flame-drop in the colour of the streak flame.
 *
 * Plain CSS variables, so with the permission closed nothing changes:
 * 1. `--spark*` tokens the spark's own pieces read (the logo's spark and full stop, the finish
 *    pages' main button), each with today's look as its fallback;
 * 2. the accent (the coral the iris palette gave it) and Tailwind's orange, amber and yellow become
 *    the spark's pink; the periwinkle brand stays for the other buttons, tabs and links;
 * 3. inside a lesson, the bar under the letter being typed and the progress bar turn pink, and the
 *    bar stays still (its blink read as a jump while typing, owner 2026-12-18).
 *
 * In the light theme pink text is a step deeper (#D81B55, 5:1 on white). Rendered after IrisStyle
 * and GoldStarsStyle, so it wins over both, and only for whoever the permission is open to.
 */

type Scale = readonly [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

const PINK: Scale = [
  "#fff0f4",
  "#ffe1e9",
  "#ffc2d3",
  "#ff9bb5",
  "#ff6f92",
  "#ff3d6e",
  "#e8235a",
  "#c21f4c",
  "#9b1a3f",
  "#6e1430",
  "#430b1d",
];

const vars = (o: Record<string, string>) =>
  Object.entries(o)
    .map(([k, v]) => `--${k}:${v}`)
    .join(";");

const palette = ["orange", "amber", "yellow"]
  .flatMap((name) => STEPS.map((step, i) => `--color-${name}-${step}:${PINK[i]}`))
  .join(";");

const ALL = {
  spark: "#ff3d6e",
  "spark-deep": "#ff2d63",
  "spark-soft": "#ff6f92",
  "spark-edge": "#c21f4c",
  "spark-ink": "#22070f",
  // the logo: the spark on the top step and the pink full stop (see layout/logo.tsx)
  "spark-on": "inline",
  "spark-off": "none",
  "spark-wordmark": '"Spark Wordmark", var(--font-sans)',
  // loading screens and the missing page (see spark/spark-swap.tsx)
  "spark-swap-on": "contents",
  "spark-swap-off": "none",
  // the main button of the finish pages
  "spark-cta": "#ff3d6e",
  "spark-cta-ink": "#22070f",
  "spark-cta-edge": "#c21f4c",
  // the gold of the subscribe reminder that the iris palette had made coral
  "th-gold": "#ff3d6e",
  "th-gold-rgb": "255,61,110",
};

const LIGHT = {
  accent: "#d81b55",
  "accent-foreground": "#ffffff",
  "spark-text": "#d81b55",
};

const DARK = {
  accent: "#ff3d6e",
  "accent-foreground": "#22070f",
  "spark-text": "#ff6f92",
};

/**
 * The wordmark's face, Fredoka 600 (Latin, SIL Open Font License), served from public/fonts. Declared
 * here, inside the permission's style, so nobody outside it has the face or downloads it.
 */
const WORDMARK_FONT =
  '@font-face{font-family:"Spark Wordmark";src:url(/fonts/fredoka-600-latin.woff2) format("woff2");font-weight:600;font-style:normal;font-display:swap;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}';

const css = [
  WORDMARK_FONT,
  `html:root{${palette};${vars(ALL)}}`,
  `html:root:not(.dark){${vars(LIGHT)}}`,
  `html.dark{${vars(DARK)}}`,
  ".lesson-shell{--lesson-underline:#ff3d6e}",
  '.lesson-shell [data-slot="progress"]>div>div{background:#ff3d6e}',
  // Dictation's streak chip, its praise and its help bar keep the gold they had before the accent turned
  // (owner, 2026-12-27): what stands inside [data-gold] reads the accent as that gold.
  "[data-gold]{--accent:oklch(0.78 0.16 75);--accent-foreground:oklch(0.24 0.05 75);--color-accent:var(--accent)}",
  "html.dark [data-gold]{--accent:oklch(0.78 0.15 75);--accent-foreground:oklch(0.2 0.04 75)}",
].join("\n");

export function SparkStyle() {
  return <style>{css}</style>;
}
