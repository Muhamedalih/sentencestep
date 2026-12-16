/**
 * The "irisTheme" permission: one colour identity for the whole site, «آيرس» (family 1 of
 * reports/brand-identity-proposal-2026-12-16.html) in the exact periwinkle of the words path's
 * «ابدأ الجزء» button, which the owner picked as the prettiest colour on the site: #7C8CFF with dark
 * #10131F text and a #4B57B8 edge. In the light theme the same hue a step deeper (#5563DE), so it still
 * reads as text on white. One coral accent (#E07A5F) replaces the amber.
 *
 * Three levers, all plain CSS variables, so with the permission closed nothing changes:
 * 1. the site's brand and accent tokens (the greys of the pages stay as they are);
 * 2. Tailwind's colour families the components use by name: every blue, sky, indigo, violet, purple and
 *    cyan becomes the one periwinkle scale; orange, amber and yellow become coral;
 * 3. the `--lu-*` and `--th-*` hooks components read with their own colour as the fallback (the phone
 *    side menu's icon tiles, Home's maps, the logo's tile).
 *
 * Greens (right), reds (wrong), pinks and the pictures keep their colours. Unlayered and rendered after
 * LightUiStyle, so it wins over Tailwind's layers and lightUi's light values. Rendered only for whoever
 * the permission is open to.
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

const PERIWINKLE: Scale = [
  "#f0f2ff",
  "#e3e7ff",
  "#cbd2ff",
  "#abb6ff",
  "#93a0ff",
  "#7c8cff",
  "#6474ec",
  "#4b57b8",
  "#3a4390",
  "#2b3268",
  "#1b1f42",
];
const CORAL: Scale = [
  "#fdf2ee",
  "#fbe3da",
  "#f6c6b5",
  "#f0a68d",
  "#ea8d70",
  "#e07a5f",
  "#c9603f",
  "#a64c31",
  "#7f3b27",
  "#5c2b1e",
  "#3a1a12",
];

const FAMILIES: Record<string, Scale> = {
  sky: PERIWINKLE,
  blue: PERIWINKLE,
  indigo: PERIWINKLE,
  violet: PERIWINKLE,
  purple: PERIWINKLE,
  cyan: PERIWINKLE,
  orange: CORAL,
  amber: CORAL,
  yellow: CORAL,
};

const vars = (o: Record<string, string>) =>
  Object.entries(o)
    .map(([k, v]) => `--${k}:${v}`)
    .join(";");

const palette = Object.entries(FAMILIES)
  .flatMap(([name, scale]) => STEPS.map((step, i) => `--color-${name}-${step}:${scale[i]}`))
  .join(";");

const LIGHT = {
  brand: "#5563de",
  "brand-foreground": "#ffffff",
  "brand-muted": "#e3e7ff",
  accent: "#e07a5f",
  "accent-foreground": "#ffffff",
  ring: "#5563de",
  "th-logo": "#2b3268",
  "th-logo-bars": "#e3e7ff",
  "th-m-on": "#e3e7ff",
  "th-m-on-ink": "#4b57b8",
  "th-m-blue": "#5563de",
  "th-m-stop": "#f0f2ff",
  "th-m-stop-edge": "#93a0ff",
  "th-w-stop": "#f0f2ff",
  "th-w-stop-edge": "#93a0ff",
  "th-w-stop-ink": "#4b57b8",
  "th-w-stop-skip-edge": "#abb6ff",
  "th-w-stop-title": "#2b3268",
  "th-w-stop-chip": "#e3e7ff",
  "th-w-stop-chip-ink": "#4b57b8",
  "th-pill": "#5563de",
  "th-pill-ink": "#ffffff",
  "lu-tile-blue": "#e9ecff",
  "lu-tile-blue-ink": "#5563de",
  "lu-tile-purple": "#e9ecff",
  "lu-tile-purple-ink": "#5563de",
  "lu-tile-indigo": "#e9ecff",
  "lu-tile-indigo-ink": "#5563de",
  "lu-tile-teal": "#e9ecff",
  "lu-tile-teal-ink": "#5563de",
  "lu-tile-green": "#e9ecff",
  "lu-tile-green-ink": "#5563de",
  "lu-tile-pink": "#e9ecff",
  "lu-tile-pink-ink": "#5563de",
  "lu-saved-fill": "#e9ecff",
  "lu-saved-ink": "#5563de",
};

const DARK = {
  brand: "#7c8cff",
  "brand-foreground": "#10131f",
  "brand-muted": "#232845",
  accent: "#ec9479",
  "accent-foreground": "#1a0e0a",
  ring: "#7c8cff",
  "th-logo": "#2b3268",
  "th-logo-bars": "#e3e7ff",
  "th-m-on": "#232845",
  "th-m-on-ink": "#abb6ff",
  "th-m-blue": "#7c8cff",
  "th-m-stop": "#1b1f42",
  "th-m-stop-edge": "#4b57b8",
  "th-w-stop": "#1b1f42",
  "th-w-stop-edge": "#4b57b8",
  "th-w-stop-ink": "#cbd2ff",
  "th-w-stop-skip-edge": "#3a4390",
  "th-w-stop-title": "#e3e7ff",
  "th-w-stop-chip": "#232845",
  "th-w-stop-chip-ink": "#abb6ff",
  "th-pill": "#7c8cff",
  "th-pill-ink": "#10131f",
  "lu-tile-blue": "#232845",
  "lu-tile-blue-ink": "#9aa6ff",
  "lu-tile-purple": "#232845",
  "lu-tile-purple-ink": "#9aa6ff",
  "lu-tile-indigo": "#232845",
  "lu-tile-indigo-ink": "#9aa6ff",
  "lu-tile-teal": "#232845",
  "lu-tile-teal-ink": "#9aa6ff",
  "lu-tile-green": "#232845",
  "lu-tile-green-ink": "#9aa6ff",
  "lu-tile-pink": "#232845",
  "lu-tile-pink-ink": "#9aa6ff",
  "lu-saved-fill": "#232845",
  "lu-saved-ink": "#9aa6ff",
  // the day's series strip on Home: its level chip and the open level
  "lu-strip-chip": "#232845",
  "lu-strip-chip-ink": "#cbd2ff",
  "lu-strip-pick-on": "#232845",
  "lu-strip-pick-on-edge": "#4b57b8",
  "lu-strip-pick-on-ink": "#cbd2ff",
  // phase two: the day's series strip on Home, from wine with a red edge to a deep periwinkle night
  "lu-strip-bg": "linear-gradient(180deg,#171a38,#0d0f22 80%)",
  "lu-strip-edge": "rgba(124,140,255,0.33)",
  "lu-strip-tag": "rgba(35,40,69,0.9)",
  "lu-strip-tag-edge": "rgba(124,140,255,0.4)",
  "lu-strip-tag-ink": "#cbd2ff",
  "lu-strip-now": "rgba(35,40,69,0.85)",
  "lu-strip-now-edge": "rgba(236,148,121,0.5)",
  "lu-strip-now-ink": "#e3e7ff",
};

/**
 * Phase two: colours written straight into single screens, read through `--th-*` hooks with their old
 * colour as the fallback. These screens are drawn dark in both themes, so one set serves both: Home's
 * words box (laptop and phone) from green to deep periwinkle with the periwinkle button, the
 * achievements tiles all in one periwinkle, the banners' level chip, the install pop-up's gradient, and
 * the gold of the subscribe reminder and the upgrade stars as the coral accent.
 */
