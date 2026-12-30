/**
 * The colours of the Home cards (permission "homeCards"), all in this one file so they can be changed
 * without touching a layout.
 *
 * A card is nearly black like the page: one very dark, almost neutral base (a hair of its section's
 * hue), a wash of that hue in the top corner that is barely there, and a neutral white hairline, so
 * nothing on the page glows. The bright colours live in the art on the card (white paper sheets with
 * real shadows, a story page, an audio orb, the YouTube player), which is drawn from the `PAPER`,
 * `ORB`, `STORY_PAGE` and `VIDEO_SCENE` groups below. `TINT` scales the wash of every card at once
 * (1 = as built, 0 = flat dark).
 */
export interface CardColors {
  /** The card's flat base colour (the colour a shade has to fade into). */
  base: string;
  /** The card's background: the wash of its hue over the base (a CSS `background` value). */
  background: string;
  /** The hairline round the card. */
  edge: string;
  /** The small tag in the card's corner: its fill and its hairline. */
  chip: string;
  chipEdge: string;
  /** Small print on the card (the line under the title, the «next» label). */
  soft: string;
  /** A light tone of the card's hue, for dots, the tag's text and small marks. */
  accent: string;
}

/** How strongly a card's corner wash shows (see above). */
const TINT = 1;

function alpha(value: number): number {
  return Math.round(value * TINT * 1000) / 1000;
}

/** A card: its near-black base, the hue of its corner wash and how much of it shows (a few percent), and a muted light tone for the tag's text and the small dot. */
function tone(hue: string, base: string, accent: string, wash = 0.045): CardColors {
  return {
    base,
    background: `radial-gradient(110% 125% at 0% 0%,rgba(${hue},${alpha(wash)}) 0%,rgba(${hue},0) 62%),${base}`,
    edge: "rgba(255,255,255,0.085)",
    chip: "rgba(255,255,255,0.055)",
    chipEdge: "rgba(255,255,255,0.11)",
    soft: "rgba(255,255,255,0.58)",
    accent,
  };
}

export const HOME_CARD_COLORS = {
  /** Passages: black with a trace of blue. */
  passages: tone("120,150,230", "#0c0d10", "#a7b0c6"),
  /** Stories: black with a trace of plum. */
  stories: tone("180,130,200", "#0e0c0f", "#b9a7c4"),
  /** Video: YouTube's own dark grey, no wash. */
  video: tone("255,255,255", "#0e0e0e", "#c4c4c4", 0.025),
  /** Words: black with a trace of indigo, the site's own brand hue. */
  words: tone("124,131,240", "#0d0d11", "#b0b3d3"),
  /** The daily lesson side of the «keep learning» card, and the daily-tasks box. */
  lesson: tone("124,131,240", "#0c0c0f", "#b0b3d3"),
} as const satisfies Record<string, CardColors>;

export type HomeCardColorKey = keyof typeof HOME_CARD_COLORS;

/**
 * The grey look of Home (permission "greyCalm"): a soft grey page, a darker side menu, and ONE flat
 * colour per card in the hue of its section (no wash, no gradient), each with a lighter edge of the same
 * hue and small corners. The fills are hsl(hue, saturation, 14%) and the edges the same hue at 28%
 * lightness, as shown in the approved mock-up (reports/home-grey-calm-v2-2026-11-15.html, midnight
 * violet, flat, 8 px): Stories H258 S38, Passages H214 S38, Video H2 S52 (YouTube's red), Words and the
 * lesson side H236 S34, the level panel and the tasks capsule H220 S6 (neutral). The art on the cards
 * (paper, book, player, orb) is not recoloured.
 */
function flatCard(base: string, edge: string, accent: string): CardColors {
  return {
    base,
    background: base,
    edge,
    chip: "rgba(255,255,255,0.06)",
    chipEdge: `color-mix(in srgb,${edge} 88%,#fff 12%)`,
    soft: "rgba(255,255,255,0.58)",
    accent,
  };
}

