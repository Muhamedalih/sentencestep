/**
 * The "lightUi" permission: in the light theme, the screens drawn in fixed dark greys (the phone top
 * bar's buttons and side menu, the streak and language sheets, the Profile and Settings pages, the
 * laptop profile menu, the phone Video library, the Home tabs and the day's series box) take light
 * colours instead, in the soft greys and pale tinted icon tiles of the owner's reference screens.
 *
 * Every one of those colours is written in its component as `var(--lu-…, <dark value>)`, so with no
 * value here (the permission closed, or the dark theme) it stays exactly what it was. This sheet only
 * gives the light values, and only under html:not(.dark). Rendered as a <style> only for whoever the
 * permission is open to; nothing is read or requested.
 */
const LIGHT: Record<string, string> = {
  // pages, buttons, rows
  page: "var(--background)",
  pill: "#eef0f3",
  "pill-inner": "#ffffff",
  drawer: "#ffffff",
  row: "#f4f5f7",
  line: "#e6e7eb",
  mute: "#85878d",
  ink: "#1c1d21",
  "ink-soft": "#3b3d43",
  sub: "#55575d",
  press: "rgba(0,0,0,0.04)",
  soft: "rgba(0,0,0,0.06)",
  grab: "rgba(0,0,0,0.14)",
  edge: "rgba(0,0,0,0.12)",
  "flame-off": "#b9bbc0",
  "saved-fill": "#e3ebfd",
  "saved-ink": "#4a78e8",
  // the Settings and Profile cards
  card: "#ffffff",
  "card-edge": "#e8e9ed",
  "card-hover": "#f8f9fb",
  "card-hover-edge": "#d8dae0",
  field: "#f2f3f6",
  "card-line": "#e8e9ed",
  "dot-off": "#dcdee3",
  dim: "#c8cad0",
  dash: "#cfd1d7",
  placeholder: "#9a9ca2",
  bio: "#2b2d32",
  menu: "#ffffff",
  "menu-on": "#eef2fb",
  "danger-fill": "#fdeaea",
  "danger-ink": "#d93f46",
  // icon tiles: a pale fill and a full glyph of the same hue
  "tile-blue": "#e6eeff",
  "tile-blue-ink": "#3d74ee",
  "tile-green": "#ddf4e6",
  "tile-green-ink": "#1f9d55",
  "tile-purple": "#f1e8fd",
  "tile-purple-ink": "#9257e0",
  "tile-indigo": "#e9e9fd",
  "tile-indigo-ink": "#5a5bd8",
  "tile-grey": "#eceef1",
  "tile-grey-ink": "#5d6068",
  "tile-red": "#fde8e8",
  "tile-red-ink": "#e0464d",
  "tile-pink": "#fce8f2",
  "tile-pink-ink": "#d63a80",
  "tile-teal": "#dcf3f0",
  "tile-teal-ink": "#0f8f84",
  // the phone Video library
  "vid-thumb": "#e9ebef",
  "vid-badge": "rgba(255,255,255,0.92)",
  "vid-badge-ink": "#1c1d21",
  // the Home tabs (two maps): a white raised tab on a light grey track
  "tabs-track": "#eef0f3",
  "tabs-on": "#ffffff",
  "tabs-on-ink": "#1c1d21",
  "tabs-on-shadow": "0 1px 3px rgba(16,24,40,0.1), 0 1px 2px rgba(16,24,40,0.06)",
  // the day's series box on Home
  "strip-bg": "linear-gradient(180deg,#fff6f6 0%,#f6f7fb 85%)",
  "strip-edge": "rgba(214,82,91,0.22)",
  "strip-ink": "#1c1d21",
  "strip-art": "0.13",
  "strip-tag": "#fdebec",
  "strip-tag-edge": "rgba(214,82,91,0.3)",
  "strip-tag-ink": "#b23a44",
  "strip-chip": "#e7eafc",
  "strip-chip-ink": "#3544a8",
  "strip-sub": "#6b7079",
  "strip-ring": "#ffffff",
  "strip-ring-track": "#e7e8ec",
  "strip-pill": "#ffffff",
  "strip-pill-edge": "#e6e7eb",
  "strip-pill-ink": "#33363d",
  "strip-pill-dot": "rgba(0,0,0,0.22)",
  "strip-now": "#fdeeef",
  "strip-now-edge": "rgba(214,82,91,0.35)",
  "strip-now-ink": "#b23a44",
  "strip-done-ink": "#2f9e52",
  "strip-done-dot-ink": "#ffffff",
  "strip-pick": "#ffffff",
  "strip-pick-edge": "#e6e7eb",
  "strip-pick-ink": "#33363d",
  "strip-pick-sub": "#868a93",
  "strip-pick-on": "#e7eafc",
  "strip-pick-on-edge": "#8f9be6",
  "strip-pick-on-ink": "#2f3c9e",
  "strip-cov": "#e9ebef",
  // the episode sheet of the series map: its main button
  big: "#4a86f5",
  "big-ink": "#ffffff",
};

const css = `html:not(.dark){${Object.entries(LIGHT)
  .map(([name, value]) => `--lu-${name}:${value}`)
  .join(";")}}`;

export function LightUiStyle() {
  return <style>{css}</style>;
}
