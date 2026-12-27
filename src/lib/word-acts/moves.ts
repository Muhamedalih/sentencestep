/**
 * How the letters of a word move to act out its meaning (permission wordActs). Every move starts from
 * the word at rest or from nothing, and always ends on the plain, readable word.
 */

const N: Keyframe = { transform: "none" };
const mv = (e: Element, k: Keyframe[], d: number, w = 0, easing = "ease-in-out") =>
  e.animate(k, { duration: d, delay: w, fill: "both", easing });
const ty = (y: number, o: Keyframe = {}): Keyframe => ({ transform: `translateY(${y}em)`, ...o });
const tx = (x: number, o: Keyframe = {}): Keyframe => ({ transform: `translateX(${x}em)`, ...o });
const ro = (a: number, o: Keyframe = {}): Keyframe => ({ transform: `rotate(${a}deg)`, ...o });
const tone = (o: Keyframe = {}): Keyframe => ({ color: "var(--tone)", ...o });
const ink = (o: Keyframe = {}): Keyframe => ({ color: "var(--wi)", ...o });

type Move = (letters: HTMLElement[], word: HTMLElement) => void;
const from = (word: HTMLElement, origin: string) => {
  word.style.transformOrigin = origin;
  return word;
};

const MOVES = {
  /** One after the other, up into place. */
  rise: (l) => l.forEach((x, i) => mv(x, [ty(0.4, { opacity: 0 }), ty(0, { opacity: 1 })], 420, 200 + i * 70)),
  drop: (l) => l.forEach((x, i) => mv(x, [ty(-0.6, { opacity: 0 }), ty(0, { opacity: 1, offset: 0.7 }), ty(-0.05, { offset: 0.85 }), N], 520, 200 + i * 70)),
  /** The whole word walks in from the left, or away to the right and back. */
  go: (l, w) => {
    mv(w, [tx(-0.5), tx(0)], 1300, 100);
    l.forEach((x, i) => mv(x, [N, ro(4), ro(-4), ro(4), ro(-4), N], 1300, 100 + i * 20));
  },
  come: (_l, w) => mv(w, [tx(0.6, { opacity: 0.2 }), tx(0, { opacity: 1 })], 1300, 200, "cubic-bezier(.2,.7,.2,1)"),
  /** Quick, leaning forward. */
  run: (l, w) => {
    mv(w, [tx(-0.6, { opacity: 0 }), tx(0.12, { opacity: 1, offset: 0.7 }), N], 720, 200, "cubic-bezier(.3,0,.2,1)");
    l.forEach((x, i) => mv(x, [{ transform: "skewX(-16deg)" }, { transform: "skewX(-16deg)", offset: 0.6 }, N], 900, 200 + i * 12));
  },
  grow: (_l, w) => mv(from(w, "50% 86%"), [{ transform: "scale(.6)" }, { transform: "scale(1.05)", offset: 0.8 }, N], 1300, 250),
  shrink: (_l, w) => mv(from(w, "50% 86%"), [N, { transform: "scale(.5)", offset: 0.45 }, { transform: "scale(.5)", offset: 0.7 }, N], 1900, 300),
  /** Higher letter by letter, or lower. */
  stairs: (l) => l.forEach((x, i) => mv(x, [N, ty(-i * 0.075 - 0.09, { offset: 0.2 }), ty(-i * 0.075, { offset: 0.3 }), ty(-i * 0.075, { offset: 0.78 }), N], 2300, 180 + i * 90)),
  down: (l) => l.forEach((x, i) => mv(x, [ty(-0.06 * (l.length - i), { opacity: 0.25 }), ty(0, { opacity: 1 })], 420, 300 + i * 130)),
  jump: (l) => l.forEach((x, i) => mv(x, [N, ty(-0.2, { offset: 0.45 }), ty(0, { offset: 0.85 }), N], 560, 300 + i * 70)),
  bounce: (l) => l.forEach((x, i) => mv(x, [ty(0), ty(-0.24, { offset: 0.25 }), ty(0, { offset: 0.5 }), ty(-0.1, { offset: 0.68 }), ty(0, { offset: 0.84 }), N], 1100, 250 + i * 60)),
  wave: (l) => l.forEach((x, i) => mv(x, [N, ty(-0.09, { offset: 0.25 }), ty(0.05, { offset: 0.6 }), N], 1300, 250 + i * 100)),
  shake: (l) => l.forEach((x, i) => mv(x, [0, -0.03, 0.03, -0.03, 0.03, -0.02, 0.02, 0].map((v) => tx(v)), 800, 450 + (i % 3) * 30)),
  /** A push from the left, felt by every letter. */
  hit: (l) => [700, 1500].forEach((t) => l.forEach((x, i) => mv(x, [N, { transform: `translateX(.05em) rotate(${i % 2 ? 4 : -3}deg)` }, N], 240, t + i * 14))),
  heavy: (l) => l.forEach((x, i) => mv(x, [ty(-0.9, { opacity: 0 }), ty(0, { opacity: 1, offset: 0.55 }), { transform: "scaleY(.82)", offset: 0.68 }, N], 760, 200 + i * 20)),
  float: (l) => l.forEach((x, i) => mv(x, [N, ty(i % 2 ? -0.12 : -0.06, { offset: 0.2 }), ty(i % 2 ? -0.09 : -0.12, { offset: 0.6 }), N], 2300, 200)),
  sink: (l) => l.forEach((x, i) => mv(x, [N, ty(0.14, { opacity: 0.45, offset: 0.4 }), ty(0.14, { opacity: 0.45, offset: 0.65 }), N], 1900, 250 + i * 50)),
  /** Turned over, round, or to one side. */
  flip: (l) => l.forEach((x, i) => mv(x, [N, { transform: "rotateY(180deg)", offset: 0.35 }, { transform: "rotateY(180deg)", offset: 0.6 }, N], 1700, 300 + i * 40)),
  spin: (l) => l.forEach((x, i) => mv(from(x, "50% 60%"), [ro(0), ro(360)], 900, 250 + i * 70)),
  lean: (l) => l.forEach((x, i) => mv(x, [N, ro(13, { offset: 0.35 }), ro(13, { offset: 0.65 }), N], 1500, 300 + i * 60)),
  back: (l) => l.forEach((x, i) => mv(x, [N, ro(-13, { offset: 0.35 }), ro(-13, { offset: 0.65 }), N], 1500, 300 + i * 60)),
  swing: (_l, w) => mv(from(w, "50% -60%"), [N, ro(3, { offset: 0.2 }), ro(-2.2, { offset: 0.45 }), ro(1.2, { offset: 0.7 }), N], 2200, 200),
  tip: (_l, w) => mv(from(w, "0 100%"), [N, ro(-5, { offset: 0.35 }), ro(-5, { offset: 0.6 }), N], 1700, 300),
  balance: (_l, w) => mv(from(w, "50% 60%"), [ro(-5), ro(4, { offset: 0.36 }), ro(-2.4, { offset: 0.58 }), ro(1, { offset: 0.76 }), N], 2200, 200),
  /** Opened from the middle, closed to it, the two halves met or parted. */
  open: (l) => l.forEach((x, i) => { const d = i - (l.length - 1) / 2; mv(x, [tx(-d * 0.42, { opacity: 0.2 }), tx(d * 0.05, { opacity: 1, offset: 0.7 }), N], 900, 300); }),
  close: (l) => l.forEach((x, i) => { const d = i - (l.length - 1) / 2; mv(x, [N, tx(d * 0.22, { offset: 0.4 }), tx(-d * 0.03, { offset: 0.8 }), N], 1300, 250); }),
  part: (l) => l.forEach((x, i) => { const s = i < l.length / 2 ? -1 : 1; mv(x, [N, tx(s * 0.2, { offset: 0.35 }), tx(s * 0.2, { offset: 0.65 }), N], 1800, 300); }),
  meet: (l) => l.forEach((x, i) => { const s = i < l.length / 2 ? -1 : 1; mv(x, [tx(s * 0.6, { opacity: 0 }), tx(0, { opacity: 1 })], 900, 250); }),
  far: (l) => l.forEach((x, i) => { const d = i - (l.length - 1) / 2; mv(x, [N, tx(d * 0.16, { offset: 0.35 }), tx(d * 0.16, { offset: 0.7 }), N], 2000, 250); }),
  tight: (l) => l.forEach((x, i) => { const d = i - (l.length - 1) / 2; mv(x, [N, { transform: `translateX(${-d * 0.09}em) scaleX(.86)`, offset: 0.35 }, { transform: `translateX(${-d * 0.09}em) scaleX(.86)`, offset: 0.7 }, N], 1900, 250); }),
  /** Seen, gone, lit, or passed over by a colour. */
  fade: (l) => l.forEach((x, i) => mv(x, [{ opacity: 1 }, { opacity: 0.12, offset: 0.35 }, { opacity: 0.12, offset: 0.65 }, { opacity: 1 }], 2000, 250 + i * 60)),
  appear: (l) => l.forEach((x, i) => mv(x, [{ opacity: 0.1 }, { opacity: 1 }], 420, 300 + i * 110)),
  focus: (l) => l.forEach((x, i) => mv(x, [{ filter: "blur(.09em)", opacity: 0.45 }, { filter: "blur(0)", opacity: 1 }], 380, 300 + i * 120)),
  blink: (l) => l.forEach((x) => mv(x, [1, 0.15, 1, 0.15, 1].map((opacity) => ({ opacity })), 1300, 400)),
  tone: (l) => l.forEach((x, i) => mv(x, [ink(), tone(), ink()], 620, 500 + i * 80)),
  warm: (l) => l.forEach((x) => mv(x, [ink(), tone({ offset: 0.3 }), tone({ offset: 0.7 }), ink()], 2100, 400)),
  /** Written one after the other, as with a pen. */
  write: (l) => l.forEach((x, i) => mv(x, [{ clipPath: "inset(-.2em 100% -.2em 0)" }, { clipPath: "inset(-.2em -.1em -.2em -.1em)" }], 200, 260 + i * 170, "linear")),
  /** One letter goes, another comes: the first or the last stands out. */
  first: (l) => l[0] && mv(l[0], [N, { transform: "translateY(-.14em)", color: "var(--tone)", offset: 0.3 }, { transform: "translateY(-.14em)", color: "var(--tone)", offset: 0.7 }, N], 1700, 350),
  last: (l) => { const x = l[l.length - 1]; if (x) mv(x, [N, { transform: "translateY(-.14em)", color: "var(--tone)", offset: 0.3 }, { transform: "translateY(-.14em)", color: "var(--tone)", offset: 0.7 }, N], 1700, 350); },
  swap: (l) => l.forEach((x, i) => { const d = i % 2 ? -0.13 : 0.13; mv(x, [N, ty(d, { offset: 0.3 }), ty(-d, { offset: 0.65 }), N], 1700, 300); }),
  talk: (l) => l.forEach((x, i) => mv(x, [N, { transform: "scaleY(1.14)" }, { transform: "scaleY(.94)" }, { transform: "scaleY(1.1)" }, N], 900, 350 + i * 80)),
  pulse: (_l, w) => mv(from(w, "50% 60%"), [N, { transform: "scale(1.06)", offset: 0.2 }, { transform: "none", offset: 0.4 }, { transform: "scale(1.06)", offset: 0.6 }, N], 1300, 400),
  nod: (l) => l.forEach((x) => mv(x, [N, ty(0.07), N, ty(0.07), N], 900, 500)),
  rough: (l) => l.forEach((x, i) => mv(x, [N, { transform: `translateY(${((i * 37) % 5) / 25 - 0.08}em) rotate(${((i * 53) % 17) - 8}deg)`, offset: 0.3 }, { transform: `translateY(${((i * 37) % 5) / 25 - 0.08}em) rotate(${((i * 53) % 17) - 8}deg)`, offset: 0.65 }, N], 1800, 300)),
} satisfies Record<string, Move>;

export type MoveName = keyof typeof MOVES;
export const MOVE_NAMES = Object.keys(MOVES) as MoveName[];

/** Plays a word's move; `slow` after a wrong answer, so it can be read. */
export function playMove(word: HTMLElement, name: MoveName, slow = false): void {
  const letters = Array.from(word.children) as HTMLElement[];
  word.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  word.style.transformOrigin = "";
  (MOVES[name] as Move)(letters, word);
  if (slow) word.getAnimations({ subtree: true }).forEach((a) => (a.playbackRate = 0.68));
}

/** A word with no move of its own: always the same one of a few calm moves. */
const CALM: readonly MoveName[] = ["rise", "wave", "tone", "drop", "appear", "jump"];
export function calmMove(word: string): MoveName {
  let h = 0;
  for (const c of word) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return CALM[h % CALM.length]!;
}

/** The letters come up as the word arrives. */
export function riseIn(word: HTMLElement): void {
  Array.from(word.children).forEach((x, i) =>
    mv(x, [{ transform: "translateY(.5em)", opacity: 0 }, { transform: "none", opacity: 1 }], 420, i * 28, "cubic-bezier(.22,.9,.28,1)"),
  );
}
