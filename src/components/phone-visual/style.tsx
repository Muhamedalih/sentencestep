import { Cairo } from "next/font/google";

/**
 * Permission phoneVisual, as CSS: rendered only for whoever it is open to (LearnerProviders).
 *
 * - The two text fixes, at every width: a sentence of an Arabic translation reads from the right, so its
 *   full stop stands at its end, and «~4 د متبقية» keeps its own order inside the English-ordered row.
 *   The line keeps starting on the left, as the whole site does.
 * - From here down phones only (below 768px): Arabic text is set in Cairo, after Inter, which has no
 *   Arabic letters. `adjustFontFallback: false` as for Inter (see root-html-shell.tsx): the generated
 *   fallback is Arial, which would catch the Arabic before Cairo has arrived.
 */
const cairo = Cairo({
  subsets: ["arabic"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/** The mock-up's colours (reports/site-visual-mobile-v2-2026-12-23.html), dark first and then light. */
const DARK = {
  bg: "#131417",
  sf: "#1d1f23",
  sf2: "#282a30",
  ln: "rgba(255,255,255,.09)",
  ink: "#f1f2f5",
  sub: "#b1b6c0",
  dim: "#979ca7",
  cream: "#f3efe4",
  "cream-ink": "#1b1a16",
  ok: "#2f9e63",
  okt: "#62c792",
  spark: "#ff3d6e",
  iris: "#98a4ff",
  bad: "#e8705f",
  gt: "#2b2e36",
  gn: "#393d48",
  gs: "#0a0b0d",
  gr: "#7c8bf5",
  ge: "#4653bd",
  gk: "#5a67c8",
  gke: "#38439a",
  rd: "#35a567",
  card: "#f7f4ec",
  "card-edge": "#cfc9b8",
};
const LIGHT = {
  bg: "var(--background)",
  sf: "#fff",
  sf2: "#e8e9ed",
  ln: "rgba(12,16,30,.12)",
  ink: "#17191e",
  sub: "#4c525d",
  dim: "#626975",
  cream: "#1c2250",
  "cream-ink": "#fff",
  ok: "#23834f",
  okt: "#1f7a49",
  spark: "#ff3d6e",
  iris: "#3f4bb0",
  bad: "#b8402f",
  gt: "#dfe1e8",
  gn: "#fff",
  gs: "#c6cad6",
  gr: "#3b479f",
  ge: "#262f74",
  gk: "#5866c2",
  gke: "#47549f",
  rd: "#2f9e63",
  card: "#fff",
  "card-edge": "#d9dbe3",
};
const tokens = (colors: Record<string, string>) =>
  Object.entries(colors)
    .map(([name, value]) => `--pv-${name}:${value}`)
    .join(";");

// `html:root`, because globals.css sets both on `:root`, which a plain `html` does not beat.
const cairoVars = [
  `--font-sans:var(--font-inter),${cairo.style.fontFamily},ui-sans-serif,system-ui,-apple-system,"Segoe UI","Noto Sans Arabic",sans-serif;`,
  `--font-arabic:var(--font-inter),${cairo.style.fontFamily},"Noto Sans Arabic","Segoe UI",ui-sans-serif,system-ui,Tahoma,Arial,sans-serif`,
].join("");
const cairoRule = `html:root{${cairoVars}}`;

const css = [
  `[data-own-dir]{unicode-bidi:plaintext;text-align:left}`,
  `@media (max-width:767.98px){`,
  cairoRule,
  // One background for every page of the phone, the lesson included.
  `html.dark,html.dark [data-soft-page],html.dark .lesson-shell{--background:${DARK.bg}}`,
  `html.dark body,html.dark [data-soft-page],html.dark body:has(.lesson-shell){background-color:${DARK.bg}}`,
  `}`,
  `html{${tokens(LIGHT)};--pv-ease:cubic-bezier(.22,.9,.28,1);--pv-pad:14px}`,
  `html.dark{${tokens(DARK)}}`,
].join("");

/** Permission laptopVisual: the same Arabic letters from 768px up. The page keeps its own background there. */
const laptopCss = `@media (min-width:768px){${cairoRule}html:root,html.dark{--pv-bg:var(--background)}}`;

export function PhoneVisualStyle({ laptop = false }: { laptop?: boolean }) {
  return <style>{laptop ? css + laptopCss : css}</style>;
}

/**
 * Permission storyLessonLaptop: a story's lesson from 768px up, for whoever does not have the rest of the
 * new look. The same colours, Arabic letters, full stop on the right side and pink line under the letter
 * (SparkStyle's, inside a lesson), kept inside that one screen: nothing outside `[data-laptop-lesson]` changes.
 */
const storyLessonCss = [
  `@media (min-width:768px){`,
  `[data-laptop-lesson]{${tokens(LIGHT)};${cairoVars};--lesson-underline:${LIGHT.spark};font-family:var(--font-sans)}`,
  `html.dark [data-laptop-lesson]{${tokens({ ...DARK, bg: "var(--background)" })}}`,
  `[data-laptop-lesson] [data-own-dir]{unicode-bidi:plaintext;text-align:left}`,
  `}`,
].join("");

export function StoryLessonLaptopStyle() {
  return <style>{storyLessonCss}</style>;
}
