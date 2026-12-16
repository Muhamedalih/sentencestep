/**
 * The "graphiteTheme" permission: one colour identity for the whole site, the «فحمي» palette of
 * reports/brand-identity-proposal-2026-12-16.html (family 5, tone 1). A soft black brand (#26272D, light
 * grey #EDEDEF in the dark theme) for the main buttons, the open tab and progress, one warm coral accent
 * (#E0775B) for the flame and the happy moments instead of the amber, a calm sage for "right" and a
 * soft red for "wrong", on neutral greys.
 *
 * Three levers, all plain CSS variables, so with the permission closed nothing changes:
 * 1. the site's own tokens (--brand, --accent, --background…), light and dark;
 * 2. Tailwind's colour families the components use by name (sky, blue, indigo, violet, purple, cyan →
 *    graphite; orange, amber, yellow, pink, fuchsia → coral; emerald, green, teal, lime → sage; red,
 *    rose → soft red), so `bg-sky-500/20` and the like follow without touching each component;
 * 3. the `--lu-*` and `--gt-*` hooks components already read with their own colour as the fallback
 *    (the phone side menu's icon tiles, Home's maps, the logo's ink).
 *
 * Illustrations (story and word covers, the series art) keep their own colours: they are pictures, not
 * the interface. Unlayered and rendered after LightUiStyle, so it wins over Tailwind's layers and over
 * lightUi's light values. Rendered only for whoever the permission is open to.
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

const GRAPHITE: Scale = [
  "#f5f5f6",
  "#ececee",
  "#dcdce0",
  "#c3c3c9",
  "#9d9da4",
  "#75757d",
  "#5a5a62",
  "#44454b",
  "#2e2f34",
  "#1f2024",
  "#141518",
];
const CORAL: Scale = [
  "#fdf2ee",
  "#fbe3da",
  "#f6c6b5",
  "#f0a68d",
  "#ea8d70",
  "#e0775b",
  "#c9603f",
  "#a64c31",
  "#7f3b27",
  "#5c2b1e",
  "#3a1a12",
];
const SAGE: Scale = [
  "#eef6f2",
  "#dcede4",
  "#badccb",
  "#92c7ac",
  "#6baf8e",
  "#4e9a78",
  "#3e8063",
  "#33664f",
  "#284f3e",
  "#1d3a2d",
  "#12241c",
];
const SOFT_RED: Scale = [
  "#fcf0ef",
  "#f9dedc",
  "#f2bcb8",
  "#e9958f",
  "#de6e67",
  "#cc4f4a",
  "#b03f3a",
  "#8e322e",
  "#6b2724",
  "#4d1d1b",
  "#301110",
];

const FAMILIES: Record<string, Scale> = {
  sky: GRAPHITE,
  blue: GRAPHITE,
  indigo: GRAPHITE,
  violet: GRAPHITE,
  purple: GRAPHITE,
  cyan: GRAPHITE,
  orange: CORAL,
  amber: CORAL,
  yellow: CORAL,
  pink: CORAL,
  fuchsia: CORAL,
  emerald: SAGE,
  green: SAGE,
  teal: SAGE,
  lime: SAGE,
  red: SOFT_RED,
  rose: SOFT_RED,
};

const vars = (o: Record<string, string>) =>
  Object.entries(o)
    .map(([k, v]) => `--${k}:${v}`)
    .join(";");

const palette = Object.entries(FAMILIES)
  .flatMap(([name, scale]) => STEPS.map((step, i) => `--color-${name}-${step}:${scale[i]}`))
  .join(";");

const LIGHT = {
  background: "#f6f6f5",
  foreground: "#1a1a1c",
  surface: "#ffffff",
  "surface-muted": "#eeeef0",
  brand: "#26272d",
  "brand-foreground": "#ffffff",
  "brand-muted": "#eeeef0",
  accent: "#e0775b",
  "accent-foreground": "#ffffff",
  success: "#3e8063",
  "success-foreground": "#ffffff",
  danger: "#cc4f4a",
  "danger-foreground": "#ffffff",
  "muted-foreground": "#6a6a70",
  border: "#e5e5e3",
  input: "#e5e5e3",
  // the logo's tile and bars (LogoMark)
  "gt-logo": "#26272d",
  "gt-logo-bars": "#f5f5f6",
  // Home's maps (home-maps.module.css)
  "gt-m-on": "#ececee",
  "gt-m-on-ink": "#26272d",
  "gt-m-blue": "#26272d",
  "gt-m-ok": "#3e8063",
  "gt-m-red": "#e0775b",
  "gt-m-stop": "#f1f1f3",
  "gt-m-stop-edge": "#9d9da4",
  "gt-m-stop-done": "#dcede4",
  "gt-w-stop": "#f1f1f3",
  "gt-w-stop-edge": "#9d9da4",
  "gt-w-stop-ink": "#26272d",
  "gt-w-stop-done": "#dcede4",
  "gt-w-stop-done-edge": "#3e8063",
  "gt-w-stop-done-ink": "#33664f",
  "gt-w-stop-skip-edge": "#c3c3c9",
  "gt-w-stop-title": "#1a1a1c",
  "gt-w-stop-chip": "#ececee",
  "gt-w-stop-chip-ink": "#44454b",
  "gt-pill": "#26272d",
  "gt-pill-ink": "#ffffff",
  "gt-tick": "#3e8063",
  "gt-tick-ink": "#ffffff",
  // the phone side menu's icon tiles and the saved chip (lightUi's light values)
  "lu-tile-blue": "#eeeef0",
  "lu-tile-blue-ink": "#26272d",
  "lu-tile-green": "#eeeef0",
  "lu-tile-green-ink": "#26272d",
  "lu-tile-purple": "#eeeef0",
  "lu-tile-purple-ink": "#26272d",
  "lu-tile-indigo": "#eeeef0",
  "lu-tile-indigo-ink": "#26272d",
  "lu-tile-pink": "#eeeef0",
  "lu-tile-pink-ink": "#26272d",
  "lu-tile-teal": "#eeeef0",
  "lu-tile-teal-ink": "#26272d",
  "lu-tile-grey": "#eeeef0",
  "lu-tile-grey-ink": "#26272d",
  "lu-saved-fill": "#eeeef0",
  "lu-saved-ink": "#26272d",
};

const DARK = {
  background: "#0e0f11",
  foreground: "#ededef",
  surface: "#17181b",
  "surface-muted": "#1f2024",
  brand: "#ededef",
  "brand-foreground": "#16171a",
  "brand-muted": "#26272c",
  accent: "#ec9479",
  "accent-foreground": "#1a0e0a",
  success: "#6baf8e",
  "success-foreground": "#0c1a12",
  danger: "#de6e67",
  "danger-foreground": "#1f0b0a",
  "muted-foreground": "#9d9da4",
  border: "#26272b",
  input: "#26272b",
  "gt-logo": "#2e2f34",
  "gt-logo-bars": "#ededef",
  "gt-m-on": "#26272c",
  "gt-m-on-ink": "#ededef",
  "gt-m-blue": "#ededef",
  "gt-m-ok": "#6baf8e",
  "gt-m-red": "#ec9479",
  "gt-m-stop": "#1c1d21",
  "gt-m-stop-edge": "#5a5a62",
  "gt-m-stop-done": "#1d3a2d",
  "gt-w-stop": "#1c1d21",
  "gt-w-stop-edge": "#5a5a62",
  "gt-w-stop-ink": "#ededef",
  "gt-w-stop-done": "#1d3a2d",
  "gt-w-stop-done-edge": "#6baf8e",
  "gt-w-stop-done-ink": "#badccb",
  "gt-w-stop-skip-edge": "#44454b",
  "gt-w-stop-title": "#ededef",
  "gt-w-stop-chip": "#1f2024",
  "gt-w-stop-chip-ink": "#c3c3c9",
  "gt-pill": "#ededef",
  "gt-pill-ink": "#16171a",
  "gt-tick": "#6baf8e",
  "gt-tick-ink": "#0c1a12",
  "lu-tile-blue": "#26272c",
  "lu-tile-blue-ink": "#ededef",
  "lu-tile-green": "#26272c",
  "lu-tile-green-ink": "#ededef",
  "lu-tile-purple": "#26272c",
  "lu-tile-purple-ink": "#ededef",
  "lu-tile-indigo": "#26272c",
  "lu-tile-indigo-ink": "#ededef",
  "lu-tile-pink": "#26272c",
  "lu-tile-pink-ink": "#ededef",
  "lu-tile-teal": "#26272c",
  "lu-tile-teal-ink": "#ededef",
  "lu-tile-grey": "#26272c",
  "lu-tile-grey-ink": "#ededef",
  "lu-saved-fill": "#26272c",
  "lu-saved-ink": "#ededef",
  // the day's series strip on Home: its level chip and the open level were indigo
  "lu-strip-chip": "#26272c",
  "lu-strip-chip-ink": "#ededef",
  "lu-strip-pick-on": "#26272c",
  "lu-strip-pick-on-edge": "#75757d",
  "lu-strip-pick-on-ink": "#ededef",
};

const css = [
  `html:root{${palette}}`,
  `html:root:not(.dark){${vars(LIGHT)}}`,
  `html.dark{${vars(DARK)}}`,
  // Home's soft page and the lesson player keep their own near-black, which this palette already is.
  `html.dark [data-soft-page],html.dark [data-grey-calm]{--background:${DARK.background}}`,
].join("\n");

export function GraphiteStyle() {
  return <style>{css}</style>;
}