export const GREY = {
  /** The page behind everything, the side menu and the line that closes it, the open item and the others' text. */
  page: "#0e0f11",
  side: "#090a0b",
  sideEdge: "#171a1d",
  sideActive: "#202124",
  sideText: "#a1a5ab",
  colors: {
    stories: flatCard("#1e1631", "#3f325d", "#b8abd9"),
    passages: flatCard("#162231", "#32455d", "#abbfd9"),
    video: flatCard("#361211", "#652c2a", "#daaba9"),
    words: flatCard("#181930", "#34375b", "#adb0d7"),
    lesson: flatCard("#181930", "#34375b", "#adb0d7"),
    /** The level panel and the tasks capsule. */
    neutral: flatCard("#222326", "#44464b", "#bec1c5"),
  },
  /** Small corners: a card, a small tile, a button, a tag, the tasks capsule, and a menu item. */
  radius: { card: 8, tile: 6, button: 8, chip: 6, capsule: 8, nav: 8 },
  /** The Stories tile of the achievements panel follows the Stories hue (violet, H258). */
  storiesTile: { rgb: "var(--th-stat-rgb,131,97,209)", ink: "var(--th-stat-ink,#bba8e6)" },
  /** The line between the panel's groups. */
  hairline: "rgba(255,255,255,0.07)",
  /** The tasks capsule's wash as the day's tasks are done (indigo; green once the day is done is the usual one). */
  wash: { from: "rgba(124,131,240,0.15)", to: "rgba(124,131,240,0.05)" },
} as const;

/** The colours of one Home card: the grey look's when it is open for this visitor, the usual ones otherwise. */
export function homeCardColors(grey: boolean, key: HomeCardColorKey): CardColors {
  return grey ? GREY.colors[key] : HOME_CARD_COLORS[key];
}

/** The white paper of the art: sheets, the word cards, the question box and the marks drawn on them. */
export const PAPER = {
  /** A sheet's face, and the two sheets stacked behind it. */
  sheet: "linear-gradient(180deg,#fcfbf7 0%,#f2f0e9 100%)",
  back1: "#e3e0d7",
  back2: "#cdc9be",
  /** The shadow of the top sheet, and of the ones behind it. */
  shadow: "0 26px 44px -16px rgba(0,0,0,0.78),0 2px 6px rgba(0,0,0,0.4)",
  stackShadow: "0 14px 26px -10px rgba(0,0,0,0.6)",
  /** Ink for titles and words on paper. */
  ink: "#1a2236",
  /** The short rule under a sheet's title. */
  rule: "#5b7cfa",
  /** A line of text, and the same line when it is the highlighted one. */
  line: "#cfd4de",
  lineMarked: "#aab5cc",
  /** The highlighter (pale blue, never yellow). */
  highlight: "#c3d6ff",
  /** The question box on the sheet. */
  box: "#f8f6ef",
  boxEdge: "#e1ded4",
  boxLabel: "#8a90a3",
  boxTick: "#b7bdcc",
  boxRight: "#26a269",
  boxOption: "#d7dbe4",
  boxOptionRight: "#a9dcc2",
  /** A word card: the Arabic meaning under the word, and (with no meaning) the two lines in its place (the first one tinted). */
  wordMeaning: "#56607a",
  wordLine: "#aab1fb",
  wordLineSoft: "#d9dce6",
  wordShadow: "0 14px 22px -10px rgba(0,0,0,0.75),0 2px 4px rgba(0,0,0,0.35)",
  /** The name of the lesson a word came from, at the foot of its card (the words bank only). */
  wordSource: "#8a90a3",
} as const;

/** The round audio mark on the Passages sheet. */
export const ORB = {
  background: "radial-gradient(circle at 32% 26%,#6c94ff,#3058dc 58%,#2241b0)",
  shadow: "0 0 0 7px rgba(80,120,255,0.16),0 16px 30px -6px rgba(20,40,150,0.75)",
  bar: "#ffffff",
} as const;