const SCREENS = {
  "th-stat-rgb": "124,140,255",
  "th-stat-ink": "#abb6ff",
  "th-band": "#2b3268",
  "th-band-ink": "#eef0ff",
  "th-band-sub": "#cbd2ff",
  "th-band-tag": "#e3e7ff",
  "th-band-glow": "171,182,255",
  "th-band-go": "#7c8cff",
  "th-band-go-ink": "#10131f",
  "th-chip": "#232845",
  "th-chip-ink": "#cbd2ff",
  "th-now": "#ec9479",
  "th-g1": "#4b57b8",
  "th-g2": "#7c8cff",
  "th-g3": "#abb6ff",
  "th-g2-rgb": "124 140 255",
  "th-g3-rgb": "171 182 255",
  "th-gold": "#ec9479",
  "th-gold-rgb": "236,148,121",
  "th-chosen": "#7c8cff",
  "th-chosen-ink": "#10131f",
  "th-star": "#ec9479",
  // the achievements card beside the words box: one periwinkle tile for every count, the level tag coral
  "th-ach-fill": "#232845",
  "th-ach-ink": "#abb6ff",
  "th-ach-tag": "#ec9479",
  "th-pr-video": "#abb6ff",
  // the series strip at the top of the laptop Home and the episode corner: wine and red become periwinkle
  "th-ep-red": "#4b57b8",
  "th-ep-red-bright": "#7c8cff",
  "th-ep-red-soft": "#232845",
  "th-ep-red-edge": "#3a4390",
  "th-ep-red-ink": "#e3e7ff",
  "th-ep-red-note": "#abb6ff",
  "th-ts-edge":
    "linear-gradient(110deg,rgba(203,210,255,.38),rgba(120,150,210,.22) 35%,rgba(255,255,255,.06) 60%,rgba(124,140,255,.35))",
  "th-ts-chip": "rgba(35,40,69,.85)",
  "th-ts-pill-now": "rgba(35,40,69,.8)",
  "th-ts-now-card": "linear-gradient(180deg,rgba(35,40,69,.9),rgba(20,23,44,.9))",
  "th-ts-now-icon": "rgba(124,140,255,.18)",
  "th-ts-now-ring": "rgba(124,140,255,.12)",
};

const css = [
  `html:root{${palette};${vars(SCREENS)}}`,
  `html:root:not(.dark){${vars(LIGHT)}}`,
  `html.dark{${vars(DARK)}}`,
].join("\n");

export function IrisStyle() {
  return <style>{css}</style>;
}
