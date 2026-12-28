/* Stage 21, part 1: numbers, ideas and machines */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, battery, book, bulb, car, clock, coin, eye, face, flower, gear, glint, hand, openBook, phone, plane, rays, sun, tick, words } from "../props";
import { bike, bin, bucket, calculator, dna, shades, smoke, spanner, store3, weighing, weight, woodWheel } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const lab = { top: "#FFFAF2", top2: "#EADCC8", dress: "#FFFAF2" };

export const PICS: Record<string, Pic> = {
  statistics: {
    svg: () => ln("M44 60V356H372", M[2], 7) + [70, 118, 176, 236].map((h, i) => g("b" + i, rc(66 + i * 76, 352 - h, 54, h, i === 3 ? G[1] : B[1]) + rc(66 + i * 76 + 38, 352 - h, 16, h, i === 3 ? G[2] : B[2]), [93 + i * 76, 352])).join("") + g("tr", dr("M93 252L169 204L245 146L290 108", R[0], 7) + [[93, 252], [169, 204], [245, 146]].map((q) => ci(q[0]!, q[1]!, 9, R[0])).join("")) + g("bk", at(300, 108, bike(R[0]), 0.72)),
    play: (s) => ([0, 1, 2, 3].forEach((i) => A(s, ".b" + i, RISE, 480, 60 + i * 180)), A(s, ".tr", SHOW, 340, 1050), A(s, ".bk", FROM(-60, 0), 520, 1300), 1900),
  },
  percentage: {
    svg: () => `<circle cx="200" cy="200" r="132" fill="none" stroke="${M[3]}" stroke-width="44"/>` + dr("M200 68A132 132 0 1 1 74.500 240.800", R[0], 44) + g("t2", tx(200, 226, "70%", TN, 74)),
    play: (s) => (A(s, ".dr", DRAW, 1300, 60, 0, IO), A(s, ".t2", POP, 460, 1200), 1750),
  },
  accuracy: {
    svg: () => at(-38, 0, g("wt", at(200, 268, weight("1 kg", 1.7))) + at(200, 372, weighing(""), 1.08) + g("n1", tx(200, 348, "1.20", K, 38)) + g("n2", tx(200, 348, "1.00", K, 38)) + g("ok", at(330, 230, tick(0, 0, 40, G[0], 15)))),
    play: (s) => (A(s, ".wt", DROP(150), 520, 60), A(s, ".n1", [{ opacity: 0 }, { opacity: 0, offset: 0.28 }, { opacity: 1, offset: 0.3 }, { opacity: 1, offset: 0.68 }, { opacity: 0, offset: 0.7 }, { opacity: 0 }], 1700, 60), A(s, ".n2", [{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1, offset: 0.72 }, { opacity: 1 }], 1700, 60), A(s, ".ok .dr", DRAW, 420, 1350), 1850),
  },
  calculation: {
    svg: () => at(-12, -19, at(164, 376, calculator(""), 1.5) + g("n1", tx(164, 104, "60 ÷ 5", K, 44)) + g("n2", tx(164, 104, "= 12", K, 50)) + g("hd", `<g transform="translate(296 330) rotate(38) scale(-1 1)">${rc(-120, -20, 62, 40, R[0], 3) + rc(-60, -23, 11, 46, "#FFFAF2", 2) + p("M-50 -18H-8C4 -18 8 -11 6 -7H58C69 -7 69 7 58 7H14C14 20 0 26 -14 26H-50z", SKIN[0][0]) + p("M6 -7H14C16 0 16 4 14 7H4z", SKIN[0][1])}</g>`), 0.94),
    play: (s) => (A(s, ".n1", [{ clipPath: "inset(0 100% 0 0)", opacity: 1 }, { clipPath: "inset(0 60% 0 0)", offset: 0.2, opacity: 1 }, { clipPath: "inset(0 0 0 0)", offset: 0.45, opacity: 1 }, { clipPath: "inset(0 0 0 0)", offset: 0.68, opacity: 1 }, { clipPath: "inset(0 0 0 0)", offset: 0.7, opacity: 0 }, { clipPath: "inset(0 0 0 0)", opacity: 0 }], 1700, 60), A(s, ".n2", POP, 380, 1300), A(s, ".hd", [T(20, 20), T(-60, -70, { offset: 0.15 }), T(-50, -60, { offset: 0.22 }), T(-10, -30, { offset: 0.38 }), T(0, -20, { offset: 0.45 }), T(12, 12, { offset: 0.6 }), T(-4, -4, { offset: 0.68 }), N ], 1700, 60), 1850),
  },
  measurement: {
    svg: () => '<g transform="translate(0 -18)">' + rc(56, 36, 288, 236, W[2], 4) + [0, 1].map((i) => rc(72 + i * 134, 52, 122, 204, S[0]) + p(`M${72 + i * 134} 180L${150 + i * 134} 52H${190 + i * 134 - 8}L${72 + i * 134} 240z`, "#FFFFFF66")).join("") + rc(44, 268, 312, 16, W[1], 3) + g("tp", rc(56, 304, 288, 30, "#FFFAF2") + Array.from({ length: 23 }, (_, i) => rc(66 + i * 12, 304, 3, i % 5 ? 9 : 16, K)).join("") + rc(338, 298, 7, 44, M[2])) + g("cs", rc(8, 290, 62, 62, R[0], 12) + rc(48, 290, 22, 62, R[1], 10) + ci(36, 321, 14, "#FFFAF2")) + g("nm", tx(206, 388, "120 cm", TN, 46)) + "</g>",
    play: (s) => (A(s, ".cs", POP, 300, 60), A(s, ".tp", WIPE("l"), 900, 300, 0, IO), A(s, ".nm", POP, 440, 1250), 1750),
  },
  quantity: {
    svg: () => { const pack = (x: number, y: number) => at(x, y, rc(-44, -44, 88, 42, B[1], 2) + rc(18, -44, 26, 42, B[2], 2) + rc(-34, -36, 40, 26, "#FFFAF2") + ln("M-28 -28H-2M-28 -20H-8", M[1], 3)); return g("pl", rc(20, 336, 290, 12, W[1]) + [34, 158, 280].map((x) => rc(x - 8, 348, 30, 18, W[2])).join("") + rc(20, 364, 290, 8, W[1])) + [0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => g("q", pack(74 + c * 92, 338 - r * 44))).join("")).join("") + g("nm", at(348, 178, tx(0, 0, "×", TN, 44) + tx(0, 56, "15", TN, 54))); },
    play: (s) => (A(s, ".pl", SHOW, 200, 60), A(s, ".q", [T(0, -70, { opacity: 0 }), N], 260, 160, 76), A(s, ".nm", POP, 420, 1400), 1850),
  },
  approximately: {
    svg: () => { const hang = Array.from({ length: 13 }, (_, i) => { const x = 40 + i * 26.7; const t = Math.abs(x - 200); const y = t < 90 ? 130 + (1 - (t / 90) ** 2) * 92 : 130 + (t - 90) * 1.35; return `M${x.toFixed(0)} ${y.toFixed(0)}V262`; }).join(""); return p("M0 300H400V372H0z", B[1]) + ln("M20 326H92M150 346H226M290 324H372", B[0], 6) + ln(hang, M[1], 3) + ln("M20 256L110 130C140 224 260 224 290 130L380 256", M[1], 6) + rc(102, 112, 16, 232, R[0]) + rc(282, 112, 16, 232, R[0]) + rc(0, 258, 400, 16, M[2]) + g("dm", ln("M22 84H378M22 66V102M378 66V102", TN, 7)) + g("nm", tx(200, 62, "≈ 200 m", TN, 52)) + g("n2", tx(200, 62, "198 m", M[1], 46)); },
    play: (s) => (A(s, ".dm", WIPE("l"), 600, 60), A(s, ".n2", [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 1100, 400), A(s, ".nm", POP, 460, 1420), 1900),
  },
  proportion: {
    svg: () => { const sl = (a: number, c: string) => { const r = (d: number) => [150 * Math.sin((d * Math.PI) / 180), -150 * Math.cos((d * Math.PI) / 180)].map((v) => v.toFixed(1)).join(" "); return p(`M0 0L${r(a)}A150 150 0 0 1 ${r(a + 45)}z`, c); }; const top = (a: number) => `<g transform="rotate(${a + 22})">${ci(-14, -104, 13, R[1]) + ci(18, -118, 12, R[1]) + ci(0, -64, 11, R[1]) + ci(20, -78, 5, G[1]) + ci(-28, -126, 5, G[1])}</g>`; const one = (i: number) => `<g transform="scale(1.09)">${sl(i * 45, W[2])}</g>` + sl(i * 45, "#E3A77E") + top(i * 45); return at(25, 19, at(156, 170, g("eat", [3, 4, 5, 6, 7].map(one).join(""))) + g("bn", at(328, 378, bin(M[2], M[3]), 1)) + g("wst", at(176, 154, [0, 1, 2].map(one).join(""))), 0.94); },
    play: (s) => (A(s, ".eat", SHOW, 200, 60), A(s, ".wst", [T(-20, 16, { opacity: 0 }), T(-20, 16, { opacity: 1, offset: 0.2 }), T(-20, 16, { offset: 0.4 }), N], 1100, 60, 0, IO), A(s, ".bn", FROM(50, 0), 460, 900), 1800),
  },
  systematic: {
    svg: () => rc(28, 60, 344, 300, "#FFFAF2") + `<path d="M34 66H366V354H34zM144 66V354M256 66V354M34 210H366" fill="none" stroke="${M[3]}" stroke-width="11"/>` + [[144, 140], [256, 140], [311, 210], [256, 284], [144, 284]].map((q, i) => i === 2 ? rc(q[0]! - 22, q[1]! - 8, 44, 16, "#FFFAF2") : rc(q[0]! - 8, q[1]! - 22, 16, 44, "#FFFAF2")).join("") + g("pt", dr("M89 176H311V320H62", B[0], 7, "pt")) + [[89, 120], [200, 120], [311, 120], [311, 264], [200, 264], [89, 264]].map((q, i) => g("k" + i, tick(q[0]!, q[1]!, 24, G[1], 12))).join("") + g("me", ci(62, 320, 13, R[0])),
    play: (s) => (A(s, ".pt", DRAW, 1500, 60, 0, "linear"), A(s, ".me", [T(27, -144), T(249, -144, { offset: 0.42, easing: "linear" }), T(249, 0, { offset: 0.65 }), N].map((k) => ({ easing: "linear", ...k })), 1500, 60), [0, 1, 2, 3, 4, 5].forEach((i) => A(s, `.k${i} .dr`, DRAW, 240, 160 + i * 260)), 1800),
  },
  innovation: {
    svg: () => g("cr", at(178, 372, car(G[1], G[2]), 1.24)) + g("st", at(352, 372, rc(-30, -178, 60, 178, "#FFFAF2", 9) + rc(-20, -164, 40, 44, B[3], 4) + p("M4 -158L-12 -138H-1L-5 -124L12 -146H1z", "#FFFAF2") + rc(8, -178, 22, 178, "#EADCC8", 9))) + g("cb", ln("M330 252C292 250 312 330 276 322", K, 8).replace(K, M[2]) + rc(258, 312, 24, 18, M[3], 4)) + g("bt", at(168, 130, battery(1, G[0]), 1.4)) + g("bl", at(168, 130, p("M8 -26L-18 4H-3L-9 27L18 -7H3z", "#FFFAF2"))),
    play: (s) => (A(s, ".st", SHOW, 200, 60), A(s, ".cr", [T(-300, 0), N], 800, 60, 0, "ease-out"), A(s, ".cb", SHOW, 260, 800), A(s, ".bt", FROM(0, 40), 500, 950), A(s, ".bl", POP, 360, 1450), 1850),
  },
  innovative: {
    svg: () => { const spout = (c: string, c2: string) => p("M-60 -40H8C40 -40 50 -18 50 10H24C24 -6 20 -12 4 -12H-60z", c) + rc(-30, -62, 12, 24, c2) + rc(-50, -72, 52, 12, c2, 6) + rc(18, 8, 38, 12, c2, 3); return at(92, 146, spout(M[1], M[2])) + p("M112 166H146V262H112z", B[0], 'class="_w1"') + at(128, 372, bucket(1), 1.05) + at(284, 146, spout(B[1], G[1])) + g("w2", [0, 1, 2].map((i) => ln(`M${309 + i * 12} 172L${303 + i * 18} 300`, S[1], 4, 'stroke-dasharray="7 13"')).join("")) + at(320, 372, bucket(0.5, B[1], B[2]), 1.05) + g("hf", tx(320, 72, "½", TN, 60)); },
    play: (s) => (A(s, ".w1", RISE.map(O("50% 0%")), 300, 60), A(s, ".w2", SHOW, 300, 60), A(s, ".bw", [SC(1, 0.05), N], 1400, 200, 0, "linear"), A(s, ".hf", POP, 460, 1400), 1900),
  },
  invention: {
    svg: () => at(110, 372, man({ k: "a", top: W[2], top2: W[3], bare: true, legs: SKIN[0][0], legs2: SKIN[0][1], shoe: W[3], cut: "long", hair: 0, a: [66, 14], c: [58, 20], l: [24, 0], n: [-22, 8], lean: 14, chest: p("M-20 -4H20L24 40L12 30L4 44L-8 30L-24 42z", W[2]) }), 0.98) + g("sq", rc(180, 216, 156, 156, M[1], 8) + p("M286 216H336V372H296z", M[2])) + g("wh", at(262, 284, woodWheel(88)), [262, 284]),
    play: (s) => (A(s, ".sq", [{ opacity: 1 }, { opacity: 1, offset: 0.92 }, { opacity: 0 }], 850, 0), bend(s, ".at", 0, 100, 0), A(s, ".a", [T(-30, 0), T(-20, 0, { offset: 0.2 }), T(-28, 0, { offset: 0.35 }), T(-18, 0, { offset: 0.5 }), N], 1300, 60), A(s, ".wh", [{ opacity: 0, transform: "rotate(-200deg) scale(.6)" }, { opacity: 1, transform: "rotate(-150deg) scale(1)", offset: 0.25 }, { opacity: 1, transform: "none" }], 1200, 800), 2000),
  },
  inventor: {
    svg: () => at(82, 372, man({ k: "a", ...lab, cut: "curly", hair: 2, a: [62, 24], c: [-10, 16], head: 4 }), 0.98) + g("mc", rc(178, 224, 196, 148, B[1], 8) + rc(320, 224, 54, 148, B[2], 8) + rc(196, 356, 24, 16, K) + rc(332, 356, 24, 16, K) + rc(262, 188, 16, 38, M[2]) + ln("M346 224V160", M[2], 9)) + g("g1", at(232, 300, gear(34, "#FFFAF2", "#CDB8A0")), [232, 300]) + g("g2", at(298, 318, gear(24, R[0], R[1])), [298, 318]) + g("lv", ln("M196 226L172 176", M[1], 9) + ci(171, 172, 12, R[0]), [196, 226]) + at(270, 128, bulb(46)) + g("ry", at(270, 128, rays(66, 22, 7, TN, 7, 200, 520))),
    play: (s) => (A(s, ".lv", [RO(50), RO(50, { offset: 0.4 }), N], 800, 60, 0, IO), bend(s, ".aa", [90, 90, 62], 800, 60), A(s, ".g1", [RO(-300), N], 1400, 500, 0, "linear"), A(s, ".g2", [RO(420), N], 1400, 500, 0, "linear"), A(s, ".on", SHOW, 200, 1050), A(s, ".ry", POP, 360, 1100), 1950),
  },
  breakthrough: {
    svg: () => { const mos = el(0, 6, 7, 26, K) + ci(0, -24, 9, K) + ln("M0 -32V-50M-4 -8L-40 -28L-52 6M4 -8L40 -28L52 6M-4 4L-38 14L-46 46M4 4L38 14L46 46", K, 4) + el(-26, 2, 28, 9, S[0], 'transform="rotate(28)" opacity=".85"') + el(26, 2, 28, 9, S[0], 'transform="rotate(-28)" opacity=".85"'); return at(96, 372, man({ k: "a", ...lab, cut: "bun", hair: 0, a: [142, 10], c: [30, 90], head: -10 }), 1) + g("vl", at(184, 70, rc(-15, -34, 30, 70, S[0], 6) + rc(-15, -4, 30, 40, R[0], 6) + rc(-19, -44, 38, 14, M[1], 3))) + g("ry", at(184, 74, rays(56, 20, 9, TN, 7, 0, 360))) + at(300, 270, `<circle r="80" fill="#FFFAF2"/>` + g("mo", mos.replaceAll(S[0], S[1]))) + g("no", at(300, 270, `<circle r="80" fill="none" stroke="${R[0]}" stroke-width="14"/>` + ln("M-56 -56L56 56", R[0], 14))); },
    play: (s) => (A(s, ".mo", SHAKE(4), 700, 60), bend(s, ".aa", [40, 40, 142], 900, 100), A(s, ".vl", [T(-10, 110), T(-10, 110, { offset: 0.4 }), N], 900, 100, 0, IO), A(s, ".ry", POP, 420, 950), A(s, ".no", POP, 460, 1300), 1900),
  },
  technical: {
    svg: () => at(-5, 15, at(236, 218, plane("var(--pw,#FFFAF2)", B[1]), 1.42) + g("pn", p("M262 208H316V248H262z", K) + ln("M272 248C270 268 262 266 262 282M290 248C290 264 284 262 284 276", R[0], 5) + ci(262, 284, 5, M[1]) + ci(284, 278, 5, M[1])) + at(356, 380, man({ k: "a", top: "#D98055", top2: "#B9683F", legs: B[3], legs2: "#26405F", cut: "cap", hair: 1, a: [128, 6], c: [20, 80], head: -14, hold: at(0, 22, spanner(), 0.6) }), 0.6, -0.6) + g("wn", at(330, 88, p("M0 -46L50 40H-50z", R[0]) + rc(-5, -18, 10, 32, "#FFFAF2", 4) + ci(0, 26, 6, "#FFFAF2"))) + g("ck", at(58, 74, clock(44, 10, 30))), 0.94),
    play: (s) => (A(s, ".pn", SHOW, 300, 200), A(s, ".wn", POP, 380, 450), A(s, ".mh", [RO(-360), N], 1300, 500, 0, "linear"), A(s, ".hh", [RO(-30), N], 1300, 500, 0, "linear"), bend(s, ".ab", [30, -10, 26, -10, 20, 6], 1500, 300), 1900),
  },
  technological: {
    svg: () => g("t0", at(72, 372, p("M-52 0L-40 -58H40L52 0z", M[3]) + ci(0, -30, 24, "#FFFAF2") + ci(0, -30, 10, M[3]) + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => ci(17 * Math.cos((a * Math.PI) / 180), -30 + 17 * Math.sin((a * Math.PI) / 180), 3.4, M[3])).join("") + p("M-62 -70C-60 -100 60 -100 62 -70L46 -60C36 -74 -36 -74 -46 -60z", K).replaceAll(K, M[2]))) + g("t1", at(190, 372, rc(18, -196, 9, 60, M[3], 4) + rc(-32, -150, 64, 150, M[2], 8) + rc(-23, -138, 46, 34, G[0], 3) + [0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => rc(-22 + c * 16, -92 + r * 20, 12, 13, "#FFFAF2", 2)).join("")).join(""))) + g("t2", at(318, 236, phone(rc(-36, -62, 72, 124, B[1]) + [0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => rc(-30 + c * 22, -52 + r * 27, 16, 16, [R[0], "#FFFAF2", G[0], P[0], S[0]][(r * 3 + c) % 5]!, 4)).join("")).join(""), 84, 160, K), 1.68)) + g("a0", arrow(88, 214, 128, 176, TN, 9)) + g("a1", arrow(196, 142, 232, 104, TN, 9)),
    play: (s) => (A(s, ".t0", POP, 400, 60), A(s, ".a0", SHOW, 240, 420), A(s, ".t1", POP, 400, 600), A(s, ".a1", SHOW, 240, 960), A(s, ".t2", POP, 500, 1150), 1750),
  },
  genetic: {
    svg: () => at(200, 372, dna(344, 40, 1.5)) + g("e0", at(88, 104, eye(176, G[1]), 1)) + g("e2", at(316, 304, eye(132, G[1]), 1)),
    play: (s) => (A(s, ".rg", SHOW, 240, 60, 40), A(s, ".e0", POP, 420, 250), A(s, ".e2", POP, 460, 1300), 1850),
  },
  artificial: {
    svg: () => rc(20, 296, 366, 26, M[3], 13) + [44, 120, 200, 280, 360].map((x) => ci(x, 309, 9, M[1])).join("") + rc(70, 322, 12, 50, M[2]) + rc(318, 322, 12, 50, M[2]) + clip("M98 100H400V300H98z", g("fl", [180, 262, 344].map((x) => at(x, 296, flower(132, R[0]), 1)).join(""))) + g("mc", rc(14, 132, 116, 164, B[1], 8) + rc(96, 132, 34, 164, B[2], 8) + rc(98, 156, 32, 140, K) + ci(54, 178, 22, "#FFFAF2") + rc(32, 262, 44, 8, B[0], 3)) + g("gr", at(54, 178, gear(15, M[2], M[3])), [54, 178]) + g("sm", at(46, 132, rc(-12, -44, 24, 44, B[2]) + at(0, -44, smoke(66, M[2])))),
    play: (s) => (A(s, ".fl", [T(-246, 0), T(-164, 0, { offset: 0.3 }), T(-164, 0, { offset: 0.38 }), T(-82, 0, { offset: 0.63 }), T(-82, 0, { offset: 0.72 }), N], 1850, 60), A(s, ".gr", [RO(-540), N], 1850, 60, 0, "linear"), A(s, ".sm", [SC(1, 1), SC(1, 1.05), N].map(O("50% 100%")), 1000, 60), 1950),
  },
  digital: {
    svg: () => g("bk", at(96, 316, openBook(W[2]), 0.86)) + g("tb", at(290, 210, rc(-86, -124, 172, 248, K, 14).replaceAll(K, M[3]) + rc(-74, -110, 148, 214, "#FFFAF2") + words(6, 116, M[1]).replace(/^/, '<g transform="translate(0 6)">') + "</g>" + ci(0, 114, 5, M[1]))) + g("dg", [[120, 214, "0"], [146, 176, "1"], [92, 168, "1"], [176, 142, "0"], [128, 126, "1"], [52, 196, "1"]].map((q) => g("d", tx(q[0] as number, q[1] as number, q[2] as string, TN, 38))).join("")),
    play: (s) => (A(s, ".bk", SHOW, 220, 60), A(s, ".d", [T(-20, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 300, 120), A(s, ".tb", POP, 520, 900), 1800),
  },
  database: {
    svg: () => at(200, 366, store3(), 1.5) + [[74, 104, R[0], -14], [200, 88, G[1], 0], [326, 104, "#D98055", 14]].map((q, i) => g("k" + i, at(q[0] as number, q[1] as number, book(q[2] as string, "#0002", 100, 130), 0.6, 0.6, q[3] as number))).join(""),
    play: (s) => (A(s, ".ds", [T(0, -40, { opacity: 0 }), N], 340, 60, 150), [0, 1, 2].forEach((i) => A(s, ".k" + i, [T(0, 0, { opacity: 0 }), T(0, 0, { opacity: 1, offset: 0.2 }), { transform: `translate(${[126, 0, -126][i]}px,90px) scale(.4)`, opacity: 1, offset: 0.75 }, { transform: `translate(${[126, 0, -126][i]}px,110px) scale(.2)`, opacity: 0, offset: 0.8 }, T(0, -40, { opacity: 0, offset: 0.82 }), { transform: "none", opacity: 1 }].map(O("50% 100%")), 1300, 420 + i * 130)), 2000),
  },
  manual: {
    svg: () => at(37, 15, p("M66 372C66 326 334 326 334 372z", K).replaceAll(K, M[3]) + g("st", rc(190, 226, 20, 124, M[1]) + p("M150 352C160 306 240 306 250 352z", K) + p("M168 226C156 160 176 130 200 130S244 160 232 226z", M[3]) + ln("M184 158V196M200 158V196M216 158V196M184 177H216", "#FFFAF2", 5), [200, 352]) + g("hd", at(196, 120, hand(B[1]), 1.5) + "") + g("no", ln("M312 70V150M340 70V150M368 70V150M312 110H368", TN, 7)), 0.96),
    play: (s) => (A(s, ".st", [RO(0), RO(-14), RO(-14), RO(14), RO(14), N], 1800, 60), A(s, ".hd", [T(0, 0), T(-56, 4), T(-56, 4), T(56, 4), T(56, 4), N], 1800, 60), 1950),
  },
  mechanical: {
    svg: () => p("M0 40H400V104C330 124 250 116 200 108S60 96 0 104z", "#FFFAF2") + p("M0 80C60 72 150 88 200 90S330 100 400 82V104C330 124 250 116 200 108S60 96 0 104z", C[2]) + rc(180, 96, 26, 150, M[2]) + ln("M193 150L262 100", M[1], 14) + g("w0", at(193, 300, ci(0, 0, 72, K) + ci(0, 0, 40, M[1]) + ci(0, 0, 13, M[3]) + [0, 72, 144, 216, 288].map((a) => ci(27 * Math.cos((a * Math.PI) / 180), 27 * Math.sin((a * Math.PI) / 180), 5, M[3])).join("")), [193, 300]) + g("sp", at(290, 266, spanner(), 1.15, 1.15, -64)) + g("nt", at(84, 322, rc(-7, -34, 14, 36, M[1]) + p("M-18 -44H18V-28H-18z", M[2]), 1, 1, 24)) + g("ws", ln("M96 236L74 218M88 272L58 266M112 206L104 178", TN, 8)),
    play: (s) => (A(s, ".w0", [RO(-14), RO(12), RO(-10), RO(8), RO(-4), N], 1100, 60), A(s, ".ws", SHOW, 300, 250), A(s, ".nt", [T(70, -40, { opacity: 0 }), T(50, -70, { opacity: 1, offset: 0.3 }), N], 700, 400), A(s, ".sp", FROM(80, 0), 460, 1050), A(s, ".sp", [T(0, 0), T(0, -14), T(0, 6), N], 400, 1520), 1950),
  },
  manipulate: {
    svg: () => { const up = (y: number, h: string) => `<g transform="translate(200 ${y})">${h}</g>`; return g("hd", up(62, `<g transform="rotate(0)">${rc(-26, -64, 52, 26, K).replaceAll(K, B[3]) + rc(-30, -42, 60, 8, "#FFFAF2") + p("M-30 -34H30C40 -8 40 10 34 22L26 30L20 12L12 34L4 34L0 14L-8 34L-16 32L-20 12L-30 24C-40 10 -40 -8 -30 -34z", SKIN[0][0])}</g>` + rc(-108, 26, 216, 12, W[1], 5) + rc(-6, 14, 12, 46, W[2], 4))) + g("sr", ln("M98 98L118 214M302 98L282 214M190 100L196 160M170 98L178 316M230 98L222 316", M[0], 3)) + g("pp", at(200, 372, man({ f: true, k: "a", top: B[1], hair: 0, a: [-62, -58], c: [-62, -58], l: [14, 4], n: [14, 4], head: 6 }), 0.72)); },
    play: (s) => (A(s, ".hd", [RO(0), RO(-9), RO(9), RO(-9), RO(7), N].map(O("200px 40px")), 1900, 60), A(s, ".pp", [T(0, 0), T(-10, -10), T(10, 0), T(-10, -10), T(8, 0), N], 1900, 60), A(s, ".sr", [T(0, 0), T(-5, -5), T(5, 0), T(-5, -5), T(4, 0), N], 1900, 60), bend(s, ".aa", [-40, 20, -40, 20, -30], 1900, 60), bend(s, ".ac", [-40, 20, -40, 20, -30], 1900, 60), bend(s, ".al", [0, -24, 0, -20], 1900, 60), 2000),
  },
  radiation: {
    svg: () => g("su", at(84, 84, sun(48))) + at(272, 206, face({ hair: 1, top: R[0], mouth: "calm" }), 0.98) + g("sg", at(272, 196, shades(), 1.02)) + [0, 1, 2].map((i) => g("ry", ln(`M${[142, 122, 98][i]} ${[122, 144, 156][i]}L${[190, 184, 180][i]} ${[158, 192, 230][i]}`, "#E38C74", 9, 'stroke-dasharray="17 14"'))).join("") + g("bn", at(214, 190, glint(17)) + at(300, 188, glint(13))),
    play: (s) => (A(s, ".su", SHOW, 200, 60), A(s, ".sg", DROP(90), 480, 200), A(s, ".ry", WIPE("t"), 600, 650, 110), A(s, ".ry", [{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], 500, 1350), A(s, ".bn", POP, 360, 1200), 1900),
  },
  detect: {
    svg: () => p("M0 268H400V372H0z", W[0]) + p("M0 268H400V284H0z", "#E3B492") + [[40, 330], [120, 352], [210, 334], [360, 346]].map((q) => el(q[0]!, q[1]!, 11, 6, W[1])).join("") + g("cn", at(292, 330, coin(24))) + g("dt", at(120, 268, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [50, 14], c: [30, 40], l: [14, 0], n: [-14, 8], lean: 5, head: 12 }), 0.8) + ln("M176 138L286 252", M[1], 8) + el(292, 256, 36, 9, M[3]) + rc(166, 122, 22, 28, K, 4)) + g("wv", ln("M276 292C284 298 300 298 308 292M266 278", TN, 6) + ln("M334 226C348 238 352 252 348 264M354 208C376 228 380 250 372 268", TN, 7)),
    play: (s) => (A(s, ".dt", [T(-90, 0), T(-60, 0, { offset: 0.25 }), T(-75, 0, { offset: 0.4 }), T(-14, 0, { offset: 0.65 }), N], 1300, 60), A(s, ".cn", [{ opacity: 0.25 }, { opacity: 0.25, offset: 0.7 }, { opacity: 1 }], 1700, 60), A(s, ".wv", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 640, 1250), 1950),
  },
};