/**
 * The story's picture: a hardcover book standing on the Stories card (the Passages card keeps white
 * paper sheets, so the two cards no longer share a silhouette). A dusty-raspberry cover shaded
 * towards the spine, a cream frame, the story's first letter in cream, two cream lines, and the
 * block of pages showing at the edge and the foot.
 */
export const STORY_BOOK = {
  cover: "linear-gradient(135deg,#ac4e73 0%,#933f64 55%,#7c3454 100%)",
  coverEdge: "inset 0 0 0 1px rgba(255,255,255,0.07)",
  /** The spine's shading, from the binding out. */
  spine: "linear-gradient(90deg,rgba(0,0,0,0.3),rgba(255,255,255,0.1) 55%,rgba(0,0,0,0.12))",
  /** The first page under the cover (what shows when it opens) and the lines written on it. */
  page: "#f1ebde",
  pageLine: "rgba(147,63,100,0.28)",
  /** The cream of the letter, the frame and the lines on the cover. */
  ink: "#f6ead6",
  frame: "rgba(246,234,214,0.5)",
  line: "rgba(246,234,214,0.5)",
  /** The page block under the cover (thin alternating leaves) and the book's shadow. */
  pages: "repeating-linear-gradient(90deg,#f1ebde 0 2px,#d8d1c2 2px 3px)",
  shadow: "0 26px 44px -16px rgba(0,0,0,0.85)",
} as const;

/**
 * The achievements panel: one small tile per number, tinted with the hue of the section it counts
 * (Stories plum, Video YouTube red, sentences the Passages blue, words the brand indigo). `rgb` is
 * the tint, `ink` the icon's colour on it.
 */
export const STATS = {
  hairline: "rgba(255,255,255,0.08)",
  /** The bar toward the next level: its track (the fill is the site's own primary colour). */
  track: "rgba(255,255,255,0.1)",
  tiles: {
    stories: { rgb: "var(--th-stat-rgb,180,130,200)", ink: "var(--th-stat-ink,#dcb8ea)" },
    videos: { rgb: "var(--th-stat-rgb,255,82,72)", ink: "var(--th-stat-ink,#ff8d85)" },
    lines: { rgb: "var(--th-stat-rgb,120,150,230)", ink: "var(--th-stat-ink,#a9c0ff)" },
    words: { rgb: "var(--th-stat-rgb,124,131,240)", ink: "var(--th-stat-ink,#bfc2ff)" },
  },
} as const;

/**
 * The Video card's frame, drawn as a YouTube player: a quiet shot (sky, hills, water), the title strip
 * on top, the dark play button that turns red under the pointer, the red progress line with its dot
 * and the control row. The red is YouTube's own and is the only saturated colour on the card.
 */
export const VIDEO_SCENE = {
  scene:
    "linear-gradient(180deg,#19505b 0%,#348a92 30%,#86cbc9 50%,#cdeee4 58%,#379099 58.4%,#1b6169 100%)",
  hillNear: "#0f3f3c",
  hillFar: "#14554c",
  rain: "repeating-linear-gradient(105deg,rgba(255,255,255,0.065) 0 1px,transparent 1px 11px)",
  water: "repeating-linear-gradient(180deg,rgba(255,255,255,0.08) 0 2px,transparent 2px 8px)",
  /** The fades that carry the title strip (top) and the controls (bottom). */
  fadeTop: "linear-gradient(180deg,rgba(0,0,0,0.62),transparent)",
  fadeBottom: "linear-gradient(0deg,rgba(0,0,0,0.7),transparent)",
  /** YouTube's red: the progress line, its dot, the big play button under the pointer, the logo. */
  red: "#ff0000",
  /** The big play button at rest (YouTube's dark rounded rectangle). */
  playRest: "rgba(33,33,33,0.82)",
  /** The line under the played part of the progress line. */
  track: "rgba(255,255,255,0.3)",
  /** The round mark beside the title (the channel's picture). */
  avatar: "linear-gradient(135deg,#5b6770,#2f373d)",
  shadow: "0 26px 44px -16px rgba(0,0,0,0.85),0 0 0 1px rgba(255,255,255,0.1)",
} as const;

