/**
 * The drawing kit of the word pictures (permission wordActs): every picture is SVG written in code and
 * moved with the browser's own animations. A picture lives in a 400 x 400 box and stands on the line
 * y = 372; it is a cut-out of the thing only (no ground, no circle or dots behind it).
 *
 * Class names get a "_" in front (see g and Q), so the page's own css never reaches them.
 */

export interface Pic {
  /** The finished drawing. */
  svg: () => string;
  /** Plays the drawing's movement, which always ends on the finished drawing; its length in ms. */
  play: (s: Element) => number;
}

/* ---------- colours: the same few everywhere. The creams and whites turn darker on the cream stage. ---------- */
export const TN = "var(--tone,#f2828a)";
export const R = ["#C4504C", "#A9413F", "#86323A"] as const;
export const B = ["#6E93B4", "#3F6290", "#355580", "#2E4A70"] as const;
export const G = ["#5E9C85", "#4F8A74", "#3F7562"] as const;
export const W = ["#CB9472", "#B47A5B", "#9A6449", "#7A4A37"] as const;
export const C = ["var(--pc0,#F5EBDD)", "var(--pc1,#EADCC8)", "var(--pc2,#CDB8A0)"] as const;
export const M = ["#B7BEC8", "#929BA8", "#6B7480", "#4B5563"] as const;
export const P = ["#D58F88", "#C27A74"] as const;
/** Sky and glass. */
export const S = ["#C4DBE8", "#A6C3D4", "#8FB2C8"] as const;
/** Ink on something light. */
export const K = "#2B2A33";
export const SKIN = [
  ["#E6B898", "#D3A07E"],
  ["#C98F6B", "#B47A58"],
  ["#9A6449", "#865440"],
] as const;
/** Hair: brown, dark, grey, fair. */
export const HAIR = ["#7A4A37", "var(--phair,#5A4450)", "#A7A9B4", "#C08A5B"] as const;

/* ---------- drawing ---------- */
type Num2 = readonly [number, number];
const names = (c: string) =>
  c
    .trim()
    .split(/\s+/)
    .map((x) => "_" + x)
    .join(" ");
/** A group with class names and, where it turns or grows, its pivot. */
export const g = (c: string, h: string, o?: Num2, x = "") =>
  `<g${c ? ` class="${names(c)}"` : ""}${o ? ` style="transform-box:view-box;transform-origin:${o[0]}px ${o[1]}px"` : ""} ${x}>${h}</g>`;
/** The same drawing somewhere else: moved, scaled (sx < 0 mirrors it), turned. */
export const at = (x: number, y: number, h: string, s = 1, sx = s, r = 0) =>
  `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ""}${s !== 1 || sx !== 1 ? ` scale(${sx} ${s})` : ""}">${h}</g>`;
