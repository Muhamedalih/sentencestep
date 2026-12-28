/* Stage 20, part 4: between people */
import { A, at, B, bend, C, ci, clip, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, type Pic } from "../kit";
import { bird, briefcase, bubble, bust, chair, coin, cross, cup, drop, envelope, face, gift, hand, heart, house, openHand, star, table } from "../props";
import { bouquet, crown, donkeyHead, lapel, mask, oldMap, smoke, wall } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const suit = { top: B[3], top2: "#26405F", legs: B[3], legs2: "#26405F", shoe: K };
const red = (h: string) => h.replaceAll(SKIN[0][0], "#DE7F70").replaceAll(SKIN[0][1], "#C95B52");
const doctor = { top: "var(--pw,#FFFAF2)", top2: C[1], dress: "var(--pw,#FFFAF2)" };
const steth = ln("M-12 -100C-14 -70 14 -64 18 -92M6 -72V-50", M[3], 5) + ci(6, -46, 6, M[1]);

export const PICS: Record<string, Pic> = {
  acquaintance: {
    svg: () => p("M150 372L182 120H218L250 372z", M[3]) + ln("M200 140V366", C[0], 6, 'stroke-dasharray="26 22"') + at(70, 372, man({ k: "a", top: B[1], top2: B[2], hair: 1, a: [150, 14], c: [-14, 14], l: [18, 0], n: [-18, 10] }), 0.94) + at(330, 372, man({ k: "z", top: W[1], top2: W[2], hair: 2, a: [150, 14], c: [-14, 14], l: [18, 0], n: [-18, 10] }), 0.94, -0.94),
    play: (s) => (walk(s, "a", -60, 1000, 60, 4), walk(s, "z", 60, 1000, 60, 4), bend(s, ".ab", [14, 14, 36, 0, 36, 0, 14], 1100, 900), bend(s, ".zb", [14, 14, 36, 0, 36, 0, 14], 1100, 980), 2100),
  },
  sympathy: {
    svg: () => g("hs", at(282, 372, house(M[2], M[3], K).replaceAll(C[0], C[2]).replaceAll(C[1], M[1]), 0.92) + p("M330 372L306 318L340 330L362 290L390 372z", K) + p("M218 236L250 208L262 236L244 262z", K) + at(262, 196, smoke(130, M[2])) + at(330, 214, smoke(110, M[1]))) + at(100, 450, man({ k: "z", top: M[1], top2: M[2], hair: 1, l: [112, -134], n: [108, -128], a: [50, 70], c: [44, 76], head: 26, lean: 14 }), 0.88) + at(44, 372, man({ k: "a", top: R[0], top2: R[1], cut: "long", hair: 0, a: [56, 10], c: [44, 30], lean: 14, head: 16 }), 0.86) + g("ht", at(112, 96, heart(26))),
    play: (s) => (A(s, ".hs", SHOW, 240, 60), A(s, ".z", SHOW, 240, 60), walk(s, "a", -60, 800, 200, 3), bend(s, ".aa", [10, 10, 56], 700, 800), A(s, ".ht", POP, 440, 1400), 1950),
  },
  sympathetic: {
    svg: () => rc(24, 220, 16, 152, W[3], 5) + rc(362, 268, 14, 104, W[3], 5) + rc(36, 306, 330, 30, W[2]) + rc(38, 272, 326, 38, C[1], 8) + rc(48, 232, 88, 44, C[0], 16) + at(100, 230, bust({ top: S[0], hair: 2 }), 0.94, 0.94, -8) + p("M130 262C180 240 300 246 364 262V316H130z", B[1]) + p("M130 262C200 290 300 286 364 280V316H130z", B[2]) + at(270, 372, man({ k: "a", top: B[0], top2: B[1], dress: B[0], cut: "bun", hair: 0, a: [54, 18], c: [44, 30], lean: 16, head: 14, chest: at(1, -131, p("M-18 -16L-20 -38C-10 -44 12 -44 20 -36L20 -18z", "#FFFAF2") + rc(-2, -36, 6, 15, R[0]) + rc(-6, -31, 15, 6, R[0])) }), 0.96, -0.96) + g("ht", at(172, 122, heart(24))) + g("hd", el(166, 262, 17, 10, SKIN[0][1]) + el(178, 256, 15, 10, SKIN[0][0])),
    play: (s) => (walk(s, "a", 50, 700, 60, 3), bend(s, ".aa", [10, 10, 54], 700, 500), A(s, ".hd", SHOW, 300, 1050), A(s, ".ah", [N, RO(8), N, RO(8), N ], 1000, 950), A(s, ".ht", POP, 420, 1400), 1950),
  },
  compassion: {
    svg: () => at(292, 372, rc(-52, -92, 104, 14, W[1], 3) + ln("M-40 -78V0M40 -78V0", W[2], 9)) + at(290, 412, man({ k: "z", top: W[2], top2: W[3], legs: M[2], legs2: M[3], cut: "curly", hair: 2, l: [84, -30], n: [78, -84], a: [30, 40], c: [24, 46], head: 10, chest: rc(-14, -70, 18, 16, C[2], 1) + rc(4, -36, 15, 14, M[1], 1) }), 0.92, -0.92) + at(96, 404, man({ k: "a", ...doctor, dress: undefined, legs: B[2], legs2: B[3], cut: "short", hair: 1, l: [96, -96], n: [10, -100], a: [58, 20], c: [48, 30], lean: 14, head: 10, chest: steth }), 0.96) + g("bn", `<g transform="translate(192 304) rotate(12)">${rc(-15, -17, 30, 32, "#FFFAF2", 3)}${ln("M-15 -7L15 1M-15 5L15 13", C[2], 3)}</g>`) + g("ht", at(150, 84, heart(28))) + g("no", at(224, 96, coin(24)) + at(224, 96, ln("M-28 28L28 -28", R[0], 9))),
    play: (s) => (A(s, ".z", SHOW, 200, 60), A(s, ".a", FROM(-40, 0), 460, 60), bend(s, ".aa", [40, 66, 52, 66, 58], 1100, 350), A(s, ".bn", [{ transform: "scale(1,.1)", opacity: 0 }, { transform: "scale(1,.3)", opacity: 1, offset: 0.2 }, { transform: "none", opacity: 1 }].map(O("50% 50%")), 700, 500), A(s, ".ht", POP, 420, 1250), A(s, ".no", POP, 380, 1500), 1950),
  },
  intimate: {
    svg: () => g("lt", p("M200 118L356 372H44z", "#F3C9A8", 'opacity=".2"')) + g("lp", ln("M200 0V62", M[2], 5) + p("M156 112L176 62H224L244 112z", R[0]) + p("M204 62H224L244 112H214z", R[1])) + [[118, 1, 1, "long", R[0]], [284, 0, 1, "short", G[1]]].map((q, i) => g("y" + i, at(q[0] as number, 250, bust({ hair: q[1] as number, cut: q[3] as "long", top: q[4] as string }), 0.98))).join("") + el(200, 316, 150, 30, "#FFFAF2") + p("M50 316C50 346 350 346 350 316V332C350 366 50 366 50 332z", C[1]) + rc(190, 340, 20, 32, W[2]) + [[112, 312], [288, 312]].map((q) => el(q[0]!, q[1]!, 32, 9, C[1]) + el(q[0]!, q[1]! - 2, 18, 5, G[0])).join("") + rc(195, 262, 10, 48, R[1], 2) + el(200, 311, 17, 5, W[1]) + g("fm", p("M200 230C210 244 210 260 200 262C190 260 190 244 200 230z", "#D98055")) + g("ht", at(200, 176, heart(17))),
    play: (s) => (A(s, ".lp", FROM(0, -40), 420, 60), A(s, ".lt", SHOW, 500, 300), A(s, ".y0", [T(-44, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 350), A(s, ".y1", [T(44, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 350), A(s, ".fm", [SC(1), SC(0.8, 1.15), SC(1.1, 0.9), SC(0.9, 1.1), N].map(O("50% 100%")), 1900, 60), A(s, ".ht", POP, 420, 1250), 1950),
  },
  farewell: {
    svg: () => g("tn", rc(150, 96, 250, 236, B[1], 10) + rc(150, 236, 250, 26, C[0]) + rc(176, 122, 92, 92, S[0], 6) + rc(296, 122, 92, 92, S[0], 6) + clip("M176 122H268V214H176z", at(222, 206, bust({ top: R[0], cut: "long", hair: 0 }), 0.86)) + g("hw", at(172, 214, openHand(R[0]), 0.3, 0.3, 12)) + [196, 256, 356].map((x) => ci(x, 338, 24, M[3]) + ci(x, 338, 10, M[1])).join("")) + rc(0, 362, 400, 10, M[2]) + at(72, 362, man({ k: "a", top: G[1], top2: G[2], hair: 1, a: [152, 10], c: [-10, 14], head: -10 }), 0.96),
    play: (s) => (A(s, ".tn", [T(-60, 0), T(-60, 0), T(-46, 0), N], 1900, 60, 0, IO), bend(s, ".ab", [10, 40, -14, 40, -14, 40, 10], 1800, 100), A(s, ".hw", [RO(0), RO(24), RO(-14), RO(24), RO(-14), RO(20), N].map(O("50% 100%")), 1800, 160), 2050),
  },
  quarrel: {
    svg: () => at(200, 372, wall(46, 168)) + at(100, 372, red(man({ k: "a", top: B[1], top2: B[2], hair: 1, a: [88, 6], c: [20, 90], lean: 12, head: -4 })), 0.98) + at(300, 372, red(man({ k: "z", top: W[1], top2: W[2], hair: 2, a: [88, 6], c: [20, 90], lean: 12, head: -4 })), 0.98, -0.98) + g("z1", at(140, 66, p("M0 0L-14 -20H-54V-62H40V-20H12z", C[0]) + ln("M-40 -32L-28 -50L-16 -32L-4 -50L8 -32L20 -50L28 -38", R[0], 6))) + g("z2", at(262, 66, p("M0 0L14 -20H54V-62H-40V-20H-12z", C[0]) + ln("M40 -32L28 -50L16 -32L4 -50L-8 -32L-20 -50L-28 -38", B[2], 6))),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".z", SHOW, 200, 60), A(s, ".z1", POP, 340, 250), A(s, ".z2", POP, 340, 650), bend(s, ".aa", [20, 88, 70, 92, 72, 88], 1700, 150), bend(s, ".za", [20, 20, 88, 68, 92, 88], 1700, 250), A(s, ".z1", [N, SC(1.12), N, SC(1.12), N].map(O("50% 100%")), 900, 1000), A(s, ".z2", [N, SC(1.12), N, SC(1.12), N].map(O("50% 100%")), 900, 1100), 2050),
  },
  insult: {
    svg: () => at(92, 372, man({ k: "a", top: M[2], top2: M[3], hair: 1, a: [94, 0], c: [-20, 80], lean: 8, head: -4 }), 0.96) + g("bb", at(172, 118, bubble(104, 84, at(0, 8, donkeyHead(), 0.68)), 1)) + g("zz", at(322, 372, red(man({ k: "z", top: R[0], top2: R[1], hair: 0, a: [6, 30], c: [-14, 30], lean: -8, head: -12 })), 0.96, -0.96)),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".zz", SHOW, 200, 60), bend(s, ".aa", [10, 10, 94], 700, 200), A(s, ".bb", POP, 460, 650), A(s, ".z", [RO(8), RO(8, { offset: 0.5 }), RO(-3), N], 1600, 200), 1900),
  },
  tease: {
    svg: () => { const big = (x: number, d: number) => g("er" + (d > 0 ? 1 : 0), `<g transform="translate(${x} 176) scale(${d} 1)">${p("M0 -22C22 -58 62 -50 60 -10C58 26 20 40 0 22z", SKIN[0][0])}${p("M10 -12C24 -34 46 -30 44 -8C42 12 22 20 10 12z", SKIN[0][1])}</g>`); return `<g transform="translate(0 52)">` + big(256, 1) + big(144, -1) + at(200, 178, face({ mouth: "smile", hair: 1, top: G[1], eyes: "side" }), 0.78) + g("h1", at(84, 172, hand(B[1]), 0.52)) + g("h2", at(316, 172, hand(R[0]), 0.52, -0.52)) + g("ha", tx(84, 74, "Ha", TN, 44)) + g("ha", tx(316, 74, "ha", TN, 44)) + "</g>"; },
    play: (s) => (A(s, ".h1", FROM(-50, 0), 380, 60), A(s, ".h2", FROM(50, 0), 380, 60), A(s, ".er1", [SC(0.5), SC(0.5, 1, { offset: 0.3 }), SC(1.15, 1), SC(0.9, 1), SC(1.1, 1), N].map(O("0 50%")), 1300, 60), A(s, ".er0", [SC(0.5), SC(0.5, 1, { offset: 0.3 }), SC(1.15, 1), SC(0.9, 1), SC(1.1, 1), N].map(O("100% 50%")), 1300, 60), A(s, ".ha", POP, 340, 1100, 260), 1850),
  },
  mock: {
    svg: () => at(262, 372, man({ k: "z", top: B[1], top2: B[2], hair: 0, a: [60, 60], c: [-10, 14], head: 4 }), 0.96) + g("b1", at(304, 92, bubble(100, 56, ln("M-34 6C-26 -10 -18 -10 -12 6S4 22 10 6S26 -10 34 6", B[1], 6)), 1)) + at(96, 372, man({ k: "a", top: R[0], top2: R[1], hair: 1, a: [60, 60], c: [-10, 14], head: 4 }), 0.9) + g("b2", at(120, 112, bubble(100, 56, ln("M-36 10L-26 -14L-16 14L-6 -14L4 14L14 -14L24 14L34 -10", R[0], 6)), 1)) + g("nz", at(118, 128, ci(0, 0, 9, R[0]))),
    play: (s) => (A(s, ".z", SHOW, 200, 60), A(s, ".b1", POP, 380, 200), bend(s, ".za", [6, 60, 40, 60], 900, 100), bend(s, ".aa", [6, 6, 78, 30, 84, 34, 60], 1500, 500), A(s, ".b2", POP, 380, 950), A(s, ".b2", [N, SC(1.12), SC(0.94), SC(1.1), N].map(O("20% 100%")), 700, 1330), A(s, ".nz", POP, 300, 650), 2050),
  },
  humiliate: {
    svg: () => rc(130, 330, 140, 42, W[2], 3) + rc(130, 330, 140, 9, W[1], 3) + at(200, 332, man({ k: "z", child: true, top: M[1], top2: M[2], cut: "long", hair: 1, a: [6, 10], c: [-2, 10], head: 34, lean: 10 }), 0.94) + [[86, 96, B[1], 1, 24], [70, 196, G[1], 1, 0], [314, 96, R[0], -1, -24], [330, 196, W[1], -1, 0], [92, 286, P[1], 1, -20], [308, 286, B[2], -1, 20]].map((q, i) => g("h" + i, `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[4]}) scale(${0.62 * (q[3] as number)} .62)">${rc(-104, -17, 52, 34, q[2] as string, 3)}${rc(-54, -19, 9, 38, "#FFFAF2", 2)}${p("M-46 -15H-10C2 -15 6 -9 4 -5H48C58 -5 58 7 48 7H10C10 17 -2 21 -14 21H-46z", SKIN[([0, 1, 0, 0, 2, 0] as const)[i]!][0])}</g>`)).join(""),
    play: (s) => (A(s, ".z", SHOW, 200, 60), [0, 1, 2, 3, 4, 5].forEach((i) => A(s, ".h" + i, FROM(i === 0 || i === 1 || i === 4 ? -60 : 60, 0), 320, 200 + i * 150)), bend(s, ".zh", [0, 0, 34], 1300, 300), A(s, ".z", [SC(1.12), SC(1.12, 1.12, { offset: 0.3 }), N], 1500, 300), 1900),
  },
  embarrass: {
    svg: () => at(-36, 0, at(132, 372, man({ k: "a", top: P[1], dress: P[1], cut: "bun", hair: 0, a: [84, 14], c: [70, 20], lean: 12, head: 6 }), 0.98) + g("tis", at(214, 128, p("M-14 -12L14 -16L18 12L-10 16z", "#FFFAF2"))) + at(238, 372, red(man({ f: true, k: "z", child: true, top: B[1], hair: 1, a: [-10, 8], c: [-10, 8] })), 0.84) + [[320, 0, "short", G[1]], [370, 1, "long", R[0]]].map((q, i) => at(q[0] as number, 372, man({ k: "y" + i, child: true, top: q[3] as string, hair: q[1] as number, cut: q[2] as "long", a: [70, 20], c: [30, 90], head: -8 }), 0.7, -0.7)).join("") + g("ha", at(330, 116, bubble(96, 52, tx(0, 10, "Ha ha", K, 27), undefined, 1), 0.9))),
    play: (s) => (A(s, ".z", SHOW, 200, 60), A(s, ".a", FROM(-40, 0), 420, 60), [0, 1].forEach((i) => A(s, ".y" + i, FROM(30, 0), 380, 300 + i * 120)), A(s, ".tis", [T(0, 0), T(6, -8), T(-4, 6), T(6, -8), T(-4, 6), N], 1300, 400), A(s, ".zh", [RO(0), RO(8), RO(-4), RO(8), N], 1300, 400), A(s, ".ha", POP, 380, 1300), 1900),
  },
  embarrassment: {
    svg: () => { const f = () => face({ mouth: "firm", eyes: "side", brows: "sad", hair: 0, cut: "long", top: B[1] }); return at(200, 200, f(), 1) + g("rd", el(150, 236, 30, 20, R[0], 'opacity=".62"') + el(250, 236, 30, 20, R[0], 'opacity=".62"')) + g("sw", at(118, 120, drop(11, B[0])) + at(292, 108, drop(9, B[0]))); },
    play: (s) => (A(s, ".rd", [{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "scale(1.06)" }, { opacity: 1, transform: "none" }].map(O("50% 50%")), 1200, 200, 0, IO), A(s, ".sw", [T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 600, 1100), 1800),
  },
  deceive: {
    svg: () => at(-50, 0, at(186, 372, man({ f: true, k: "a", top: K, top2: "#1F222A", legs: "#26304A", hair: 1, a: [-24, 100], c: [-14, 10] }), 1.04) + g("tg", at(158, 216, rc(-36, -22, 72, 44, "#FFFAF2", 5, `stroke="${C[2]}" stroke-width="2"`) + rc(-36, -22, 72, 13, B[1], 4) + tx(0, 15, "Tom", K, 24))) + g("mk", at(300, 128, mask(), 1.3)) + g("rl", at(330, 316, rc(-46, -28, 92, 56, "#FFFAF2", 5, `stroke="${C[2]}" stroke-width="2"`) + rc(-46, -28, 92, 16, R[0], 4) + tx(0, 18, "Max", K, 28)))),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".tg", POP, 360, 300), A(s, ".mk", [T(-114, -48), T(-114, -48, { offset: 0.5 }), N], 1500, 60, 0, IO), A(s, ".rl", POP, 420, 1400), 1950),
  },
  mislead: {
    svg: () => p("M10 236H216L228 262L206 300L222 340L210 372H10z", M[1]) + p("M10 236H216L228 262H10z", G[1]) + at(56, 236, rc(-5, -150, 10, 150, W[2]) + p("M-40 -146H60L84 -122L60 -98H-40z", W[1]) + ln("M-22 -122H44M28 -138L46 -122L28 -106", C[0], 7)) + g("w", at(168, 236, man({ k: "a", top: R[0], top2: R[1], hair: 1, a: [44, 60], c: [40, 64], l: [30, 0], n: [-20, 6], head: 12 }), 0.6)) + g("mp", at(208, 152, oldMap(), 0.24)) + g("rk", at(300, 372, p("M-60 0L-44 -40L-20 -14L6 -56L26 -18L48 -34L66 0z", M[2]))) + g("ex", ln("M300 210V268M300 292V294", TN, 13)),
    play: (s) => (walk(s, "a", -90, 1200, 60, 5), A(s, ".mp", [T(-54, 0), N], 1200, 60, 0, "cubic-bezier(.3,.1,.5,1)"), A(s, ".ex", POP, 380, 1200), A(s, ".a", [RO(0), RO(4), RO(-6), RO(2), N], 600, 1350), 2000),
  },
  loyalty: {
    svg: () => g("cd", at(188, 176, rc(-164, -112, 328, 224, B[2], 14) + rc(-164, -112, 328, 52, B[3], 14) + at(-126, -68, cup(C[0], W[3]), 0.36) + rc(-86, -96, 120, 10, B[0], 4) + rc(-86, -78, 76, 8, B[0], 4) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ci(-114 + (i % 4) * 76, -14 + Math.floor(i / 4) * 72, 28, "#FFFAF2")).join(""))) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => g("s" + i, at(74 + (i % 4) * 76, 163 + Math.floor(i / 4) * 72, heart(17)))).join("") + g("gf", at(324, 372, gift(R[0], C[0]), 0.92)),
    play: (s) => (A(s, ".cd", FROM(0, 30), 340, 60), [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A(s, ".s" + i, [{ transform: "scale(1.9)", opacity: 0 }, { transform: "none", opacity: 1 }].map(O("50% 50%")), 180, 330 + i * 130)), A(s, ".gf", POP, 460, 1430), 1950),
  },
  gratitude: {
    svg: () => at(96, 372, man({ k: "a", top: R[0], top2: R[1], cut: "long", hair: 1, a: [58, 14], c: [34, 116], lean: 14, head: 14 }), 0.96) + g("en", at(196, 214, envelope(76), 1) + at(196, 178, heart(13))) + at(308, 372, man({ k: "z", ...doctor, hair: 2, a: [54, 20], c: [-10, 14], chest: steth }), 0.98, -0.98) + g("ht", at(196, 74, heart(22)) + at(240, 48, heart(14))),
    play: (s) => (A(s, ".z", SHOW, 200, 60), A(s, ".a", [RO(-14), RO(-14, { offset: 0.4 }), N], 1100, 60, 0, IO), bend(s, ".aa", [20, 20, 58], 1000, 60), A(s, ".en", [T(-40, 40, { opacity: 0 }), T(-40, 40, { opacity: 1, offset: 0.4 }), N], 1000, 60), bend(s, ".za", [6, 6, 54], 900, 550), A(s, ".ht", [T(-10, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 1250), 1900),
  },
  courtesy: {
    svg: () => at(232, 372, table(130, 112, W[1], W[2])) + g("ch", at(322, 372, chair(W[2], W[3]), 1)) + at(72, 372, man({ k: "z", top: R[0], dress: R[0], cut: "long", hair: 1, a: [10, 14], c: [-10, 14], l: [14, 0], n: [-14, 8] }), 0.94) + g("up", at(206, 372, man({ k: "a", ...suit, hair: 0, a: [44, 110], c: [-20, 14], lean: 12, head: 10, chest: lapel() }), 0.98, -0.98)) + g("cu", at(262, 260, cup(C[0], W[3]), 0.4)),
    play: (s) => (A(s, ".up", [T(66, 66), T(66, 66, { offset: 0.35 }), N], 1300, 60, 0, IO), A(s, ".al", [RO(-70), RO(-70, { offset: 0.35 }), N], 1300, 60, 0, IO), A(s, ".an", [RO(-70), RO(-70, { offset: 0.35 }), N], 1300, 60, 0, IO), A(s, ".am", [RO(74), RO(74, { offset: 0.35 }), N], 1300, 60, 0, IO), A(s, ".ao", [RO(74), RO(74, { offset: 0.35 }), N], 1300, 60, 0, IO), walk(s, "z", -80, 1200, 60, 5), A(s, ".a", [RO(-10), RO(-10, { offset: 0.6 }), N], 1700, 60, 0, IO), 1950),
  },
  compliment: {
    svg: () => at(306, 372, man({ f: true, k: "z", top: R[0], hair: 1, cut: "bun", dress: R[0], a: [-16, 90], c: [-16, 90], chest: p("M-22 -60H22L28 40H-28z", "#FFFAF2") }), 0.98) + g("bl", ci(294, 100, 7, P[0]) + ci(318, 100, 7, P[0])) + at(80, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, a: [40, 30], c: [66, 60], head: -4 }), 0.96) + g("bw", at(168, 238, p("M-44 -26H44C42 6 22 14 0 14S-42 6 -44 -26z", C[1]) + el(0, -26, 44, 9, R[1]) + el(0, -28, 32, 6, "#D98055"))) + g("bb", at(116, 108, bubble(128, 70, [-34, 0, 34].map((x) => at(x, 0, star(15, R[0]))).join("")), 1)),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".z", SHOW, 200, 60), A(s, ".bw", SHOW, 200, 60), bend(s, ".aa", [40, 70, 40], 700, 200), A(s, ".bb", POP, 460, 800), A(s, ".bl", SHOW, 420, 1250), A(s, ".zh", [RO(0), RO(8), N], 700, 1200), 1900),
  },
  cherish: {
    svg: () => g("lt", `<g transform="translate(200 206) rotate(-6)">${at(-10, 40, envelope(220).replaceAll(C[0], C[1]), 1)}</g><g transform="translate(200 190) rotate(5)">${envelope(220)}</g>`) + g("rb", rc(188, 108, 22, 164, R[0]) + rc(80, 176, 240, 20, R[0]) + p("M199 186C160 150 142 170 150 186C156 200 180 196 199 186C238 150 256 170 248 186C242 200 218 196 199 186z", R[1])) + g("h1", at(100, 300, hand(B[1]), 0.62, 0.62, -28)) + g("h2", at(300, 300, hand(B[1]), 0.62, -0.62, 28)) + g("ht", at(200, 64, heart(32))),
    play: (s) => (A(s, ".lt", FROM(0, -30), 420, 60), A(s, ".rb", SHOW, 300, 450), A(s, ".h1", FROM(-50, 30), 520, 650), A(s, ".h2", FROM(50, 30), 520, 650), A(s, ".ht", [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.2)", opacity: 1 }, { transform: "scale(.92)", opacity: 1 }, { transform: "scale(1.12)", opacity: 1 }, { transform: "none", opacity: 1 }].map(O("50% 50%")), 900, 1100), 2050),
  },
  devote: {
    svg: () => `<g transform="translate(0 32)">` + ci(200, 178, 150, M[3]) + ci(200, 178, 136, "#FFFAF2") + g("pi", p("M200 178V42A136 136 0 1 1 82 246z", R[0])) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<g transform="rotate(${i * 30} 200 178)">${rc(197, 48, 6, 15, K, 2)}</g>`).join("") + g("y0", at(196, 288, man({ f: true, k: "a", child: true, top: B[0], hair: 1, a: [-30, 10], c: [-30, 10] }), 0.42)) + g("y1", at(262, 270, man({ f: true, k: "z", child: true, top: "#FFFAF2", dress: "#FFFAF2", cut: "long", hair: 0, a: [-30, 10], c: [-30, 10] }), 0.4)) + g("wk", at(128, 172, briefcase(W[2], W[3]), 0.3)) + g("ht", at(268, 116, heart(20))) + "</g>",
    play: (s) => (A(s, ".pi", [{ clipPath: "polygon(50% 50%, 50% 0, 100% 0, 100% 40%, 50% 50%, 50% 50%, 50% 50%)" }, { clipPath: "polygon(50% 50%, 50% 0, 100% 0, 100% 40%, 100% 100%, 50% 100%, 50% 50%)" }, { clipPath: "polygon(50% 50%, 50% 0, 100% 0, 100% 40%, 100% 100%, 0 100%, 0 50%)" }], 1000, 60, 0, "linear"), A(s, ".y0", POP, 360, 900), A(s, ".y1", POP, 360, 1120), A(s, ".ht", POP, 380, 1400), 1850),
  },
  dignity: {
    svg: () => at(200, 372, man({ k: "a", top: M[1], top2: M[2], legs: W[2], legs2: W[3], cut: "short", hair: 2, bare: false, a: [-6, 8], c: [-10, 8], head: -10, lean: -3, chest: rc(-18, -74, 20, 18, B[1], 1) + rc(-2, -34, 17, 17, W[1], 1) + ln("M-20 -65L-16 -65M0 -26L4 -26", C[0], 2) }), 0.98) + g("lt", ln("M108 60L84 40M200 26V0M292 60L316 40M80 130L48 124M320 130L352 124", TN, 9)) + g("bw", at(306, 372, p("M-34 -26H34C32 0 16 4 0 4S-32 0 -34 -26z", W[1]) + el(0, -26, 34, 7, W[3]))),
    play: (s) => (A(s, ".bw", SHOW, 200, 60), bend(s, ".ah", [30, 30, -14, -10], 1300, 60), A(s, ".a", [RO(12), RO(12, { offset: 0.35 }), RO(-3), N], 1300, 60, 0, IO), A(s, ".lt", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1.04)" }, { opacity: 1, transform: "none" }].map(O("50% 50%")), 520, 1200), 1800),
  },
  revenge: {
    svg: () => rc(30, 30, 340, 190, W[2], 5) + rc(42, 42, 316, 166, W[1], 2) + [[98, 0], [200, 2], [302, 1]].map((q) => at(q[0]!, 124, rc(-40, -64, 80, 118, "#FFFAF2", 2) + rc(-33, -57, 66, 82, S[0]) + clip("M-33 -57H33V25H-33z", at(0, 6, bust({ top: "#3A3F4B", hair: q[1]!, skin: 0 }), 0.62)))).join("") + g("x0", at(98, 108, cross(0, 0, 32, R[0], 14))) + g("x1", at(200, 108, cross(0, 0, 32, R[0], 14))) + at(244, 372, man({ k: "a", top: M[2], top2: M[3], hair: 1, a: [140, 6], c: [10, 40], head: -14, hold: rc(-5, 0, 10, 34, R[0], 2) }), 0.76) + g("ri", `<circle cx="302" cy="108" r="40" fill="none" stroke="${R[0]}" stroke-width="7"/>`),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".x0", POP, 320, 250), A(s, ".x1", POP, 320, 700), bend(s, ".aa", [170, 176, 150, 156, 134, 140], 1500, 200), A(s, ".ri", POP, 420, 1250), 1850),
  },
  mercy: {
    svg: () => g("kg", at(286, 372, rc(-62, -26, 150, 26, R[1], 2)) + at(300, 346, man({ k: "z", top: R[0], top2: R[1], dress: R[0], hair: 2, a: [74, 10], c: [-10, 20], head: 12 }), 0.94, -0.94) + at(296, 74, crown(W[0], W[1]), 0.5)) + at(110, 408, man({ k: "a", top: "#D98055", top2: "#B9683F", legs: "#D98055", legs2: "#B9683F", hair: 1, l: [20, -104], n: [12, -100], a: [64, 50], c: [58, 56], head: -18, lean: 6 }), 0.94) + g("dv", at(176, 72, bird("#FFFDF8", C[1]), 0.74, -0.74)),
    play: (s) => (A(s, ".kg", SHOW, 240, 60), A(s, ".a", [T(0, -20), N], 500, 60), bend(s, ".aa", [20, 20, 64], 700, 200), bend(s, ".ac", [14, 14, 58], 700, 200), bend(s, ".za", [150, 150, 74], 1100, 500), A(s, ".dv", FROM(60, -40), 560, 1350), 1950),
  },
  apology: {
    svg: () => at(104, 372, man({ k: "a", top: B[1], top2: B[2], hair: 1, a: [62, 16], c: [50, 30], lean: 14, head: 24 }), 0.98) + g("bq", at(196, 196, bouquet(), 1.1, 1.1, 16)) + at(312, 372, man({ k: "z", top: P[1], dress: P[1], cut: "long", hair: 0, a: [30, 100], c: [24, 106], head: -6 }), 0.96) + g("hb", at(214, 74, heart(30))) + g("pl", at(214, 74, `<g transform="rotate(-34)">${rc(-26, -9, 52, 18, SKIN[0][0], 8) + rc(-8, -9, 16, 18, SKIN[0][1])}</g>`)),
    play: (s) => (A(s, ".z", SHOW, 200, 60), walk(s, "a", -60, 700, 60, 3), A(s, ".bq", [T(-60, 0), N], 700, 60, 0, "cubic-bezier(.3,.1,.5,1)"), bend(s, ".ah", [0, 0, 24], 700, 600), A(s, ".hb", POP, 380, 1000), A(s, ".pl", POP, 340, 1400), 1850),
  },
};