/**
 * The daily-tasks box (the strip and the card that opens under it): indigo like the lesson card, with
 * the next task's tile, the three-part tracker, the freeze pill, and, once opened, the step rail
 * (a green disc for a finished step, an indigo ring for the current one, a grey ring for the rest).
 */
export const TASKS = {
  /** The hairline between the strip's groups, and the one under each row of the opened card. */
  hairline: "rgba(255,255,255,0.08)",
  rowLine: "rgba(255,255,255,0.07)",
  /** The tile with the next task's icon (green with a tick once the day is done). */
  tile: {
    background: "linear-gradient(160deg,rgba(124,131,240,0.26),rgba(124,131,240,0.1))",
    border: "rgba(124,131,240,0.34)",
    ink: "#c3c6ff",
  },
  tileDone: {
    background: "linear-gradient(160deg,rgba(62,194,122,0.24),rgba(62,194,122,0.08))",
    border: "rgba(62,194,122,0.38)",
    ink: "#6fe6a4",
  },
  /** The tracker: one part per task. */
  segment: {
    idle: "rgba(255,255,255,0.12)",
    fill: "var(--primary)",
    current: "rgba(124,131,240,0.55)",
  },
  /** The calm look's capsule: the wash that fills it as the day's tasks are done (indigo, green once the day is done). */
  wash: {
    from: "rgba(124,131,240,0.22)",
    to: "rgba(124,131,240,0.07)",
    done: "linear-gradient(90deg,rgba(62,194,122,0.16),rgba(62,194,122,0.08))",
  },
  /** The «streak freezes left» pill. */
  freeze: { background: "rgba(56,189,248,0.1)", border: "rgba(56,189,248,0.28)", ink: "#7dd3fc" },
  /** The same count as plain text, with no pill (the daily tasks as three steps). */
  freezeQuiet: "rgba(125,211,252,0.78)",
  /** The round button that opens the box. */
  chevron: { border: "rgba(255,255,255,0.12)", hover: "rgba(255,255,255,0.06)" },
  /** The step rail of the opened card. */
  disc: {
    idle: { border: "rgba(255,255,255,0.16)", background: "transparent", ink: "#8e8e99" },
    current: {
      border: "var(--primary)",
      background: "rgba(124,131,240,0.2)",
      ink: "#d3d5ff",
      halo: "rgba(124,131,240,0.1)",
    },
    done: { border: "rgba(62,194,122,0.5)", background: "rgba(62,194,122,0.16)", ink: "#6fe6a4" },
  },
  rail: { idle: "rgba(255,255,255,0.1)", done: "rgba(62,194,122,0.5)" },
  /** The XP pill at a row's end. */
  xp: {
    idle: { background: "rgba(255,255,255,0.06)", ink: "#9a9aa3" },
    current: { background: "rgba(124,131,240,0.16)", ink: "#c9cbff" },
    done: { background: "rgba(62,194,122,0.14)", ink: "#6fe6a4" },
  },
  /** The level mark («A2») in a row's detail line. */
  level: { border: "rgba(255,255,255,0.16)", ink: "#c8c8cf" },
  /** A finished row's title, and the line saying why the current step matters. */
  doneTitle: "#b7bac6",
  why: "#b9bbd6",
  /** The small print of the opened card's heading line. */
  reward: "#a3a6d6",
} as const;

/**
 * Home's episode corner (permission episodeCorner), the «حلقة اليوم» corner that takes the daily-tasks
 * strip's place, and the card it opens. Values as in the approved mock-up
 * (reports/episode-corner-mockup-2026-11-29.html).
 */