export const p = (d: string, f: string, x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
export const ln = (d: string, c: string, w: number, x = "") =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
/** A line that can draw itself (see DRAW). */
export const dr = (d: string, c: string, w: number, k = "") =>
  ln(d, c, w, `pathLength="1" class="_dr${k ? " " + names(k) : ""}"`);
export const rc = (x: number, y: number, w: number, h: number, f: string, r = 0, z = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${z}/>`;
export const ci = (x: number, y: number, r: number, f: string, z = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${z}/>`;
export const el = (x: number, y: number, a: number, b: number, f: string, z = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${z}/>`;
export const tx = (x: number, y: number, t: string, f: string, s: number, z = "") =>
  `<text x="${x}" y="${y}" font-family="var(--font-inter),Inter,sans-serif" font-weight="800" font-size="${s}" text-anchor="middle" fill="${f}" ${z}>${t}</text>`;
let uid = 0;
/** A shape everything inside h is cut to. */
export const clip = (d: string, h: string) => {
  const i = `wa${++uid}`;
  return `<defs><clipPath id="${i}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${i})">${h}</g>`;
};

/* ---------- moving ---------- */
type Keys = Keyframe[] & { drop?: boolean };
const Q = (s: Element, q: string) =>
  // A thing inside a thing of the same name is carried along; moved on its own as well, it would go twice as far.
  Array.from(s.querySelectorAll<SVGElement>(q.replace(/\.([a-zA-Z])/g, "._$1"))).filter(
    (e, _, all) => !all.some((o) => o !== e && o.contains(e)),
  );
const an = (e: Element, keys: Keys, o: KeyframeAnimationOptions) => {
  // An arm or a leg is drawn with an angle of its own: "none" means that angle, so the movement ends on the drawing.
  const own = (e as SVGElement).style?.transform;
  const k: Keys = own ? Object.assign(keys.map((f) => (f.transform === "none" ? { ...f, transform: own } : f)), { drop: keys.drop }) : keys;
  // A movement with stops in it keeps its own clock; a simple one eases out.
  const long = k.length > 3 && !k.drop && !o.easing;
  // A second movement of the same thing starts where the first one ended, and is not seen before that.
  const props = new Set(k.flatMap((f) => Object.keys(f)).filter((x) => x !== "offset" && x !== "easing"));
  const before = e.getAnimations().some((a) => {
    const f = (a.effect as KeyframeEffect | null)?.getKeyframes?.()[0];
    return !!f && Object.keys(f).some((x) => props.has(x));
  });
  return e.animate(long ? k.map((f) => ({ easing: "ease-in-out", ...f })) : k, {
    fill: before ? "forwards" : "both",
    easing: long ? "linear" : "cubic-bezier(.22,.9,.28,1)",
    ...o,
  });
};
/** A(svg, selector, keyframes, ms, delay, stagger, easing) */
export const A = (
  s: Element,
  q: string,
  k: Keys | ((i: number) => Keys),
  d = 400,
  w = 0,
  st = 0,
  e?: string,
) =>
  Q(s, q).forEach((x, i) =>
    an(x, typeof k === "function" ? k(i) : k, {
      duration: d,
      delay: w + i * st,
      ...(e ? { easing: e } : {}),
    }),
  );
export const T = (x: number, y: number, o: Keyframe = {}): Keyframe => ({
  transform: `translate(${x}px,${y}px)`,
  ...o,
});
export const RO = (a: number, o: Keyframe = {}): Keyframe => ({ transform: `rotate(${a}deg)`, ...o });
export const SC = (x: number, y = x, o: Keyframe = {}): Keyframe => ({
  transform: `scale(${x},${y})`,
  ...o,
});
export const N: Keyframe = { transform: "none" };
export const NO = (o: number): Keyframe => ({ transform: "none", offset: o });
export const RISE: Keys = [SC(1, 0), SC(1, 1.04, { offset: 0.75 }), N];
export const POP: Keys = [
  SC(0, 0, { opacity: 1 }),
  SC(1.1, 1.1, { opacity: 1, offset: 0.65 }),
  { transform: "none", opacity: 1 },
];
export const SHOW: Keys = [{ opacity: 0 }, { opacity: 1 }];
export const HIDE: Keys = [{ opacity: 1 }, { opacity: 0 }];
export const DRAW: Keys = [
  { strokeDasharray: "1 1", strokeDashoffset: 1, opacity: 1 },
  { strokeDasharray: "1 1", strokeDashoffset: 0, opacity: 1 },
];
export const DROP = (h: number): Keys =>
  Object.assign(
    [
      T(0, -h, { opacity: 0 }),
      { opacity: 1, offset: 0.3 },
      T(0, 0, { offset: 0.74 }),
      T(0, -6, { offset: 0.87 }),
      { transform: "none", opacity: 1 },
    ],
    { drop: true },
  );
/** From (x, y) away to its place, fading in. */
export const FROM = (x: number, y: number): Keys => [
  T(x, y, { opacity: 0 }),
  { transform: "none", opacity: 1 },
];
/** Off to (x, y), fading out. */
export const TO = (x: number, y: number): Keys => [
  { transform: "none", opacity: 1 },
  T(x, y, { opacity: 0 }),
];
/** Uncovered from one side: l, r, t or b. */
export const WIPE = (from: "l" | "r" | "t" | "b"): Keys => {
  const i = { l: "-9px 100% -9px -9px", r: "-9px -9px -9px 100%", t: "-9px -9px 100% -9px", b: "100% -9px -9px -9px" }[from];
  return [
    { clipPath: `inset(${i})`, opacity: 1 },
    { clipPath: "inset(-9px)", opacity: 1 },
  ];
};
export const SHAKE = (a = 6): Keys => [T(0, 0), T(-a, 0), T(a, 0), T(-a * 0.7, 0), T(a * 0.7, 0), T(-a * 0.3, 0), N];
export const IO = "ease-in-out";
export const FALL = "cubic-bezier(.5,0,.9,.6)";

/* ---------- a person: real proportions, no drawn face. Origin = between the feet; about 300 tall. ---------- */
export interface Man {
  /** Class prefix of the parts: k, kh head, kt body, ka/kb front arm and forearm, kc/kd the far arm, kl/km front leg and shin, kn/ko far leg. */
  k?: string;
  /** Seen from the front instead of the side (looking right). */
  f?: boolean;
  /** Front arm [shoulder, elbow], far arm, front leg [hip, knee], far leg: degrees forward. */
  a?: Num2;
  c?: Num2;
  l?: Num2;
  n?: Num2;
  skin?: 0 | 1 | 2;
  hair?: number;
  /** short, long, bun, scarf, bald, cap */
  cut?: "short" | "long" | "bun" | "scarf" | "bald" | "cap" | "curly";
  top?: string;
  /** The far side of the top. */
  top2?: string;
  legs?: string;
  legs2?: string;
  shoe?: string;
  /** Short sleeves. */
  bare?: boolean;
  dress?: string;
  /** In the front hand, drawn from the hand's middle (0,0), y down along the forearm. */
  hold?: string;
  hold2?: string;
  /** The body leans forward, degrees. */
  lean?: number;
  head?: number;
  /** A child: a bigger head on a small body (scale the whole figure down too). */
  child?: boolean;
  /** Behind the body, drawn from the hips (a backpack). */
  back?: string;
  /** On the head (a hat, a mask), drawn from the middle of the head; it moves with it. */
  gear?: string;
  /** Between the body and the near arm, drawn from the hips. */
  chest?: string;
}
const limb = (k: string, x: number, y: number, a: number, h: string) =>
  `<g transform="translate(${x} ${y})"><g class="${names(k)}" style="transform-box:view-box;transform-origin:0 0;transform:rotate(${-a}deg)">${h}</g></g>`;
const cuts: Record<string, (h: string) => [string, string]> = {
  short: (h) => ["", p("M-19 -4C-26 -30 0 -38 14 -30C25 -26 25 -14 22 -10C12 -15 2 -14 -4 -9C-5 -2 -8 3 -12 7C-16 5 -18 1 -19 -4z", h)],
  curly: (h) => ["", [[-15, -8, 9], [-13, -20, 10], [-2, -27, 11], [11, -24, 10], [20, -15, 7], [-14, 2, 6]].map((c) => ci(c[0]!, c[1]!, c[2]!, h)).join("") + el(2, -17, 17, 9, h)],
  long: (h) => [p("M-20 -6C-28 -32 0 -40 14 -30C10 -10 4 10 6 40C-6 48 -24 46 -28 38C-22 24 -18 10 -20 -6z", h), p("M-19 -2C-26 -30 0 -38 14 -30C26 -25 25 -13 22 -8C14 -13 4 -14 -2 -10C-4 4 -8 22 -14 34C-22 26 -18 12 -19 -2z", h)],
  bun: (h) => [ci(-21, -20, 10, h), p("M-19 -4C-26 -30 0 -38 14 -30C25 -26 25 -14 22 -10C12 -15 2 -14 -4 -9C-5 -2 -8 5 -12 9C-16 6 -18 1 -19 -4z", h)],
  scarf: (h) => [p("M-22 0C-28 -32 0 -40 14 -31C26 -24 24 -10 20 -8C22 6 18 20 20 34C4 44 -20 44 -30 36C-22 24 -20 12 -22 0z", h), p("M-20 -4C-26 -32 0 -39 14 -31C26 -25 25 -14 21 -9C12 -16 2 -14 -1 -6C-3 6 2 18 12 23C16 28 16 34 10 38C-6 38 -22 30 -22 16C-22 8 -20 4 -20 -4z", h)],
  bald: () => ["", ""],
  cap: (h) => ["", p("M-18 -7C-22 -30 -2 -36 10 -30C22 -26 22 -15 21 -12L38 -9C40 -5 36 -4 30 -4L-18 -7z", h)],
};
const cutsF: Record<string, (h: string) => [string, string]> = {
  short: (h) => ["", p("M-21 -4C-26 -36 26 -36 21 -4C18 -12 12 -17 4 -17C-6 -13 -16 -14 -21 -4z", h)],
  curly: (h) => ["", [[-17, -10, 8], [-13, -20, 9], [-3, -26, 10], [8, -24, 10], [17, -14, 8]].map((c) => ci(c[0]!, c[1]!, c[2]!, h)).join("") + el(0, -18, 16, 7, h)],
  long: (h) => [p("M-22 -6C-28 -40 28 -40 22 -6C22 12 26 26 28 40C12 48 -12 48 -28 40C-26 26 -22 12 -22 -6z", h), p("M-21 0C-26 -37 26 -37 21 0C20 -12 10 -16 3 -20C-6 -12 -18 -12 -21 0z", h)],
  bun: (h) => [ci(0, -33, 11, h), p("M-21 -4C-26 -36 26 -36 21 -4C16 -16 -16 -16 -21 -4z", h)],
  scarf: (h) => [p("M-23 0C-28 -38 28 -38 23 0C24 14 30 26 32 38C14 48 -14 48 -32 38C-30 26 -24 14 -23 0z", h), p("M-22 2C-28 -38 28 -38 22 2C22 16 12 27 0 27C-12 27 -22 16 -22 2zM-15.500 0C-15.500 12 -8 21 0 21C8 21 15.500 12 15.500 0C15.500 -13 9 -19 0 -19C-9 -19 -15.500 -13 -15.500 0z", h, 'fill-rule="evenodd"')],
  bald: () => ["", ""],
  cap: (h) => ["", p("M-21 -8C-24 -36 24 -36 21 -8C10 -4 -10 -4 -21 -8z", h)],
};
export const man = (o: Man = {}): string => {
  const k = o.k ?? "m";
  const [s1, s2] = SKIN[o.skin ?? 0];
  const top = o.top ?? B[1];
  const top2 = o.top2 ?? (o.top === undefined ? B[2] : "#0002");
  const shade = top2.startsWith("#000");
  const legs = o.legs ?? "#56607A";
  const legs2 = o.legs2 ?? "#454E66";
  const shoe = o.shoe ?? W[3];
  const hair = HAIR[o.hair ?? 0] ?? HAIR[0]!;
  const f = o.f === true;
  const a = o.a ?? (f ? [-7, 5] : [-10, 14]);
  const c = o.c ?? (f ? [-7, 5] : [10, 16]);
  const l = o.l ?? [f ? 0 : 5, 0];
  const n = o.n ?? [f ? 0 : -6, 0];
  const lower = o.dress ? s1 : legs;
  const lower2 = o.dress ? s2 : legs2;
  const foot = f
    ? p("M-10 58H10C12 64 13 70 13 76H-13C-13 70 -12 64 -10 58z", shoe)
    : p("M-10 58H9C12 63 28 65 30 76H-11C-13 70 -12 64 -10 58z", shoe);
  const leg = (kk: string, kk2: string, x: number, ang: Num2, col: string) =>
    limb(kk, x, -148, ang[0], ln("M0 2V72", col, o.dress ? 17 : 25) + limb(kk2, 0, 72, ang[1], ln("M0 0V60", col, o.dress ? 15 : 20) + foot));
  const arm = (kk: string, kk2: string, x: number, ang: Num2, col: string, sk: string, hold = "") =>
    limb(kk, x, -230, ang[0], (o.bare ? ln("M0 0V48", sk, 13) + ln("M0 0V22", col, 18) : ln("M0 0V48", col, 17)) + limb(kk2, 0, 48, ang[1], (hold ? `<g transform="translate(0 52)">${hold}</g>` : "") + ln("M0 0V46", o.bare ? sk : col, o.bare ? 12 : 14) + el(0, 52, 8, 9.5, sk)));
  const [hb, hf] = (f ? cutsF : cuts)[o.cut ?? "short"]!(o.cut === "scarf" || o.cut === "cap" ? (o.hair === undefined ? R[0] : hair) : hair);
  const head = g(k + "h", hb + (f ? el(0, 0, 19.5, 23.5, s1) + ci(-19.5, 3, 4.5, s1) + ci(19.5, 3, 4.5, s1) : p("M-17 -4C-18 -24 -4 -28 5 -27C18 -26 21 -16 21 -7C22 -2 26 3 25 6C24 8 21 8 21 9C22 16 18 23 9 24C-6 24 -16 12 -17 -4z", s1) + el(-5, 2, 4, 5.5, s2)) + hf + (o.gear ?? ""), [0, 22]);
  const body = f
    ? p("M-33 -84C-31 -96 -15 -98 -10 -100H10C15 -98 31 -96 33 -84C30 -58 25 -30 25 4H-25C-25 -30 -30 -58 -33 -84z", top) + p("M33 -84C30 -58 25 -30 25 4H6C12 -30 14 -64 13 -99C22 -97 31 -95 33 -84z", shade ? "#0000001c" : top2)
    : p("M-21 -80C-19 -96 -9 -100 0 -100C10 -99 19 -94 20 -80C22 -56 20 -28 19 5H-19C-20 -28 -24 -56 -21 -80z", top) + p("M-21 -80C-19 -92 -12 -98 -5 -100C-9 -70 -9 -30 -6 5H-19C-20 -28 -24 -56 -21 -80z", shade ? "#0000001c" : top2);
  const dress = o.dress
    ? f
      ? p("M-25 -14H25C30 20 38 60 42 88H-42C-38 60 -30 20 -25 -14z", o.dress) + p("M8 -14H25C30 20 38 60 42 88H16C18 50 14 16 8 -14z", "#0000001c")
      : p("M-19 -14H19C24 20 32 60 36 88H-34C-30 60 -22 20 -19 -14z", o.dress) + p("M-19 -14H-6C-8 20 -12 60 -12 88H-34C-30 60 -22 20 -19 -14z", "#0000001c")
    : "";
  const neck = p(f ? "M-8 -112H8V-97C4 -91 -4 -91 -8 -97z" : "M-9 -112H7V-97C2 -92 -5 -92 -9 -97z", s2);
  const far = arm(k + "c", k + "d", f ? -29 : 3, c, f ? top : shade ? top : top2, f ? s1 : s2, o.hold2);
  const near = arm(k + "a", k + "b", f ? 29 : -2, f ? [-a[0], -a[1]] : a, top, s1, o.hold);
  const upper = (o.back ?? "") + at(0, 0, neck + body + dress) ;
  const headAt = `<g transform="translate(${f ? 0 : 1} ${o.child ? -138 : -131}) rotate(${o.head ?? 0})${o.child ? " scale(1.36)" : ""}">${head}</g>`;
  // The far arm of a front figure swings the other way, so both arms open outwards with the same numbers.
  return g(k, leg(k + "n", k + "o", f ? -13 : -2, f ? [-n[0], -n[1]] : n, f ? lower : lower2) + leg(k + "l", k + "m", f ? 13 : 2, l, lower) +
    `<g transform="translate(0 -148)"><g class="${names(k + "t")}" style="transform-box:view-box;transform-origin:0 0;transform:rotate(${o.lean ?? 0}deg)"><g transform="translate(0 148)">${f ? "" : shade ? `<g style="filter:brightness(.86)">${far}</g>` : far}</g>${upper}${headAt}${o.chest ?? ""}<g transform="translate(0 148)">${f ? far : ""}${near}</g></g></g>`, [0, 0]);
};
/** Walks k from dx away to its place: n steps, then stands as drawn. */
export const walk = (s: Element, k: string, dx: number, ms: number, w = 0, n = 4, run = 0) => {
  const L = 24 + run * 22;
  const kn = 26 + run * 46;
  const ar = 20 + run * 26;
  const e = "linear";
  const seq = (f: (i: number) => number, last: string): Keys => [
    ...Array.from({ length: n }, (_, i): Keyframe => ({ transform: `rotate(${f(i)}deg)`, easing: "ease-in-out" })),
    { transform: last },
  ];
  const now = (q: string) => Q(s, q)[0]?.style.transform || "none";
  A(s, "." + k, [T(dx, 0), N], ms, w, 0, "cubic-bezier(.3,.1,.5,1)");
  A(s, "." + k + "l", seq((i) => (i % 2 ? L : -L), now("." + k + "l")), ms, w, 0, e);
  A(s, "." + k + "n", seq((i) => (i % 2 ? -L : L), now("." + k + "n")), ms, w, 0, e);
  A(s, "." + k + "m", seq((i) => (i % 2 ? kn : 6), now("." + k + "m")), ms, w, 0, e);
  A(s, "." + k + "o", seq((i) => (i % 2 ? 6 : kn), now("." + k + "o")), ms, w, 0, e);
  A(s, "." + k + "a", seq((i) => (i % 2 ? -ar : ar), now("." + k + "a")), ms, w, 0, e);
  A(s, "." + k + "c", seq((i) => (i % 2 ? ar : -ar), now("." + k + "c")), ms, w, 0, e);
};
/** Turns one joint of a figure from an angle (degrees forward) to where it is drawn, through more angles if given. */
export const bend = (s: Element, q: string, from: number | readonly number[], ms = 500, w = 0) => {
  const list = typeof from === "number" ? [from] : from;
  Q(s, q).forEach((x) =>
    an(x, [...list.map((a) => RO(-a)), { transform: x.style.transform || "none" }], { duration: ms, delay: w, easing: list.length > 1 ? "ease-in-out" : "cubic-bezier(.3,.1,.3,1)" }),
  );
};

export const draw = (pic: Pic) =>
  `<svg class="wa-px" viewBox="0 0 400 400" aria-hidden="true">${pic.svg()}</svg>`;
