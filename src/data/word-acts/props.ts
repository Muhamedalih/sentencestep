/** Things the word pictures are made of. Each one stands on (0, 0), middle of its foot, unless it says otherwise. */
import { B, C, G, HAIR, K, M, P, R, S, SKIN, TN, W, at, ci, clip, el, g, ln, man, p, rc, tx } from "./kit";

export const cross = (x: number, y: number, r = 20, c: string = R[0], w = 9) =>
  ln(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, c, w);
export const tick = (x: number, y: number, r = 20, c: string = G[0], w = 9) =>
  ln(`M${x - r} ${y}L${x - r * 0.25} ${y + r * 0.75}L${x + r} ${y - r * 0.7}`, c, w, 'pathLength="1" class="_dr"');
export const arrow = (x1: number, y1: number, x2: number, y2: number, c = TN, w = 8) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const q = (d: number) => `${(x2 - Math.cos(a + d) * w * 3).toFixed(1)} ${(y2 - Math.sin(a + d) * w * 3).toFixed(1)}`;
  return ln(`M${x1} ${y1}L${x2} ${y2}M${q(0.6)}L${x2} ${y2}L${q(-0.6)}`, c, w);
};
/** A speech bubble: the tail points down at (0, 0); d mirrors it. */
export const bubble = (w: number, h: number, inside = "", f: string = C[0], d = 1) =>
  p(`M${-d * 4} 0C${d * 8} -8 ${d * 12} -18 ${d * 12} -28H${d * 34}C${d * 28} -12 ${d * 14} -2 ${-d * 4} 0z`, f) +
  rc(d > 0 ? -w * 0.3 : -w * 0.7, -h - 22, w, h, f, Math.min(26, h / 2)) +
  `<g transform="translate(${d > 0 ? w * 0.2 : -w * 0.2} ${-h / 2 - 22})">${inside}</g>`;
/** A thought: a cloud with two small puffs towards (0, 0). */
export const thought = (inside = "", f: string = C[0], d = 1) =>
  ci(d * 4, -6, 7, f) + ci(d * 18, -26, 11, f) +
  `<g transform="translate(${d * 60} -104)">` +
  p("M-78 14C-98 -4 -86 -36 -58 -36C-48 -62 -10 -68 8 -50C30 -68 66 -56 66 -30C92 -24 94 12 70 20C62 44 26 50 8 36C-14 52 -48 48 -56 28C-66 28 -74 22 -78 14z", f) + inside + "</g>";
export const words = (n: number, w: number, c: string = C[2]) =>
  Array.from({ length: n }, (_, i) => rc(-w / 2, -((n - 1) * 15) / 2 + i * 15 - 3.5, i === n - 1 && n > 1 ? w * 0.6 : w, 7, c, 3.5)).join("");

/* ---------- outside ---------- */
export const house = (c: string = R[0], c2: string = R[1], door: string = B[1]) =>
  rc(44, -196, 22, 50, R[2]) + p("M-84 0V-116L0 -188L84 -116V0z", C[0]) + p("M0 -188L84 -116V0H0z", C[1]) + rc(-84, -9, 168, 9, C[2]) +
  p("M0 -208L-108 -116L-97 -102L0 -184z", c) + p("M0 -208L108 -116L97 -102L0 -184z", c2) +
  g("dw", p("M-19 -4V-62A19 19 0 0 1 19 -62V-4z", door) + ci(12, -32, 3, C[0])) + win(-52, -52, 32, 38) + win(52, -52, 32, 38);
/** A window, by its middle. */
export const win = (x: number, y: number, w: number, h: number, glass: string = B[0], k = "lit") =>
  rc(x - w / 2 - 4, y - h / 2 - 4, w + 8, h + 8, "var(--pw,#FFFAF2)", 3) + rc(x - w / 2, y - h / 2, w, h, glass) + `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="#FFDCC2" class="_${k}" opacity="0"/>` +
  rc(x - 1.5, y - h / 2, 3, h, "var(--pw,#FFFAF2)") + rc(x - w / 2, y - 1.5, w, 3, "var(--pw,#FFFAF2)");
export const tree = (h = 200, a: string = G[1], b: string = G[2]) =>
  at(0, 0, rc(-7, -90, 14, 90, "#8A5A44", 5) + p("M0 -200C40 -200 56 -160 51 -118C47 -82 26 -62 0 -62S-47 -82 -51 -118C-56 -160 -40 -200 0 -200z", a) + p("M0 -200C40 -200 56 -160 51 -118C47 -82 26 -62 0 -62z", b), h / 200);
export const pine = (h = 200) =>
  at(0, 0, rc(-7, -34, 14, 34, "#8A5A44", 3) + p("M0 -200L58 -26H-58z", G[1]) + p("M0 -200L58 -26H0z", G[2]), h / 200);
export const bush = (w = 100) =>
  at(0, 0, p("M-50 0C-60 -34 -36 -52 -14 -46C-4 -68 34 -62 36 -38C54 -34 60 -14 50 0z", G[0]) + p("M4 0C6 -24 20 -38 36 -38C54 -34 60 -14 50 0z", G[1]), w / 100);