export const EPISODE = {
  corner: "linear-gradient(180deg,#141116,#0e0f13)",
  cornerEdge: "#3a2a2f",
  cornerEdgeOpen: "#4a3036",
  cover: "linear-gradient(160deg,#c4545c,#8e2f37)",
  paper: "#f4efe6",
  card: "#101116",
  panel: "#15171d",
  line: "#2e323d",
  text: "#f2f3f5",
  mute: "#9aa0ab",
  dim: "#5f6571",
  body: "#c9ccd3",
  green: "#3fb871",
  greenSoft: "#16301f",
  greenEdge: "#2a5a3b",
  red: "var(--th-ep-red,#b8474f)",
  redBright: "var(--th-ep-red-bright,#e2636b)",
  redSoft: "var(--th-ep-red-soft,#3a1a1e)",
  redEdge: "var(--th-ep-red-edge,#5a2c32)",
  redInk: "var(--th-ep-red-ink,#f1c9cc)",
  redNote: "var(--th-ep-red-note,#e88a91)",
  ringFill: "rgba(14,15,19,.6)",
} as const;

/**
 * The drawn poster at the top of the episode corner, one per series: its sky and ground, the dark
 * shapes, the roof or paper white, and the lit thing. No yellow (the lamps glow rose).
 */
export const EPISODE_POSTER = {
  "seven-days-of-snow": {
    sky: "linear-gradient(180deg,#14213a 0%,#26395c 62%,#c9d6e8 63%,#9fb0c9 100%)",
    far: "#1a2946",
    near: "#10192c",
    solid: "#0e1424",
    pale: "#dbe4f2",
    glow: "#f1c9cc",
  },
  "red-book": {
    sky: "linear-gradient(180deg,#1b1420 0%,#2c1d2c 70%,#3a2630 71%,#24171f 100%)",
    far: "#241a2b",
    near: "#4a3550",
    solid: "#a8404a",
    pale: "#e9ddd0",
    glow: "#f1c9cc",
  },
  "painted-house": {
    sky: "linear-gradient(180deg,#183240 0%,#2d5560 66%,#3f6b4f 67%,#26452f 100%)",
    far: "#234550",
    near: "#1c3a2a",
    solid: "#b8605a",
    pale: "#e9ddd0",
    glow: "#8fd0d8",
  },
  "a-car-called-betty": {
    sky: "linear-gradient(180deg,#1a1828 0%,#3a2d4a 64%,#4a3540 65%,#1c1720 100%)",
    far: "#2a2338",
    near: "#120f18",
    solid: "#b8605a",
    pale: "#e3d6c4",
    glow: "#f1c9cc",
  },
  "the-other-me": {
    sky: "linear-gradient(180deg,#18161f 0%,#272236 70%,#2e2838 71%,#121017 100%)",
    far: "#241f30",
    near: "#3d5a45",
    solid: "#b8605a",
    pale: "#e9ddd0",
    glow: "#f1c9cc",
  },
  "the-ghostwriter": {
    sky: "linear-gradient(180deg,#14171c 0%,#1f2733 70%,#2a2f38 71%,#0f1115 100%)",
    far: "#1d2430",
    near: "#0f1115",
    solid: "#b8605a",
    pale: "#e9ddd0",
    glow: "#f1c9cc",
  },
  "six-penguins": {
    sky: "linear-gradient(180deg,#0f1a29 0%,#18324a 70%,#22384c 71%,#0b1420 100%)",
    far: "#1b3550",
    near: "#0b1420",
    solid: "#5c82ac",
    pale: "#f6efe2",
    glow: "#cfe0ea",
  },
  "one-goal-season": {
    sky: "linear-gradient(180deg,#121c18 0%,#1c3028 66%,#264a36 67%,#14201b 100%)",
    far: "#22392f",
    near: "#0d1612",
    solid: "#8a6150",
    pale: "#efe9dc",
    glow: "#e7f0e4",
  },
  "line-three": {
    sky: "linear-gradient(180deg,#151327 0%,#241f3d 70%,#2a2547 71%,#0f0d1c 100%)",
    far: "#2a2547",
    near: "#0f0d1c",
    solid: "#c25560",
    pale: "#b3abc9",
    glow: "#e6c9c4",
  },
  "employee-of-the-year": {
    sky: "linear-gradient(180deg,#19181e 0%,#2a2933 70%,#33303a 71%,#121116 100%)",
    far: "#2b2f3b",
    near: "#121116",
    solid: "#5d7597",
    pale: "#efe6d8",
    glow: "#f1c9cc",
  },
  "same-class": {
    sky: "linear-gradient(180deg,#141b24 0%,#1f2a36 70%,#28323e 71%,#0f141b 100%)",
    far: "#1f3a33",
    near: "#0f141b",
    solid: "#b23a48",
    pale: "#dfe7f0",
    glow: "#e8eef4",
  },
  "the-house-on-palm-street": {
    sky: "linear-gradient(180deg,#132026 0%,#1d3138 70%,#22383a 71%,#0c1519 100%)",
    far: "#1f3a3c",
    near: "#0c1519",
    solid: "#3f74b5",
    pale: "#f2ece2",
    glow: "#f1c9cc",
  },
  "no-signal": {
    sky: "linear-gradient(180deg,#121624 0%,#1d2236 70%,#242a40 71%,#0c0f19 100%)",
    far: "#242a40",
    near: "#0c0f19",
    solid: "#8a5a3e",
    pale: "#e3e8f4",
    glow: "#a9c4e0",
  },
  "second-opinion": {
    sky: "linear-gradient(180deg,#121a1e 0%,#1c282e 70%,#22303a 71%,#0d1316 100%)",
    far: "#22303a",
    near: "#0d1316",
    solid: "#c25560",
    pale: "#e2e8ea",
    glow: "#9cc9a6",
  },

  "monday-again": {
    sky: "linear-gradient(180deg,#161a2a 0%,#222842 70%,#2a3050 71%,#0f1220 100%)",
    far: "#2a3050",
    near: "#0f1220",
    solid: "#b8606a",
    pale: "#e3e6f2",
    glow: "#a9b2dc",
  },
  "restaurant-twelve": {
    sky: "linear-gradient(180deg,#201619 0%,#332126 70%,#3a282c 71%,#170f12 100%)",
    far: "#3f2a2f",
    near: "#170f12",
    solid: "#8e2b38",
    pale: "#f0ddd6",
    glow: "#f3d9d2",
  },
  "who-killed-the-cake": {
    sky: "linear-gradient(180deg,#21161d 0%,#33222c 70%,#3b2933 71%,#160e13 100%)",
    far: "#46303c",
    near: "#160e13",
    solid: "#a85a6a",
    pale: "#f0e6ea",
    glow: "#f1c9cc",
  },
  "grandson-for-rent": {
    sky: "linear-gradient(180deg,#151e1a 0%,#22302a 70%,#293830 71%,#0e1512 100%)",
    far: "#2c3d34",
    near: "#0e1512",
    solid: "#a63240",
    pale: "#e9ede6",
    glow: "#f0cfc3",
  },
  "nobody-is-filming": {
    sky: "linear-gradient(180deg,#0f1d26 0%,#1b333d 70%,#28505c 71%,#12262e 100%)",
    far: "#234550",
    near: "#0a1218",
    solid: "#b23a48",
    pale: "#dcebee",
    glow: "#e2858d",
  },
  "notes-to-myself": {
    sky: "linear-gradient(180deg,#1b1726 0%,#2a243a 70%,#322b44 71%,#120f1b 100%)",
    far: "#38324a",
    near: "#120f1b",
    solid: "#b23a48",
    pale: "#e9e4ee",
    glow: "#b7a8d6",
  },
  "box-212": {
    sky: "linear-gradient(180deg,#15181d 0%,#232830 70%,#2b313a 71%,#0e1014 100%)",
    far: "#57606c",
    near: "#0e1014",
    solid: "#55749f",
    pale: "#c3c8d0",
    glow: "#dfe3e8",
  },
  "the-man-from-velmora": {
    sky: "linear-gradient(180deg,#121d19 0%,#1f332b 70%,#21404a 71%,#12262e 100%)",
    far: "#2b463b",
    near: "#1a3138",
    solid: "#7a3f4b",
    pale: "#d3ded8",
    glow: "#a9c9bd",
  },

  "the-parrot-knows": {
    sky: "linear-gradient(180deg,#10201e 0%,#1c3330 70%,#24403c 71%,#0a1514 100%)",
    far: "#2f4f4a",
    near: "#0a1514",
    solid: "#b23a48",
    pale: "#dfeae8",
    glow: "#8ec2b4",
  },
  "the-good-thief": {
    sky: "linear-gradient(180deg,#1a1622 0%,#2a2336 70%,#332a42 71%,#110e18 100%)",
    far: "#40364f",
    near: "#110e18",
    solid: "#a63240",
    pale: "#e9e2ee",
    glow: "#e9b9c0",
  },
  "the-sorry-office": {
    sky: "linear-gradient(180deg,#211817 0%,#352624 70%,#3e2d2a 71%,#150f0e 100%)",
    far: "#4a3733",
    near: "#150f0e",
    solid: "#a63240",
    pale: "#eadfd9",
    glow: "#d19f97",
  },
  "seven-seconds": {
    sky: "linear-gradient(180deg,#0f1724 0%,#1c2a40 70%,#2a4160 71%,#1b2c45 100%)",
    far: "#25364f",
    near: "#0f1724",
    solid: "#3f5a94",
    pale: "#d5e0ea",
    glow: "#93b2d8",
  },

  "dads-truck": {
    sky: "linear-gradient(180deg,#121a21 0%,#1f2b36 72%,#26313c 73%,#11171d 100%)",
    far: "#1c2630",
    near: "#0b0f13",
    solid: "#b8474f",
    pale: "#e9ddd0",
    glow: "#f1c9cc",
  },
  "the-seventh-lock": {
    sky: "linear-gradient(180deg,#10141c 0%,#1d2530 76%,#2a3340 77%,#151a22 100%)",
    far: "#18202b",
    near: "#2b3442",
    solid: "#0b0e14",
    pale: "#aab6c6",
    glow: "#e2636b",
  },
} as const;

/**
 * The series strip at the top of Home (permission seriesTopStrip): folded, it is one wide band over the
 * series' living scene; tapped, it opens in place. Values as in the approved mock-up
 * (reports/series-top-strip-mockup-2026-11-30.html).
 */
export const EPISODE_TOP = {
  night: "#0b1222",
  sky: "linear-gradient(180deg,#0d1628 0%,#17264a 55%,#22355a 78%)",
  plain: "linear-gradient(180deg,#141116,#0e0f13)",
  edge: "var(--th-ts-edge,linear-gradient(110deg,rgba(241,201,204,.38),rgba(120,150,210,.22) 35%,rgba(255,255,255,.06) 60%,rgba(226,99,107,.35)))",
  glow: "0 22px 50px -26px rgba(120,150,220,.45)",
  veilRtl:
    "linear-gradient(270deg,#0b1222 0%,rgba(11,18,34,.97) 26%,rgba(11,18,34,.82) 44%,rgba(11,18,34,.55) 70%,rgba(11,18,34,.25) 100%)",
  veilLtr:
    "linear-gradient(90deg,#0b1222 0%,rgba(11,18,34,.97) 26%,rgba(11,18,34,.82) 44%,rgba(11,18,34,.55) 70%,rgba(11,18,34,.25) 100%)",
  veilOpenRtl:
    "linear-gradient(270deg,#0b1222 0%,rgba(11,18,34,.9) 30%,rgba(11,18,34,.35) 55%,rgba(11,18,34,0) 72%),linear-gradient(0deg,#0b1222 0%,rgba(11,18,34,0) 40%)",
  veilOpenLtr:
    "linear-gradient(90deg,#0b1222 0%,rgba(11,18,34,.9) 30%,rgba(11,18,34,.35) 55%,rgba(11,18,34,0) 72%),linear-gradient(0deg,#0b1222 0%,rgba(11,18,34,0) 40%)",
  veilNarrow: "linear-gradient(0deg,#0b1222 0%,rgba(11,18,34,.92) 45%,rgba(11,18,34,.3) 100%)",
  flake: "#eef3fb",
  pale: "#dbe4f2",
  steel: "#aab6c6",
  frost: "#c7d3e6",
  chip: "var(--th-ts-chip,rgba(58,26,30,.85))",
  pill: "rgba(255,255,255,.05)",
  pillEdge: "rgba(255,255,255,.08)",
  pillNow: "var(--th-ts-pill-now,rgba(58,26,30,.8))",
  castEdge: "rgba(255,255,255,.08)",
  castFill: "rgba(255,255,255,.06)",
  castInk: "#0d1322",
  cast: ["#f1c9cc", "#aab6c6", "#c2e5d1", "#c9c3ef"],
  card: "#121621",
  cardEdge: "#232a3a",
  cardHover: "#34405a",
  icon: "#1a2030",
  nowCard: "var(--th-ts-now-card,linear-gradient(180deg,rgba(58,26,30,.9),rgba(30,16,20,.9)))",
  nowIcon: "var(--th-ts-now-icon,rgba(226,99,107,.18))",
  nowRing: "var(--th-ts-now-ring,rgba(226,99,107,.12))",
  epTile: "#12151d",
  footEdge: "#1a2030",
  closeFill: "rgba(10,14,24,.65)",
  closeEdge: "rgba(255,255,255,.16)",
  closeInk: "#dfe4ee",
  buttonInk: "#111",
  buttonNote: "#5b5750",
  coverShade: "0 8px 18px -8px rgba(0,0,0,.8),inset 3px 0 0 rgba(0,0,0,.25)",
} as const;