export const flower = (h = 110, c: string = R[0]) =>
  at(0, 0, ln("M0 0C-4 -30 4 -60 0 -84", G[2], 6) + p("M0 -20C-22 -20 -34 -34 -36 -50C-16 -50 -2 -38 0 -20z", G[1]) + p("M0 -32C18 -32 30 -44 32 -58C14 -58 2 -48 0 -32z", G[0]) +
    [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-102" rx="10" ry="16" fill="${c}" transform="rotate(${a} 0 -88)"/>`).join("") + ci(0, -88, 9, W[1]), h / 110);
/** Sun, moon, cloud and drop by their middle. */
export const sun = (r = 40, c = "#E38C74") =>
  `<g>${ci(0, 0, r, c)}${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${-r * 1.28}V${-r * 1.56}" stroke="${c}" stroke-width="${r * 0.16}" stroke-linecap="round" transform="rotate(${i * 36})"/>`).join("")}</g>`;
export const moon = (r = 34) => p(`M${r * 0.35} ${-r}A${r} ${r} 0 1 0 ${r} ${r * 0.35}A${r * 0.82} ${r * 0.82} 0 0 1 ${r * 0.35} ${-r}z`, C[1]);
export const cloud = (w = 120, f: string = S[1]) =>
  at(0, 0, p("M-46 26C-66 26 -66 -4 -44 -6C-42 -32 -6 -38 4 -18C20 -28 42 -16 40 2C60 2 62 26 42 26z", f), w / 110);
export const drop = (r = 9, f: string = B[0]) => p(`M0 ${-r * 1.7}C${r * 0.5} ${-r * 0.8} ${r} ${-r * 0.2} ${r} ${r * 0.3}A${r} ${r} 0 0 1 ${-r} ${r * 0.3}C${-r} ${-r * 0.2} ${-r * 0.5} ${-r * 0.8} 0 ${-r * 1.7}z`, f);
export const flake = (r = 10, c = "var(--pflake,#C4DBE8)") =>
  ln([0, 60, 120].map((a) => { const x = r * Math.cos((a * Math.PI) / 180), y = r * Math.sin((a * Math.PI) / 180); return `M${(-x).toFixed(1)} ${(-y).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`; }).join(""), c, r * 0.28);
export const hill = (w: number, h: number, a: string = M[1], b: string = M[2], snow = true) =>
  p(`M${-w / 2} 0L0 ${-h}L${w / 2} 0z`, a) + p(`M0 ${-h}L${w / 2} 0H${w * 0.06}L${w * 0.1} ${-h * 0.5}z`, b) +
  (snow ? p(`M0 ${-h}L${w * 0.15} ${-h * 0.7}L${w * 0.07} ${-h * 0.74}L0 ${-h * 0.64}L${-w * 0.07} ${-h * 0.74}L${-w * 0.15} ${-h * 0.7}z`, C[0]) : "");
const wheel = (x: number, r: number, k = "wh") => `<g transform="translate(${x} ${-r})"><g class="_${k}" style="transform-box:view-box;transform-origin:0 0">${ci(0, 0, r, "#39404E")}${ci(0, 0, r * 0.56, M[0])}${ln(`M${-r * 0.4} 0H${r * 0.4}M0 ${-r * 0.4}V${r * 0.4}`, M[2], 2.5)}</g></g>`;
/** Faces right, 220 wide. */
export const car = (c: string = R[0], c2: string = R[1]) =>
  p("M-106 -22C-110 -52 -104 -62 -78 -66C-62 -92 -46 -104 -16 -104H20C44 -104 56 -90 72 -68C98 -64 108 -56 108 -34V-22C108 -16 104 -14 98 -14H-98C-104 -14 -106 -18 -106 -22z", c) +
  p("M-106 -22C-108 -36 -108 -44 -104 -50H107C108 -46 108 -40 108 -34V-22C108 -16 104 -14 98 -14H-98C-104 -14 -106 -18 -106 -22z", c2) +
  p("M-62 -68C-50 -86 -40 -94 -18 -94H-6V-68z", S[0]) + p("M4 -94H18C36 -94 46 -84 58 -68H4z", S[0]) + rc(8, -56, 18, 4, R[2], 2) + rc(98, -52, 10, 12, C[0], 3) + rc(-108, -52, 7, 12, R[2], 2) + wheel(-62, 23) + wheel(64, 23);
/** Faces right, 280 wide. */
export const bus = (c: string = B[1], c2: string = B[2]) =>
  rc(-140, -142, 280, 126, c, 16) + p("M-140 -48H140V-28C140 -20 134 -16 126 -16H-126C-134 -16 -140 -20 -140 -28z", c2) + rc(-126, -128, 50, 46, S[0], 5) + rc(-68, -128, 50, 46, S[0], 5) + rc(-10, -128, 50, 46, S[0], 5) +
  g("bd", rc(50, -128, 38, 108, S[1], 5) + ln("M69 -126V-22", c2, 3)) + rc(98, -128, 40, 58, S[0], 6) + rc(130, -44, 10, 14, C[0], 3) + wheel(-84, 24) + wheel(20, 24);
export const road = (x: number, y: number, w: number) => rc(x, y, w, 10, M[3], 5);

/* ---------- home ---------- */
export const table = (w = 220, h = 96, c: string = W[1], c2: string = W[2]) =>
  rc(-w / 2, -h, w, 14, c, 5) + rc(-w / 2 + 14, -h + 14, 12, h - 14, c2) + rc(w / 2 - 26, -h + 14, 12, h - 14, c2);
export const chair = (c: string = W[1], c2: string = W[2]) =>
  rc(-34, -150, 10, 150, c2, 3) + rc(-34, -150, 10, 66, c, 3) + rc(-34, -78, 72, 12, c, 4) + rc(26, -68, 9, 68, c2, 3) + rc(-22, -140, 6, 62, c2);
/** Standing open book, 200 wide, by the middle of its foot. */
export const openBook = (c: string = B[1], l = 4) =>
  p("M-104 -8L-100 -118C-66 -130 -28 -126 0 -112C28 -126 66 -130 100 -118L104 -8C66 -20 28 -16 0 0C-28 -16 -66 -20 -104 -8z", c) +
  p("M-96 -18L-92 -124C-62 -134 -28 -130 0 -116V-8C-28 -24 -64 -28 -96 -18z", C[0]) + p("M96 -18L92 -124C62 -134 28 -130 0 -116V-8C28 -24 64 -28 96 -18z", C[1]) +
  g("li", Array.from({ length: l }, (_, i) => ln(`M-80 ${-108 + i * 20}C-58 ${-114 + i * 20} -34 ${-112 + i * 20} -14 ${-102 + i * 20}`, C[2], 5) + ln(`M80 ${-108 + i * 20}C58 ${-114 + i * 20} 34 ${-112 + i * 20} 14 ${-102 + i * 20}`, C[2], 5)).join(""));
/** A closed book standing up, 100 x 130. */
export const book = (c: string = R[0], c2: string = R[1], w = 100, h = 130) =>
  rc(-w / 2, -h, w, h, c, 6) + rc(-w / 2 + 12, -8, w - 12, 5, C[0]) + p(`M${-w / 2} ${-h + 6}a6 6 0 0 1 6 -6H${-w / 2 + 14}V0H${-w / 2 + 6}a6 6 0 0 1 -6 -6z`, c2) + rc(-w / 2 + 28, -h + 26, w - 42, 9, C[0], 4) + rc(-w / 2 + 28, -h + 42, w - 60, 7, C[1], 3.5);
/** A key lying to the right, by its ring's middle. */
export const key = (c: string = W[0], c2: string = W[2]) =>
  `<path d="M0 -24A24 24 0 1 0 0 24A24 24 0 1 0 0 -24zM0 -11A11 11 0 1 1 0 11A11 11 0 1 1 0 -11z" fill="${c}" fill-rule="evenodd"/>` + rc(22, -5, 74, 11, c, 3) + rc(66, 4, 9, 16, c2, 2) + rc(82, 4, 9, 20, c2, 2);
/** Phone by its middle. */
export const phone = (screen = "", w = 84, h = 160, c: string = M[3]) =>
  rc(-w / 2, -h / 2, w, h, c, 14) + rc(-w / 2 + 6, -h / 2 + 8, w - 12, h - 16, S[0], 9) + screen + rc(-10, -h / 2 + 11, 20, 4, c, 2);
/** Clock by its middle; class hh hour hand, mh minute hand, turned to h and m. */
export const clock = (r = 60, h = 9, m = 0, c: string = R[0]) => {
  const hand = (k: string, a: number, l: number, w: number, f: string) => `<g class="_${k}" style="transform-box:view-box;transform-origin:0 0;transform:rotate(${a}deg)">${ln(`M0 ${r * 0.1}V${-l}`, f, w)}</g>`;
  return ci(0, 0, r, c) + ci(0, 0, r * 0.84, "var(--pw,#FFFAF2)") + Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r * 0.74}V${-r * (i % 3 ? 0.67 : 0.6)}" stroke="${M[2]}" stroke-width="${i % 3 ? 2.5 : 4}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join("") +
    hand("hh", (h % 12) * 30 + m / 2, r * 0.4, r * 0.1, K) + hand("mh", m * 6, r * 0.6, r * 0.07, K) + ci(0, 0, r * 0.08, R[0]);
};
/** A glass of water; class wa is the water. */
export const glass = (h = 110, full = 0.72) => {
  const w = h * 0.34;
  return p(`M${-w} ${-h}H${w}L${w * 0.8} 0H${-w * 0.8}z`, S[0], 'opacity=".5"') + g("wa", p(`M${-w * 0.8 - w * 0.2 * full + 4} ${-h * full}H${w * 0.8 + w * 0.2 * full - 4}L${w * 0.8 - 4} -6H${-w * 0.8 + 4}z`, B[0]) + rc(-w * 0.8 - w * 0.2 * full + 4, -h * full - 2, w * 1.6 + w * 0.4 * full - 8, 6, S[1], 3)) + p(`M${-w} ${-h}H${-w + 7}L${-w * 0.8 + 6} 0H${-w * 0.8}z`, "#ffffff55") + rc(-w - 2, -h - 3, w * 2 + 4, 6, S[1], 3);
};
export const cup = (c: string = R[0], c2: string = R[1]) =>
  ln("M34 -54C62 -56 62 -20 30 -22", c2, 9) + p("M-38 -70H38L32 -12C30 -4 24 0 16 0H-16C-24 0 -30 -4 -32 -12z", c) + p("M14 -70H38L32 -12C30 -4 24 0 16 0H4C12 -20 16 -44 14 -70z", c2) + el(0, -70, 38, 7, W[3]);
export const milk = () => p("M-34 -96L-22 -124H22L34 -96V0H-34z", "var(--pw,#FFFAF2)") + p("M12 -96L22 -124L34 -96V0H12z", C[1]) + rc(-24, -132, 48, 12, B[1], 3) + rc(-34, -66, 68, 36, B[1]) + p("M12 -66H34V-30H12z", B[2]) + tx(-10, -41, "MILK", "#FFFAF2", 15);
export const bread = () => p("M-62 0C-72 -14 -72 -44 -60 -52C-66 -72 -34 -80 0 -80S66 -72 60 -52C72 -44 72 -14 62 0z", W[0]) + p("M20 0C34 -20 34 -60 24 -79C48 -77 65 -69 60 -52C72 -44 72 -14 62 0z", W[1]) + ln("M-34 -62L-22 -42M-6 -66L6 -46M24 -62L36 -44", W[2], 6);
export const cake = () => el(0, -4, 104, 14, M[0]) + rc(-80, -70, 160, 64, P[0], 8) + rc(-80, -42, 160, 10, C[0]) + p("M-80 -62C-80 -78 -72 -84 -60 -84H60C72 -84 80 -78 80 -62C70 -46 60 -46 52 -60C44 -44 30 -44 22 -60C14 -42 -2 -42 -10 -60C-18 -46 -34 -46 -40 -60C-50 -46 -70 -46 -80 -62z", C[0]) + p("M56 -84H60C72 -84 80 -78 80 -62V-14C80 -9 76 -6 72 -6H56z", "#0000001a");
export const candle = (x: number, y: number) => rc(x - 4, y - 30, 8, 30, B[0], 2) + g("fl", p(`M${x} ${y - 52}C${x + 9} ${y - 42} ${x + 7} ${y - 32} ${x} ${y - 32}S${x - 9} ${y - 42} ${x} ${y - 52}z`, "#E38C74"));
export const apple = (r = 34, c: string = R[0], c2: string = R[1]) =>
  at(0, 0, ln("M0 -62C0 -74 4 -82 10 -86", W[3], 6) + p("M4 -72C10 -88 30 -92 42 -86C38 -72 20 -64 4 -72z", G[1]) + p("M0 -62C-12 -72 -42 -72 -44 -40C-46 -14 -24 2 -10 0C-4 -2 4 -2 10 0C24 2 46 -14 44 -40C42 -72 12 -72 0 -62z", c) + p("M14 -67C32 -72 43 -62 44 -40C46 -14 24 2 10 0C24 -14 28 -44 14 -67z", c2), r / 40);
export const gift = (c: string = B[1], c2: string = B[2], rb: string = R[0]) =>
  rc(-46, -64, 92, 64, c, 4) + rc(18, -64, 28, 64, c2, 4) + rc(-9, -64, 18, 64, rb) + g("lid", rc(-54, -86, 108, 26, c, 5) + rc(-9, -86, 18, 26, rb) + p("M0 -86C-18 -116 -48 -112 -42 -94C-38 -86 -16 -86 0 -86zM0 -86C18 -116 48 -112 42 -94C38 -86 16 -86 0 -86z", rb) + ci(0, -88, 7, R[2]));
export const bag = (c: string = W[0], c2: string = W[1]) =>
  ln("M-24 -108V-126A24 24 0 0 1 24 -126V-108", W[3], 7) + p("M-54 -108H54L48 0H-48z", c) + p("M22 -108H54L48 0H26z", c2);
export const suitcase = (c: string = R[0], c2: string = R[1]) =>
  ln("M-20 -92V-108H20V-92", M[2], 7) + rc(-62, -92, 124, 86, c, 10) + rc(28, -92, 34, 86, c2, 10) + rc(-42, -92, 9, 86, c2) + rc(33, -92, 9, 86, R[2]) + ci(-44, -4, 6, K) + ci(44, -4, 6, K);
export const box = (c: string = W[0], c2: string = W[1], w = 120, h = 90) => rc(-w / 2, -h, w, h, c, 4) + rc(w / 2 - 34, -h, 34, h, c2, 4) + rc(-w / 2 - 6, -h - 8, w + 12, 16, W[2], 4);
export const coat = (c: string = R[0], c2: string = R[1]) =>
  p("M-30 -140C-14 -128 14 -128 30 -140L56 -124C68 -110 74 -66 78 -34L56 -28L46 -86V0H-46V-86L-56 -28L-78 -34C-74 -66 -68 -110 -56 -124z", c) + p("M6 -131C14 -132 24 -136 30 -140L56 -124C68 -110 74 -66 78 -34L56 -28L46 -86V0H6z", c2) + p("M-30 -140L-6 -96L0 -110L6 -96L30 -140C14 -128 -14 -128 -30 -140z", R[2]) + [-74, -48, -22].map((y) => ci(-8, y, 4.5, C[0])).join("");
export const shirt = (c: string = B[1], c2: string = B[2]) =>
  p("M-26 -132C-14 -118 14 -118 26 -132L62 -118C74 -110 82 -92 88 -74L62 -62L50 -78V0H-50V-78L-62 -62L-88 -74C-82 -92 -74 -110 -62 -118z", c) + p("M14 -123C20 -125 24 -129 26 -132L62 -118C74 -110 82 -92 88 -74L62 -62L50 -78V0H26C34 -40 32 -90 14 -123z", c2) + ln("M-26 -132C-14 -118 14 -118 26 -132", c2, 7);
export const note = (w = 120, c: string = G[1], c2: string = G[2]) => rc(-w / 2, -w * 0.26, w, w * 0.52, c, 5) + rc(-w / 2 + 6, -w * 0.26 + 6, w - 12, w * 0.52 - 12, G[0], 3) + ci(0, 0, w * 0.15, c2) + tx(0, w * 0.07, "$", C[0], w * 0.2);
export const paper = (w = 120, h = 150, l = 5) => rc(-w / 2, -h, w, h, C[0], 5) + p(`M${w / 2 - 22} ${-h}L${w / 2} ${-h + 22}H${w / 2 - 22}z`, C[2]) + g("li", Array.from({ length: l }, (_, i) => rc(-w / 2 + 16, -h + 34 + i * 20, i % 3 === 2 ? w * 0.5 : w - 32, 6, C[2], 3)).join(""));
/** A pen by its tip at (0, 0), leaning right. */
export const pen = (c: string = R[0], c2: string = R[2]) => `<g transform="rotate(32)">${p("M0 0L-7 -18H7z", C[2]) + p("M0 0L-2.500 -7H2.500z", K) + rc(-7, -96, 14, 78, c) + rc(2, -96, 5, 78, c2) + rc(-7, -106, 14, 12, M[1], 3)}</g>`;
/** A lens by its middle, handle down right. */
export const lens = (r = 44) => ln(`M${r * 0.75} ${r * 0.75}L${r * 1.7} ${r * 1.7}`, W[2], r * 0.34) + ci(0, 0, r, S[0], 'opacity=".45"') + `<circle r="${r}" fill="none" stroke="${M[1]}" stroke-width="${r * 0.2}"/>` + ln(`M${-r * 0.55} ${-r * 0.2}A${r * 0.6} ${r * 0.6} 0 0 1 ${-r * 0.1} ${-r * 0.58}`, "#ffffffaa", r * 0.12);
export const ball = (r = 26, c: string = C[0]) => ci(0, 0, r, c) + p(`M0 ${-r * 0.42}L${r * 0.4} ${-r * 0.13}L${r * 0.25} ${r * 0.34}H${-r * 0.25}L${-r * 0.4} ${-r * 0.13}z`, K) + ln(`M0 ${-r * 0.42}V${-r * 0.96}M${r * 0.4} ${-r * 0.13}L${r * 0.9} ${-r * 0.3}M${r * 0.25} ${r * 0.34}L${r * 0.56} ${r * 0.78}M${-r * 0.25} ${r * 0.34}L${-r * 0.56} ${r * 0.78}M${-r * 0.4} ${-r * 0.13}L${-r * 0.9} ${-r * 0.3}`, K, r * 0.08);
/** A calendar page: a red head, then what is inside. */
export const page = (inside = "", w = 200, h = 190, c: string = R[0]) => rc(-w / 2, -h, w, h, C[0], 12) + p(`M${-w / 2} ${-h + 44}V${-h + 12}a12 12 0 0 1 12 -12H${w / 2 - 12}a12 12 0 0 1 12 12V${-h + 44}z`, c) + [-0.28, 0.28].map((x) => rc(x * w - 5, -h - 12, 10, 26, M[1], 5)).join("") + inside;
/** An eye by its middle; class ey is the iris, lid the lid. */
export const eye = (w = 200, c: string = B[1]) => {
  const h = w * 0.27;
  const d = `M${-w / 2} 0C${-w * 0.28} ${-h * 1.35} ${w * 0.28} ${-h * 1.35} ${w / 2} 0C${w * 0.28} ${h * 1.35} ${-w * 0.28} ${h * 1.35} ${-w / 2} 0z`;
  return p(d, "var(--pw,#FFFAF2)") + g("ey", ci(0, 0, h * 0.86, c) + ci(0, 0, h * 0.44, "#1E2230") + ci(h * 0.28, -h * 0.3, h * 0.17, "#FFFAF2")) + ln(`M${-w / 2} 0C${-w * 0.28} ${-h * 1.35} ${w * 0.28} ${-h * 1.35} ${w / 2} 0`, W[3], w * 0.05);
};
/** An ear by its middle, 90 tall. */
export const ear = (c = "#E6B898", c2 = "#C98F6B") => p("M-22 34C-34 10 -34 -44 6 -46C40 -46 42 -8 26 8C16 20 18 44 -2 46C-14 46 -18 42 -22 34z", c) + ln("M-14 -4C-14 -34 24 -36 22 -10C20 2 4 4 6 18", c2, 7);
/** A hand reaching right, palm down, by the middle of the grip; the sleeve goes off to the left. */
export const hand = (c: string = B[1], skin = "#E6B898", skin2 = "#D3A07E") =>
  rc(-150, -22, 86, 44, c, 8) + rc(-72, -26, 16, 52, C[0], 5) + p("M-58 -18H-24C-8 -30 10 -30 26 -24C36 -20 34 -8 24 -8H4C22 -6 34 -2 34 8C34 14 28 16 22 15C26 24 20 30 12 28C8 34 -2 34 -8 32C-24 32 -40 24 -58 18z", skin) + ln("M4 -8C12 -7 18 -5 24 -2M22 15C16 13 10 12 4 12", skin2, 3);
/** A head in profile looking right, 200 tall, standing on its neck. */
export const profile = (c: string = B[1], c2: string = B[2]) =>
  at(0, 0, p("M106 372C116 336 112 306 92 274C46 214 44 116 108 62C158 22 250 18 300 62C328 88 336 122 331 152C329 164 335 172 343 186C352 202 366 216 364 227C362 237 344 237 342 242C342 250 352 253 350 262C348 268 342 268 342 271C350 275 350 285 344 289C339 295 348 305 343 319C337 336 306 338 286 336C264 335 256 348 258 372z", c, 'transform="translate(-200 -372)"') + p("M106 372C116 336 112 306 92 274C46 214 44 116 108 62C122 50 140 42 160 38C96 90 92 200 146 268C166 296 168 336 160 372z", c2, 'transform="translate(-200 -372)"'), 0.6);
export const waves = (n = 3, r = 16, gap = 15, c = TN, w = 7) => Array.from({ length: n }, (_, i) => { const q = r + i * gap, a = q * 0.7; return g("wv", ln(`M${a} ${-a}A${q} ${q} 0 0 1 ${a} ${a}`, c, w)); }).join("");
/** By its middle. */
export const heart = (r = 26, c = TN) => at(0, 0, p("M0 26C-34 2 -30 -26 -10 -26C-4 -26 0 -20 0 -16C0 -20 4 -26 10 -26C30 -26 34 2 0 26z", c), r / 26);
export const star = (r = 20, c = TN) => p(Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }).join("") + "z", c);
/** A four-pointed glint: something shines. */
export const glint = (r = 14, c = "var(--pw,#FFFAF2)") => p(`M0 ${-r}C${r * 0.16} ${-r * 0.16} ${r * 0.16} ${-r * 0.16} ${r} 0C${r * 0.16} ${r * 0.16} ${r * 0.16} ${r * 0.16} 0 ${r}C${-r * 0.16} ${r * 0.16} ${-r * 0.16} ${r * 0.16} ${-r} 0C${-r * 0.16} ${-r * 0.16} ${-r * 0.16} ${-r * 0.16} 0 ${-r}z`, c);
export const balloon = (c: string = R[0], c2: string = R[1]) => ln("M0 0C8 -30 -6 -50 0 -76", C[2], 3) + p("M-7 -72L7 -72L0 -82z", c2) + el(0, -130, 42, 52, c) + el(-15, -148, 8, 14, "#ffffff55", 'transform="rotate(20 -15 -148)"');
/** Thumb up, by the middle of the fist; the sleeve goes down. */
export const thumb = (c: string = B[1], skin = "#E6B898", skin2 = "#D3A07E") =>
  p("M-34 -8C-20 -26 -18 -44 -16 -68C-14 -84 12 -82 14 -62C15 -48 10 -34 8 -24H40C54 -24 56 -6 46 -2C58 2 56 20 44 22C52 28 48 42 36 43C42 50 36 60 24 60H-20C-32 60 -38 50 -38 38z", skin) + ln("M46 -2H22M44 22H22M36 43H22", skin2, 4) + rc(-78, -20, 42, 88, C[0], 6) + rc(-140, -26, 66, 100, c, 8);
/** A flag on a pole, 150 tall; class fl is the cloth. */
export const flag = (c: string = R[0], h = 150) => rc(-4, -h, 8, h, W[3], 3) + g("fl", p(`M4 ${-h + 4}H78L62 ${-h + 28}L78 ${-h + 52}H4z`, c));
export const sofa = (c: string = G[1], c2: string = G[2]) => rc(-92, -92, 184, 60, c, 16) + rc(-108, -62, 34, 54, c2, 12) + rc(74, -62, 34, 54, c2, 12) + rc(-76, -48, 152, 32, c, 8) + rc(-80, -18, 160, 12, c2, 4) + rc(-88, -8, 10, 8, W[3]) + rc(78, -8, 10, 8, W[3]);
export const truck = (c: string = C[0], c2: string = R[0]) =>
  rc(-140, -138, 176, 118, c, 6) + rc(8, -138, 28, 118, C[1], 6) + p("M40 -98H92C100 -98 104 -92 108 -84L122 -54V-20H40z", c2) + p("M54 -86H88L100 -56H54z", S[0]) + rc(-140, -28, 262, 12, M[2], 3) + rc(114, -44, 10, 12, C[0], 3) + wheel(-88, 23) + wheel(76, 23);
/** Lies along y = 0 with its head to the left, 300 wide. */
export const bed = (c: string = B[1], c2: string = B[2]) =>
  rc(-154, -132, 16, 132, W[3], 5) + rc(138, -84, 16, 84, W[3], 5) + rc(-140, -50, 280, 26, W[2]) + rc(-138, -80, 276, 34, C[1], 8) + rc(-130, -106, 74, 32, C[0], 14) + p("M-52 -88C-20 -104 100 -98 138 -84V-34H-52z", c) + p("M-52 -54H138V-34H-52z", c2);
/** A round plate seen from above, by its middle. */
export const plate = (r = 90, inside = "") => ci(0, 0, r, "var(--pw,#FFFAF2)") + ci(0, 0, r * 0.98, C[1]) + ci(0, 0, r * 0.72, "var(--pw,#FFFAF2)") + inside;
/** Fork and knife standing, by the middle. */
export const fork = (h = 150) => at(0, 0, rc(-4, -10, 8, 85, M[1], 4) + p("M-18 -75H-12V-40H-4V-75H4V-40H12V-75H18V-34C18 -18 8 -10 0 -10S-18 -18 -18 -34z", M[0]), h / 150);
export const knife = (h = 150) => at(0, 0, rc(-5, 0, 10, 75, M[1], 4) + p("M-5 4V-75C12 -66 16 -30 14 4z", M[0]), h / 150);
export const steam = (x: number, y: number, n = 3, gap = 30, c: string = S[1]) =>
  Array.from({ length: n }, (_, i) => g("st", ln(`M${x + (i - (n - 1) / 2) * gap} ${y}c-14 -14 14 -26 0 -44`, c, 6))).join("");
/** A bulb by the middle of its glass; class on is the lit glass. */
export const bulb = (r = 60) =>
  p(`M${-r * 0.4} ${r * 0.7}H${r * 0.4}V${r * 1.05}H${-r * 0.4}z`, M[1]) + rc(-r * 0.32, r * 1.05, r * 0.64, r * 0.2, M[2], r * 0.08) + p(`M${-r * 0.42} ${r * 0.78}C${-r * 0.42} ${r * 0.4} ${-r} ${r * 0.3} ${-r} ${-r * 0.15}A${r} ${r * 0.95} 0 0 1 ${r} ${-r * 0.15}C${r} ${r * 0.3} ${r * 0.42} ${r * 0.4} ${r * 0.42} ${r * 0.78}z`, S[0]) + g("on", p(`M${-r * 0.42} ${r * 0.78}C${-r * 0.42} ${r * 0.4} ${-r} ${r * 0.3} ${-r} ${-r * 0.15}A${r} ${r * 0.95} 0 0 1 ${r} ${-r * 0.15}C${r} ${r * 0.3} ${r * 0.42} ${r * 0.4} ${r * 0.42} ${r * 0.78}z`, "#F3C9A8")) + ln(`M${-r * 0.2} ${r * 0.7}L${-r * 0.3} ${r * 0.05}L0 ${r * 0.25}L${r * 0.3} ${r * 0.05}L${r * 0.2} ${r * 0.7}`, R[0], r * 0.08);
export const rays = (r: number, len: number, n = 8, c = "#F3C9A8", w = 8, from = 0, to = 360) =>
  Array.from({ length: n }, (_, i) => g("ry", `<path d="M0 ${-r}V${-r - len}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" transform="rotate(${from + ((to - from) * i) / (to - from === 360 ? n : n - 1)})"/>`)).join("");
export const fish = (c: string = B[0], c2: string = B[1]) => p("M-70 0C-40 -40 30 -44 62 0C30 44 -40 40 -70 0z", c) + p("M-58 0L-100 -32V32z", c2) + p("M10 -30C30 -26 50 -16 62 0C50 16 30 26 10 30C24 12 24 -12 10 -30z", c2) + ci(40, -8, 5, K);
export const cat = (c: string = M[1], c2: string = M[2]) => p("M-60 0C-70 -44 -40 -62 0 -62C30 -62 40 -80 42 -100L52 -88H72L82 -102C90 -84 90 -62 74 -52C70 -30 70 -10 66 0z", c) + ln("M-58 -8C-86 -10 -92 -40 -78 -58", c, 11) + ci(56, -76, 3, K) + ci(72, -76, 3, K) + p("M60 -68H68L64 -63z", P[0]) + p("M-20 0C-24 -20 0 -26 10 0z", c2);
/** Seen from the side, faces right, stands. */
export const dog = (c: string = W[0], c2: string = W[2]) => p("M-54 -40C-50 -60 -30 -62 0 -60L34 -62C36 -86 46 -98 62 -98C76 -98 80 -88 92 -84C98 -82 96 -70 86 -68C74 -66 70 -62 66 -50C64 -34 58 -30 52 -28V0H38V-24H-30V0H-44V-26C-52 -28 -56 -34 -54 -40z", c) + p("M50 -96C42 -94 36 -78 42 -62C52 -62 56 -78 58 -92z", c2) + ci(70, -86, 3, K) + ci(94, -80, 4, K) + ln("M-52 -46C-66 -52 -72 -66 -68 -78", c, 9) + rc(40, -56, 24, 7, R[0], 3);
export const chickenLeg = () => ln("M22 22L52 52", C[0], 12) + ci(50, 60, 8, C[0]) + ci(60, 50, 8, C[0]) + p("M-46 -34C-30 -62 20 -56 34 -20C42 4 36 22 26 28C8 36 -24 30 -40 8C-50 -6 -52 -22 -46 -34z", W[1]) + p("M14 -46C28 -40 34 -20 34 -20C42 4 36 22 26 28C18 32 6 32 -6 29C18 18 28 -14 14 -46z", W[2]);
export const leaf = (c: string = G[0], c2: string = G[1]) => p("M0 0C-30 -10 -34 -50 0 -80C34 -50 30 -10 0 0z", c) + p("M0 0V-80C34 -50 30 -10 0 0z", c2);
/** Seven boxes of a week with a mark in each: v done, x not, . empty; class wk is one mark. */
export const week = (marks: string, x = 24, y = 210, w = 46) =>
  [...marks].map((m, i) => rc(x + i * (w + 4.5), y, w, w + 8, m === "." ? C[1] : C[0], 8) + g("wk", m === "v" ? ln(`M${x + i * (w + 4.5) + w * 0.24} ${y + w * 0.6}L${x + i * (w + 4.5) + w * 0.44} ${y + w * 0.8}L${x + i * (w + 4.5) + w * 0.78} ${y + w * 0.36}`, G[1], 7) : m === "x" ? cross(x + i * (w + 4.5) + w / 2, y + w * 0.58, w * 0.21, R[0], 7) : "")).join("");
/** A day's page of a calendar, by its middle top. */
export const dayPage = (n: string | number, on = false, w = 100, h = 118) =>
  rc(-w / 2, 0, w, h, on ? C[0] : C[1], 10) + p(`M${-w / 2} ${h * 0.28}V10a10 10 0 0 1 10 -10H${w / 2 - 10}a10 10 0 0 1 10 10V${h * 0.28}z`, on ? R[0] : M[1]) + tx(0, h * 0.78, String(n), on ? K : M[2], w * 0.46) + rc(-w * 0.3, -7, 8, 18, M[2], 4) + rc(w * 0.3 - 8, -7, 8, 18, M[2], 4);
export const hourglass = (full = 0.2) =>
  g("tp", p("M-70 -138H70C70 -70 12 -60 6 0H-6C-12 -60 -70 -70 -70 -138z", S[0], 'opacity=".6"') + clip("M-62 -138H62C62 -74 10 -58 5 0H-5C-10 -58 -62 -74 -62 -138z", g("s1", rc(-70, -138 * full - 10, 140, 160, "#E38C74")))) + p("M-70 138H70C70 70 12 60 6 0H-6C-12 60 -70 70 -70 138z", S[0], 'opacity=".6"') + g("s2", p("M-62 136H62C58 92 30 62 0 62S-58 92 -62 136z", "#E38C74")) + g("s3", rc(-2, 0, 4, 126, "#E38C74")) + rc(-88, -158, 176, 22, W[1], 7) + rc(-88, 136, 176, 22, W[1], 7) + rc(-84, -138, 9, 276, W[2]) + rc(75, -138, 9, 276, W[2]);
/** An armchair from the side, to sit in facing right. */
export const armchair = (c: string = G[1], c2: string = G[2]) => rc(-58, -14, 14, 14, W[3], 3) + rc(42, -14, 14, 14, W[3], 3) + p("M-70 -150C-74 -164 -44 -168 -40 -150L-28 -60H-62z", c2) + rc(-62, -68, 124, 56, c, 12) + rc(-54, -84, 112, 24, c2, 11);
/** Beach things. */
export const palm = (h = 200) => at(0, 0, p("M-9 0C-4 -70 4 -130 22 -190L34 -186C18 -120 14 -60 12 0z", W[2]) + [[-88, -168, -30], [-60, -232, 10], [22, -258, 60], [96, -214, 105], [104, -160, 135]].map((q, i) => p(`M28 -190C${28 + (q[0]! - 28) * 0.4} ${-190 + (q[1]! + 190) * 0.9 - 24} ${q[0]! * 0.9} ${q[1]! - 10} ${q[0]} ${q[1]! + 14}C${q[0]! * 0.7 + 8} ${q[1]! + 14} ${28 + (q[0]! - 28) * 0.4} ${-190 + (q[1]! + 190) * 0.8 + 10} 28 -186z`, i % 2 ? G[0] : G[1])).join("") + ci(20, -180, 8, W[3]) + ci(36, -178, 8, W[3]), h / 250);
export const parasol = (c: string = R[0]) => rc(-4, -170, 8, 170, W[3], 3) + p("M-100 -150C-90 -214 90 -214 100 -150z", c) + p("M-40 -150C-36 -190 -14 -200 0 -199C14 -200 36 -190 40 -150z", C[0]) + ci(0, -200, 6, W[3]);
/** Head and shoulders from the front, by the chin; grey when it is only there for company. */
export const bust = (o: { top?: string; hair?: number; skin?: 0 | 1 | 2; cut?: "short" | "long" | "bun" | "beard"; grey?: boolean } = {}) => {
  const s = o.grey ? M[0] : SKIN[o.skin ?? 0][0], s2 = o.grey ? M[1] : SKIN[o.skin ?? 0][1], h = o.grey ? M[2] : HAIR[o.hair ?? 0]!, t = o.grey ? M[1] : (o.top ?? B[1]);
  return (o.cut === "long" ? p("M-34 -34C-42 -92 42 -92 34 -34C34 -8 40 4 42 16H-42C-40 4 -34 -8 -34 -34z", h) : o.cut === "bun" ? ci(0, -82, 15, h) : "") +
    p("M-58 58C-58 12 -20 14 -12 8H12C20 14 58 12 58 58z", t) + p("M12 8C20 14 58 12 58 58H18C26 40 24 20 12 8z", "#0000001c") + p("M-11 -10H11V8C6 18 -6 18 -11 8z", s2) + el(0, -32, 28, 33, s) + ci(-28, -28, 6, s) + ci(28, -28, 6, s) +
    p(o.cut === "long" ? "M-30 -28C-36 -78 36 -78 30 -28C26 -46 14 -52 4 -58C-8 -48 -26 -46 -30 -28z" : "M-30 -36C-36 -80 36 -80 30 -36C24 -48 16 -54 4 -54C-10 -50 -22 -50 -30 -36z", h) + (o.cut === "beard" ? p("M-29 -28C-29 12 29 12 29 -28C23 -14 13 -14 0 -14S-23 -14 -29 -28z", h) : "");
};

/* ---- buildings and places, all standing on y = 0 around x = 0 ---- */
const awn = (w: number, y: number, c: string, n = 6, h = 42) =>
  Array.from({ length: n }, (_, i) => p(`M${-w / 2 - 8 + (i * (w + 16)) / n} ${y}L${-w / 2 + 6 + (i * (w - 12)) / n} ${y - h}H${-w / 2 + 6 + ((i + 1) * (w - 12)) / n}L${-w / 2 - 8 + ((i + 1) * (w + 16)) / n} ${y}A${(w + 16) / n / 2} 13 0 0 1 ${-w / 2 - 8 + (i * (w + 16)) / n} ${y}z`, i % 2 ? "var(--pw,#FFFAF2)" : c)).join("");
/** A shop front with its sign; inside is what stands in the window (from the window's middle, on its sill). */
export const store = (label: string, c: string = R[0], inside = "", w = 260, h = 230, size = 30) =>
  rc(-w / 2, -h, w, h, C[0], 5) + p(`M${w / 2 - 54} ${-h}H${w / 2}V0H${w / 2 - 54}z`, C[1]) + rc(-w / 2 + 14, -h + 10, w - 28, 42, c, 7) + tx(0, -h + 10 + 21 + size * 0.36, label, "#FFFAF2", size) + awn(w, -h + 104, c) + rc(-w / 2 + 20, -h + 122, w * 0.52, h - 160, S[0], 4) + at(-w / 2 + 20 + w * 0.26, -40, inside) + rc(-w / 2 + 14, -40, w * 0.52 + 12, 9, C[2], 3) + rc(w / 2 - 82, -h + 122, 60, h - 122, B[1], 4) + rc(w / 2 - 73, -h + 132, 42, 54, S[0], 3) + ci(w / 2 - 32, -h * 0.24, 4, C[0]) + g("aw", "");
/** A tower of windows; every third window is lit. */
export const tower = (w = 90, h = 240, c: string = B[1], c2: string = B[2], cols = 3, gap = 36) => {
  const cw = (w - 16) / cols;
  return rc(-w / 2, -h, w, h, c, 4) + rc(w / 2 - w * 0.3, -h, w * 0.3, h, c2, 4) + Array.from({ length: Math.floor((h - 34) / gap) }, (_, r) => Array.from({ length: cols }, (_, i) => rc(-w / 2 + 8 + i * cw + cw * 0.18, -h + 14 + r * gap, cw * 0.64, gap * 0.56, (r * 2 + i) % 3 === 1 ? "#F3C9A8" : S[0], 2)).join("")).join("");
};
export const lampPost = (h = 190) => rc(-4, -h, 8, h, M[3], 3) + rc(-11, -10, 22, 10, M[3], 3) + p(`M-16 ${-h}H16L11 ${-h - 30}H-11z`, "#F3C9A8") + p(`M-19 ${-h}H19V${-h + 6}H-19zM-14 ${-h - 30}H14L0 ${-h - 42}z`, M[3]);
export const bench = () => rc(-78, -82, 156, 12, W[1], 4) + rc(-78, -64, 156, 12, W[1], 4) + rc(-84, -42, 168, 13, W[0], 5) + [-66, 56].map((x) => rc(x, -86, 9, 86, M[3], 3) + rc(x - 6, -32, 22, 7, M[3], 2)).join("");
/** Seen from the side, faces right, by its middle. */
export const plane = (c: string = "var(--pw,#FFFAF2)", c2: string = R[0]) =>
  p("M-118 -6L-134 -56H-108L-78 -14z", c2) + p("M-122 -8C-90 -24 60 -28 96 -20C124 -14 134 -2 132 6C128 18 104 22 80 22H-60C-92 22 -118 6 -122 -8z", c) + p("M-60 22C-92 22 -118 6 -122 -8C-60 8 60 12 133 3C130 18 104 22 80 22z", C[2]) + p("M98 -19C116 -14 126 -8 130 -2H100z", B[2]) + [-56, -34, -12, 10, 32, 54].map((x) => ci(x, -8, 5, B[1])).join("") + p("M22 6L-46 62H-68L-28 6z", c2) + p("M22 6L-8 6L-68 62H-46z", R[1]) + p("M-96 -4L-128 16H-112L-72 0z", R[1]);
/** An engine and a carriage, faces right. */
export const train = (c: string = R[0], c2: string = R[1]) =>
  [-150, -104, -44, 24, 70, 116].map((x) => ci(x, -14, 14, M[3]) + ci(x, -14, 6, M[0])).join("") + rc(-180, -120, 158, 98, c, 9) + rc(-180, -48, 158, 14, C[0]) + [-168, -118, -68].map((x) => rc(x, -106, 40, 40, S[0], 5)).join("") + rc(-24, -50, 20, 10, M[2]) + p("M-6 -22V-112C-6 -118 -2 -120 4 -120H92C126 -120 146 -80 156 -38C158 -28 152 -22 144 -22z", c) + p("M-6 -48H150C156 -30 152 -22 144 -22H-6z", c2) + p("M96 -106C116 -104 128 -88 136 -68H96z", S[0]) + rc(8, -106, 34, 40, S[0], 5) + rc(50, -106, 34, 40, S[0], 5) + ci(146, -40, 6, "#F3C9A8");
export const rails = (w = 400) => rc(-w / 2, 0, w, 6, M[1], 2) + Array.from({ length: Math.floor(w / 26) }, (_, i) => rc(-w / 2 + 6 + i * 26, 5, 13, 7, W[3], 1)).join("");
/** A map pin by its tip. */
export const pin = (s = 1, c: string = R[0], c2: string = R[1]) => at(0, 0, p("M0 0C-14 -34 -44 -52 -44 -88A44 44 0 0 1 44 -88C44 -52 14 -34 0 0z", c) + p("M0 0C14 -34 14 -52 20 -88C20 -110 14 -124 0 -132A44 44 0 0 1 44 -88C44 -52 14 -34 0 0z", c2) + ci(0, -88, 17, "var(--pw,#FFFAF2)"), s);
export const globe = (r = 60) => clip(`M${-r} 0A${r} ${r} 0 1 1 ${r} 0A${r} ${r} 0 1 1 ${-r} 0z`, ci(0, 0, r, B[0]) + g("ld", at(0, 0, p("M-52 -36C-40 -56 -14 -58 -8 -44C-2 -30 -24 -26 -22 -10C-20 4 -8 8 -14 26C-20 44 -32 42 -36 24C-40 8 -60 -8 -52 -36zM16 -52C34 -56 58 -40 58 -20C56 -8 44 -16 36 -8C30 0 44 8 40 24C34 40 20 34 18 18C16 4 4 0 6 -14C8 -30 4 -46 16 -52z", G[0]), r / 60)) + p(`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.3} ${r * 1.3} 0 0 0 ${r * 0.4} 0A${r * 1.3} ${r * 1.3} 0 0 0 0 ${-r}z`, "#00000018"));
/** A closed envelope by its middle. */
export const envelope = (w = 160, c: string = C[0], seal: string = R[0]) => { const h = w * 0.64; return rc(-w / 2, -h / 2, w, h, c, 7) + p(`M${-w / 2 + 3} ${h / 2 - 3}L-6 2H6L${w / 2 - 3} ${h / 2 - 3}z`, C[1]) + p(`M${-w / 2 + 2} ${-h / 2 + 3}H${w / 2 - 2}L8 ${h * 0.1}C4 ${h * 0.14} -4 ${h * 0.14} -8 ${h * 0.1}z`, C[2]) + ci(0, h * 0.08, w * 0.075, seal); };
export const butterfly = (c: string = R[0], c2: string = P[0]) => g("wl", p("M-4 -6C-20 -58 -78 -66 -82 -34C-84 -8 -40 4 -4 4z", c) + p("M-4 2C-34 2 -62 18 -54 42C-46 62 -14 42 -4 8z", c2) + ci(-56, -34, 9, C[0]) + ci(-36, 28, 6, C[0])) + g("wr", p("M4 -6C20 -58 78 -66 82 -34C84 -8 40 4 4 4z", c) + p("M4 2C34 2 62 18 54 42C46 62 14 42 4 8z", c2) + ci(56, -34, 9, C[0]) + ci(36, 28, 6, C[0])) + el(0, 6, 6, 30, W[3]) + ci(0, -28, 8, W[3]) + ln("M-3 -34C-6 -50 -14 -56 -20 -56M3 -34C6 -50 14 -56 20 -56", W[3], 3.5);
/** Logs with a flame (class fm). */
export const fire = (s = 1) => at(0, 0, g("fm", p("M0 -150C10 -118 50 -100 50 -56C50 -24 28 -10 0 -10S-50 -24 -50 -56C-50 -78 -36 -88 -30 -108C-22 -98 -18 -92 -14 -86C-4 -104 -6 -128 0 -150z", R[0]) + p("M4 -98C10 -76 32 -66 32 -42C32 -20 18 -12 0 -12S-30 -22 -30 -42C-30 -56 -20 -64 -16 -74C-10 -68 -8 -64 -4 -60C2 -72 2 -84 4 -98z", "#E38C74") + p("M2 -52C6 -42 15 -38 15 -28C15 -18 8 -12 0 -12S-14 -18 -14 -28C-14 -38 -2 -42 2 -52z", "#F3C9A8")) + `<g transform="rotate(12 0 -8)">${rc(-62, -16, 124, 16, W[2], 8) + ci(-56, -8, 7, W[0])}</g><g transform="rotate(-12 0 -8)">${rc(-62, -16, 124, 16, W[1], 8) + ci(56, -8, 7, W[0])}</g>`, s);
/** A screen on a foot; inside from the screen's middle, 200 x 124. */
export const monitor = (inside = "", scr: string = S[0]) => rc(-112, -186, 224, 148, M[3], 9) + rc(-101, -175, 202, 126, scr, 4) + at(0, -112, inside) + p("M-20 -38H20L26 -10H-26z", M[1]) + rc(-52, -10, 104, 10, M[2], 5);
/** An open laptop; inside from the screen's middle, 176 x 106. */
export const laptop = (inside = "", scr: string = S[0]) => rc(-100, -140, 200, 128, M[3], 9) + rc(-90, -130, 180, 108, scr, 4) + at(0, -76, inside) + p("M-126 -12H126L118 0H-118z", M[1]) + rc(-24, -12, 48, 5, M[2], 2);
export const coin = (r = 24, t = "$") => ci(0, 0, r, W[1]) + ci(0, 0, r * 0.82, W[0]) + tx(0, r * 0.4, t, W[3], r * 1.1);
export const gem = (r = 50, c: string = S[1]) => at(0, 0, p("M-50 -14L-28 -44H28L50 -14L0 46z", c) + p("M-50 -14H50L0 46z", B[0]) + p("M-20 -14L0 -44L20 -14L0 46z", S[0]) + p("M0 -44H28L50 -14H20z", S[2]) + p("M-28 -44L-50 -14H-20L0 -44z", S[1]), r / 50);
export const gear = (r = 40, c: string = M[1], c2: string = M[2]) => Array.from({ length: 8 }, (_, i) => `<rect x="${-r * 0.17}" y="${-r * 1.22}" width="${r * 0.34}" height="${r * 0.4}" rx="${r * 0.06}" fill="${c}" transform="rotate(${i * 45})"/>`).join("") + ci(0, 0, r, c) + ci(0, 0, r * 0.42, c2);
export const bird = (c: string = B[0], c2: string = B[1]) => p("M-52 -2L-84 -18L-74 6z", c2) + p("M-58 2C-40 -22 0 -30 26 -26C32 -38 56 -40 62 -24L78 -18L62 -12C56 16 10 28 -20 20C-40 14 -50 8 -58 2z", c) + g("wg", p("M-24 -8C-30 -48 -10 -66 8 -72C6 -46 20 -26 18 -4C6 8 -14 6 -24 -8z", c2)) + ci(52, -24, 3, K);
export const boat = (c: string = R[0]) => rc(-3, -150, 6, 112, W[3]) + g("sl", p("M6 -146C50 -112 62 -82 66 -48H6z", "var(--pw,#FFFAF2)") + p("M-8 -128C-32 -100 -42 -78 -46 -48H-8z", C[1])) + p("M-92 -36H96C88 -10 72 0 54 0H-52C-72 0 -86 -14 -92 -36z", c) + p("M-90 -30H94L96 -36H-92z", C[0]);
export const umbrella = (c: string = R[0], c2: string = R[1]) => ln("M0 -110V28C0 46 -26 46 -26 28", W[3], 7) + p("M-92 -60C-86 -140 86 -140 92 -60C76 -74 48 -74 32 -60C16 -72 -16 -72 -32 -60C-48 -74 -76 -74 -92 -60z", c) + p("M0 -120C50 -118 88 -100 92 -60C76 -74 48 -74 32 -60C32 -90 22 -108 0 -120z", c2) + rc(-3, -130, 6, 14, W[3], 2);
/** A lens on a body, by the middle. */
export const camera = () => rc(-74, -44, 148, 96, M[3], 13) + p("M-32 -44L-22 -64H22L32 -44z", M[3]) + rc(-74, -14, 148, 40, M[2]) + ci(0, 6, 36, M[0]) + ci(0, 6, 28, B[3]) + ci(0, 6, 16, B[0]) + ci(-7, -2, 5, S[0]) + rc(42, -34, 20, 12, "#F3C9A8", 3) + rc(-62, -54, 22, 10, R[0], 3);
export const tv = (inside = "", scr: string = B[3]) => rc(-120, -160, 240, 146, M[3], 9) + rc(-110, -150, 220, 126, scr, 4) + at(0, -87, inside) + rc(-70, -14, 12, 14, M[2], 2) + rc(58, -14, 12, 14, M[2], 2);
export const newspaper = () => `<g transform="rotate(-5)">` + rc(-100, -124, 200, 248, C[1], 4) + rc(-108, -128, 200, 248, C[0], 4) + tx(-8, -84, "NEWS", K, 50) + rc(-94, -70, 172, 5, K) + rc(-94, -54, 84, 74, B[0], 3) + p("M-94 20L-66 -18L-46 6L-30 -14L-10 20z", B[1]) + ci(-26, -36, 8, "#F3C9A8") + [-50, -34, -18, -2, 14].map((y) => rc(4, y, 74, 6, C[2], 3)).join("") + [36, 52, 68, 84, 100].map((y) => rc(-94, y, y > 90 ? 120 : 172, 6, C[2], 3)).join("") + "</g>";
/** Seen from above: two streets that cross, 400 x 400, with four blocks. */
export const crossing = () => p("M0 160H400V240H0zM160 0H240V400H160z", M[3]) + ln("M6 200H150M250 200H394M200 6V150M200 250V394", C[1], 5, 'stroke-dasharray="16 15"');
export const lock = (c: string = W[0], c2: string = W[1], open = false) => ln(open ? "M-26 -70V-92C-26 -128 26 -128 26 -92" : "M-26 -66V-92C-26 -128 26 -128 26 -92V-66", M[1], 13) + rc(-46, -72, 92, 72, c, 10) + rc(10, -72, 36, 72, c2, 10) + ci(0, -42, 9, W[3]) + rc(-4, -40, 8, 22, W[3], 3);
export const trophy = (c: string = W[0], c2: string = W[1]) => ln("M-44 -124C-84 -124 -76 -76 -34 -76M44 -124C84 -124 76 -76 34 -76", c2, 9) + p("M-48 -136H48C48 -84 34 -58 0 -54C-34 -58 -48 -84 -48 -136z", c) + p("M14 -136H48C48 -84 34 -58 0 -54C12 -76 16 -104 14 -136z", c2) + rc(-7, -58, 14, 28, c2) + rc(-30, -32, 60, 12, c, 3) + rc(-42, -20, 84, 20, W[3], 4) + at(-4, -102, star(17, C[0]));

/* ---- body, feelings, health ---- */
/** A face from the front with its features, by its middle, about 230 tall. */
export const face = (o: { skin?: 0 | 1 | 2; hair?: number; cut?: "short" | "long"; mouth?: "calm" | "smile" | "laugh" | "sad" | "cry" | "oh" | "firm"; eyes?: "open" | "shut" | "joy" | "wide" | "side"; brows?: "calm" | "up" | "sad" | "angry"; tears?: boolean; top?: string } = {}) => {
  const [s, s2] = SKIN[o.skin ?? 0], h = HAIR[o.hair ?? 0]!, m = o.mouth ?? "calm", e = o.eyes ?? "open", b = o.brows ?? "calm", L = "#B65A55", D = "#7E3236", w = "#FFFDF8";
  const eye1 = () => g("ey", e === "open" || e === "wide" || e === "side" ? p(e === "wide" ? "M-18 1C-11 -16 11 -16 18 1C11 14 -11 14 -18 1z" : "M-18 1C-11 -12 11 -12 18 1C11 10 -11 10 -18 1z", w) + ci(e === "side" ? 6 : 0, 0, 8.5, W[3]) + ci(e === "side" ? 6 : 0, 0, 4.2, K) + ci(-3, -3, 2, w) + ln(e === "wide" ? "M-19 1C-11 -17 11 -17 19 1" : "M-19 1C-11 -13 11 -13 19 1", K, 4) : ln(e === "joy" ? "M-18 4C-9 -9 9 -9 18 4" : "M-18 -2C-9 9 9 9 18 -2", K, 5)) + g("bw", ln(({ calm: "M-20 -23C-10 -31 10 -31 21 -23", up: "M-20 -30C-10 -40 10 -40 21 -30", sad: "M-20 -18C-8 -23 10 -28 21 -31", angry: "M-20 -30C-8 -31 10 -26 21 -17" } as const)[b], h, 7));
  const lips = {
    calm: p("M-26 58C-13 51 -6 49 0 53C6 49 13 51 26 58C12 60 -12 60 -26 58z", L) + p("M-26 58C-12 60 12 60 26 58C15 72 -15 72 -26 58z", "#C9716B"),
    firm: ln("M-24 60H24", D, 6),
    smile: p("M-40 46C-20 54 20 54 40 46C30 82 -30 82 -40 46z", D) + p("M-36 48C-18 56 18 56 36 48C29 73 -29 73 -36 48z", w) + ln("M-41 45C-20 54 20 54 41 45", L, 5) + ln("M-40 47C-30 82 30 82 40 47", L, 5),
    laugh: p("M-46 38C-22 46 22 46 46 38C42 96 -42 96 -46 38z", D) + p("M-42 40C-20 48 20 48 42 40C40 58 -40 58 -42 40z", w) + p("M-24 78C-10 66 10 66 24 78C12 88 -12 88 -24 78z", "#D4726C"),
    sad: p("M-28 68C-16 52 16 52 28 68C14 61 -14 61 -28 68z", L) + ln("M-28 68C-14 59 14 59 28 68", D, 4),
    cry: p("M-34 78C-34 44 34 44 34 78C18 68 -18 68 -34 78z", D) + p("M-27 59C-12 52 12 52 27 59C14 62 -14 62 -27 59z", w) + ln("M-35 78C-34 42 34 42 35 78", L, 5),
    oh: el(0, 64, 15, 20, D) + el(0, 74, 9, 7, "#D4726C"),
  }[m];
  return (o.cut === "long" ? p("M-92 -22C-108 -146 108 -146 92 -22C90 30 104 84 110 128C64 150 -64 150 -110 128C-104 84 -90 30 -92 -22z", h) : "") + (o.top ? p("M-128 168C-128 128 -56 128 -36 112H36C56 128 128 128 128 168z", o.top) : "") + p("M-28 74H28V118C14 134 -14 134 -28 118z", s2) + el(-79, 6, 13, 19, s2) + el(79, 6, 13, 19, s2) +
    p("M-78 -28C-80 -104 80 -104 78 -28C80 34 50 104 0 104S-80 34 -78 -28z", s) + p("M40 -80C66 -70 78 -52 78 -28C80 34 50 104 0 104C46 78 62 20 40 -80z", "#0000000d") +
    (m === "smile" || m === "laugh" ? ci(-50, 40, 14, P[0], 'opacity=".35"') + ci(50, 40, 14, P[0], 'opacity=".35"') : "") +
    at(-34, -6, eye1()) + at(34, -6, eye1(), 1, -1) + ln("M1 -4C2 10 9 24 6 30C2 35 -7 34 -10 31", s2, 5) + g("mo", lips) +
    (o.cut === "long" ? p("M-84 -4C-98 -128 98 -128 84 -4C78 -40 50 -62 12 -76C-20 -56 -66 -50 -84 -4z", h) : p("M-82 -14C-100 -122 100 -122 82 -14C78 -34 72 -46 64 -54C20 -46 -30 -50 -50 -66C-60 -52 -76 -40 -82 -14z", h)) +
    (o.tears ? g("te", at(-48, 30, drop(9, B[0]))) + g("te", at(48, 38, drop(9, B[0]))) + g("te", at(-54, 66, drop(7, B[0]))) : "");
};
/** An open hand, fingers up, by the wrist; 210 tall. */
export const openHand = (c: string = B[1], skin = "#E6B898", skin2 = "#D3A07E") =>
  ln("M-34 -92L-42 -156M-12 -98L-14 -180M12 -98L16 -174M34 -90L44 -146", skin, 21) + ln("M36 -44C54 -56 62 -74 70 -96", skin, 22) + p("M-46 -100C-46 -112 46 -112 46 -98L42 -34C38 -14 24 -8 24 0H-24C-24 -10 -40 -20 -44 -44z", skin) + ln("M-30 -58C-14 -70 10 -72 32 -66M-28 -36C-10 -52 12 -52 26 -44", skin2, 4) + rc(-34, -4, 68, 18, C[0], 5) + rc(-40, 12, 80, 30, c, 6);
/** A bare foot from the side, toes to the right, stands on y = 0; 170 tall. */
export const foot = (skin = "#E6B898", skin2 = "#D3A07E") => p("M-70 -170H-6C-8 -120 -4 -86 24 -70C58 -52 98 -46 112 -30C120 -14 112 0 96 0H-58C-78 0 -84 -14 -80 -34C-74 -66 -72 -120 -70 -170z", skin) + p("M-70 -170H-46C-50 -110 -46 -60 -56 -30C-60 -14 -62 -4 -58 0C-78 0 -84 -14 -80 -34C-74 -66 -72 -120 -70 -170z", skin2) + ln("M70 -28C72 -20 72 -14 70 -8M88 -24C90 -18 90 -12 88 -6", skin2, 4) + el(-22, -56, 9, 12, skin2) + p("M100 -34C110 -32 116 -24 114 -18L102 -22z", C[0]);
/** A thermometer standing on y = 0; full 0..1. */
export const thermo = (full = 0.7, c: string = R[0], h = 200) => rc(-15, -h, 30, h - 20, "var(--pw,#FFFAF2)", 15) + ci(0, -24, 25, "var(--pw,#FFFAF2)") + ci(0, -24, 17, c) + g("lv", rc(-6, -24 - (h - 62) * full, 12, (h - 62) * full + 6, c, 6)) + [0, 1, 2, 3, 4].map((i) => ln(`M20 ${-h + 24 + (i * (h - 80)) / 4}h12`, C[2], 4)).join("");
/** A battery lying, by its middle. */
export const battery = (full = 0.2, c: string = R[0]) => rc(-64, -32, 124, 64, C[0], 11) + rc(60, -13, 11, 26, C[0], 4) + rc(-55, -23, 106, 46, M[3], 6) + g("ch", rc(-50, -18, 96 * full, 36, c, 4));
/** A price tag by its hole. */
export const priceTag = (t: string, c: string = R[0], w = 108) => p(`M0 -22L24 -40H${w}a8 8 0 0 1 8 8V32a8 8 0 0 1 -8 8H24L0 22z`, c) + ci(18, 0, 7, "#FFFAF2") + tx(w / 2 + 16, 13, t, "#FFFAF2", 36);
export const shoe = (c: string = R[0], c2: string = R[1]) => p("M-66 -58C-50 -50 -30 -50 -20 -62C4 -36 34 -26 62 -22C74 -20 76 -10 74 -6H-66C-72 -24 -72 -42 -66 -58z", c) + p("M-66 -58C-60 -54 -54 -53 -48 -53C-52 -36 -50 -20 -46 -6H-66C-72 -24 -72 -42 -66 -58z", c2) + rc(-70, -10, 146, 11, C[0], 5) + ln("M-8 -48L6 -56M6 -38L20 -46M20 -30L34 -38", C[0], 5);
export const helmet = (c = "#D98055") => p("M-52 0C-54 -66 54 -66 52 0z", c) + rc(-64, -6, 128, 13, c, 6) + p("M-12 -50C-10 -56 10 -56 12 -50V0H-12z", "#0000001c");
export const chefHat = () => ci(-30, -58, 27, C[0]) + ci(30, -58, 27, C[1]) + ci(0, -70, 31, C[0]) + rc(-34, -50, 68, 50, C[0], 3) + rc(-34, -14, 68, 14, C[1], 2);
export const watch = (c: string = W[2]) => rc(-20, -104, 40, 208, c, 9) + ci(0, 0, 52, M[0]) + ci(0, 0, 42, "var(--pw,#FFFAF2)") + ln("M0 0V-26M0 0L18 10", K, 6) + ci(0, 0, 5, R[0]) + rc(50, -7, 12, 14, M[1], 3);
/** Bank notes in a pile, by the bottom middle. */
export const cash = (n = 4, w = 110) => Array.from({ length: n }, (_, i) => g("nt", rc(-w / 2, -16 - i * 15, w, 14, i % 2 ? G[2] : G[1], 3) + rc(-13, -16 - i * 15, 26, 14, C[0]))).join("");
export const coins = (n = 4, r = 26) => Array.from({ length: n }, (_, i) => g("cn", rc(-r, -13 - i * 13, r * 2, 11, i % 2 ? W[1] : W[0], 5))).join("");
/** A leather case, by the bottom middle. */
export const briefcase = (c: string = W[2], c2: string = W[3]) => ln("M-30 -106V-120C-30 -132 30 -132 30 -120V-106", c2, 11) + rc(-88, -108, 176, 108, c, 11) + rc(-88, -62, 176, 9, c2) + rc(-15, -72, 30, 28, C[0], 4);
export const hammer = () => rc(-7, -20, 14, 130, W[1], 5) + p("M-44 -48H34C48 -48 50 -40 50 -30H34V-14H-44z", M[1]) + rc(-50, -52, 14, 42, M[2], 3);
export const plant = (c: string = G[1], c2: string = G[2], pot: string = W[1]) => g("sm", ln("M0 -56C-2 -100 0 -140 4 -176", c2, 9) + at(2, -120, leaf(c, c2), 0.8, 0.8, 58) + at(0, -96, leaf(c, c2), 0.8, 0.8, -58) + at(4, -156, leaf(c, c2), 0.62, 0.62, -34) + at(4, -168, leaf(c, c2), 0.7, 0.7, 22)) + p("M-44 -60H44L34 0H-34z", pot) + p("M14 -60H44L34 0H8z", "#0000001c") + rc(-50, -68, 100, 18, W[2], 4);
/* ---------- from stage 4 on ---------- */
/** A pizza from above by its middle, in n slices (class sl). */
export const pizza = (r = 110, n = 8, skip = 0) => Array.from({ length: n - skip }, (_, i) => { const a = (i * 2 * Math.PI) / n, b = ((i + 1) * 2 * Math.PI) / n, m = (a + b) / 2, q = (u: number, t: number) => `${(Math.cos(t) * u).toFixed(1)} ${(Math.sin(t) * u).toFixed(1)}`; return g("sl", p(`M0 0L${q(r, a)}A${r} ${r} 0 0 1 ${q(r, b)}z`, W[1]) + p(`M0 0L${q(r * 0.87, a)}A${r * 0.87} ${r * 0.87} 0 0 1 ${q(r * 0.87, b)}z`, "#EFC9A0") + ci(Math.cos(m - 0.1) * r * 0.66, Math.sin(m - 0.1) * r * 0.66, r * 0.12, R[0]) + ci(Math.cos(m + 0.14) * r * 0.4, Math.sin(m + 0.14) * r * 0.4, r * 0.07, G[1]) + ln(`M0 0L${q(r, a)}`, W[2], 2.5)); }).join("");
/** A loudspeaker standing, 130 x 210; class sp is the cone. */
export const speaker = () => rc(-65, -210, 130, 210, M[3], 12) + rc(35, -210, 30, 210, "#0000001f", 12) + ci(0, -160, 27, M[1]) + ci(0, -160, 13, M[3]) + g("sp", ci(0, -72, 51, M[1]) + ci(0, -72, 40, M[2]) + ci(0, -72, 17, M[0]));
/** Glasses by the bridge. */
export const glasses = (c: string = K, len: string = S[0]) => [-46, 46].map((x) => `<circle cx="${x}" cy="0" r="35" fill="${len}" fill-opacity=".45" stroke="${c}" stroke-width="9"/>`).join("") + ln("M-12 -6C-6 -14 6 -14 12 -6M-81 -6L-96 -14M81 -6L96 -14", c, 9);
/** Faces right. */
export const snail = (c: string = R[0], c2: string = R[1]) => p("M-96 0C-70 -14 -40 -22 20 -20C44 -20 52 -44 58 -62C66 -78 92 -70 90 -46C88 -14 72 0 40 0z", W[0]) + ln("M70 -66L64 -96M82 -64L88 -94", W[0], 6) + ci(64, -98, 6, W[2]) + ci(88, -96, 6, W[2]) + ci(-10, -62, 52, c) + p("M-10 -10A52 52 0 0 0 42 -62A52 52 0 0 0 20 -104C40 -60 20 -20 -10 -10z", c2) + ln("M-10 -62C-6 -72 -22 -78 -28 -64C-34 -46 -10 -34 6 -46C26 -64 4 -96 -22 -92C-46 -86 -56 -62 -46 -42", C[1], 7);
/** By its pivot, points up; classes s1 and s2 are the two halves. */
export const scissors = (c: string = R[0]) => g("s1", p("M-6 8L-16 -84C-14 -96 -4 -92 0 -84L8 4z", M[0]) + `<ellipse cx="22" cy="42" rx="17" ry="24" fill="none" stroke="${c}" stroke-width="11" transform="rotate(-18 22 42)"/>`, [0, 0]) + g("s2", p("M6 8L16 -84C14 -96 4 -92 0 -84L-8 4z", M[1]) + `<ellipse cx="-22" cy="42" rx="17" ry="24" fill="none" stroke="${c}" stroke-width="11" transform="rotate(18 -22 42)"/>`, [0, 0]) + ci(0, 0, 5, M[3]);
/** A gold ring by its middle. */
export const ring = (r = 30, stone = true) => `<circle r="${r}" fill="none" stroke="${W[0]}" stroke-width="${r * 0.26}"/>` + (stone ? at(0, -r * 1.4, gem(r * 0.56)) : "");
/** A cooking pot; class lid is its lid. */
export const pot = (c: string = R[0], c2: string = R[1], lid = true) => rc(-108, -72, 26, 12, M[3], 6) + rc(82, -72, 26, 12, M[3], 6) + p("M-84 -84H84V-20C84 -6 76 0 62 0H-62C-76 0 -84 -6 -84 -20z", c) + p("M40 -84H84V-20C84 -6 76 0 62 0H26C40 -20 42 -50 40 -84z", c2) + (lid ? g("lid", p("M-90 -84C-84 -116 84 -116 90 -84z", M[1]) + rc(-94, -90, 188, 10, M[2], 5) + rc(-13, -124, 26, 16, M[3], 6)) : "");
/** Faces right, 250 wide; classes w1, w2 the wheels, cn the chain. */
export const bike = (c: string = R[0]) => [-78, 78].map((x, i) => g(`w${i + 1}`, `<circle cx="${x}" cy="-46" r="44" fill="none" stroke="${M[3]}" stroke-width="8"/>` + ln(`M${x} -88V-4M${x - 42} -46H${x + 42}M${x - 29} -75L${x + 29} -17M${x + 29} -75L${x - 29} -17`, M[1], 2.5) + ci(x, -46, 6, M[1]), [x, -46])).join("") + ln("M-78 -46L-36 -116H48L-8 -46zM-36 -116L-8 -46M42 -132L78 -46", c, 9) + ln("M42 -132L38 -146H62", M[2], 8) + ln("M-36 -116L-42 -134", M[2], 7) + rc(-64, -142, 44, 11, K, 5) + g("cn", ln("M-78 -52H-8M-78 -40H-8", M[1], 3)) + ci(-8, -46, 13, M[1]) + ln("M-8 -46L6 -24", M[1], 6) + rc(0, -26, 18, 6, M[3], 3);
/** Stands, faces right, 260 wide. */
export const elephant = () => p("M-118 -96C-128 -70 -126 -50 -122 -40", "none", `stroke="${M[2]}" stroke-width="7" stroke-linecap="round"`) + p("M-114 0V-96C-112 -160 -50 -178 14 -170C40 -190 104 -190 112 -136C118 -100 112 -70 118 -40C120 -26 132 -24 136 -36L146 -32C146 -4 104 -2 98 -34C94 -56 92 -70 82 -84C74 -74 62 -70 52 -70V0H16V-52H-66V0z", M[1]) + p("M-114 0V-60C-90 -40 -60 -50 -30 -46C0 -44 30 -50 52 -70V0H16V-52H-66V0z", M[2]) + p("M8 -152C-8 -100 8 -74 34 -72C58 -80 66 -124 54 -154C40 -168 18 -166 8 -152z", M[2]) + p("M84 -86C98 -84 108 -76 116 -62L106 -66C96 -70 88 -74 82 -78z", C[0]) + ci(80, -136, 5, K);
/** Stands, faces right, 240 wide. */
export const cow = () => ln("M-104 -116C-122 -100 -118 -70 -120 -54", M[2], 6) + p("M-106 0V-108C-104 -128 -90 -130 -70 -130H48L70 -150H104L122 -112C124 -100 116 -94 104 -96L86 -100C80 -80 72 -62 60 -56V0H38V-46H-76V0z", C[0]) + p("M-106 0V-50L-76 -46V0zM38 0V-46L60 -56V0z", C[1]) + p("M-70 -130H-20C-14 -100 -40 -84 -62 -96C-76 -104 -78 -120 -70 -130zM16 -90C34 -100 52 -88 46 -70C38 -56 14 -62 16 -90z", W[2]) + p("M106 -122L122 -112C126 -100 116 -92 104 -96z", P[0]) + p("M70 -150L52 -154L62 -138zM84 -152L82 -168L92 -152z", W[1]) + ci(92, -132, 4.5, K) + p("M-30 -46H10C6 -34 -24 -34 -30 -46z", P[0]);
/** Floats or stands, faces right, 110 wide. */
export const duck = (c: string = C[0], c2: string = C[1]) => p("M-56 -34C-40 -20 -20 -30 4 -34C10 -46 2 -66 16 -78C32 -90 54 -76 50 -56C48 -44 44 -36 44 -24C44 -4 20 0 -6 0C-36 0 -54 -12 -56 -34z", c) + p("M-34 -26C-20 -36 10 -34 16 -22C10 -8 -22 -6 -34 -26z", c2) + p("M48 -64L72 -58L50 -50z", "#D98055") + ci(36, -66, 4, K);
/** A door in its frame, 120 x 230; class dw is the leaf, hung on the left; inside shows when it opens. */
export const door = (c: string = B[1], c2: string = B[2], inside: string = B[3]) => rc(-68, -230, 136, 230, W[2], 4) + rc(-56, -218, 112, 218, inside) + g("dw", rc(-56, -218, 112, 218, c) + rc(-40, -200, 80, 76, c2, 4) + rc(-40, -108, 80, 88, c2, 4) + ci(42, -110, 7, W[0]), [-56, -110]);
/** Steps going up to the right: n of them, each w x h, from the left foot. */
export const steps = (n = 5, w = 40, h = 30, c: string = W[1], c2: string = W[2]) => p(`M0 0${Array.from({ length: n }, (_, i) => `V${-(i + 1) * h}H${(i + 1) * w}`).join("")}V0z`, c2) + Array.from({ length: n }, (_, i) => rc(i * w, -(i + 1) * h, w, 9, c)).join("");
/** Bricks in rows, by the bottom left; class bk is one brick. */
export const bricks = (cols = 6, rows = 5, w = 44, h = 24, c: string = R[0], c2: string = R[1]) => Array.from({ length: rows }, (_, r) => Array.from({ length: cols + (r % 2) }, (_, i) => { const x = i * w - (r % 2 ? w / 2 : 0), a = Math.max(0, x), b = Math.min(cols * w, x + w); return g("bk", rc(a + 1.5, -(r + 1) * h + 1.5, b - a - 3, h - 3, (i + r * 2) % 3 ? c : c2, 2)); }).join("")).join("");
/** Waves of water, by the top left. */
export const waterTop = (w = 360, h = 90, c: string = B[0], c2: string = B[1]) => { const q = (y: number) => Array.from({ length: Math.ceil(w / 60) }, () => "q15 -13 30 0t30 0").join(""); return clip(`M0 -30H${w}V${h}H0z`, g("w1", p(`M-60 0${q(0)}${q(0)}V${h}H-60z`, c)) + g("w2", p(`M-30 26${q(0)}${q(0)}V${h}H-30z`, c2))); };
/** A photo or picture in a frame, by its middle; inside from the middle. */
export const frame = (inside = "", w = 150, h = 120, c: string = W[1], bg: string = S[0]) => rc(-w / 2, -h / 2, w, h, c, 4) + rc(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, "var(--pw,#FFFAF2)") + rc(-w / 2 + 17, -h / 2 + 17, w - 34, h - 34, bg) + inside;
/** A round medal on a ribbon, by the middle of the disc. */
export const medal = (r = 34, t = "1", c: string = R[0]) => p(`M${-r * 0.7} ${-r * 2.6}H${-r * 0.1}L${r * 0.5} ${-r * 0.6}H${-r * 0.1}z`, c) + p(`M${r * 0.7} ${-r * 2.6}H${r * 0.1}L${-r * 0.5} ${-r * 0.6}H${r * 0.1}z`, B[1]) + coin(r, t);
/** A desk with drawers, 240 wide, 100 high. */
export const desk = (c: string = W[1], c2: string = W[2]) => rc(-124, -100, 248, 13, c, 4) + rc(-112, -87, 13, 87, c2) + rc(38, -87, 74, 87, c2) + rc(45, -80, 60, 34, c, 3) + rc(45, -41, 60, 34, c, 3) + rc(68, -66, 14, 5, C[1], 2) + rc(68, -27, 14, 5, C[1], 2);
/** Head and shoulders with a real face, by the chin's foot: the face of `face`, a top under it; 300 tall at size 1. */
export const portrait = (o: Parameters<typeof face>[0] & { shirt?: string } = {}) => p("M-118 0C-118 -52 -76 -62 -42 -72H42C76 -62 118 -52 118 0z", o.shirt ?? B[1]) + p("M42 -72C76 -62 118 -52 118 0H70C74 -34 60 -58 42 -72z", "#0000001c") + at(0, -154, face(o), 1);
/** Rounded shoulders seen from behind, by the bottom middle. */
export const backOf = (c: string = B[1], hair: string = HAIR[0]) => p("M-52 0C-52 -46 -18 -44 -11 -49H11C18 -44 52 -46 52 0z", c) + rc(-9, -60, 18, 18, SKIN[0][1]) + el(0, -78, 23, 27, hair);
/** A four-leaf clover by its middle; class lf is one leaf. */
export const clover = (r = 60) => ln(`M0 0C${r * 0.1} ${r * 0.8} ${r * 0.3} ${r * 1.4} ${r * 0.7} ${r * 1.7}`, G[2], r * 0.16) + [45, 135, 225, 315].map((a, i) => g("lf", at(0, 0, p(`M0 0C${-r * 0.9} ${-r * 0.3} ${-r * 0.8} ${-r * 1.25} ${-r * 0.32} ${-r * 1.2}C${-r * 0.1} ${-r * 1.18} 0 ${-r} 0 ${-r * 0.9}C0 ${-r} ${r * 0.1} ${-r * 1.18} ${r * 0.32} ${-r * 1.2}C${r * 0.8} ${-r * 1.25} ${r * 0.9} ${-r * 0.3} 0 0z`, i % 2 ? G[0] : G[1]) + ln(`M0 ${-r * 0.1}V${-r * 0.7}`, G[2], r * 0.06), 1, 1, a), [0, 0])).join("");
/** Mountains with snow: w wide, h high. */
export const mountain = (w = 340, h = 280, a: string = M[1], b: string = M[2]) => p(`M${-w / 2} 0L${-w * 0.02} ${-h}L${w / 2} 0z`, a) + p(`M${-w * 0.02} ${-h}L${w / 2} 0H${w * 0.06}L${w * 0.1} ${-h * 0.4}L${-w * 0.02} ${-h * 0.62}z`, b) + p(`M${-w * 0.02} ${-h}L${w * 0.128} ${-h * 0.715}L${w * 0.07} ${-h * 0.76}L${w * 0.03} ${-h * 0.64}L${-w * 0.03} ${-h * 0.75}L${-w * 0.08} ${-h * 0.62}L${-w * 0.145} ${-h * 0.74}z`, C[0]);
/** A cow-free piece of ground: a bank of sand or grass, w wide, by the top left. */
export const bank = (w = 360, h = 60, c: string = W[0], c2: string = W[1]) => p(`M0 ${h}V20C${w * 0.2} -6 ${w * 0.35} 2 ${w * 0.5} 8S${w * 0.85} 18 ${w} 0V${h}z`, c) + p(`M0 ${h}V${h * 0.75}C${w * 0.3} ${h * 0.5} ${w * 0.6} ${h * 0.9} ${w} ${h * 0.6}V${h}z`, c2);
/** A snowman, 220 tall. */
export const snowman = () => ci(0, -58, 60, "var(--psnow,#F5EBDD)") + ci(0, -148, 42, "var(--psnow,#F5EBDD)") + p("M20 -186A42 42 0 0 1 24 -114C40 -104 60 -84 60 -58A60 60 0 0 1 14 0C50 -40 40 -90 8 -108C34 -130 32 -160 20 -186z", C[1]) + rc(-34, -190, 68, 10, M[3], 4) + rc(-23, -226, 46, 38, M[3], 3) + rc(-23, -200, 46, 9, R[0]) + ci(-13, -156, 4.5, K) + ci(13, -156, 4.5, K) + p("M0 -146L34 -138L0 -134z", "#D98055") + p("M-36 -118C-10 -100 20 -100 38 -118L42 -104C20 -88 -20 -88 -40 -104z", R[0]) + rc(16, -104, 18, 46, R[1], 4) + ci(0, -70, 5, K) + ci(0, -46, 5, K) + ln("M-52 -84L-104 -120M-88 -109L-104 -98M52 -84L104 -116M88 -106L106 -94", W[3], 7);
/* ---------- from stage 5 on ---------- */
/** A graduate's cap, by its middle, 200 wide. */
export const gradCap = (c: string = B[3], c2: string = B[1]) => p("M-52 -2V38C-30 58 30 58 52 38V-2z", c) + p("M0 -48L104 -6L0 36L-104 -6z", c2) + p("M0 36L104 -6L0 -6z", "#0000001c") + ln("M0 -6L74 18V52", W[0], 5) + p("M66 50H82L86 78H62z", W[0]);
/** A lab flask with a liquid (class lq), 150 tall. */
export const flask = (c: string = R[0]) => p("M-16 -146H16V-92L58 -14C64 -4 58 0 48 0H-48C-58 0 -64 -4 -58 -14L-16 -92z", S[0], 'opacity=".75"') + g("lq", p("M-37 -52H37L58 -14C64 -4 58 0 48 0H-48C-58 0 -64 -4 -58 -14z", c) + ci(-14, -26, 6, "#ffffff77") + ci(14, -38, 4, "#ffffff77")) + rc(-22, -152, 44, 11, M[1], 4);
/** An atom by its middle; class eo are the rings. */
export const atom = (r = 80, c: string = B[0]) => [0, 60, 120].map((a) => g("eo", `<ellipse rx="${r}" ry="${r * 0.36}" fill="none" stroke="${c}" stroke-width="${r * 0.08}" transform="rotate(${a})"/>` + at(0, 0, ci(r, 0, r * 0.11, TN), 1, 1, a), [0, 0])).join("") + ci(0, 0, r * 0.2, R[0]);
/** A microphone standing up, 170 tall, by its foot. */
export const mic = () => p("M-15 -108H15L9 0H-9z", M[3]) + p("M4 -108H15L9 0H4z", "#0000002b") + ci(0, -134, 32, M[1]) + ln("M-26 -146H26M-31 -132H31M-26 -118H26M-12 -162V-106M12 -162V-106", M[2], 3) + rc(-20, -112, 40, 11, R[0], 4);
/** A megaphone pointing right, by its middle. */
export const megaphone = (c: string = R[0], c2: string = R[1]) => p("M-60 -22H-14L66 -64V64L-14 22H-60z", c) + p("M-60 4H66V64L-14 22H-60z", c2) + el(66, 0, 13, 65, C[0]) + rc(-74, -24, 18, 48, M[3], 5) + p("M-40 22H-12L-4 66H-28z", M[3]);
/** A school desk from behind with somebody at it, by the foot; for a class. */
export const pupil = (c: string = B[1], hair: string = HAIR[0]) => backOf(c, hair) + rc(-62, -22, 124, 11, W[0], 3) + rc(-54, -11, 9, 34, W[2]) + rc(45, -11, 9, 34, W[2]);
/** A board on the wall by its middle; inside from the middle. */
export const board = (inside = "", w = 220, h = 140) => rc(-w / 2, -h / 2, w, h, W[2], 7) + rc(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, G[2], 3) + inside;
/** A sheet of writing by its middle: a head line and n lines (class li). */
export const sheet = (head: string, n = 4, w = 200, h = 250, c: string = K) => rc(-w / 2, -h / 2, w, h, C[0], 7) + tx(0, -h / 2 + 50, head, c, 34) + g("li", Array.from({ length: n }, (_, i) => rc(-w / 2 + 24, -h / 2 + 80 + i * 34, (w - 48) * [1, 0.86, 0.94, 0.6, 0.8][i % 5]!, 10, C[2], 5)).join(""));
/** Two hands of friends in a shake, by the middle. */
export const shakeHands = (a: string = B[1], b: string = R[0]) => rc(-150, -26, 80, 52, a, 6) + rc(-78, -24, 18, 48, C[0], 3) + rc(70, -26, 80, 52, b, 6) + rc(60, -24, 18, 48, C[0], 3) + p("M-60 -20H-20C0 -34 30 -30 60 -20V18C40 26 20 32 0 30C-20 30 -40 24 -60 18z", SKIN[0][0]) + p("M60 -20C40 -30 14 -34 -4 -20L-26 0C-30 10 -16 16 -6 8L10 -2L44 24L60 18z", SKIN[1][0]) + ln("M-14 26L-24 14M4 30L-8 14M22 28L10 14", SKIN[0][1], 4);
/** A framed certificate by its middle. */
export const certificate = (w = 200, h = 140) => rc(-w / 2, -h / 2, w, h, "var(--pw,#FFFAF2)", 5) + `<rect x="${-w / 2 + 9}" y="${-h / 2 + 9}" width="${w - 18}" height="${h - 18}" fill="none" stroke="${W[0]}" stroke-width="5"/>` + rc(-46, -h / 2 + 30, 92, 11, K, 5) + rc(-62, -h / 2 + 54, 124, 7, C[2], 3) + rc(-50, -h / 2 + 70, 100, 7, C[2], 3) + p(`M${w / 2 - 54} ${h / 2 - 34}L${w / 2 - 62} ${h / 2 + 8}L${w / 2 - 46} ${h / 2 - 2}L${w / 2 - 30} ${h / 2 + 8}L${w / 2 - 38} ${h / 2 - 34}z`, R[1]) + ci(w / 2 - 46, h / 2 - 40, 19, R[0]);
/** A dress on nothing, 230 tall, by the middle of its hem. */
export const dress = (c: string = B[1], c2: string = B[2]) => p("M-34 -228L-20 -232C-14 -212 14 -212 20 -232L34 -228C36 -198 34 -172 28 -146L78 -10C40 6 -40 6 -78 -10L-28 -146C-34 -172 -36 -198 -34 -228z", c) + p("M20 -232L34 -228C36 -198 34 -172 28 -146L78 -10C62 -3 46 0 30 2C32 -60 16 -110 10 -146C18 -174 20 -200 20 -232z", c2) + rc(-29, -152, 58, 12, W[0], 4);
/** A coat hanger with its hook, by the bottom middle of the wood; 180 wide. */
export const hanger = () => ln("M0 -40V-54C0 -72 24 -70 20 -54", M[1], 7) + ln("M0 -40L-84 -4H84z", W[1], 9);
/** A leather wallet standing open, notes show; by the bottom middle; 170 wide. */
export const wallet = (c: string = W[2], c2: string = W[3]) => rc(-84, -104, 168, 104, c2, 10) + rc(-88, -92, 176, 92, c, 10) + rc(40, -62, 54, 30, c2, 8) + ci(56, -47, 6, W[0]) + ln("M-78 -82H78M-78 -10H78", c2, 3, 'stroke-dasharray="8 6"');
/** A paper ticket with its stub, by the middle; 220 x 110. */
export const ticket = (t = "TICKET", c: string = R[0], c2: string = R[1], ink = "#FFFAF2", z = 32) => p("M-110 -54H110V-16A16 16 0 0 0 110 16V54H-110V16A16 16 0 0 0 -110 -16z", c) + p("M56 -54H110V-16A16 16 0 0 0 110 16V54H56z", c2) + ln("M56 -44V44", ink, 4, 'stroke-dasharray="7 9"') + tx(-26, 4, t, ink, z) + rc(-84, 20, 116, 7, ink, 3) + star(0, ink);
/** A shop's receipt with a torn foot, hanging from (0, 0): w wide, h long. */
export const receipt = (w = 120, h = 230) => p(`M${-w / 2} 0H${w / 2}V${h}${Array.from({ length: 6 }, (_, i) => `l${-w / 12} ${-10}l${-w / 12} 10`).join("")}z`, "var(--pw,#FFFAF2)") + rc(-w * 0.28, 16, w * 0.56, 11, K, 3) + [0, 1, 2, 3].map((i) => rc(-w * 0.38, 48 + i * 24, w * 0.4, 7, C[2], 3) + rc(w * 0.2, 48 + i * 24, w * 0.18, 7, C[2], 3)).join("") + rc(-w * 0.38, 148, w * 0.76, 4, K);
/** A floor lamp, 250 tall; class lt is its light. */
export const floorLamp = (c: string = R[0]) => rc(-34, -9, 68, 9, M[3], 4) + rc(-4, -200, 8, 194, M[2]) + g("lt", p("M-56 -180L-110 -8H110L56 -180z", "#F3C9A8", 'opacity=".22"')) + p("M-34 -250H34L58 -178H-58z", c) + p("M14 -250H34L58 -178H24z", "#0000001c");
/** A desk lamp, 140 tall, light falls to the right. */
export const deskLamp = (c: string = R[0]) => rc(-30, -8, 60, 8, M[3], 4) + ln("M0 -6L-22 -74L26 -118", M[2], 7) + p("M8 -132L44 -112L52 -76L-8 -108z", c);
/** A standing oval mirror by its middle; inside is what it shows. */
export const mirror = (inside = "", rx = 82, ry = 116) => el(0, 0, rx + 13, ry + 13, W[1]) + clip(`M${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0z`, el(0, 0, rx, ry, S[0]) + inside + p(`M${-rx * 0.5} ${-ry}L${-rx} ${-ry * 0.3}V${ry * 0.1}L${-rx * 0.1} ${-ry}z`, "#ffffff55"));
/** A fridge, 130 x 280, by its foot; class dw the lower door hung on the left, inside shows behind it. */
export const fridge = (inside = "", c: string = S[0], c2: string = S[1]) => rc(-68, -284, 136, 284, c2, 12) + rc(-56, -186, 112, 174, "var(--pw,#FFFAF2)", 4) + inside + rc(-68, -284, 136, 90, c, 12) + rc(44, -250, 9, 40, M[2], 4) + g("dw", rc(-68, -190, 136, 182, c, 10) + rc(44, -170, 9, 64, M[2], 4), [-68, -100]) + rc(-60, -8, 22, 8, M[3]) + rc(38, -8, 22, 8, M[3]);
/** A kitchen oven with a window, 200 x 210, by its foot; inside from the window's bottom middle; class ht its warm light. */
export const oven = (inside = "", c: string = M[2], c2: string = M[3]) => rc(-100, -210, 200, 206, c, 10) + rc(-100, -210, 200, 46, c2, 10) + [-70, -36, 36, 70].map((x) => ci(x, -186, 11, C[0]) + ln(`M${x} -186V-195`, c2, 4)).join("") + rc(-20, -196, 40, 20, K, 3) + rc(-70, -148, 140, 9, C[1], 4) + rc(-78, -126, 156, 100, K, 7) + g("ht", rc(-78, -126, 156, 100, "#D98055", 7)) + at(0, -34, inside) + ln("M-70 -34H70", M[1], 4) + rc(-84, -6, 20, 6, K) + rc(64, -6, 20, 6, K);
/** A tap, by the foot of its neck; water falls 46 to the right. Class wt is the water. */
export const tap = (fall = 70) => g("wt", rc(40, -58, 13, fall, S[1], 5)) + p("M-10 0V-66C-10 -104 54 -104 54 -66V-56H38V-66C38 -84 10 -84 10 -66V0z", M[1]) + rc(-20, -8, 40, 9, M[2], 3) + rc(-34, -42, 28, 9, M[2], 4);
/** A garden gate between two posts, 240 wide, 170 high; classes gl and gr its leaves. */
export const gate = (c: string = W[1], c2: string = W[2]) => { const leafOf = (d: number) => [0, 1, 2, 3].map((i) => p(`M${d * (6 + i * 24)} 0V${-104 - i * 9}l${d * 9} -11l${d * 9} 11V0z`, c)).join("") + rc(d > 0 ? 2 : -98, -38, 96, 11, c2) + rc(d > 0 ? 2 : -98, -88, 96, 11, c2); return [-1, 1].map((d) => rc(d * 112 - 11, -172, 22, 172, c2, 4) + rc(d * 112 - 16, -180, 32, 13, c, 4)).join("") + g("gl", at(-100, 0, leafOf(1)), [-100, 0]) + g("gr", at(100, 0, leafOf(-1)), [100, 0]); };
/** A towel over a rail, by the middle of the rail; class tw. */
export const towel = (c: string = B[0], c2: string = B[1], w = 130, h = 210) => rc(-w / 2 - 34, -6, w + 68, 11, M[1], 5) + ci(-w / 2 - 34, 0, 11, M[2]) + ci(w / 2 + 34, 0, 11, M[2]) + g("tw", p(`M${-w / 2} -8H${w / 2}V${h}H${-w / 2}z`, c) + p(`M${w * 0.24} -8H${w / 2}V${h}H${w * 0.24}z`, c2) + rc(-w / 2, h - 46, w, 9, C[0]) + rc(-w / 2, h - 30, w, 9, C[0]) + Array.from({ length: 8 }, (_, i) => ln(`M${-w / 2 + 8 + (i * (w - 16)) / 7} ${h}v9`, c2, 4)).join(""), [0, 0]);
/** A two-door lift with its floor number; classes d1, d2 the doors, no the number; inside stands on the floor. */
export const lift = (inside = "", no = "10") => rc(-112, -270, 224, 270, M[2], 5) + rc(-90, -226, 180, 226, C[2]) + clip("M-90 -226H90V0H-90z", inside + g("d1", rc(-90, -226, 90, 226, M[0]) + rc(-7, -226, 7, 226, M[1])) + g("d2", rc(0, -226, 90, 226, M[0]) + rc(0, -226, 7, 226, M[1]))) + rc(-36, -262, 72, 30, K, 4) + g("no", tx(0, -238, no, "#F08080", 27));
/** Tomatoes on a stick, 170 tall. */
export const tomatoes = () => rc(-3, -176, 6, 176, W[1]) + ln("M0 0C-14 -60 14 -100 0 -160M0 -60C-22 -70 -34 -84 -38 -100M0 -92C22 -100 34 -116 38 -130", G[1], 6) + [[-30, -118, 0.4, -50], [36, -142, 0.4, 40], [4, -160, 0.42, 0], [-26, -60, 0.4, -80], [28, -74, 0.4, 80]].map((q) => at(q[0]!, q[1]!, leaf(), q[2]!, q[2]!, q[3]!)).join("") + [[-34, -84, 15], [32, -112, 14], [-14, -42, 15], [16, -58, 13]].map((q) => ci(q[0]!, q[1]!, q[2]!, R[0]) + ln(`M${q[0]! - 7} ${q[1]! - q[2]! + 3}h14`, G[2], 4)).join("");
/* ---------- from stage 6 on ---------- */
/** A piece of the map from [longitude, latitude] corners, its box's top left at (0, 0), w wide. */
export const land = (q: number[][], w: number, c: string, extra = "") => { const lx = Math.min(...q.map((a) => a[0]!)), hx = Math.max(...q.map((a) => a[0]!)), hy = Math.max(...q.map((a) => a[1]!)), k = w / (hx - lx); return p(q.map((a, i) => `${i ? "L" : "M"}${((a[0]! - lx) * k).toFixed(1)} ${((hy - a[1]!) * k * 1.18).toFixed(1)}`).join("") + "z", c, `stroke="${c}" stroke-width="5" stroke-linejoin="round" ${extra}`); };
export const EGYPT = [[25, 31.6], [27.5, 31.1], [29, 30.8], [31, 31.5], [32.3, 31.2], [34.2, 31.3], [34.9, 29.5], [34.3, 27.8], [33, 29.4], [32.5, 29.9], [33.5, 27.8], [35.5, 24], [36.9, 22], [25, 22]];
export const TEXAS = [[-103, 36.5], [-100, 36.5], [-100, 34.5], [-97, 33.8], [-94.5, 33.6], [-94, 31], [-93.8, 29.7], [-97, 28], [-97.3, 26], [-99.3, 27], [-101, 29.7], [-103, 29], [-104.7, 30], [-106.5, 31.8], [-103, 32]];
export const USA = [[-124.7, 48.4], [-123, 49], [-95, 49], [-88, 48], [-84, 46.5], [-82.5, 45.3], [-83, 42], [-79, 43], [-76, 44.5], [-71, 45.2], [-69, 47.4], [-67, 45], [-70, 43.5], [-70, 41.7], [-74, 40.5], [-76, 37], [-75.5, 35.2], [-78, 34], [-81, 32], [-81.3, 30], [-80, 27], [-80.5, 25.2], [-82, 27], [-83, 29.5], [-85, 29.7], [-89, 30.3], [-90, 29.2], [-94, 29.6], [-97, 28], [-97.3, 26], [-99.3, 27], [-101, 29.7], [-103, 29], [-104.7, 30], [-106.5, 31.8], [-108, 31.4], [-111, 31.4], [-114.8, 32.5], [-117.2, 32.5], [-118.5, 34], [-120.6, 34.6], [-122.4, 37.5], [-124, 40], [-124.5, 43]];
/** A castle with two towers, 280 wide, 250 tall. */
export const castle = (c: string = M[1], c2: string = M[2]) => { const teeth = (x: number, y: number, n: number, f: string) => Array.from({ length: n }, (_, i) => rc(x + i * 18, y - 12, 11, 13, f)).join(""); return rc(-90, -130, 180, 130, c) + teeth(-86, -130, 10, c) + [-120, 74].map((x) => rc(x, -200, 48, 200, c2) + teeth(x - 1, -200, 3, c2) + rc(x + 19, -160, 10, 30, K, 5) + rc(x + 19, -100, 10, 30, K, 5)).join("") + rc(-30, -190, 60, 80, c) + teeth(-28, -190, 4, c) + rc(-5, -166, 10, 28, K, 5) + p("M-28 0V-52A28 28 0 0 1 28 -52V0z", W[3]) + ln("M-14 0V-72M0 0V-80M14 0V-72M-27 -30H27", W[1], 4); };
/** A quill by its tip at (0, 0), leaning right. */
export const quill = (c: string = "var(--pw,#FFFAF2)", c2: string = C[2]) => `<g transform="rotate(30)">${p("M0 0L-5 -40H5z", W[3]) + p("M-4 -36C-44 -90 -34 -160 10 -196C34 -150 34 -84 4 -36z", c) + p("M0 -36C8 -90 12 -140 10 -196C34 -150 34 -84 4 -36z", c2) + ln("M0 -30C6 -90 10 -140 9 -186", W[1], 4)}</g>`;
/** A judge's hammer by the middle of its head, handle down right. */
export const gavel = (c: string = W[1], c2: string = W[2]) => `<g transform="rotate(-38)">${rc(-8, 10, 16, 160, c2, 7) + rc(-62, -30, 124, 60, c, 8) + rc(-62, 6, 124, 24, c2, 8) + rc(-74, -36, 22, 72, W[3], 6) + rc(52, -36, 22, 72, W[3], 6)}</g>`;
/** Scales standing, 250 tall; classes bm the beam, pl and pr the pans. t is what lies in the left, u in the right pan. */
export const scales = (t = "", u = "", c: string = W[1], c2: string = W[2]) => { const pan = (x: number, k: string, inn: string) => g(k, ln(`M${x} -212L${x - 38} -122M${x} -212L${x + 38} -122`, c2, 4) + at(x, -124, inn) + p(`M${x - 48} -124H${x + 48}C${x + 42} -94 ${x - 42} -94 ${x - 48} -124z`, c), [x, -212]); return rc(-54, -12, 108, 12, c2, 4) + rc(-7, -230, 14, 222, c) + ci(0, -236, 14, c2) + pan(-96, "pl", t) + pan(96, "pr", u) + g("bm", ln("M-98 -212H98", c2, 11), [0, -212]); };
/** A dove flying to the left with a green twig, by its middle; class wg the wing. */
export const dove = () => p("M-70 -6C-60 -34 -20 -40 10 -22C40 -6 70 0 112 -20C104 4 92 14 78 20C96 24 104 34 104 46C70 48 50 40 30 36C-10 44 -56 36 -70 -6z", "var(--pdove,#F5EBDD)") + p("M10 36C50 44 80 46 104 46C104 34 96 24 78 20C60 30 30 34 10 36z", C[2]) + ci(-54, -10, 5, K) + p("M-68 -8L-92 -2L-68 6z", "#D98055") + g("wg", p("M-14 -14C-20 -80 20 -116 72 -128C60 -76 60 -30 26 2C10 8 -8 4 -14 -14z", "var(--pdove,#F5EBDD)") + p("M26 2C46 -30 52 -76 72 -128C80 -80 70 -30 26 2z", C[2]), [4, 0]) + ln("M-86 -2C-104 6 -116 20 -122 38", G[2], 5) + [[-100, 4, 200], [-112, 16, 250], [-118, 32, 190], [-104, 12, 130]].map((q) => at(q[0]!, q[1]!, leaf(), 0.32, 0.32, q[2]!)).join("");
/** A tank, faces right, 260 wide. */
export const tank = (c: string = G[2], c2: string = "#2F5A4B") => rc(28, -112, 120, 13, c2, 5) + p("M-60 -86L-46 -126H36L54 -86z", c) + rc(-14, -138, 34, 14, c2, 4) + p("M-122 -52L-100 -88H100L126 -52z", c) + rc(-124, -54, 250, 54, M[3], 27) + [-92, -46, 0, 46, 92].map((x) => ci(x, -27, 18, M[1]) + ci(x, -27, 7, M[3])).join("");
/** A soldier standing at attention from the front, 290 tall. */
export const soldier = (c: string = G[2], c2: string = "#2F5A4B", skin: 0 | 1 | 2 = 0) => man({ f: true, k: "sd", top: c, top2: c2, legs: c2, legs2: "#27493D", skin, cut: "bald", a: [-6, -4], c: [-6, -4] }) + p("M-33 -262C-34 -314 34 -314 33 -262z", c2) + rc(-38, -266, 76, 9, c, 4);
/** A closed ballot box, 180 x 120, by its foot. */
export const ballotBox = (c: string = B[1], c2: string = B[2], t = "VOTE") => rc(-90, -112, 180, 112, c, 5) + rc(48, -112, 42, 112, c2, 5) + rc(-98, -126, 196, 18, c2, 4) + rc(-44, -122, 88, 8, K, 4) + tx(-20, -44, t, "#FFFAF2", 38);
/** A lectern with two microphones, 150 tall. */
export const lectern = (c: string = W[1], c2: string = W[2]) => p("M-62 -150H62L48 0H-48z", c) + p("M20 -150H62L48 0H14z", c2) + rc(-72, -160, 144, 15, c2, 4) + ln("M-20 -160L-30 -200M20 -160L30 -200", M[2], 5) + ci(-31, -204, 9, M[3]) + ci(31, -204, 9, M[3]) + star(0) + at(-10, -80, star(24, C[0]));
/** Two weights on a bar, by the middle; 180 wide. */
export const dumbbell = (c: string = M[3], c2: string = M[2]) => rc(-46, -7, 92, 14, M[1], 4) + [-1, 1].map((d) => rc(d * 58 - 11, -44, 22, 88, c, 6) + rc(d * 80 - 9, -32, 18, 64, c2, 6)).join("");
/** Headphones by the middle of the band, 160 wide. */
export const headphones = (c: string = R[0], c2: string = R[1]) => `<path d="M-68 26V-6A68 68 0 0 1 68 -6V26" fill="none" stroke="${M[3]}" stroke-width="13" stroke-linecap="round"/>` + rc(-88, 6, 32, 66, c, 13) + rc(56, 6, 32, 66, c2, 13);
/** A guitar standing, by its foot; 270 tall. */
export const guitar = (c: string = W[0], c2: string = W[1]) => rc(-9, -232, 18, 130, W[3], 3) + rc(-15, -270, 30, 42, W[2], 6) + p("M0 0C-54 0 -74 -34 -58 -66C-50 -82 -44 -90 -46 -104C-46 -128 -26 -138 0 -138S46 -128 46 -104C44 -90 50 -82 58 -66C74 -34 54 0 0 0z", c) + p("M12 0C60 -10 74 -36 58 -66C50 -82 44 -90 46 -104C46 -128 26 -138 12 -138C30 -120 26 -96 32 -76C42 -44 36 -16 12 0z", c2) + ci(0, -82, 21, W[3]) + rc(-20, -38, 40, 9, W[3], 3) + ln("M-4 -36V-250M4 -36V-250", C[0], 2);
/** One piece of a puzzle, s wide, by its middle; knobs on the right and the top. */
export const piece = (s = 90, c: string = B[1]) => { const h = s / 2, k = s * 0.17; return p(`M${-h} ${-h}H${-k}A${k} ${k} 0 1 1 ${k} ${-h}H${h}V${-k}A${k} ${k} 0 1 1 ${h} ${k}V${h}H${k}A${k} ${k} 0 1 0 ${-k} ${h}H${-h}V${k}A${k} ${k} 0 1 0 ${-h} ${-k}z`, c); };
/** A big stamp: a word in a tilted frame, by its middle. */
export const stamp = (t: string, c: string = R[0], z = 40, w = 230) => `<g transform="rotate(-11)">${`<rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="9" fill="${C[0]}" stroke="${c}" stroke-width="8"/>` + tx(0, z * 0.36, t, c, z)}</g>`;
/** A plate with a loaf cut open: a sandwich, by its foot. */
export const sandwich = () => p("M-56 -34C-56 -66 56 -66 56 -34z", W[1]) + p("M-62 -32C-40 -20 -20 -36 0 -26S44 -36 62 -28L58 -22H-58z", G[1]) + rc(-54, -24, 108, 8, R[0], 3) + rc(-56, -17, 112, 17, W[0], 7);
/* ---------- from stage 7 on ---------- */
/** A car's engine by its middle, 270 wide; put two gears on it at (-42, 54) and (42, 54). */
export const engine = () => rc(90, -22, 50, 46, M[1], 6) + rc(132, -38, 14, 78, M[2], 5) + rc(-76, -112, 52, 60, M[1], 6) + rc(24, -112, 52, 60, M[1], 6) + [-100, -86, -72].map((y) => rc(-82, y, 64, 7, M[2], 3) + rc(18, y, 64, 7, M[2], 3)).join("") + rc(-96, -62, 192, 126, M[0], 12) + rc(-96, 34, 192, 30, M[1], 12) + rc(-114, -22, 24, 46, R[0], 5);
/** A dustbin, 130 tall; class ld the lid. */
export const bin = (c: string = M[2], c2: string = M[3], lid = true) => p("M-50 -116H50L40 0H-40z", c) + p("M18 -116H50L40 0H14z", c2) + ln("M-24 -96L-20 -18M0 -96V-18M24 -96L20 -18", "#00000030", 6) + (lid ? g("ld", rc(-58, -132, 116, 16, c2, 5) + ln("M-14 -134V-144H14V-134", c2, 7), [-54, -118]) : "");
/** A solar panel on its foot, 200 wide, leans to the right. */
export const solar = () => rc(-6, -70, 12, 70, M[2]) + rc(-34, -8, 68, 8, M[3], 3) + p("M-104 -34L-60 -150H104L70 -34z", M[1]) + p("M-94 -42L-54 -142H93L62 -42z", B[2]) + ln("M-54 -42L-16 -142M-14 -42L22 -142M24 -42L58 -142M-80 -76H75M-66 -110H84", B[0], 3);
/** A power mast, 280 tall. */
export const mast = (c: string = M[1]) => ln("M-46 0L-10 -280H10L46 0M-40 -50H40M-34 -98H34M-40 -50L34 -98M40 -50L-34 -98M-27 -146H27M-34 -98L27 -146M34 -98L-27 -146M-27 -146L18 -216M27 -146L-18 -216M-74 -216H74M-58 -250H58M-74 -216L-10 -240M74 -216L10 -240", c, 6) + [-74, 74, -58, 58].map((x, i) => rc(x - 4, i < 2 ? -214 : -248, 8, 16, R[0], 3)).join("");
/** A factory, 260 wide; class pf the smoke. */
export const factory = (c: string = C[1], c2: string = C[2]) => rc(56, -218, 26, 150, R[1]) + rc(56, -204, 26, 12, C[0]) + rc(96, -190, 26, 130, R[1]) + rc(96, -176, 26, 12, C[0]) + g("pf", ci(76, -240, 17, M[1]) + ci(98, -258, 23, M[1]) + ci(130, -270, 17, M[2])) + p("M-130 0V-124L-74 -160V-124L-18 -160V-124L38 -160V-110H130V0z", c) + p("M38 -110H130V0H38z", c2) + [-104, -60, -16].map((x) => rc(x, -96, 28, 30, B[0], 2)).join("") + [58, 92].map((x) => rc(x, -90, 22, 24, B[0], 2)).join("") + rc(-34, -48, 46, 48, W[2], 2);
/** A spanner by its middle, 170 tall. */
export const spanner = (c: string = M[1], c2: string = M[2]) => p("M-10 -52H10V58H-10z", c) + p("M2 -52H10V58H2z", c2) + p("M-13 -88V-66L0 -58L13 -66V-88C28 -82 32 -62 22 -48C12 -36 -12 -36 -22 -48C-32 -62 -28 -82 -13 -88z", c) + ci(0, 68, 20, c) + ci(0, 68, 9, "var(--bg,#5A6472)");
export const screwdriver = (c: string = R[0], c2: string = R[1]) => rc(-5, -92, 10, 84, M[1]) + p("M-5 -92H5L8 -104H-8z", M[2]) + rc(-14, -10, 28, 88, c, 10) + rc(4, -10, 10, 88, c2, 5);
/** A rainbow, r wide on each side, standing on y = 0. */
export const rainbow = (r = 170, w = 15) => ([[0, R[0]], [1, "#E38C74"], [2, C[1]], [3, G[0]], [4, B[0]], [5, P[1]]] as const).map((q) => { const s = r - q[0] * w; return `<path d="M${-s} 0A${s} ${s} 0 0 1 ${s} 0" fill="none" stroke="${q[1]}" stroke-width="${w + 0.8}"/>`; }).join("");
/** A salt pot by its middle, upside down with rot 180. */
export const salt = (t = "S") => p("M-26 -30H26L32 52H-32z", "var(--pw,#FFFAF2)") + p("M10 -30H26L32 52H12z", C[1]) + p("M-26 -30C-26 -58 26 -58 26 -30z", M[1]) + [-10, 0, 10].map((x) => ci(x, -40 - (x ? 0 : 5), 3, M[3])).join("") + tx(0, 24, t, M[2], 32);
/** A covered dish by its foot, 150 wide; class cv the cover. */
export const cloche = (inside = "") => inside + g("cv", p("M-62 -12C-62 -92 62 -92 62 -12z", M[0]) + p("M22 -68C46 -58 62 -40 62 -12H34C36 -34 32 -54 22 -68z", M[1]) + ci(0, -78, 8, M[1])) + rc(-78, -14, 156, 11, M[2], 5);
export const croissant = () => p("M-70 6C-66 -34 -34 -56 0 -56C34 -56 66 -34 70 6C52 4 44 -8 34 -12C20 -18 -20 -18 -34 -12C-44 -8 -52 4 -70 6z", W[0]) + ln("M-40 -40L-32 -14M-14 -54L-11 -18M14 -54L11 -18M40 -40L32 -14", W[2], 5);
/** A plastic bottle, 190 tall; class wa the water. */
export const bottle = (full = 0.7, c: string = B[1], cap = true) => (cap ? rc(-13, -196, 26, 18, c, 4) : "") + p("M-11 -178H11V-160C11 -146 34 -140 34 -120V-8C34 -2 30 0 26 0H-26C-30 0 -34 -2 -34 -8V-120C-34 -140 -11 -146 -11 -160z", S[0], 'opacity=".45"') + clip("M-11 -178H11V-160C11 -146 34 -140 34 -120V-8C34 -2 30 0 26 0H-26C-30 0 -34 -2 -34 -8V-120C-34 -140 -11 -146 -11 -160z", g("wa", rc(-34, -160 * full, 68, 160, B[0]) + rc(-34, -160 * full, 68, 7, S[1]))) + ln("M-34 -92H34M-34 -58H34", "#FFFAF255", 4);
/** A barn, 180 wide, 170 tall. */
export const barn = () => p("M-90 0V-92L-62 -140L0 -168L62 -140L90 -92V0z", R[0]) + p("M0 -168L62 -140L90 -92V0H0z", R[1]) + p("M-98 -88L-66 -146L0 -178L66 -146L98 -88L86 -84L58 -134L0 -160L-58 -134L-86 -84z", M[3]) + rc(-34, -70, 68, 70, C[0]) + ln("M-32 -68L32 -2M32 -68L-32 -2M0 -70V0", R[1], 5) + rc(-15, -122, 30, 26, C[0]) + rc(-10, -117, 20, 16, B[3]);
/** A wooden fence, n boards of 26 from x. */
export const fence = (n = 6, c: string = C[0], c2: string = C[2]) => rc(-n * 15, -46, n * 30, 8, c2) + rc(-n * 15, -22, n * 30, 8, c2) + Array.from({ length: n }, (_, i) => p(`M${-n * 15 + i * 30 + 4} 0V-54L${-n * 15 + i * 30 + 15} -64L${-n * 15 + i * 30 + 26} -54V0z`, c)).join("");
/** A router with two aerials, 150 wide. */
export const router = () => ln("M-52 -30L-66 -112M52 -30L66 -112", M[2], 8) + rc(-76, -38, 152, 38, M[3], 9) + [-46, -26, -6].map((x) => ci(x, -19, 5, G[0])).join("") + ci(48, -19, 5, R[0]);
/** The Wi-Fi sign standing on (0, 0); arcs are class wi. */
export const wifi = (r = 60, c = TN) => ci(0, -r * 0.12, r * 0.13, c) + [0.42, 0.72, 1.02].map((k) => g("wi", `<path d="M${(-r * k * 0.72).toFixed(1)} ${(-r * 0.12 - r * k * 0.7).toFixed(1)}A${(r * k).toFixed(1)} ${(r * k).toFixed(1)} 0 0 1 ${(r * k * 0.72).toFixed(1)} ${(-r * 0.12 - r * k * 0.7).toFixed(1)}" fill="none" stroke="${c}" stroke-width="${(r * 0.17).toFixed(1)}" stroke-linecap="round"/>`)).join("");
/** A flash of electricity, 110 tall by its middle. */
export const bolt = (c = TN) => p("M12 -56L-32 8H-4L-12 56L32 -12H4z", c);
/** A plug on a cable end, points up, by the foot of the plug. */
export const plug = (c: string = K) => rc(-15, -46, 7, 20, M[1], 2) + rc(8, -46, 7, 20, M[1], 2) + rc(-26, -28, 52, 34, c, 8) + rc(-9, 4, 18, 16, c, 3);
/** A photo card by its middle. */
export const photo = (w = 120, h = 100, inside = "") => rc(-w / 2, -h / 2, w, h, "var(--pw,#FFFAF2)", 5) + (inside || rc(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, S[0], 2) + p(`M${-w / 2 + 8} ${h / 2 - 8}L${-w * 0.16} ${-h * 0.1}L${w * 0.06} ${h * 0.18}L${w * 0.2} ${h * 0.02}L${w / 2 - 8} ${h / 2 - 8}z`, G[1]) + ci(w * 0.24, -h * 0.2, w * 0.08, "#E38C74"));
/** An old stone column, h tall. */
export const column = (h = 200, c: string = C[1], c2: string = C[2]) => rc(-30, -14, 60, 14, c2, 2) + p(`M-20 -14H20L16 ${-h + 34}H-16z`, c) + p(`M6 -14H20L16 ${-h + 34}H6z`, c2) + p(`M-16 ${-h + 36}C-30 ${-h + 28} -30 ${-h + 16} -26 ${-h + 12}H26C30 ${-h + 16} 30 ${-h + 28} 16 ${-h + 36}z`, c) + rc(-32, -h, 64, 13, c2, 2) + ln(`M-8 -20L-6 ${-h + 40}M4 -20L3 ${-h + 40}`, c2, 3);
export const obelisk = (h = 230, c: string = W[0], c2: string = W[1]) => p(`M-18 0L-12 ${-h + 24}L0 ${-h}L12 ${-h + 24}L18 0z`, c) + p(`M0 ${-h}L12 ${-h + 24}L18 0H4z`, c2) + rc(-26, -12, 52, 12, c2, 2);
/** A sheep from the side, faces left, 120 wide. */
export const sheep = () => rc(-30, -30, 10, 30, K, 3) + rc(-12, -30, 10, 30, K, 3) + rc(16, -30, 10, 30, K, 3) + rc(32, -30, 10, 30, K, 3) + [[-24, -58, 24], [4, -66, 27], [32, -56, 24], [-8, -44, 26], [22, -42, 24], [48, -50, 15]].map((q) => ci(q[0]!, q[1]!, q[2]!, "var(--pshp,#F1EADD)")).join("") + p("M-38 -78C-48 -84 -64 -76 -68 -58C-70 -46 -60 -42 -52 -46C-42 -50 -34 -62 -38 -78z", K) + p("M-40 -74C-32 -82 -24 -78 -22 -70C-30 -66 -38 -68 -40 -74z", K) + ci(-54, -66, 2.500, "#FFFAF2");
/** An ocean liner, 330 wide, 180 tall, faces right. */
export const ship = () => rc(-60, -178, 30, 48, R[0]) + rc(-60, -178, 30, 13, K) + rc(6, -170, 30, 42, R[0]) + rc(6, -170, 30, 13, K) + rc(-96, -134, 180, 34, C[0], 4) + rc(-122, -102, 236, 38, C[1], 4) + [-78, -48, -18, 12, 42].map((x) => rc(x, -124, 17, 14, B[1], 2)).join("") + [-102, -72, -42, -12, 18, 48, 78].map((x) => rc(x, -91, 17, 15, B[1], 2)).join("") + p("M-160 -66H172C164 -36 144 -10 122 0H-130C-148 -16 -158 -40 -160 -66z", B[2]) + p("M-160 -66H172L168 -52H-159z", C[0]) + p("M-146 -20H137C132 -10 126 -4 122 0H-130C-138 -6 -142 -12 -146 -20z", R[1]);
/** A direction post, 300 tall; boards point right (r) and left (l) with their words. */
export const signpost = (l = "", r = "", c: string = B[1], c2: string = G[1]) => rc(-8, -300, 16, 300, W[2], 3) + g("br", p("M-14 -276H116L142 -246L116 -216H-14z", c) + tx(56, -234, r, "#FFFAF2", 34)) + g("bl", p("M14 -200H-116L-142 -170L-116 -140H14z", c2) + tx(-54, -158, l, "#FFFAF2", 34));
/** A compass by its middle; class nd the needle. */
export const compass = (r = 70) => ci(0, 0, r, W[1]) + ci(0, 0, r * 0.84, C[0]) + tx(0, -r * 0.48, "N", K, r * 0.32) + tx(0, r * 0.72, "S", C[2], r * 0.28) + tx(r * 0.6, r * 0.1, "E", C[2], r * 0.28) + tx(-r * 0.6, r * 0.1, "W", C[2], r * 0.28) + g("nd", `<g transform="rotate(38)">${p(`M${-r * 0.11} 0L0 ${-r * 0.56}L${r * 0.11} 0z`, R[0]) + p(`M${-r * 0.11} 0L0 ${r * 0.56}L${r * 0.11} 0z`, M[1])}</g>`, [0, 0], 'style="transform-box:view-box;transform-origin:0 0"') + ci(0, 0, r * 0.08, K);
export const popcorn = () => [[-26, -98, 13], [-8, -106, 14], [12, -104, 13], [28, -96, 12], [0, -92, 14]].map((q) => ci(q[0]!, q[1]!, q[2]!, "var(--pw,#FFFAF2)")).join("") + p("M-38 -92H38L28 0H-28z", C[0]) + [-24, 0, 24].map((x) => p(`M${x - 6} -92H${x + 6}L${x * 0.74 + 5} 0H${x * 0.74 - 5}z`, R[0])).join("");
/** A loaded weight bar by its middle, 260 wide. */
export const barbell = (c: string = K, c2: string = M[2]) => rc(-130, -4, 260, 8, M[0], 3) + [-1, 1].map((d) => rc(d * 92 - 9, -46, 18, 92, c, 5) + rc(d * 112 - 7, -32, 14, 64, c2, 4)).join("");
/** A market stall, 260 wide, 250 tall. */
export const stall = (c: string = R[0]) => rc(-120, -200, 9, 200, W[2]) + rc(111, -200, 9, 200, W[2]) + Array.from({ length: 8 }, (_, i) => p(`M${-132 + i * 33} -196V-190A16.500 16.500 0 0 0 ${-99 + i * 33} -190V-196L${-90 + i * 26} -244H${-116 + i * 29}z`, i % 2 ? C[0] : c)).join("") + p("M-132 -196L-112 -246H112L132 -196z", c) + [1, 3, 5, 7].map((i) => p(`M${-132 + i * 33} -196L${-112 + i * 28} -246H${-84 + i * 28}L${-99 + i * 33} -196z`, C[0])).join("") + rc(-126, -84, 252, 84, W[1], 4) + rc(-126, -84, 252, 12, W[2], 3) + ln("M-126 -46H126", W[2], 5) + [[-100, R[0]], [-76, R[0]], [-52, R[0]], [-20, G[1]], [6, G[0]], [32, G[1]], [62, "#D98055"], [86, "#D98055"], [108, "#D98055"]].map((q) => ci(q[0] as number, -92, 15, q[1] as string)).join("") + [[-88, R[1]], [-64, R[0]], [-7, G[0]], [19, G[1]], [74, "#D98055"], [97, "#C26A42"]].map((q) => ci(q[0] as number, -112, 14, q[1] as string)).join("");
/** A folded map by its middle, 280 x 190; class rt the way on it. */
export const mapSheet = (way = "M-104 58C-60 20 -40 60 -8 22S40 -10 60 -34") => [0, 1, 2, 3].map((i) => p(`M${-140 + i * 70} ${i % 2 ? -78 : -96}L${-70 + i * 70} ${i % 2 ? -96 : -78}V${i % 2 ? 94 : 112}L${-140 + i * 70} ${i % 2 ? 112 : 94}z`, i % 2 ? C[1] : C[0])).join("") + p("M-140 -30C-100 -50 -70 -20 -70 -78V-50C-40 -40 -30 -10 0 -20V-96L-70 -78L-140 -96z", G[0], 'opacity=".7"') + p("M140 20C110 10 90 40 70 30V94L140 112z", B[0], 'opacity=".8"') + p("M0 60C20 50 50 70 70 56V94L0 112z", G[0], 'opacity=".7"') + ln("M-140 10L-70 28L0 6L70 20L140 -30M-30 -88L-20 100", "var(--pw,#FFFAF2)", 7) + g("rt", `<path d="${way}" fill="none" stroke="${R[0]}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 15"/>`);
/** A round cake seen from above by its middle, cut into n; class ct the cuts, sl the pieces from the first one on. */
export const cakeTop = (r = 130, n = 8, from = 0, to = n, c: string = P[0]) => Array.from({ length: to - from }, (_, k) => { const i = k + from, a = (i * 2 * Math.PI) / n - Math.PI / 2, b = ((i + 1) * 2 * Math.PI) / n - Math.PI / 2, m = (a + b) / 2, q = (u: number, t: number) => `${(Math.cos(t) * u).toFixed(1)} ${(Math.sin(t) * u).toFixed(1)}`, big = b - a > Math.PI ? 1 : 0; return g("sl", p(`M0 0L${q(r, a)}A${r} ${r} 0 ${big} 1 ${q(r, b)}z`, C[0]) + p(`M0 0L${q(r * 0.86, a)}A${r * 0.86} ${r * 0.86} 0 ${big} 1 ${q(r * 0.86, b)}z`, c) + at(Math.cos(m) * r * 0.62, Math.sin(m) * r * 0.62, ci(0, 0, r * 0.1, R[0]) + ci(-r * 0.03, -r * 0.03, r * 0.03, "#ffffff88"))); }).join("") + g("ct", Array.from({ length: to - from + 1 }, (_, k) => { const a = ((k + from) * 2 * Math.PI) / n - Math.PI / 2; return ln(`M0 0L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`, W[2], 5); }).join(""));
/** Bathroom scales from the front, 200 wide; class nd the needle, t is what they show. */
export const dial = (t = "", w = 200) => rc(-w / 2, -34, w, 34, M[2], 10) + rc(-w / 2, -40, w, 14, M[1], 6) + rc(-52, -30, 104, 25, "#FFFAF2", 5) + tx(0, -9, t, K, 24);
/** A ruler standing up, h tall, a mark every 20. */
export const ruler = (h = 260, c: string = W[0]) => rc(-20, -h, 40, h, c, 3) + Array.from({ length: Math.floor(h / 20) }, (_, i) => rc(-20, -h + 10 + i * 20, i % 2 ? 12 : 21, 4, W[3])).join("");
/** A double arrow. */
export const span = (x1: number, y1: number, x2: number, y2: number, c = TN, w = 9) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (x: number, y: number, d: number) => `${(x + Math.cos(a + d) * w * 2.8).toFixed(1)} ${(y + Math.sin(a + d) * w * 2.8).toFixed(1)}`; return ln(`M${x1} ${y1}L${x2} ${y2}M${q(x1, y1, 0.65)}L${x1} ${y1}L${q(x1, y1, -0.65)}M${q(x2, y2, Math.PI - 0.65)}L${x2} ${y2}L${q(x2, y2, Math.PI + 0.65)}`, c, w); };
/** A baby in a blanket by the middle, 130 wide. */
export const baby = (c: string = B[0], c2: string = B[1], skin: 0 | 1 | 2 = 0) => p("M-28 -30C6 -44 62 -30 72 6C78 34 40 44 4 40C-34 38 -52 18 -48 -6C-46 -18 -40 -26 -28 -30z", c) + p("M-10 -36C18 -14 14 22 -8 40C24 44 78 36 72 6C62 -30 20 -42 -10 -36z", c2) + ci(-34, -8, 27, SKIN[skin][0]) + p("M-44 -32C-40 -38 -30 -38 -28 -32C-32 -30 -40 -28 -44 -32z", HAIR[0]) + ln("M-44 -7C-42 -4 -38 -4 -36 -7M-28 -7C-26 -4 -22 -4 -20 -7M-37 6C-34 9 -30 9 -28 6", K, 2.500);
/** A bride's dress and a veil are drawn over a front figure standing on (0, 0), 300 tall. */
export const gown = () => p("M-24 -236C-30 -206 -26 -180 -20 -160C-40 -110 -62 -50 -74 0H74C62 -50 40 -110 20 -160C26 -180 30 -206 24 -236C10 -226 -10 -226 -24 -236z", "var(--pw,#FFFAF2)") + p("M20 -160C40 -110 62 -50 74 0H38C34 -60 22 -110 8 -160z", C[1]) + rc(-21, -166, 42, 9, P[0], 3);
/** A certificate card for work: a badge on a ribbon by its top. */
export const badge = (c: string = B[1], face = "") => ln("M-16 -44L0 0L16 -44", R[0], 6) + rc(-34, 0, 68, 88, C[0], 7) + rc(-34, 0, 68, 18, c, 6) + rc(-34, 10, 68, 8, c) + (face || at(0, 44, bust({ top: c }), 0.34)) + rc(-20, 70, 40, 6, C[2], 3);
/** A bone by its middle, 170 wide. */
export const bone = (c: string = C[0], c2: string = C[1]) => ci(-66, -15, 19, c) + ci(-66, 15, 19, c2) + ci(66, -15, 19, c) + ci(66, 15, 19, c2) + rc(-66, -14, 132, 28, c) + rc(-60, 4, 120, 10, c2);
export const toothShape = (c: string = "var(--pw,#FFFAF2)", c2: string = C[1]) => p("M-70 -84C-40 -104 -20 -84 0 -80C20 -84 40 -104 70 -84C100 -60 92 -10 76 26C66 56 64 98 46 104C26 108 30 40 0 40C-30 40 -26 108 -46 104C-64 98 -66 56 -76 26C-92 -10 -100 -60 -70 -84z", c) + p("M70 -84C100 -60 92 -10 76 26C66 56 64 98 46 104C36 106 32 88 28 70C50 40 62 -20 50 -92C58 -92 64 -88 70 -84z", c2);
/** A plaster by its middle, 120 long. */
export const plaster = (c: string = W[0], c2: string = C[1]) => rc(-60, -18, 120, 36, c, 18) + rc(-22, -18, 44, 36, c2, 3) + [[-11, -7], [0, -7], [11, -7], [-11, 7], [0, 7], [11, 7]].map((q) => ci(q[0]!, q[1]!, 2.500, W[2])).join("");
/** A drip on its stand, 300 tall; class fl the fluid. */
export const drip = () => rc(-4, -300, 8, 296, M[1], 3) + rc(-30, -8, 60, 8, M[2], 4) + ln("M-26 -286C-26 -302 26 -302 26 -286", M[1], 7) + rc(8, -280, 38, 58, S[0], 7) + g("fl", rc(8, -262, 38, 40, B[0], 7)) + ln("M27 -222C27 -170 40 -150 34 -110", S[1], 4);
export const capsule = (c: string = R[0], c2: string = C[0]) => rc(-46, -20, 92, 40, c2, 20) + p("M0 -20H-26A20 20 0 0 0 -26 20H0z", c) + rc(-30, -12, 60, 7, "#ffffff55", 3);
/** Falling rain in the box x, y, w, h: n rows (class rn each). */
export const rainFall = (x: number, y: number, w: number, h: number, n = 4, c: string = B[0], k = 6) => Array.from({ length: n }, (_, r) => g("rn", Array.from({ length: k }, (_, i) => { const px = x + ((i + (r % 2) * 0.5 + 0.15) * w) / k, py = y + (r * h) / n; return ln(`M${px.toFixed(0)} ${py.toFixed(0)}l-7 24`, c, 5); }).join(""))).join("");
/** A bank with columns, 170 wide, 150 tall. */
export const bankHouse = (t = "BANK") => rc(-85, -12, 170, 12, M[1], 2) + rc(-74, -100, 148, 88, C[1]) + [-62, -30, 2, 34].map((x) => rc(x, -94, 18, 82, C[0], 3)).join("") + rc(-16, -62, 28, 50, B[2]) + p("M-90 -102L0 -152L90 -102z", M[1]) + rc(-86, -106, 172, 14, M[2], 2) + tx(0, -112, t, "#FFFAF2", 22);
export const banana = () => p("M-60 -34C-40 34 30 44 66 -4C70 -12 62 -18 56 -14C22 12 -24 0 -46 -42C-52 -48 -62 -42 -60 -34z", C[1]) + p("M-54 -10C-30 40 34 40 66 -4C34 22 -20 20 -54 -10z", C[2]) + rc(-60, -48, 12, 14, W[3], 3, 'transform="rotate(-20 -54 -41)"');
export const pear = () => p("M0 -50C-16 -50 -18 -30 -22 -14C-30 0 -40 8 -38 26C-34 52 34 52 38 26C40 8 30 0 22 -14C18 -30 16 -50 0 -50z", G[0]) + p("M4 -50C16 -48 18 -30 22 -14C30 0 40 8 38 26C36 40 18 47 0 46C24 30 18 -20 4 -50z", G[1]) + ln("M0 -48C0 -58 4 -64 10 -68", W[3], 5);
export const grapes = (c: string = P[1]) => [[-24, -20], [0, -22], [24, -20], [-12, 0], [12, 0], [0, 20]].map((q, i) => ci(q[0]!, q[1]!, 14, i % 2 ? "#A9635F" : c) + ci(q[0]! - 4, q[1]! - 4, 4, "#ffffff55")).join("") + ln("M0 -34V-52", W[3], 5) + at(4, -46, leaf(G[0], G[1]), 0.34, 0.34, 50);
/** Doctor's things on a front figure: white coat over a k:"x" front man standing at 0, 0. */
export const coatOn = () => p("M-34 -232C-31 -244 -15 -246 -10 -248L0 -214L10 -248C15 -246 31 -244 34 -232C31 -206 27 -170 30 -92H6L0 -206L-6 -92H-30C-27 -170 -31 -206 -34 -232z", "#FFFAF2") + p("M34 -232C31 -206 27 -170 30 -92H18C22 -160 24 -210 13 -247C20 -245 31 -243 34 -232z", C[1]) + ln("M-11 -244C-16 -210 -4 -200 0 -196C6 -200 16 -210 11 -244M0 -196V-172", K, 3.500) + ci(0, -168, 6, M[1]);
/** A house cut open, 250 wide, 280 tall: two floors; up and down are what stands on each floor (from its middle, on the floor). */
export const cutHouse = (up = "", down = "", cu: string = C[1], cd: string = C[1], c: string = R[0]) => p("M-142 -204L0 -290L142 -204z", c) + rc(-125, -206, 250, 206, W[2]) + rc(-115, -196, 230, 88, cu) + rc(-115, -96, 230, 88, cd) + at(0, -108, up) + at(0, -8, down);
/** A microscope standing, 230 tall, looks down on its table. */
export const microscope = (c: string = M[1], c2: string = M[3]) => rc(-76, -20, 150, 20, c2, 6) + p("M20 -20C76 -44 84 -120 36 -168L20 -148C52 -112 44 -64 -6 -44V-20z", c2) + rc(-62, -66, 86, 11, c2, 3) + rc(-46, -72, 34, 6, S[0]) + `<g transform="rotate(-24 0 -150)">${rc(-19, -190, 38, 104, c, 6) + rc(6, -190, 13, 104, "#0000001f", 6) + rc(-13, -222, 26, 34, c2, 4) + rc(-17, -230, 34, 11, M[2], 4) + rc(-11, -88, 22, 24, c2, 3)}</g>` + ci(42, -120, 13, M[2]);
/** A film clapper by its foot, 130 wide, 110 tall; class cp the arm. */
export const clapper = () => rc(-64, -76, 128, 76, M[3], 5) + ln("M-52 -48H52M-14 -48V-10M20 -48V-10", M[1], 4) + rc(-64, -90, 128, 17, C[0], 2) + [-50, -18, 14, 46].map((x) => p(`M${x} -90h14l-8 17h-14z`, K)).join("") + g("cp", rc(-64, -108, 128, 17, C[0], 2) + [-50, -18, 14, 46].map((x) => p(`M${x} -91h14l-8 -17h-14z`, K)).join(""), [-62, -92]);
/** A bowl, 200 wide, 90 tall; what is inside stands at the rim. */
export const bowl = (inside = "", c: string = B[0], c2: string = B[1]) => inside + p("M-104 -88H104C104 -30 56 0 0 0S-104 -30 -104 -88z", c) + p("M40 -88H104C104 -30 56 0 0 0C30 -14 42 -50 40 -88z", c2) + rc(-110, -96, 220, 13, c2, 6);
export const whisk = () => rc(-6, -190, 12, 84, W[2], 5) + [-24, -10, 10, 24].map((x) => `<path d="M0 -108C${x} -96 ${x * 1.5} -40 0 -14" fill="none" stroke="${M[0]}" stroke-width="4"/>`).join("") + ln("M0 -108V-14", M[1], 3);
/** A vase on y = 0, 150 tall. */
export const vase = (c: string = W[0], c2: string = W[1]) => p("M-22 -150H22C20 -126 12 -120 18 -108C46 -88 52 -46 24 0H-24C-52 -46 -46 -88 -18 -108C-12 -120 -20 -126 -22 -150z", c) + p("M8 -150H22C20 -126 12 -120 18 -108C46 -88 52 -46 24 0H6C32 -46 26 -88 4 -108C0 -120 8 -126 8 -150z", c2);
/** Binoculars seen from the side, 60 long, by the middle. */
export const binoc = () => p("M-30 -9H-8L2 -16H30V16H2L-8 9H-30z", K) + rc(26, -17, 8, 34, M[2], 2) + rc(-34, -10, 8, 20, M[2], 2);
export const shovel = () => rc(-5, -170, 10, 110, W[1], 3) + rc(-20, -178, 40, 11, W[2], 5) + p("M-26 -66H26V-30C26 -10 10 0 0 8C-10 0 -26 -10 -26 -30z", M[1]) + p("M4 -66H26V-30C26 -10 10 0 0 8C8 -10 6 -40 4 -66z", M[2]);
/** Two theatre masks: a glad and a sad one, by the middle between them. */
export const masks = () => { const m = (x: number, c: string, sad: boolean, r: number) => `<g transform="translate(${x} ${sad ? 12 : -8}) rotate(${r})">${p("M-46 -48C-18 -38 18 -38 46 -48C52 10 34 52 0 60C-34 52 -52 10 -46 -48z", c) + ln(sad ? "M-28 -10L-10 -16M28 -10L10 -16" : "M-28 -12C-24 -20 -14 -20 -10 -12M28 -12C24 -20 14 -20 10 -12", K, 6) + (sad ? ln("M-18 32C-10 18 10 18 18 32", K, 6) : p("M-24 14C-10 20 10 20 24 14C18 42 -18 42 -24 14z", K))}</g>`; return m(48, B[0], true, 12) + m(-44, C[0], false, -10); };
/** A car battery or phone gap is drawn by hand; this is a wind turbine, h tall; class wt the blades. */
export const turbine = (h = 200, c: string = "var(--pw,#FFFAF2)") => p(`M-5 0L-3 ${-h}H3L5 0z`, M[0]) + g("wt", [0, 120, 240].map((a) => `<path d="M-4 ${-h}C-10 ${-h - 30} -4 ${-h - 70} 2 ${-h - 84}C8 ${-h - 50} 6 ${-h - 20} 4 ${-h}z" fill="${c}" transform="rotate(${a} 0 ${-h})"/>`).join("") + ci(0, -h, 7, M[1]), [0, -h]);
export const cactus = (c: string = G[1], c2: string = G[2]) => ln("M-34 -96V-66C-34 -56 -20 -54 -4 -54M34 -120V-90C34 -80 20 -78 4 -78", c, 20) + rc(-16, -170, 32, 170, c, 16) + p("M4 -168C14 -166 16 -158 16 -150V0H4z", c2) + ln("M-6 -150V-12", c2, 3, 'stroke-dasharray="6 10"');
/** A floating astronaut by the middle, 200 tall. */
export const astronaut = () => rc(-46, -52, 92, 84, M[1], 14) + ln("M-26 40L-40 88M26 40L46 82", "#FFFAF2", 32) + ln("M-41 92L-47 98M47 86L55 90", M[2], 30) + ln("M-32 -26L-74 -52M32 -26L72 2", "#FFFAF2", 26) + ci(-80, -56, 14, R[0]) + ci(79, 7, 14, R[0]) + rc(-36, -46, 72, 96, "#FFFAF2", 18) + p("M14 -46H18a18 18 0 0 1 18 18V32a18 18 0 0 1 -18 18H14z", C[1]) + rc(-20, -14, 40, 28, B[1], 5) + ci(-8, 0, 4, R[0]) + ci(6, 0, 4, G[0]) + ci(0, -76, 40, "#FFFAF2") + el(2, -76, 30, 26, B[3]) + p("M-16 -88C-8 -98 10 -98 20 -90C10 -92 -4 -90 -16 -88z", "#ffffff66");
/** A fingerprint by its middle, 90 wide, 120 tall. */
export const finger = (c: string = K, w = 6) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><path d="M-6 -2C-6 -12 10 -12 10 0C10 24 4 40 -4 54"/><path d="M-22 48C-14 30 -20 16 -20 0C-20 -30 24 -30 24 0C24 26 20 40 12 56"/><path d="M-36 34C-34 20 -34 10 -34 0C-34 -46 38 -46 38 0C38 20 36 34 30 48"/><path d="M-44 -22C-34 -66 40 -66 50 -20M-46 14V-4"/><path d="M2 12C2 26 -2 38 -10 50"/></g>`;
/** A steering wheel by its middle. */
export const wheelSteer = (r = 90, c: string = K) => `<circle r="${r}" fill="none" stroke="${c}" stroke-width="${r * 0.19}"/>` + p(`M${-r * 0.92} ${-r * 0.12}H${r * 0.92}V${r * 0.12}L${r * 0.3} ${r * 0.3}L${r * 0.12} ${r * 0.92}H${-r * 0.12}L${-r * 0.3} ${r * 0.3}L${-r * 0.92} ${r * 0.12}z`, M[2]) + ci(0, r * 0.08, r * 0.24, M[3]) + ci(0, r * 0.08, r * 0.1, R[0]);
/** A cage, 150 wide, 210 tall; class cd its door (open to the right). */
export const cage = () => ln("M0 -210V-190", M[1], 6) + `<path d="M-70 -20V-120C-70 -210 70 -210 70 -120V-20" fill="none" stroke="${M[1]}" stroke-width="7"/>` + ln("M-46 -20V-164M-22 -20V-184M2 -20V-188M26 -108V-182M48 -108V-162M26 -20V-40M48 -20V-40", M[1], 5) + ln("M-70 -108H70M-70 -40H70", M[1], 5) + rc(-80, -22, 160, 18, M[2], 5);
/** Musical notes by the middle: one, and a pair. */
export const note1 = (c = TN) => ln("M9 22V-34C12 -20 30 -20 26 -2", c, 7) + el(-1, 24, 13, 10, c, 'transform="rotate(-18 -1 24)"');
export const note2 = (c = TN) => ln("M-14 26V-28L28 -38V14", c, 7) + ln("M-14 -20L28 -30", c, 8) + el(-24, 28, 13, 10, c, 'transform="rotate(-18 -24 28)"') + el(18, 16, 13, 10, c, 'transform="rotate(-18 18 16)"');
/** A film reel by its middle; it turns as a whole. */
export const reel = (r = 100) => ci(0, 0, r, M[2]) + ci(0, 0, r * 0.9, M[1]) + [0, 72, 144, 216, 288].map((a) => { const t = (a * Math.PI) / 180 - Math.PI / 2; return ci(Math.cos(t) * r * 0.54, Math.sin(t) * r * 0.54, r * 0.23, "var(--pav,#22262E)"); }).join("") + ci(0, 0, r * 0.13, M[3]);
export const palette = () => p("M-120 6C-124 -62 -52 -96 22 -90C96 -84 134 -38 122 14C114 48 84 48 62 40C38 32 22 44 26 64C30 88 8 98 -20 94C-80 86 -118 54 -120 6z", W[0]) + el(-14, 58, 17, 13, "var(--pav,#22262E)") + [[-78, 14, R[0]], [-62, -34, B[1]], [-16, -56, G[1]], [38, -52, P[0]], [82, -22, C[0]], [-54, 54, W[3]]].map((q) => el(q[0] as number, q[1] as number, 20, 16, q[2] as string)).join("");
export const brush = (c: string = R[0]) => p("M-7 -30H7L5 -150H-5z", W[2]) + rc(-9, -34, 18, 20, M[0], 2) + p("M-9 -15H9C12 4 4 14 0 28C-4 14 -12 4 -9 -15z", c);
/** A string of little flags from x1 to x2 at height y. */
export const bunting = (x1: number, x2: number, y: number, n = 8, sag = 34) => { const at1 = (t: number) => y + sag * 4 * t * (1 - t); return `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}" fill="none" stroke="${W[1]}" stroke-width="4"/>` + Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n, x = x1 + (x2 - x1) * t, yy = at1(t); return p(`M${(x - 14).toFixed(0)} ${yy.toFixed(0)}h28l-14 30z`, [R[0], C[0], B[1], P[0], G[1]][i % 5]!); }).join(""); };
/** Football goal from the front, w wide, h tall, standing. */
export const goalNet = (w = 200, h = 120) => ln(Array.from({ length: 9 }, (_, i) => `M${-w / 2 + ((i + 1) * w) / 10} ${-h}V0`).join("") + Array.from({ length: 5 }, (_, i) => `M${-w / 2} ${-h + ((i + 1) * h) / 6}H${w / 2}`).join(""), M[1], 2) + `<path d="M${-w / 2} 0V${-h}H${w / 2}V0" fill="none" stroke="var(--pw,#FFFAF2)" stroke-width="10" stroke-linejoin="round"/>`;
export const dice = (s = 60, n = 5) => rc(-s / 2, -s / 2, s, s, "#FFFAF2", s * 0.18) + p(`M${s * 0.2} ${-s / 2}H${s * 0.32}a${s * 0.18} ${s * 0.18} 0 0 1 ${s * 0.18} ${s * 0.18}V${s * 0.32}a${s * 0.18} ${s * 0.18} 0 0 1 ${-s * 0.18} ${s * 0.18}H${s * 0.2}z`, C[1]) + ([[0, 0], [-1, -1], [1, 1], [1, -1], [-1, 1]].slice(n % 2 ? 0 : 1, n % 2 ? n : n + 1)).map((q) => ci(q[0]! * s * 0.26, q[1]! * s * 0.26, s * 0.085, K)).join("");
export const tent = (c: string = R[0], c2: string = R[1]) => p("M-70 -56L0 -112L70 -56z", c) + p("M0 -112L70 -56H30z", c2) + [0, 1, 2, 3, 4].map((i) => p(`M${-70 + i * 28} -56h28a14 12 0 0 1 -28 0z`, i % 2 ? C[0] : c)).join("") + rc(-62, -50, 7, 50, W[2]) + rc(55, -50, 7, 50, W[2]);
/** A warning sign by its middle, r from the middle to the top. */
export const warn = (r = 60, c: string = R[0]) => p(`M0 ${-r}L${r * 0.98} ${r * 0.7}H${-r * 0.98}z`, c, `stroke="${c}" stroke-width="${r * 0.22}" stroke-linejoin="round"`) + ln(`M0 ${-r * 0.42}V${r * 0.16}`, "#FFFAF2", r * 0.2) + ci(0, r * 0.46, r * 0.11, "#FFFAF2");
/** Parliament: columns and a dome, 280 wide, 220 tall. */
export const parliament = () => rc(-140, -12, 280, 12, M[2], 2) + rc(-128, -92, 256, 80, C[1]) + [-118, -88, -58, -30, 12, 40, 70, 100].map((x) => rc(x, -86, 16, 74, C[0], 2)).join("") + rc(-134, -106, 268, 16, C[2], 2) + p("M-64 -106L0 -142L64 -106z", C[0]) + rc(-46, -146, 92, 22, C[1], 2) + p("M-42 -146C-42 -206 42 -206 42 -146z", B[1]) + p("M8 -190C32 -186 42 -168 42 -146H18C22 -162 18 -180 8 -190z", B[2]) + rc(-8, -206, 16, 18, C[1], 2) + p("M-128 -92H128V-84H-128z", "#0000001a");
/** A gauge by the middle of its foot line, r wide; v from 0 to 1 says where the needle stands (class nd, pivot at 0, 0). */
export const gauge = (v = 0.8, r = 100) => { const arc = (a: number, b: number, c: string) => { const q = (t: number) => `${(-Math.cos(Math.PI * t) * r * 0.84).toFixed(1)} ${(-Math.sin(Math.PI * t) * r * 0.84).toFixed(1)}`; return `<path d="M${q(a)}A${r * 0.84} ${r * 0.84} 0 0 1 ${q(b)}" fill="none" stroke="${c}" stroke-width="${r * 0.26}"/>`; }; return arc(0, 0.32, M[1]) + arc(0.34, 0.66, P[0]) + arc(0.68, 1, R[0]) + g("nd", `<g transform="rotate(${(v - 0.5) * 180})">${p(`M${-r * 0.07} 0L0 ${-r * 0.86}L${r * 0.07} 0z`, C[0])}</g>`, [0, 0]) + ci(0, 0, r * 0.12, C[0]); };
/** A camera on its three legs, 200 tall, looks right. */
export const tripod = () => ln("M0 -110L-44 0M0 -110V0M0 -110L44 0", M[3], 8) + rc(-14, -118, 28, 14, M[2], 3) + rc(-42, -176, 78, 58, K, 8) + rc(-20, -188, 32, 16, K, 4) + rc(34, -162, 34, 32, M[3], 4) + rc(64, -168, 10, 44, M[2], 3) + rc(-34, -168, 16, 9, R[0], 3);
/** A brain by its middle, 120 wide. */
export const brain = (c: string = P[0], c2: string = P[1]) => p("M-6 44C-30 58 -62 40 -56 16C-72 2 -62 -28 -42 -30C-36 -54 -8 -56 0 -42C10 -58 40 -52 44 -30C66 -26 70 4 56 16C60 40 34 56 10 44z", c) + ln("M2 -40V42M-40 -28C-30 -22 -26 -12 -34 -4M-56 14C-44 8 -34 12 -30 22M-18 -20C-10 -12 -14 0 -6 6M42 -28C34 -20 24 -22 20 -12M56 16C46 6 34 10 30 20M18 2C26 6 24 18 16 22", c2, 5);
/** A sign on a stick held up by a crowd, foot of the stick at 0, 0. */
export const placard = (t: string, c: string = C[0], ink: string = K, z = 24, w = 104) => rc(-4, -110, 8, 110, W[1], 2) + rc(-w / 2, -166, w, 62, c, 4) + tx(0, -166 + 31 + z * 0.36, t, ink, z);
/** A school or an old university with a clock tower, 300 wide, 260 tall. */
export const oldHall = (c: string = W[0], c2: string = W[1]) => rc(-150, -112, 300, 112, c) + p("M20 -112H150V0H20z", c2) + p("M-158 -112H158L136 -148H-136z", B[2]) + rc(-34, -204, 68, 204, c) + p("M4 -204H34V0H4z", c2) + p("M-42 -204L0 -262L42 -204z", B[1]) + p("M0 -262L42 -204H10z", B[2]) + ci(0, -170, 20, C[0]) + ln("M0 -182V-170L9 -164", K, 4) + [-128, -90, -52, 52, 90, 128].map((x) => p(`M${x - 11} -26V-66a11 11 0 0 1 22 0V-26z`, B[0])).join("") + p("M-17 0V-46a17 17 0 0 1 34 0V0z", W[3]) + rc(-162, -8, 324, 10, M[2], 2);
/** A germ by its middle. */
export const germ = (r = 22, c: string = G[0], c2: string = G[2]) => ln([0, 45, 90, 135, 180, 225, 270, 315].map((a) => `M${(Math.cos((a * Math.PI) / 180) * r * 0.8).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * r * 0.8).toFixed(1)}L${(Math.cos((a * Math.PI) / 180) * r * 1.4).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * r * 1.4).toFixed(1)}`).join(""), c2, r * 0.22) + ci(0, 0, r, c) + ci(-r * 0.32, -r * 0.24, r * 0.24, c2) + ci(r * 0.36, r * 0.12, r * 0.18, c2) + ci(-r * 0.1, r * 0.46, r * 0.14, c2);
/** A shield by its middle, 160 wide at size 1. */
export const shield = (c: string = B[1], c2: string = B[2]) => p("M0 -100C30 -76 56 -72 80 -72C84 10 60 70 0 104C-60 70 -84 10 -80 -72C-56 -72 -30 -76 0 -100z", c) + p("M0 -100C30 -76 56 -72 80 -72C84 10 60 70 0 104z", c2);
/** A long-playing record by its middle. */
export const vinyl = (r = 90, c: string = R[0]) => ci(0, 0, r, K) + [0.86, 0.72, 0.58].map((k) => ci(0, 0, r * k, "none", `stroke="${M[3]}" stroke-width="3"`)).join("") + ci(0, 0, r * 0.38, c) + ci(0, 0, r * 0.07, C[0]);
/** A stalk of broccoli by its middle, 70 wide. */
export const broccoli = () => p("M-12 44L-9 2H9L12 44z", G[0]) + ln("M-6 14L-20 -6M6 14L20 -6", G[0], 9) + ci(-22, -14, 18, G[1]) + ci(22, -14, 18, G[1]) + ci(0, -26, 23, G[1]) + ci(10, -20, 14, G[2]) + ci(28, -10, 9, G[2]);
/** A hand that reaches to the left, the tip of the finger at 0, 0; 134 wide with its sleeve. */
export const reach = (c: string = R[0], skin: 0 | 1 | 2 = 0) => p("M134 -17H74C48 -17 30 -13 8 -13C-6 -13 -6 3 8 4L38 5C26 13 22 27 34 35C46 51 64 55 82 53H134z", SKIN[skin]![0]) + ln("M36 17H62M38 33H60", SKIN[skin]![1], 4) + rc(112, -27, 46, 90, c, 5);
/** Iraq by its middle, w wide. Baghdad is at (.08, -.03) and Basra at (.41, .29) of w. */
export const IRAQ: [number, number][] = [[38.8, 33.4], [41, 34.4], [41.2, 35.2], [41.4, 36.5], [42.35, 37.1], [42.8, 37.35], [44.3, 37], [44.8, 37.15], [45.4, 36], [46.1, 35.7], [45.6, 34.6], [45.5, 33.9], [46.1, 33], [47.4, 32.4], [47.8, 31.7], [47.7, 31], [48, 30.9], [48, 30.4], [48.55, 29.95], [47.9, 30], [47, 30.1], [46.55, 29.1], [44.7, 29.2], [41.9, 31.2], [40.4, 31.95], [39.2, 32.15]];
export const iraq = (w = 300, c: string = G[0]) => { const k = w / 9.75; return p("M" + IRAQ.map((q) => `${((q[0] - 43.675) * k).toFixed(1)} ${(-(q[1] - 33.2) * k * 1.18).toFixed(1)}`).join("L") + "z", c, `stroke="${c}" stroke-width="6" stroke-linejoin="round"`); };
/** Jeans, 110 wide and 200 tall, hanging from 0, 0. */
export const jeans = (c: string = B[1], c2: string = B[2]) => p("M-54 0H54L62 200H12L0 60L-12 200H-62z", c) + p("M16 0H54L62 200H12L0 60z", c2) + rc(-54, 0, 108, 16, B[3], 2) + ln("M0 16V56M-46 22C-44 40 -30 44 -22 40M46 22C44 40 30 44 22 40", W[0], 3) + ci(0, 8, 4, W[0]);
/** A suit on its hanger, 170 wide; the hook is at 0, -30. */
export const suit = (c: string = K, c2: string = M[3], tie: string = R[0]) => `<path d="M0 -6V-16C0 -22 10 -22 10 -30C10 -38 -4 -40 -8 -32" fill="none" stroke="${M[1]}" stroke-width="6" stroke-linecap="round"/>` + p("M0 -8L64 18L84 178H50L46 92V214H-46V92L-50 178H-84L-64 18z", c) + p("M0 -8L64 18L84 178H50L46 92V214H6L0 90z", c2) + p("M-22 2L0 90L22 2L0 -6z", "#FFFAF2") + p("M-7 8H7L11 60L0 82L-11 60z", tie) + ci(8, 118, 4, C[1]) + ci(8, 146, 4, C[1]);
/** A washing machine, 150 wide and 180 tall. */
export const washer = () => rc(-75, -180, 150, 180, "var(--pw,#FFFAF2)", 8) + p("M20 -180H67a8 8 0 0 1 8 8V-8a8 8 0 0 1 -8 8H20z", C[1]) + rc(-62, -168, 44, 18, S[0], 4) + ci(34, -159, 9, M[1]) + ci(58, -159, 9, M[1]) + ci(0, -76, 56, M[1]) + ci(0, -76, 44, B[2]) + g("wt", p("M-44 -76C-30 -90 -14 -62 0 -76S30 -90 44 -76A44 44 0 0 1 -44 -76z", B[0]) + ci(-14, -58, 11, R[0]) + ci(14, -52, 9, C[0]), [0, -76]);
/** A cracker in the night sky by its middle. */
export const firework = (r = 50, c: string = TN, n = 12) => ln(Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n, q = (t: number) => `${(Math.cos(a) * r * t).toFixed(1)} ${(Math.sin(a) * r * t).toFixed(1)}`; return `M${q(0.34)}L${q(i % 2 ? 0.76 : 1)}`; }).join(""), c, r * 0.11) + Array.from({ length: n / 2 }, (_, i) => ci(+(Math.cos((i * 4 * Math.PI) / n) * r * 1.22).toFixed(1), +(Math.sin((i * 4 * Math.PI) / n) * r * 1.22).toFixed(1), r * 0.07, c)).join("");
/** A teapot, 190 wide and 130 tall; the mouth of its spout is at (98, -88). */
export const teapot = (c: string = B[1], c2: string = B[2]) => p("M52 -40C78 -44 74 -84 98 -92L106 -84C94 -70 92 -26 54 -18z", c2) + `<path d="M-58 -84C-108 -92 -108 -22 -56 -28" fill="none" stroke="${c2}" stroke-width="13"/>` + p("M-62 -56C-62 -96 -34 -108 0 -108S62 -96 62 -56C62 -22 44 0 0 0S-62 -22 -62 -56z", c) + p("M16 -106C44 -102 62 -90 62 -56C62 -22 44 0 0 0C40 -20 44 -76 16 -106z", c2) + p("M-36 -102C-30 -118 30 -118 36 -102z", c2) + ci(0, -120, 9, c);
/** A slice of bread by its middle, 150 wide. */
export const toast = (c: string = "#E3C39A", c2: string = W[1]) => p("M-62 60V-14C-84 -26 -76 -62 -44 -62H44C76 -62 84 -26 62 -14V60C62 66 58 70 52 70H-52C-58 70 -62 66 -62 60z", c2) + p("M-52 56V-20C-70 -28 -64 -52 -42 -52H42C64 -52 70 -28 52 -20V56C52 58 50 60 48 60H-48C-50 60 -52 58 -52 56z", c);
/** A bare burnt tree, 200 tall. */
export const burntTree = () => ln("M0 0V-150M0 -70L-40 -120M0 -96L38 -146M-40 -120L-46 -150M-22 -98L-54 -100M20 -122L46 -118M0 -150L-14 -184M0 -150L16 -190", M[3], 13);
/** Stripes over a road seen from above: a crossing for people. */
export const zebra = (x: number, y: number, n: number, w: number, h: number, gap: number) => Array.from({ length: n }, (_, i) => rc(x + i * gap, y, w, h, "#FFFAF2", 1)).join("");
/** A sock by the middle of its foot, 170 wide and 230 tall; toes look right. hole: the toe shows through. */
export const sock = (c: string = B[1], c2: string = B[2], hole = false) => p("M-74 -222H-2V-92C14 -78 44 -72 66 -62C98 -48 98 -4 62 0H-34C-66 0 -78 -20 -74 -48z", c) + p("M-26 -222H-2V-92C14 -78 44 -72 66 -62C98 -48 98 -4 62 0H30C52 -22 38 -46 8 -56C-20 -66 -26 -80 -26 -108z", c2) + rc(-80, -232, 84, 34, R[0], 6) + ln("M-66 -224V-206M-50 -224V-206M-34 -224V-206M-18 -224V-206", R[1], 4) + (hole ? p("M40 -46C54 -58 78 -50 80 -32C80 -14 58 -10 46 -18C34 -26 30 -38 40 -46z", K) + el(62, -31, 17, 14, SKIN[0][0]) + p("M66 -40C76 -40 78 -26 70 -22C64 -24 62 -34 66 -40z", "#F3D3BD") : "");
/** A log lying down by its middle, w long. */
export const log = (w = 200, r = 34) => rc(-w / 2, -r, w, r * 2, W[2], r) + ln(`M${-w / 2 + r} ${-r * 0.4}H${w / 2 - r * 2}M${-w / 2 + r * 1.6} ${r * 0.3}H${w / 2 - r * 2.4}`, W[3], 5) + el(w / 2 - r * 0.6, 0, r * 0.72, r, W[0]) + el(w / 2 - r * 0.6, 0, r * 0.46, r * 0.66, "none", `stroke="${W[1]}" stroke-width="4"`) + el(w / 2 - r * 0.6, 0, r * 0.18, r * 0.28, W[1]);
/** Links of a chain from x1 to x2 at height y. */
export const chainLinks = (n: number, step = 46, c: string = M[1], c2: string = M[2]) => Array.from({ length: n }, (_, i) => (i % 2 ? rc(i * step - 26, -6, 52, 12, c2, 6) : `<rect x="${i * step - 32}" y="-19" width="64" height="38" rx="19" fill="none" stroke="${c}" stroke-width="13"/>`)).join("");
/** A pile of clothes on the ground, 220 wide and 130 tall. */
export const clothes = () => p("M-116 0C-126 -34 -96 -46 -70 -42C-84 -80 -44 -96 -18 -84C-8 -126 50 -124 52 -86C84 -90 100 -62 86 -40C116 -40 126 -14 112 0z", B[1]) + p("M-70 -42C-84 -80 -44 -96 -18 -84C-24 -62 -40 -44 -70 -42z", R[0]) + p("M-18 -84C-8 -126 50 -124 52 -86C40 -64 0 -60 -18 -84z", G[0]) + p("M52 -86C84 -90 100 -62 86 -40C60 -44 46 -60 52 -86z", C[0]) + p("M-116 0C-126 -34 -96 -46 -70 -42C-40 -44 -30 -10 -44 0z", P[0]) + p("M20 0C10 -30 50 -52 86 -40C116 -40 126 -14 112 0z", R[1]) + ln("M-44 -30C-20 -40 6 -38 22 -26M-4 -64C10 -56 28 -58 40 -68", B[2], 5);
/** A lion that looks right, 250 wide and 180 tall. */
export const lion = () => `<path d="M-96 -92C-134 -96 -138 -58 -120 -40" fill="none" stroke="${W[0]}" stroke-width="9" stroke-linecap="round"/>` + ci(-118, -36, 11, W[3]) + p("M-60 0V-60H-84L-88 0H-112L-106 -78C-106 -112 -80 -122 -40 -120H50V0H28L22 -56C0 -48 -20 -48 -36 -52L-38 0z", W[0]) + p("M-60 0V-60H-84L-88 0zM28 0L22 -56H34L46 0z", W[1]) + p("M58 -178C94 -186 120 -164 120 -132C122 -96 100 -66 66 -66C32 -66 14 -94 16 -124C18 -152 32 -172 58 -178z", W[3]) + p("M58 -178C94 -186 120 -164 120 -132C122 -110 114 -90 100 -78C70 -78 40 -100 58 -178z", W[2]) + ci(64, -160, 10, W[0]) + p("M66 -152C88 -160 106 -150 108 -134L126 -124C130 -112 124 -102 112 -100C100 -88 76 -88 66 -102C56 -116 54 -142 66 -152z", W[0]) + p("M118 -128L128 -122C130 -116 124 -112 118 -114z", K) + ci(98, -132, 4, K) + ln("M112 -100C106 -104 104 -108 104 -110", W[2], 4);
/** A bear that looks left, 230 wide and 150 tall. */
export const bear = (c: string = W[2], c2: string = W[3]) => p("M-52 0V-46H-34C-10 -40 20 -40 46 -46L50 0H84L90 -44C104 -60 108 -90 90 -110C64 -136 10 -138 -24 -124C-34 -138 -52 -138 -56 -124C-78 -122 -92 -108 -98 -94L-118 -84C-124 -70 -114 -62 -102 -62C-94 -54 -84 -52 -78 -50L-86 0z", c) + p("M-52 0V-46H-34L-30 0zM46 -46L50 0H26L24 -42z", c2) + p("M-112 -88L-120 -82C-122 -76 -116 -72 -110 -76z", K) + ci(-78, -98, 4, K) + ci(-44, -128, 7, c2);
/** A cat asleep, curled up, 200 wide and 90 tall. */
export const catNap = (c: string = M[1], c2: string = M[2]) => p("M-96 0C-112 -50 -60 -92 0 -90C62 -88 104 -52 96 0z", c) + p("M10 -90C66 -86 104 -52 96 0H40C78 -20 70 -70 10 -90z", c2) + `<path d="M84 -10C40 6 -10 -2 -44 -8" fill="none" stroke="${c2}" stroke-width="19" stroke-linecap="round"/>` + p("M-104 -40L-108 -72L-84 -60C-76 -64 -62 -64 -54 -60L-32 -74L-34 -42C-28 -14 -50 0 -70 0C-92 0 -110 -16 -104 -40z", c) + ln("M-92 -30C-88 -25 -82 -25 -78 -30M-62 -30C-58 -25 -52 -25 -48 -30", K, 4) + p("M-74 -19H-66L-70 -14z", R[0]);
/** Dark glasses by their middle, 130 wide. */
export const shades = () => ln("M-66 -8H66", K, 9) + p("M-62 -10H-8C-6 16 -20 30 -36 30S-64 16 -62 -10z", K) + p("M62 -10H8C6 16 20 30 36 30S64 16 62 -10z", K) + ln("M-50 0L-38 18M22 0L34 18", M[2], 5);
/** A rubber boot with mud on it, 160 wide and 200 tall, toes right. */
export const boot = (c: string = G[1], c2: string = G[2], mud = true) => p("M-60 -196H10V-84C22 -66 82 -70 88 -32V-14H-60z", c) + p("M-18 -196H10V-84C22 -66 82 -70 88 -32V-14H44C44 -40 -10 -50 -18 -80z", c2) + rc(-66, -204, 82, 16, c2, 6) + rc(-64, -18, 156, 18, K, 6) + (mud ? p("M-60 -52C-44 -40 -36 -62 -20 -50C-6 -40 4 -60 20 -52C36 -44 50 -56 62 -48C80 -44 90 -30 92 -14V0H-64V-40z", W[3]) + ci(-36, -84, 8, W[3]) + ci(-10, -104, 6, W[3]) + ci(-44, -122, 5, W[3]) + ci(18, -74, 5, W[3]) : "");
/** A toothbrush lying by its middle, 260 wide, its bristles up at the right. */
export const toothbrush = (c: string = B[1], c2: string = B[0]) => rc(-130, -7, 260, 16, c, 8) + rc(-130, -7, 110, 16, c2, 8) + [0, 1, 2, 3, 4].map((i) => rc(62 + i * 13, -36, 10, 30, i % 2 ? S[0] : "#FFFAF2", 2)).join("") + p("M58 -36C62 -56 82 -44 92 -54C104 -62 128 -52 130 -36z", "#FFFAF2") + p("M70 -40C84 -48 104 -46 120 -42", "none", `stroke="${TN}" stroke-width="5"`);
/** An ambulance, 300 wide and 160 tall, looks right. */
export const ambulance = () => p("M-150 -24V-140C-150 -148 -144 -154 -136 -154H60V-24z", "#FFFAF2") + p("M60 -124H104L144 -76V-24H60z", "#FFFAF2") + p("M72 -112H98L128 -76H72z", S[1]) + rc(-150, -66, 294, 16, R[0]) + rc(-158, -28, 308, 12, M[2], 4) + rc(-66, -132, 20, 56, R[0], 2) + rc(-84, -114, 56, 20, R[0], 2) + g("sr", rc(20, -172, 40, 18, B[0], 6)) + [-90, 90].map((x) => ci(x, -20, 25, K) + ci(x, -20, 11, M[1])).join("");
/** A crown by the middle of its foot, 120 wide and 80 tall. */
export const crown = (c: string = R[0], c2: string = R[1]) => p("M-58 0L-68 -62L-34 -32L0 -80L34 -32L68 -62L58 0z", c) + p("M0 -80L34 -32L68 -62L58 0H16z", c2) + rc(-60, -12, 120, 16, C[1], 4) + ci(-68, -64, 7, C[1]) + ci(0, -82, 8, C[1]) + ci(68, -64, 7, C[1]) + ci(-30, -4, 5, B[1]) + ci(0, -4, 5, G[1]) + ci(30, -4, 5, B[1]);
/** A grand piano from its player's side, 260 wide and 250 tall; the keys at y -116. */
export const piano = () => p("M-60 -128L-40 -250C20 -262 90 -240 128 -200L120 -128z", "#3A414D") + ln("M20 -130L30 -210", M[1], 5) + p("M-130 -128H124C132 -128 134 -92 124 -84H-130z", K) + p("M-130 -128H124L126 -112H-130z", "#3A414D") + rc(-130, -112, 74, 12, "#FFFAF2") + ln("M-118 -112V-105M-104 -112V-105M-90 -112V-105M-76 -112V-105M-64 -112V-105", K, 5) + ln("M-108 -84V-4M108 -84V-4", K, 12) + ci(-108, -2, 6, M[1]) + ci(108, -2, 6, M[1]) + ln("M0 -84V-10M-14 -8H14", M[2], 6);
/** An easel with a canvas, 200 wide and 290 tall; inside from the canvas's middle (150 x 120). */
export const easel = (inside = "") => ln("M0 -280V-120M-20 -240L-70 0M20 -240L70 0", W[2], 9) + rc(-82, -124, 164, 10, W[1], 3) + rc(-78, -246, 156, 122, C[1], 3) + rc(-75, -243, 150, 116, "#FFFAF2", 2) + at(0, -185, clip("M-75 -58H75V58H-75z", inside));
/** A stage with drawn curtains, 380 wide and 320 tall; the floor at y 0. */
export const stage = (w = 380) => { const h = w / 2; return rc(-h, -4, w, 26, W[2], 3) + rc(-h, -4, w, 8, W[1], 3) + p(`M${-h} -310H${h}V-270C${h * 0.7} -246 ${h * 0.4} -250 ${h * 0.25} -272C${h * 0.1} -248 ${-h * 0.1} -248 ${-h * 0.25} -272C${-h * 0.4} -250 ${-h * 0.7} -246 ${-h} -270z`, R[1]) + g("cl", p(`M${-h} -300H${-h * 0.62}C${-h * 0.62} -180 ${-h * 0.7} -110 ${-h * 0.86} -90L${-h * 0.76} -4H${-h}z`, R[0]) + ln(`M${-h * 0.86} -290V-120M${-h * 0.74} -290C${-h * 0.74} -200 ${-h * 0.78} -140 ${-h * 0.84} -110`, R[1], 5)) + g("cu", p(`M${h} -300H${h * 0.62}C${h * 0.62} -180 ${h * 0.7} -110 ${h * 0.86} -90L${h * 0.76} -4H${h}z`, R[0]) + ln(`M${h * 0.86} -290V-120M${h * 0.74} -290C${h * 0.74} -200 ${h * 0.78} -140 ${h * 0.84} -110`, R[1], 5)); };
/** A peaked police cap by the middle of its foot, 120 wide. */
export const policeCap = (c: string = B[2], c2: string = "#24405F") => p("M-50 -8C-78 -34 -58 -58 0 -62C58 -58 78 -34 50 -8z", c) + p("M10 -62C58 -58 78 -34 50 -8H20C40 -30 34 -52 10 -62z", c2) + rc(-50, -18, 100, 18, K, 3) + p("M-48 -2C-20 12 20 12 48 -2C40 20 -40 20 -48 -2z", K) + p("M0 -52L12 -46C12 -32 8 -26 0 -20C-8 -26 -12 -32 -12 -46z", C[1]);
/** Falling snow in a box: flakes at n places, all in class sn. */
export const snowFall = (x: number, y: number, w: number, h: number, n = 9, r = 8) => g("sn", Array.from({ length: n }, (_, i) => at(+(x + ((i * 0.382 * w) % w)).toFixed(1), +(y + ((i * 0.27 + 0.1) % 1) * h).toFixed(1), flake(r + (i % 3) * 2))).join(""));
/** A bunch of flowers in paper, tied, 200 wide and 270 tall, by its foot. */
export const bouquet = (a: string = R[0], b: string = P[0], c: string = "#FFFAF2") => ln("M0 -90L-62 -190M0 -90L62 -190M0 -90V-210M0 -90L-32 -224M0 -90L34 -226", G[2], 7) + ([[-66, -196, b], [66, -196, b], [0, -178, c], [-34, -232, a], [36, -234, c], [0, -264, b], [-78, -148, c], [78, -148, a], [-30, -148, a], [34, -150, b]] as const).map(([x, y, f]) => [0, 72, 144, 216, 288].map((t) => el(x, y - 15, 11, 15, f, `transform="rotate(${t} ${x} ${y})"`)).join("") + ci(x, y, 8, f === c ? "#E38C74" : C[0])).join("") + p("M-86 -130L0 -104L86 -130L22 0H-22z", C[0]) + p("M86 -130L22 0H2L0 -104z", C[1]) + rc(-24, -64, 48, 12, R[0], 4) + p("M0 -58L-34 -78V-40zM0 -58L34 -78V-40z", R[1]);
/** A road sign with an arrow, by its middle (l, r or u), on a square plate. */
export const arrowSign = (d: "l" | "r" | "u" = "r", c: string = B[1], w = 96) => rc(-w / 2, -w / 2, w, w, c, w * 0.12) + `<g transform="rotate(${{ r: 0, l: 180, u: -90 }[d]})">${p(`M${-w * 0.34} ${-w * 0.09}H${w * 0.04}V${-w * 0.27}L${w * 0.36} 0L${w * 0.04} ${w * 0.27}V${w * 0.09}H${-w * 0.34}z`, "#FFFAF2")}</g>`;
/** Three sound waves going right from (x, y). */
export const waves3 = (x: number, y: number, c: string = TN) => ln([0, 1, 2].map((i) => `M${x + i * 26} ${y - 26 - i * 16}C${x + 16 + i * 30} ${y - 12} ${x + 16 + i * 30} ${y + 12} ${x + i * 26} ${y + 26 + i * 16}`).join(""), c, 9);
/** A car seen from the front, 230 wide and 170 tall. */
export const carFront = (c: string = R[0], c2: string = R[1]) => rc(-100, -34, 40, 34, K, 7) + rc(60, -34, 40, 34, K, 7) + p("M-74 -98L-56 -158C-52 -168 52 -168 56 -158L74 -98z", c2) + p("M-62 -100L-46 -148H46L62 -100z", S[0]) + p("M8 -148H26L44 -100H20z", "#FFFAF2", 'opacity=".5"') + rc(-112, -104, 224, 84, c, 20) + rc(-112, -44, 224, 24, c2, 10) + ci(-82, -72, 15, "#FFFAF2") + ci(82, -72, 15, "#FFFAF2") + rc(-48, -84, 96, 26, M[3], 6) + ln("M-40 -76H40M-40 -67H40", M[1], 3) + rc(-30, -42, 60, 18, "#FFFAF2", 3) + rc(-128, -112, 22, 14, c2, 5) + rc(106, -112, 22, 14, c2, 5);
/** A camping tent, 240 wide and 140 tall. */
export const campTent = (c: string = R[0], c2: string = R[1]) => p("M-120 0L-28 -136H34L120 0z", c) + p("M34 -136L120 0H46L-28 -136z", c2) + p("M-28 -136L46 0H-44z", W[3]) + p("M-28 -136L-44 0H-72z", C[1]) + ln("M-120 0L-138 8M120 0L138 8M-28 -136V-146", W[2], 5);
/** A helicopter that looks left, by its middle, 280 wide; class ro its big blades. */
export const helicopter = (c: string = R[0], c2: string = R[1]) => p("M26 -26L136 -34L150 -66H162L156 -14L30 18z", c2) + ci(152, -36, 5, M[2]) + ln("M152 -58V-14", M[1], 6) + p("M-88 6C-86 -34 -52 -52 -4 -52C40 -52 58 -26 56 4C54 32 30 42 -10 42C-58 42 -84 34 -88 6z", c) + p("M-84 -4C-78 -34 -54 -46 -24 -48V0H-84z", S[0]) + rc(-10, -34, 34, 34, S[0], 4) + p("M-86 18C-40 26 20 24 54 12C50 34 28 42 -10 42C-52 42 -80 36 -86 18z", c2) + ln("M-56 42V58M24 42V58M-84 62H50", M[2], 7) + rc(-14, -72, 12, 22, M[2]) + g("ro", rc(-140, -78, 268, 9, M[1], 4));
/** A mouse that looks right, 130 wide and 70 tall. */
export const mouse = (c: string = M[1], c2: string = M[2]) => `<path d="M-50 -10C-90 -4 -92 -36 -118 -28" fill="none" stroke="${P[0]}" stroke-width="6" stroke-linecap="round"/>` + p("M-56 0C-66 -40 -28 -62 8 -52C34 -56 60 -28 74 -14C78 -8 72 -2 64 0z", c) + p("M-56 0C-60 -18 -54 -34 -44 -42C-40 -16 -10 -10 20 0z", c2) + ci(18, -54, 16, c2) + ci(18, -54, 9, P[0]) + ci(46, -28, 4, K) + ci(74, -12, 5, R[0]) + ln("M62 -14L84 -20M62 -10L86 -8", C[2], 2.500);
/** A wedge of cheese, 100 wide and 60 tall. */
export const cheese = () => p("M-50 -22L38 -58C48 -48 52 -34 52 -22z", "#EBCB9A") + rc(-50, -24, 102, 24, "#DDB57E", 2) + ci(-20, -10, 6, "#C99C62") + ci(16, -14, 5, "#C99C62") + ci(36, -6, 4, "#C99C62") + el(16, -38, 9, 5, "#D3A76C");
/** A mousetrap with its bar open, 240 wide; class br the bar (its hinge at 20, -14). */
export const mousetrap = () => rc(-120, -14, 240, 16, W[1], 3) + rc(-120, -4, 240, 6, W[2], 2) + rc(-94, -20, 46, 7, M[1], 2) + ci(20, -16, 10, M[2]) + ln("M4 -14H36", M[1], 8);
/** A sword by the middle of its grip, blade up, 240 long. */
export const sword = (c: string = R[0]) => p("M-9 -20V-176L0 -200L9 -176V-20z", M[0]) + p("M0 -20V-200L9 -176V-20z", M[1]) + rc(-34, -26, 68, 12, W[2], 5) + rc(-7, -14, 14, 40, c, 3) + ci(0, 30, 10, W[2]);
/** A playing card by its middle, 80 x 116: a sign in hearts (h), or its back. */
export const playCard = (face = true, t = "A") => rc(-40, -58, 80, 116, "#FFFAF2", 8) + (face ? tx(-22, -30, t, R[0], 26) + heart(22, R[0]) + `<g transform="rotate(180)">${tx(-22, -30, t, R[0], 26)}</g>` : rc(-33, -51, 66, 102, B[1], 5) + ln("M-33 -25L-7 -51M-33 1L19 -51M-33 27L33 -39M-27 47L33 -13M-1 51L33 17", B[0], 4));
/** A camel that looks right, 260 wide and 220 tall. */
export const camel = (c: string = W[0], c2: string = W[1]) => ln("M-66 -90L-72 0M-34 -86L-30 0", c2, 13) + ln("M44 -90L40 0", c2, 13) + ln("M-52 -90L-54 0M58 -92L62 0", c, 14) + p("M-88 -106C-86 -146 -60 -140 -50 -158C-38 -182 -20 -176 -10 -152C-4 -140 4 -142 10 -156C22 -180 42 -176 52 -148C62 -128 74 -122 84 -134C96 -150 90 -190 100 -206C108 -218 134 -214 146 -202C148 -194 140 -190 122 -188C116 -150 112 -104 76 -84C40 -66 -40 -66 -74 -78C-86 -84 -90 -94 -88 -106z", c) + p("M-88 -106C-86 -92 -74 -88 -40 -88C10 -86 50 -86 88 -96C80 -84 70 -80 60 -77C20 -68 -50 -68 -74 -78C-86 -84 -90 -94 -88 -106z", c2) + ci(118, -202, 3.500, K) + p("M100 -206L96 -218L108 -212z", c2) + ln("M-88 -106C-98 -96 -98 -80 -94 -72", c2, 5);
/** A fighter of old times who looks right: helmet, shield, a sword held up. About 300 tall. */
export const warrior = (c: string = R[0], c2: string = R[1]) => man({ k: "wr", cut: "bald", top: c, top2: c2, legs: W[2], legs2: W[3], a: [118, 26], c: [58, 20], l: [24, -10], n: [-24, -8], lean: 8, hold: `<g transform="rotate(168)">${at(0, 0, sword(W[2]), 0.62)}</g>`, hold2: at(6, 0, shield(c, c2), 0.52), gear: p("M-21 -2C-24 -38 26 -38 24 -4L12 -6L8 2L-6 -2V14H-19z", M[1]) + p("M-4 -30C-24 -48 -34 -30 -36 -10C-28 -20 -18 -26 -4 -28z", c) });
/** An old radio on y = 0, 220 wide and 150 tall with its aerial up to 250; class nl the needle of its dial. */
export const radio = (c: string = R[0], c2: string = R[1]) => ln("M76 -140L118 -246", M[1], 5) + ci(118, -248, 6, M[1]) + rc(-92, -8, 22, 8, K, 2) + rc(70, -8, 22, 8, K, 2) + rc(-110, -146, 220, 140, c, 14) + p("M70 -146H96a14 14 0 0 1 14 14V-20a14 14 0 0 1 -14 14H70z", c2) + ci(-48, -70, 46, C[1]) + ci(-48, -70, 38, M[3]) + ci(-48, -70, 14, M[1]) + rc(12, -122, 84, 38, "#FFFAF2", 4) + ln("M24 -112V-104M38 -112V-104M52 -112V-104M66 -112V-104M80 -112V-104", M[2], 3) + g("nl", ln("M46 -116V-90", R[0], 4)) + ci(32, -48, 15, C[0]) + ci(76, -48, 15, C[0]) + ln("M32 -48V-60M76 -48L86 -54", M[2], 4);
/** A post box on a leg with its flag, 150 wide, 300 tall; inside is what looks out of its mouth. */
export const mailbox = (c: string = B[1], c2: string = B[2], inside = "") => rc(-9, -170, 18, 170, W[2]) + p("M-80 -170V-250a36 36 0 0 1 36 -36H44a36 36 0 0 1 36 36V-170z", c) + p("M-80 -170V-250a36 36 0 0 1 72 0V-170z", c2) + p("M-72 -174V-250a28 28 0 0 1 56 0V-174z", K) + at(-44, -200, inside) + g("fg", ln("M46 -220V-290", R[1], 8) + rc(46, -292, 40, 24, R[0], 2), [46, -220]);
/** A plane or bus seat from the front, 110 wide and 230 tall. */
export const seatFront = (c: string = B[1], c2: string = B[2]) => rc(-34, -30, 12, 30, M[2]) + rc(22, -30, 12, 30, M[2]) + rc(-46, -190, 92, 130, c, 18) + rc(18, -190, 28, 130, c2, 14) + rc(-32, -226, 64, 48, c2, 14) + rc(-50, -78, 100, 50, c, 14) + rc(-62, -116, 16, 84, M[3], 7) + rc(46, -116, 16, 84, M[3], 7);
/** A lock's number pad by its middle, 130 x 200; the glass above it says t. */
export const keypad = (t = "") => rc(-65, -100, 130, 200, M[3], 12) + rc(-52, -86, 104, 38, "#DDEBD9", 4) + tx(0, -57, t, G[2], 30) + Array.from({ length: 12 }, (_, i) => rc(-51 + (i % 3) * 36, -38 + Math.floor(i / 3) * 33, 30, 26, C[0], 5) + tx(-36 + (i % 3) * 36, -18 + Math.floor(i / 3) * 33, "123456789*0#"[i]!, K, 19)).join("");
/** A branch of cotton, 200 tall. */
export const cotton = () => ln("M0 0C6 -60 -6 -110 4 -170M2 -80C-20 -96 -40 -100 -54 -116M2 -110C24 -124 40 -124 52 -140", W[3], 7) + ([[4, -178, 1], [-60, -122, 0.86], [58, -146, 0.86]] as const).map(([x, y, z]) => at(x, y, p("M-30 6C-20 28 20 28 30 6L18 18H-18z", W[2]) + ci(-15, 0, 18, "#FFFAF2") + ci(15, 0, 18, "#FFFAF2") + ci(0, -15, 19, "#FFFAF2") + ci(0, 4, 16, C[0]) + ln("M0 -10V14", C[1], 3), z)).join("");
/** A photo of hills gone to coarse squares, 236 x 140, by its middle. */
export const pixels = (x: number, y: number) => Array.from({ length: 60 }, (_, i) => { const cx = i % 10, r = Math.floor(i / 10), hill = 3.4 - 1.6 * Math.sin(cx * 0.75), k = (i * 7) % 3; const c = r < hill ? ((cx - 7) ** 2 + (r - 1) ** 2 < 1.6 ? "#E9A58D" : [S[0], S[1], B[0]][k]!) : [G[0], G[1], G[2]][k]!; return rc(x - 120 + cx * 24, y - 72 + r * 24, 24, 24, c); }).join("");
/** A horse that looks right, 280 wide and 250 tall; the saddle is at (-14, -160). */
export const horse = (c: string = W[2], c2: string = W[3]) => p("M-98 -150C-130 -146 -136 -100 -126 -62C-116 -80 -108 -100 -96 -118z", c2) + ln("M-74 -100L-82 -52L-72 0", c2, 15) + ln("M46 -104L58 -56L50 0", c2, 15) + p("M-104 -128C-104 -164 -70 -168 -20 -160C20 -154 44 -166 60 -186L82 -226C90 -240 104 -244 112 -236L144 -206C152 -198 148 -186 138 -184L108 -190C100 -160 90 -128 70 -104C40 -88 -40 -86 -76 -92C-96 -96 -104 -110 -104 -128z", c) + ln("M-86 -108L-100 -56L-96 0M58 -108L36 -58L40 0", c, 16) + p("M56 -186L78 -228C84 -240 96 -248 102 -240C84 -222 82 -186 66 -156C60 -146 46 -152 40 -164z", c2) + p("M92 -236L92 -256L106 -240z", c) + ci(112, -214, 4, K) + ci(140, -196, 3, K) + ln("M-108 0H-86M-84 0H-62M30 0H52M40 0H62", K, 8);
/** A bee, 70 wide, by its middle; class wg the wings. */
export const bee = () => g("wg", el(-6, -20, 12, 18, S[0], 'transform="rotate(-24 -6 -20)"') + el(10, -20, 12, 18, "#FFFAF2", 'transform="rotate(20 10 -20)"')) + el(0, 0, 28, 17, "#E8B48C") + p("M-10 -16C-16 -6 -16 6 -10 16L0 17C-6 6 -6 -6 0 -17zM8 -16C4 -6 4 6 8 16L18 13C14 6 14 -6 18 -13z", K) + ci(24, -3, 9, K) + ci(27, -5, 2.5, "#FFFAF2") + ln("M28 -11L34 -20M24 -12L26 -22", K, 3);
/** A bell by its top ring, 100 tall. */
export const bell = (c: string = R[0], c2: string = R[1]) => ci(0, 4, 7, "none", `stroke="${W[2]}" stroke-width="5"`) + ci(0, 92, 11, W[2]) + p("M-48 84C-34 70 -38 30 -20 18C-10 8 10 8 20 18C38 30 34 70 48 84z", c) + p("M6 11C12 12 16 14 20 18C38 30 34 70 48 84H22C24 60 20 26 6 11z", c2) + rc(-52, 80, 104, 9, W[2], 4);
/** A mannequin on a stand, 260 tall, wearing a top of colour c, with a skirt or not. */
export const mannequin = (c: string = R[0], c2: string = R[1], skirt = false) => rc(-4, -90, 8, 86, W[2]) + el(0, -4, 34, 7, W[3]) + (skirt ? p("M-24 -140H24L54 -50H-54z", c) + p("M8 -140H24L54 -50H22z", c2) : p("M-24 -140H24L18 -90H-18z", W[0])) + p("M-10 -250H10V-236C30 -232 44 -224 42 -200C40 -180 28 -170 26 -136H-26C-28 -170 -40 -180 -42 -200C-44 -224 -30 -232 -10 -236z", c) + p("M10 -236C30 -232 44 -224 42 -200C40 -180 28 -170 26 -136H8C14 -170 16 -200 10 -236z", c2) + rc(-9, -262, 18, 24, W[0], 5) + ci(0, -266, 7, W[2]);
/** Ears of wheat growing from y = 0: n stalks over w, about 150 tall; class wh each stalk. */
export const wheat = (n = 9, w = 300, h = 150) => Array.from({ length: n }, (_, i) => { const x = +(-w / 2 + (i * w) / (n - 1)).toFixed(1), t = h - ((i * 17) % 24); return g("wh", ln(`M${x} 0V${-t + 30}`, W[1], 5) + [0, 1, 2, 3].map((k) => el(x - 8, -t + 34 - k * 15, 6, 11, k % 2 ? W[0] : "#DDB57E", `transform="rotate(-28 ${x - 8} ${-t + 34 - k * 15})"`) + el(x + 8, -t + 34 - k * 15, 6, 11, k % 2 ? W[0] : "#DDB57E", `transform="rotate(28 ${x + 8} ${-t + 34 - k * 15})"`)).join("") + el(x, -t - 26, 6, 13, "#DDB57E"), [x, 0]); }).join("");
/** A shower head on its pipe, water falls from (0, 0); class wa the water, h long. */
export const shower = (h = 190) => ln("M-86 40V-60C-86 -86 -60 -96 -36 -88L-8 -60", M[1], 10) + p("M-42 -18L22 -64C40 -44 30 -8 6 4C-14 14 -36 4 -42 -18z", M[2]) + p("M-46 -14L26 -66L32 -56L-40 -4z", M[0]) + g("wa", Array.from({ length: 7 }, (_, i) => ln(`M${-34 + i * 14} ${14 - i * 6}L${-26 + i * 16} ${h - (i % 2) * 20}`, i % 2 ? S[0] : B[0], 6, 'stroke-dasharray="22 16"')).join(""));
/** A gold bar by the middle of its foot, 150 wide. */
export const goldBar = () => p("M-74 0L-54 -50H50L74 0z", "#DDB57E") + p("M50 -50L74 0H40L28 -50z", "#C99C62") + p("M-54 -50L-40 -66H62L50 -50z", "#EBCB9A") + p("M62 -66L86 -18L74 0L50 -50z", "#B98B54");
/** A pocket watch by the middle of its face, r wide, its chain going up to the right. */
export const pocketWatch = (r = 90) => `<path d="M0 ${-r - 26}C20 ${-r - 70} 70 ${-r - 40} 96 ${-r - 76}" fill="none" stroke="${W[1]}" stroke-width="8" stroke-dasharray="10 6"/>` + ci(0, -r - 18, 15, "none", `stroke="${W[1]}" stroke-width="7"`) + rc(-9, -r - 10, 18, 14, W[2], 3) + ci(0, 0, r, W[1]) + p(`M${r * 0.3} ${-r * 0.95}A${r} ${r} 0 0 1 ${r * 0.3} ${r * 0.95}A${r * 1.2} ${r * 1.2} 0 0 0 ${r * 0.3} ${-r * 0.95}z`, W[2]) + ci(0, 0, r * 0.82, C[0]) + [["XII", 0, -0.55], ["III", 0.6, 0.08], ["VI", 0, 0.72], ["IX", -0.6, 0.08]].map((q) => tx((q[1] as number) * r, (q[2] as number) * r, q[0] as string, W[3], r * 0.2)).join("") + ln(`M0 0V${-r * 0.4}`, K, 6) + g("mh", ln(`M0 0L${r * 0.44} ${r * 0.24}`, K, 5), [0, 0]) + ci(0, 0, 7, K);
/** Old standing stones with lintels, 320 wide and 170 tall. */
export const stones = () => rc(-150, -120, 34, 120, M[1], 5) + rc(-90, -120, 34, 120, M[1], 5) + rc(-164, -146, 122, 28, M[1], 6) + rc(-20, -140, 38, 140, M[1], 5) + rc(48, -140, 38, 140, M[1], 5) + rc(-34, -168, 134, 30, M[1], 6) + rc(116, -90, 32, 90, M[1], 5) + rc(-128, -120, 12, 120, M[2]) + rc(-68, -120, 12, 120, M[2]) + rc(4, -140, 14, 140, M[2]) + rc(72, -140, 14, 140, M[2]) + rc(136, -90, 12, 90, M[2]) + rc(-164, -128, 122, 10, M[2], 3) + rc(-34, -150, 134, 12, M[2], 3);
/** Three small stars in a row round (x, y). */
export const star5 = (x: number, y: number) => [-34, 0, 34].map((d) => at(x + d, y, star(15, R[0]))).join("");
/** A delivery scooter that looks right, 220 wide and 170 tall; the seat is at (-34, -92), t is on its box. */
export const scooter = (c: string = R[0], c2: string = R[1], t = "") => g("w1", ci(-70, -30, 30, K) + ci(-70, -30, 15, M[1]) + ln("M-70 -44V-16M-84 -30H-56", M[2], 4), [-70, -30]) + g("w2", ci(82, -30, 30, K) + ci(82, -30, 15, M[1]) + ln("M82 -44V-16M68 -30H96", M[2], 4), [82, -30]) + p("M-104 -56C-100 -88 -60 -92 -8 -88L-2 -44H36L52 -130H72L66 -62C64 -34 50 -24 30 -24H-34C-36 -56 -80 -70 -104 -56z", c) + p("M-104 -56C-100 -72 -84 -80 -60 -84C-40 -70 -30 -50 -34 -24C-40 -54 -80 -70 -104 -56z", c2) + rc(-70, -100, 72, 14, K, 7) + ln("M62 -126L52 -152H34", K, 8) + ci(74, -120, 10, C[0]) + rc(-122, -168, 78, 66, C[0], 5) + rc(-122, -168, 78, 14, c2, 5) + (t ? tx(-83, -120, t, K, 22) : "");
/** An operating lamp from above, 160 wide, by its joint at (0, 0); class lb the light. */
export const opLamp = () => ln("M0 -60V0", M[2], 9) + p("M-78 26C-70 -8 70 -8 78 26z", M[1]) + rc(-82, 24, 164, 12, M[2], 6) + g("lb", [-50, -17, 17, 50].map((x) => el(x, 38, 13, 6, "#F6E3CC")).join(""));
/** A screen with a heart line on a stand, 110 wide and 250 tall; class hb the line. */
export const vitals = () => rc(-4, -150, 8, 146, M[1]) + rc(-34, -8, 68, 8, M[2], 4) + rc(-56, -250, 112, 100, M[3], 8) + rc(-47, -241, 94, 74, "#23323A", 3) + g("hb", ln("M-44 -204H-22L-14 -226L-2 -182L8 -204H44", G[0], 5)) + ci(-30, -159, 4, R[0]) + ci(-16, -159, 4, G[0]);
/** A conveyor machine, 300 wide and 200 tall; two gears (g1, g2) turn on it, a lamp (lp) is on top. */
export const machine = (c: string = B[1], c2: string = B[2]) => rc(-150, -150, 220, 150, c, 8) + rc(30, -150, 40, 150, c2, 8) + rc(-150, -30, 220, 30, c2, 4) + rc(-134, -136, 132, 98, "#23323A", 6) + g("g1", at(-96, -88, gear(34)), [-96, -88]) + g("g2", at(-42, -80, gear(26, W[0], W[1])), [-42, -80]) + rc(60, -62, 90, 14, M[2], 7) + ln("M74 -48V0M136 -48V0", M[2], 8) + rc(-120, -172, 14, 24, M[2]) + g("lp", ci(-113, -180, 13, G[0]));
/** A shopping cart that looks right, 170 wide and 150 tall; goods stands in it (from the basket's bottom middle, at 6, -62). */
export const cart = (goods = "", c: string = R[0]) => at(6, -62, goods) + p("M-66 -128H86L70 -58H-46z", M[0], 'opacity=".35"') + ln("M-92 -140H-70L-46 -58H70L86 -124H-66M-60 -102H80M-54 -80H75M-30 -124L-18 -58M10 -124V-58M50 -124L40 -58", M[1], 5) + ln("M-46 -58L-54 -32H66", M[2], 6) + ln("M-106 -140H-84", c, 11) + ci(-38, -14, 13, K) + ci(-38, -14, 5, M[0]) + ci(52, -14, 13, K) + ci(52, -14, 5, M[0]);
/** A bath on feet, 280 wide and 110 tall; its rim at y -112; foam over the rim. */
export const bath = (c = "#FFFAF2", c2: string = C[1]) => ln("M-96 -14L-106 0M96 -14L106 0", W[1], 11) + p("M-132 -108H132C130 -40 104 -8 60 -8H-60C-104 -8 -130 -40 -132 -108z", c) + p("M60 -108H132C130 -40 104 -8 60 -8H20C60 -20 66 -60 60 -108z", c2) + rc(-142, -118, 284, 16, c, 8) + ln("M118 -118V-156C118 -172 94 -172 94 -156", M[1], 9);
/** A sack standing, 120 wide and 140 tall, with a word on it. */
export const sack = (t = "", c: string = W[0], c2: string = W[1], z = 24) => p("M-52 0C-68 -40 -60 -90 -30 -108H30C60 -90 68 -40 52 0z", c) + p("M10 -108H30C60 -90 68 -40 52 0H26C44 -40 40 -84 10 -108z", c2) + p("M-30 -108L-40 -138C-20 -130 20 -130 40 -138L30 -108z", c) + rc(-34, -114, 68, 11, W[3], 5) + (t ? tx(0, -42, t, W[3], z) : "");
/** A steel safe standing open, 210 wide and 220 tall; inside stands on its floor (0, -22). Class sd the door. */
export const safe = (inside = "") => rc(-105, -214, 170, 204, M[2], 8) + rc(-91, -200, 142, 176, "#23262E", 3) + at(-20, -24, inside) + rc(-92, -10, 22, 10, M[3]) + rc(30, -10, 22, 10, M[3]) + g("sd", p("M65 -214L118 -232V6L65 -10z", M[1]) + p("M104 -227L118 -232V6L104 2z", M[3]) + ci(88, -112, 15, M[3]) + ln("M88 -134V-90M70 -118L106 -106", M[3], 5));
/** A fuel pump, 100 wide and 200 tall, its hose going out to the right. */
export const pump = (c: string = R[0], c2: string = R[1]) => rc(-50, -190, 90, 190, c, 8) + rc(18, -190, 22, 190, c2, 8) + rc(-36, -174, 52, 52, S[0], 3) + rc(-58, -10, 106, 10, M[3], 3) + `<path d="M40 -60H56C74 -60 74 -90 66 -120V-150" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>` + p("M54 -176H76L84 -160L78 -148H58z", M[3]) + at(-10, -74, drop(20, "#FFFAF2"));
/** Handcuffs by the middle of their chain, 170 wide; open: the right one stands open. */
export const cuffs = (open = false) => ci(-52, 0, 30, "none", `stroke="${M[1]}" stroke-width="11"`) + rc(-32, -13, 18, 26, M[2], 4) + [-9, 4, 17].map((x) => el(x - 3, 0, 8, 5, "none", `stroke="${M[1]}" stroke-width="4"`)).join("") + (open ? `<path d="M70 -26A30 30 0 1 0 78 16" fill="none" stroke="${M[1]}" stroke-width="11"/>` : ci(52, 0, 30, "none", `stroke="${M[1]}" stroke-width="11"`)) + rc(18, -13, 18, 26, M[2], 4);
/** A burning cigarette lying, 150 wide, by its middle. */
export const cigarette = () => rc(-75, -9, 44, 18, "#D59A6D", 3) + rc(-31, -9, 92, 18, "#FFFAF2") + rc(61, -9, 14, 18, R[0], 3) + `<path d="M72 -18C66 -34 84 -40 76 -58" fill="none" stroke="${M[1]}" stroke-width="5" stroke-linecap="round"/>`;
/** A pistol lying, looks left, 130 wide. */
export const pistol = () => p("M-66 -30H52C60 -30 62 -22 58 -16L50 -8L62 40H26L16 -4H-4C-8 12 -26 12 -28 -4H-66z", M[2]) + rc(-66, -30, 118, 12, M[1], 2) + ln("M-4 -4C-2 6 -8 12 -14 12", M[1], 4) + ln("M36 2L44 30M46 0L54 28", M[3], 4);
/** Prison bars, w wide and h tall, by the middle of their foot, with a frame. */
export const jailBars = (w = 240, h = 300, c: string = M[1]) => rc(-w / 2, -h, w, 14, c) + rc(-w / 2, -14, w, 14, c) + rc(-w / 2, -h * 0.52, w, 11, c) + Array.from({ length: Math.round(w / 36) + 1 }, (_, i) => rc(-w / 2 + (i * (w - 10)) / Math.round(w / 36), -h, 10, h, c, 2)).join("");
/** An airport scanner, 230 wide and 200 tall; the belt (y -70) runs through it. */
export const scanner = () => rc(-200, -76, 400, 14, K, 6) + ln("M-176 -62V0M176 -62V0", M[2], 9) + rc(-84, -200, 168, 200, M[1], 10) + rc(44, -200, 40, 200, M[2], 10) + rc(-66, -146, 14, 70, K) + rc(52, -146, 14, 70, K);
/** Spain by its box's top left (with `land`). */
export const SPAIN = [[-9.2, 43.1], [-8, 43.7], [-5.8, 43.6], [-3.8, 43.5], [-1.8, 43.4], [0.7, 42.7], [3.2, 42.4], [3.1, 41.9], [2.1, 41.3], [0.7, 40.8], [-0.3, 39.5], [0.2, 38.7], [-0.6, 38], [-0.8, 37.6], [-2, 36.8], [-4.4, 36.7], [-5.3, 36.1], [-6.3, 36.6], [-7.4, 37.2], [-7, 38], [-7.2, 39], [-6.9, 40.5], [-6.6, 41.6], [-8.2, 42], [-8.8, 41.9]];
/** A tower crane, 300 tall, its arm 190 to the right; class hk the hook with its rope (from 130, -262). */
export const crane = (c: string = R[0], c2: string = R[1], load = "") => rc(-34, -14, 68, 14, M[3], 3) + rc(-12, -270, 24, 256, c) + Array.from({ length: 8 }, (_, i) => ln(`M-10 ${-18 - i * 31}L10 ${-46 - i * 31}`, c2, 4)).join("") + rc(-70, -282, 260, 16, c) + Array.from({ length: 12 }, (_, i) => ln(`M${-60 + i * 21} -268L${-50 + i * 21} -280`, c2, 4)).join("") + p("M-12 -282L0 -318L12 -282z", c) + ln("M0 -314L180 -282M0 -314L-60 -282", c2, 4) + rc(-68, -266, 34, 30, M[2], 3) + rc(10, -262, 26, 28, S[0], 3) + g("hk", ln("M130 -266V-170", M[1], 4) + `<path d="M130 -170V-158C130 -146 116 -148 118 -158" fill="none" stroke="${M[1]}" stroke-width="6" stroke-linecap="round"/>` + at(130, -168, load));
/** Freight containers: one, 110 x 46, by its foot. */
export const crate = (c: string = R[0], c2: string = R[1]) => rc(-55, -46, 110, 46, c, 2) + [-40, -22, -4, 14, 32].map((x) => rc(x, -40, 7, 34, c2)).join("");
/** A double-decker bus that looks right, 290 wide and 230 tall; up is the colour of its upper floor. */
export const doubleBus = (c: string = R[0], c2: string = R[1], up: string = c) => rc(-140, -228, 276, 104, up, 14) + rc(-140, -128, 280, 104, c, 6) + rc(-140, -44, 280, 20, c2, 4) + [-124, -74, -24, 26, 76].map((x) => rc(x, -208, 42, 46, S[0], 4)).join("") + [-124, -74, -24].map((x) => rc(x, -112, 42, 44, S[0], 4)).join("") + rc(32, -112, 36, 84, S[1], 4) + ln("M50 -112V-28", c2, 4) + rc(82, -112, 52, 50, S[0], 4) + ci(-78, -24, 25, K) + ci(-78, -24, 11, M[1]) + ci(86, -24, 25, K) + ci(86, -24, 11, M[1]) + rc(130, -58, 12, 14, C[0], 3);
/** An outboard motor with its screw, 90 wide and 220 tall, by its clamp; class sw the screw. */
export const outboard = (c: string = R[0], c2: string = R[1]) => p("M-34 -76C-34 -108 34 -108 38 -76V-30H-34z", c) + p("M8 -100C28 -98 38 -92 38 -76V-30H14z", c2) + rc(-34, -52, 72, 8, C[0]) + rc(-12, -30, 24, 100, M[2]) + p("M-30 62H16L22 92H-10L-30 78z", M[3]) + rc(-6, 92, 14, 26, M[2], 3) + ln("M-34 -62L-84 -74", K, 9) + g("sw", [0, 120, 240].map((a) => el(-34, 76 - 19, 8, 18, M[0], `transform="rotate(${a} -34 76)"`)).join("") + ci(-34, 76, 7, K), [-34, 76]);
/** An office chair from the side, faces right, 190 tall; class up is all that goes up with the lever. */
export const officeChair = (c: string = B[1], c2: string = B[2]) => ln("M0 -20V-86", M[1], 11) + ln("M0 -22L-46 -12M0 -22L46 -12", M[2], 9) + ci(-46, -7, 7, K) + ci(46, -7, 7, K) + ci(0, -7, 7, K) + g("up", rc(-52, -100, 104, 22, c, 9) + rc(-52, -88, 104, 10, c2, 5) + `<g transform="rotate(-6 -48 -100)">${rc(-62, -206, 22, 112, c, 10)}</g>` + ln("M22 -78H54", K, 6) + ci(56, -78, 6, R[0]));
/** A glass ball on its foot, 200 tall; inside from the ball's middle, r 76. */
export const crystal = (inside = "") => p("M-56 0L-36 -40H36L56 0z", W[2]) + rc(-46, -50, 92, 14, W[1], 6) + ci(0, -118, 78, S[0]) + ci(0, -118, 78, B[0], 'opacity=".35"') + at(0, -118, inside) + `<path d="M-52 -150C-44 -170 -28 -182 -10 -184" fill="none" stroke="#FFFAF2" stroke-width="8" stroke-linecap="round"/>`;
/** A phone's calculator by its middle, 150 x 270; t is what stands on its glass. */
export const calculator = (t = "8") => phone("", 150, 270) + rc(-62, -112, 124, 58, "#23323A", 5) + tx(18, -71, t, "#FFFAF2", 34) + ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", "+", "="].map((k, i) => rc(-61 + (i % 3) * 42, -42 + Math.floor(i / 3) * 38, 38, 32, i > 9 ? R[0] : "#FFFAF2", 6) + tx(-42 + (i % 3) * 42, -18 + Math.floor(i / 3) * 38, k, i > 9 ? "#FFFAF2" : K, 24)).join("");
/** A tangle of thread that comes out straight to the right, 200 wide, by its middle. */
export const tangle = (c: string = R[0]) => `<path d="M-96 10C-90 -60 -20 -70 0 -30S-30 50 -60 20S-40 -60 10 -50S60 20 20 46S-70 50 -70 -6S0 -86 40 -40S30 40 -10 30S-50 -20 -10 -30S70 -10 60 24S0 70 -40 56" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
/** Text that starts at (x, y) instead of standing round its middle. */
export const txl = (x: number, y: number, t: string, c: string = K, z = 24) => `<text x="${x}" y="${y}" font-family="var(--font-inter),Inter,sans-serif" font-weight="800" font-size="${z}" fill="${c}">${t}</text>`;
/** A copying machine, 200 wide and 170 tall; class cb the band of light under its glass. */
export const copier = () => rc(-96, -118, 192, 118, C[1], 8) + rc(52, -118, 44, 118, C[2], 8) + rc(-104, -140, 208, 26, M[2], 6) + rc(-104, -172, 176, 32, M[1], 7) + g("cb", rc(-88, -134, 26, 12, "#FFFAF2")) + rc(-80, -78, 132, 12, K, 4) + rc(-80, -34, 120, 7, C[2]) + rc(62, -104, 24, 14, G[0], 3) + ci(74, -76, 7, R[0]);
/** A drawing compass standing, 190 tall. */
export const divider = (c: string = M[1], c2: string = M[2]) => rc(-6, -196, 12, 24, c2, 4) + p("M-8 -170L-52 0L-42 -4L4 -162z", c) + p("M8 -170L46 -40L36 -36L-4 -162z", c2) + p("M34 -46L48 -50L58 0z", W[1]) + p("M54 -14L58 0L51 -10z", K) + ci(0, -168, 13, c2);
/** An ink bottle with a quill in it, 90 wide and 210 tall. */
export const inkQuill = () => at(8, -50, quill(), 1.1) + p("M-40 0V-34C-40 -46 -26 -50 -20 -52V-64H20V-52C26 -50 40 -46 40 -34V0z", B[2]) + p("M8 -64H20V-52C26 -50 40 -46 40 -34V0H18V-34z", B[3]) + rc(-24, -70, 48, 9, W[2], 3) + rc(-28, -34, 40, 20, C[0], 3);
/** An awareness ribbon, 90 wide and 150 tall, by its middle. */
export const ribbon = (c: string = P[0], c2: string = P[1]) => p("M-14 -70C-40 -40 -26 -4 40 70L58 46C16 2 0 -28 8 -54z", c2) + p("M14 -70C40 -40 26 -4 -40 70L-58 46C-16 2 0 -28 -8 -54z", c) + p("M-14 -70C-8 -82 8 -82 14 -70L8 -54H-8z", c);
/** A cooling tower of a power station, 130 wide and 200 tall. */
export const coolTower = (c: string = C[0], c2: string = C[2]) => p("M-66 0C-40 -70 -40 -120 -48 -190H48C40 -120 40 -70 66 0z", c) + p("M14 -190H48C40 -120 40 -70 66 0H26C16 -70 18 -120 14 -190z", c2) + rc(-52, -198, 104, 12, M[1], 4) + rc(-46, -164, 92, 12, R[0]);
/** A tractor that looks right, 250 wide and 190 tall; classes w1 and w2 its wheels. */
export const tractor = (c: string = R[0], c2: string = R[1]) => rc(56, -178, 11, 66, M[2], 3) + p("M-86 -56V-190H16V-112H106V-46H-40z", c) + p("M-70 -176H2V-112H-70z", S[0]) + p("M16 -112H106V-46H40z", c2) + rc(-96, -198, 122, 14, c2, 4) + rc(92, -100, 18, 40, C[0], 3) + g("w1", ci(-54, -52, 52, K) + ci(-54, -52, 27, C[1]) + ci(-54, -52, 8, M[2]) + ln("M-54 -76V-28M-78 -52H-30", M[1], 5), [-54, -52]) + g("w2", ci(80, -32, 32, K) + ci(80, -32, 15, C[1]) + ln("M80 -46V-18M66 -32H94", M[1], 4), [80, -32]);
/** A piece of DNA standing, 90 wide and h tall, by the middle of its foot. */
export const dna = (h = 260, a: string = B[0], b: string = R[0]) => { const n = 24, q = (s: number) => Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"}${(s * 40 * Math.sin((i / n) * Math.PI * 3)).toFixed(1)} ${((-h * i) / n).toFixed(1)}`).join(""); return Array.from({ length: n - 1 }, (_, i) => i + 1).filter((i) => i % 2 && Math.abs(Math.sin((i / n) * Math.PI * 3)) > 0.3).map((i) => { const x = 40 * Math.sin((i / n) * Math.PI * 3), y = (-h * i) / n; return ln(`M${x.toFixed(1)} ${y.toFixed(1)}H0`, G[0], 6) + ln(`M0 ${y.toFixed(1)}H${(-x).toFixed(1)}`, W[0], 6); }).join("") + ln(q(1), a, 9) + ln(q(-1), b, 9); };
/** A round robot that vacuums the floor, 176 wide and 64 tall. */
export const vacBot = () => el(0, -4, 92, 30, "#00000026") + p("M-88 -34V-14A88 28 0 0 0 88 -14V-34z", K) + el(0, -34, 88, 28, M[2]) + el(0, -36, 72, 21, M[1]) + rc(-20, -58, 40, 18, M[3], 7) + el(0, -58, 20, 6, M[2]) + ci(0, -26, 6, G[0]) + p("M52 -16L88 -30V-20L58 -4z", R[0]);
/** A charging post for cars, 80 wide and 210 tall, its cable going out to the right to (dx, dy). */
export const charger = (dx = 120, dy = -80) => rc(-38, -206, 76, 206, C[0], 10) + rc(14, -206, 24, 206, C[1], 10) + rc(-26, -192, 44, 44, "#23323A", 4) + at(-4, -170, bolt(G[0]), 0.3) + rc(-46, -10, 92, 10, M[2], 3) + `<path d="M36 -110C76 -110 60 -20 86 -24S${dx - 30} ${dy + 30} ${dx} ${dy}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;
/** Two lungs with the windpipe, 130 wide and 130 tall, by the middle; class lu. */
export const lungs = (c: string = P[0], c2: string = P[1]) => ln("M0 -76V-30M0 -34L-20 -16M0 -34L20 -16", W[0], 9) + g("lu", p("M-10 -36C-34 -56 -62 -10 -62 36C-62 60 -34 54 -12 38z", c) + p("M10 -36C34 -56 62 -10 62 36C62 60 34 54 12 38z", c2) + ln("M-20 -14L-40 12M-20 -4L-26 24M20 -14L40 12M20 -4L26 24", "#F3D4CE", 4));
/** A washing machine's or any thing's way round: a ring of two arrows by its middle. */
export const turnRing = (r = 60, c: string = TN, w = 10) => [0, 180].map((d) => at(0, 0, `<path d="M${(r * Math.cos(-2.9)).toFixed(1)} ${(r * Math.sin(-2.9)).toFixed(1)}A${r} ${r} 0 0 1 ${(r * Math.cos(-0.5)).toFixed(1)} ${(r * Math.sin(-0.5)).toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>` + at(+(r * Math.cos(-0.36)).toFixed(1), +(r * Math.sin(-0.36)).toFixed(1), p(`M${-w * 1.5} 0H${w * 1.5}L0 ${w * 1.9}z`, c), 1, 1, -14), 1, 1, d)).join("");
/** A phone's small card, 64 x 84, by its middle. */
export const simCard = (c: string = B[1], c2: string = C[0]) => p("M-32 -42H14L32 -24V34a8 8 0 0 1 -8 8H-24a8 8 0 0 1 -8 -8z", c) + rc(-18, -8, 36, 34, c2, 5) + ln("M-18 9H18M0 -8V26", c, 3);
/** A passport by its middle, 120 x 160. */
export const passport = (c: string = B[1], c2: string = B[2]) => rc(-60, -80, 120, 160, c, 8) + rc(-60, -80, 14, 160, c2, 6) + tx(6, -46, "PASSPORT", C[0], 16) + `<circle cx="6" cy="4" r="30" fill="none" stroke="${C[0]}" stroke-width="5"/><ellipse cx="6" cy="4" rx="13" ry="30" fill="none" stroke="${C[0]}" stroke-width="4"/>` + ln("M-24 4H36M-14 58H26", C[0], 4);
/** A farmer's straw hat for gear on a man seen from the front or side. */
export const strawHat = () => el(0, 0, 46, 9, W[0]) + p("M-24 0C-24 -30 24 -30 24 0z", "#D9B58A") + rc(-24, -7, 48, 8, R[0]);
/** A bowl and pestle where medicine was ground, 130 wide and 150 tall. */
export const mortar = (c: string = C[0], c2: string = C[2]) => `<g transform="translate(14 -76) rotate(28)">${rc(-8, -74, 16, 96, W[1], 8) + rc(-12, -80, 24, 22, W[2], 10)}</g>` + p("M-62 -84H62C60 -44 40 -22 18 -18L26 0H-26L-18 -18C-40 -22 -60 -44 -62 -84z", c) + p("M20 -84H62C60 -44 40 -22 18 -18L26 0H4C22 -30 24 -56 20 -84z", c2) + rc(-68, -92, 136, 13, c2, 6);
/** A fingerprint alone, by its middle, 110 wide and 150 tall. */
export const fingerprint = (c: string = K, w = 6) => [14, 26, 38, 50].map((r, i) => `<path d="M${-r} ${36 + i * 8}V${-4 - i * 4}A${r} ${r * 1.12} 0 0 1 ${r} ${-4 - i * 4}V${50 - i * 5}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${i % 2 ? ' stroke-dasharray="70 12"' : ""}/>`).join("") + ln("M0 0V56M-26 62V66M20 66V70", c, w);
/** A postage stamp with its teeth, 130 x 160, by its middle; inside from its middle. */
export const postStamp = (inside = "", bg: string = S[0]) => p(`M-65 -80${"h4a4.1 4.1 0 0 0 8.25 0h4".repeat(8)}${"v4a4 4 0 0 0 0 8v4".repeat(10)}${"h-4a4.1 4.1 0 0 0 -8.25 0h-4".repeat(8)}${"v-4a4 4 0 0 0 0 -8v-4".repeat(10)}z`, "#FFFAF2") + rc(-50, -64, 100, 128, bg) + inside;
/** A bus from the front, 170 wide and 200 tall. */
export const busFront = (c: string = R[0], c2: string = R[1]) => rc(-74, -18, 26, 18, K, 4) + rc(48, -18, 26, 18, K, 4) + rc(-84, -196, 168, 184, c, 14) + rc(-84, -40, 168, 28, c2, 8) + rc(-70, -160, 140, 84, S[0], 8) + ln("M0 -160V-76", c2, 5) + rc(-46, -186, 92, 18, K, 4) + ci(-60, -54, 10, C[0]) + ci(60, -54, 10, C[0]) + rc(-22, -34, 44, 14, C[0], 3) + rc(-98, -142, 12, 34, K, 4) + rc(86, -142, 12, 34, K, 4);
/** A tall old clock on the floor, 100 wide and 300 tall; class pe its pendulum. */
export const oldClock = (h = 10, m = 10) => p("M-56 -262C-40 -300 40 -300 56 -262z", W[2]) + rc(-52, -264, 104, 92, W[1], 4) + rc(-40, -174, 80, 142, W[2], 3) + rc(-28, -160, 56, 116, "#2B2420", 3) + rc(-54, -34, 108, 34, W[1], 4) + at(0, -218, clock(38, h, m, W[3])) + g("pe", ln("M0 -160V-78", C[1], 5) + ci(0, -70, 15, W[0]), [0, -160]);
/** A block of ice by its foot, s wide. */
export const iceCube = (s = 120) => p(`M${-s / 2} ${-s * 0.74}L${-s * 0.18} ${-s}H${s / 2}V${-s * 0.28}L${s * 0.18} 0H${-s / 2}z`, S[0]) + p(`M${s * 0.18} ${-s * 0.74}L${s / 2} ${-s}V${-s * 0.28}L${s * 0.18} 0z`, B[0]) + p(`M${-s / 2} ${-s * 0.74}L${-s * 0.18} ${-s}H${s / 2}L${s * 0.18} ${-s * 0.74}z`, "#EAF4F8") + ln(`M${-s * 0.36} ${-s * 0.56}V${-s * 0.24}M${-s * 0.2} ${-s * 0.56}V${-s * 0.42}`, "#FFFAF2", 6);
/** A mosque with a dome and two minarets, 300 wide and 280 tall. */
export const mosque = (c: string = C[0], c2: string = C[1], d: string = B[1]) => { const m = (x: number) => rc(x - 13, -200, 26, 200, c) + rc(x + 2, -200, 11, 200, c2) + rc(x - 19, -158, 38, 9, d, 2) + rc(x - 19, -206, 38, 9, d, 2) + p(`M${x - 11} -206V-224L${x} -254L${x + 11} -224V-206z`, d); return m(-134) + m(134) + rc(-104, -104, 208, 104, c) + rc(30, -104, 74, 104, c2) + rc(-112, -112, 224, 12, d, 2) + p("M-74 -112C-88 -162 -46 -188 0 -214C46 -188 88 -162 74 -112z", d) + ln("M0 -214V-236", W[0], 5) + `<path d="M8 -262A13 13 0 1 0 12 -244A10 10 0 0 1 8 -262z" fill="${W[0]}"/>` + p("M-24 0V-50C-24 -68 -8 -72 0 -84C8 -72 24 -68 24 -50V0z", B[2]) + [-68, 68].map((x) => p(`M${x - 13} -26V-56C${x - 13} -66 ${x - 4} -70 ${x} -76C${x + 4} -70 ${x + 13} -66 ${x + 13} -56V-26z`, S[1])).join(""); };
/** Clothes of old times on a front figure standing at 0, 0: a woman's long dress with bands, or a man's robe with a waistcoat. */
export const folk = (who: "her" | "him", c: string, c2: string) => who === "her" ? p("M-27 -158H27C36 -110 56 -60 62 -12H-62C-56 -60 -36 -110 -27 -158z", c) + p("M8 -158H27C36 -110 56 -60 62 -12H20z", "#00000020") + rc(-62, -26, 124, 9, C[0]) + ln("M-52 -44L-42 -56L-32 -44L-22 -56L-12 -44L-2 -56L8 -44L18 -56L28 -44L38 -56L48 -44", C[0], 4) + rc(-28, -164, 56, 12, c2, 3) + p("M-13 -230H13L9 -170H-9z", c2) + [-216, -200, -184].map((y) => ci(0, y, 4, C[0])).join("") : p("M-30 -158H30L40 -14H-40z", c) + p("M6 -158H30L40 -14H10z", "#0000001c") + p("M-30 -230L-10 -232L-4 -150H-32z", c2) + p("M30 -230L10 -232L4 -150H32z", c2) + ln("M-14 -222L-8 -160M14 -222L8 -160", W[0], 4) + rc(-32, -158, 64, 14, R[0], 3);
/** An old Roman ring of arches, 300 wide and 170 tall, its right side broken. */
export const colosseum = (c: string = W[0], c2: string = W[2]) => p("M-150 0V-160H60L74 -132L104 -118L112 -84L150 -76V0z", c) + [0, 1, 2].map((r) => Array.from({ length: 9 }, (_, i) => (i > 6 - (r === 2 ? 1 : 0) && r > 0 && i * 33 - 150 > 40 + (2 - r) * 60 ? "" : p(`M${-140 + i * 33} ${-10 - r * 52}V${-34 - r * 52}a10 10 0 0 1 20 0V${-10 - r * 52}z`, c2))).join("") + rc(-150, -54 - r * 52, r === 2 ? 210 : r === 1 ? 262 : 300, 5, W[1])).join("");
/** A walking stick by its handle, 130 tall. */
export const cane = (c: string = W[2]) => `<path d="M-20 6C-22 -12 2 -14 2 4V126" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`;
/** An axe by the middle of its handle, 200 long, its blade up at the right. */
export const axe = (c: string = M[1], c2: string = M[2]) => rc(-7, -94, 14, 190, W[1], 6) + p("M-12 -92H10C30 -108 48 -112 58 -112C68 -84 68 -56 58 -30C46 -34 30 -40 10 -50H-12z", c) + p("M44 -110L58 -112C68 -84 68 -56 58 -30L44 -34C52 -60 52 -86 44 -110z", c2);
/** A hammock's or any rope: a rubber to rub out with, lying, 110 wide, by its working corner at 0, 0. */
export const eraser = (c: string = P[0], c2: string = B[1]) => `<g transform="rotate(-38)">${rc(0, -40, 46, 44, c, 7) + rc(40, -40, 78, 44, c2, 5) + rc(40, -40, 78, 12, "#ffffff2b", 5)}</g>`;
/** A cake of chocolate on a stand with a piece cut out, 220 wide and 170 tall. */
export const chocoCake = () => el(0, -34, 108, 14, C[1]) + p("M-16 -30H16L26 0H-26z", C[2]) + p("M-84 -122V-44C-84 -24 84 -24 84 -44V-122z", W[2]) + p("M-84 -92V-78C-84 -58 84 -58 84 -78V-92C84 -72 -84 -72 -84 -92z", C[0]) + el(0, -122, 84, 20, W[3]) + p("M-84 -122C-84 -98 -66 -98 -64 -86C-60 -74 -48 -78 -46 -92C-34 -86 -28 -64 -16 -72C-8 -78 -10 -90 0 -96C12 -90 14 -72 26 -76C38 -82 34 -96 48 -98C60 -92 62 -80 72 -88C80 -96 84 -108 84 -122z", W[3]) + [-52, -18, 18, 52].map((x) => ci(x, -140 + Math.abs(x) * 0.08, 11, R[0]) + ln(`M${x} -150C${x + 2} -160 ${x + 8} -164 ${x + 12} -166`, G[2], 3)).join("");
/** A target of rings by its middle. */
export const target = (r = 110, c: string = R[0]) => ci(0, 0, r, c) + ci(0, 0, r * 0.78, "#FFFAF2") + ci(0, 0, r * 0.56, c) + ci(0, 0, r * 0.34, "#FFFAF2") + ci(0, 0, r * 0.15, c);
/** An arrow in flight, its tip at 0, 0, coming from the top right, 170 long. */
export const dart = (c: string = K, f: string = B[1]) => `<g transform="rotate(-36)">${rc(6, -4, 150, 8, c, 3) + p("M0 0L26 -12V12z", M[1]) + p("M118 -4L132 -24H172L156 -4zM118 4L132 24H172L156 4z", f)}</g>`;
/** A rocket standing, 100 wide and 200 tall; class fm its flame. */
export const rocket = (c: string = "#FFFAF2", c2: string = R[0]) => g("fm", p("M-18 -26H18C22 -2 8 10 0 26C-8 10 -22 -2 -18 -26z", "#E38C74") + p("M-9 -26H9C10 -10 4 -2 0 8C-4 -2 -10 -10 -9 -26z", "#F3C9A8"), [0, -26]) + p("M-26 -76L-50 -36V-14L-22 -32zM26 -76L50 -36V-14L22 -32z", c2) + p("M0 -200C34 -164 36 -90 24 -26H-24C-36 -90 -34 -164 0 -200z", c) + p("M0 -200C34 -164 36 -90 24 -26H8C18 -90 18 -164 0 -200z", C[1]) + p("M0 -200C14 -186 22 -170 26 -152H-26C-22 -170 -14 -186 0 -200z", c2) + ci(0, -112, 15, B[1]) + ci(0, -112, 9, S[0]);
/** A bar of chocolate half out of its paper, 100 wide and 170 tall, by its middle. */
export const chocoBar = () => rc(-46, -84, 92, 168, W[3], 5) + [0, 1, 2].map((r) => [0, 1, 2].map((q) => rc(-40 + q * 28, -78 + r * 30, 24, 26, W[2], 3)).join("")).join("") + p("M-50 6L-36 14L-20 4L-4 14L12 4L28 14L50 4V84H-50z", R[0]) + rc(-50, 36, 100, 26, C[0]);
/** A glass of tea in its waist shape on a saucer, 100 wide and 130 tall. */
export const teaGlass = () => el(0, -6, 52, 8, C[0]) + p("M-32 -122H32C32 -92 18 -84 18 -64S34 -30 26 -10H-26C-34 -30 -18 -44 -18 -64S-32 -92 -32 -122z", S[0], 'opacity=".85"') + p("M-30 -104H30C28 -88 18 -80 18 -64S32 -30 25 -14H-25C-32 -30 -18 -44 -18 -64S-28 -88 -30 -104z", "#A8472F") + ln("M-20 -96C-18 -84 -12 -78 -12 -64", "#ffffff66", 5);
/** An old hand water pump, 210 tall; class hv its handle. */
export const waterPump = (c: string = B[1], c2: string = B[2]) => rc(-42, -14, 84, 14, W[2], 3) + rc(-18, -150, 36, 138, c, 4) + rc(4, -150, 14, 138, c2, 4) + p("M-18 -132H-54C-66 -132 -70 -124 -70 -110V-98H-52V-112H-18z", c) + rc(-24, -164, 48, 18, c2, 5) + rc(-5, -190, 10, 28, M[2], 3) + g("hv", ln("M-4 -186L30 -178L68 -118", M[3], 10) + ci(68, -116, 7, W[1]), [0, -186]) + drop(9, B[0]).replace("<path", '<path transform="translate(-61 -76)"');
/** A petrol-red fire engine seen from the side, 190 wide and 100 tall. */
export const fireTruck = () => rc(-94, -78, 128, 58, R[0], 4) + p("M34 -92H70C80 -92 84 -86 86 -78L94 -48V-20H34z", R[0]) + p("M46 -80H68C74 -80 76 -76 78 -70L83 -52H46z", S[0]) + rc(-94, -44, 188, 10, "#FFFAF2") + rc(-86, -98, 116, 10, M[1], 2) + ln("M-74 -98V-88M-54 -98V-88M-34 -98V-88M-14 -98V-88M6 -98V-88", M[2], 4) + rc(50, -102, 18, 10, B[0], 3) + ci(-58, -18, 18, K) + ci(-58, -18, 8, M[1]) + ci(60, -18, 18, K) + ci(60, -18, 8, M[1]);
/** A shoe with a high heel, toe to the right, 130 wide and 96 tall. */
export const heelShoe = (c: string = R[0], c2: string = R[1]) => p("M-62 -92C-40 -84 -30 -58 -2 -40C20 -26 52 -26 64 -12C68 -6 66 0 60 0H28C2 0 -14 -30 -40 -44L-46 0H-54L-60 -46C-64 -62 -66 -80 -62 -92z", c) + p("M-62 -92C-52 -88 -46 -80 -40 -71L-34 -40L-46 0H-54L-60 -46C-64 -62 -66 -80 -62 -92z", c2);