/**
 * The progress row at the top of the episode-corner Home (permission episodeCorner), in the place of the
 * «مستواك» panel. Values as in the approved mock-up (reports/stats-row-mockup-2026-11-29.html).
 */
export const PROGRESS_ROW = {
  background: "linear-gradient(90deg,#101118,#0c0d11)",
  edge: "rgba(124,131,255,.18)",
  phoneBackground: "#0e0f13",
  phoneEdge: "rgba(255,255,255,.085)",
  hairline: "rgba(255,255,255,.085)",
  tileEdge: "#2e323d",
  mute: "#9aa0ab",
  dim: "#5f6571",
  chip: "#232650",
  chipEdge: "#3b4080",
  chipInk: "#dfe1ff",
  chipDot: "#7c83ff",
  chipSoft: "#a9b0ff",
  icon: "#a9b0ff",
  videoIcon: "var(--th-pr-video,#e88a91)",
  cardBackground: "linear-gradient(180deg,#101118,#0c0d11)",
  tileFill: "rgba(255,255,255,.015)",
} as const;

/**
 * The achievements card beside the Words banner (permission seriesTopStrip), drawn to the reference the
 * owner chose on 2026-11-30: one flat panel, the level as a small dark tag, then one row per count with a
 * flat tile tinted in its own hue (the ink at about 14% over the panel). Stories blue, Video red, lines
 * green, words violet (no amber, see the no-yellow rule).
 */
export const ACHIEVEMENTS_CARD = {
  background: "#16181b",
  tag: "#0e0f11",
  tagInk: "var(--th-ach-tag,#ef7b6c)",
  mute: "#878d96",
  tiles: {
    stories: { fill: "var(--th-ach-fill,#202e39)", ink: "var(--th-ach-ink,#5bb4f0)" },
    videos: { fill: "var(--th-ach-fill,#352426)", ink: "var(--th-ach-ink,#f06e68)" },
    lines: { fill: "var(--th-ach-fill,#1c2f2b)", ink: "var(--th-ach-ink,#43b98c)" },
    words: { fill: "var(--th-ach-fill,#2d2c3b)", ink: "var(--th-ach-ink,#b9a0ff)" },
  },
} as const;
