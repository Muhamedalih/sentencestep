/* Stage 26, part 1: what people are like */
import { A, at, B, bend, C, ci, clip, DROP, G, g, HAIR, K, ln, M, man, N, P, p, POP, R, rc, RO, S, SC, SHOW, SKIN, T, TN, W, type Pic } from "../kit";
import { bird, book, box, bubble, bus, bust, butterfly, car, cash, cross, face, flake, flower, gem, gift, heart, leaf, lens, newspaper, note, openBook, phone, profile, shoe, star, suitcase, sun, table, thumb, tick } from "../props";
import { bike, croc, crown, fist, gradCap, mask, quill, seated, snarl, steel, topHat, tub, warn, wheelchair } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const text = (x: number, y: number, n: number, w: number, c: string = M[0], gap = 18) => Array.from({ length: n }, (_, i) => ln(`M${x} ${y + i * gap}H${x + (i === n - 1 ? w * 0.6 : w)}`, c, 6)).join("");
const suit = { top: "#45434F", top2: "#33313C", legs: "#45434F", legs2: "#33313C" } as const;
const shop = (c: string) => rc(-46, -92, 92, 92, C[0], 3) + rc(18, -92, 28, 92, C[1]) + rc(-52, -98, 104, 24, c, 4) + [0, 1, 2, 3, 4].map((i) => p(`M${-52 + i * 20.8} -74H${-31.2 + i * 20.8}V-62A10.4 10.4 0 0 1 ${-52 + i * 20.8} -62z`, i % 2 ? "#FFFDF8" : c)).join("") + rc(-36, -46, 36, 30, S[0], 2) + rc(8, -46, 24, 46, W[2], 2);
const bottle = p("M-11 -10C-11 -22 -5 -24 -5 -34V-46H5V-34C5 -24 11 -22 11 -10V34C11 40 -11 40 -11 34z", G[1]) + rc(-7, -52, 14, 8, M[1], 2) + rc(-11, 0, 22, 18, C[0]);

export const PICS: Record<string, Pic> = {
  candid: {
    svg: () => at(330, 372, man({ k: "b", top: G[1], dress: G[1], cut: "bun", hair: 1, a: [52, 40], c: [30, 50] }), 0.84, -0.84) + g("pl", at(258, 226, rc(-26, -34, 52, 68, "#FFFDF8", 3) + text(-16, -18, 3, 32, M[0], 14))) + at(96, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, a: [-20, 96], c: [70, 20] }), 0.9) + g("mk", at(46, 240, `<g transform="rotate(-24)">${mask("#FFFDF8")}</g>`, 0.6)) + g("bu", at(136, 108, bubble(150, 84, rc(-46, -26, 34, 48, C[0], 3) + ln("M-38 -14H-20M-38 -2H-20M-38 10H-26", M[1], 4) + cross(28, 0, 20, R[0], 11), "#FFFAF2"))),
    play: (s) => (A(s, ".mk", [{ transform: "translate(66px,-114px) rotate(24deg)" }, { transform: "translate(66px,-114px) rotate(24deg)" }, N ], 900, 60), bend(s, ".aa", [120, 120, 40], 900, 60), A(s, ".bu", POP, 480, 900), 1500),
  },
  conscientious: {
    svg: () => rc(22, 40, 176, 300, W[1], 8) + rc(36, 62, 148, 264, "#FFFDF8", 4) + rc(76, 28, 68, 26, M[1], 6) + [0, 1, 2, 3].map((i) => rc(48, 82 + i * 62, 30, 30, C[1], 4) + ln(`M90 ${98 + i * 62}H118`, M[0], 6) + g("a" + i, tick(140, 98 + i * 62, 12, G[0], 7)) + g("b" + i, tick(160, 98 + i * 62, 12, G[1], 7))).join("") + at(306, 372, man({ k: "a", top: R[0], dress: R[0], cut: "bun", hair: 0, head: 8, a: [78, 26], c: [40, 60] }), 0.96, -0.96) + g("le", at(204, 122, lens(26), 1, -1)),
    play: (s) => ([0, 1, 2, 3].forEach((i) => (A(s, ".a" + i, POP, 220, 60 + i * 170), A(s, ".b" + i, POP, 220, 900 + i * 170))), A(s, ".le", [T(0, 0), T(0, 140), T(0, 0), T(0, 140), N], 1650, 60), bend(s, ".aa", [78, 46, 78, 46], 1650, 60), 1850),
  },
  timid: {
    svg: () => g("ch", at(134, 372, man({ f: true, k: "b", child: true, top: B[0], top2: B[1], hair: 0, a: [36, -70], c: [-10, 0] }), 0.62)) + at(210, 372, man({ f: true, k: "a", top: R[0], dress: R[0], cut: "long", hair: 1, a: [12, 0], c: [-26, 30] }), 1.06),
    play: (s) => (A(s, ".ch", [T(70, 0), T(70, 0), T(-14, 0), T(-14, 0), T(66, 0), T(66, 0), N], 1900, 60), 1980),
  },
  wary: {
    svg: () => at(31, 19, at(94, 372, man({ k: "a", top: G[1], top2: G[2], hair: 0, lean: -10, a: [92, -70], c: [60, 40], l: [10, -4], n: [-16, -6] }), 0.94) + clip("M0 -10H400V400H0z", g("ho", ln("M306 -10V96", M[1], 5) + `<path d="M306 92V206C306 250 246 250 246 210" fill="none" stroke="${M[1]}" stroke-width="11" stroke-linecap="round"/>` + p("M236 222L246 196L258 222z", M[1]) + at(262, 262, `<g transform="rotate(-14)">${note(104)}</g>`))) + g("wa", at(212, 84, warn(34))), 0.95),
    play: (s) => (A(s, ".ho", [T(0, -240), T(0, 14), T(0, -8), N], 900, 60), A(s, ".a", [RO(10), RO(10), RO(-3), N], 1200, 200), bend(s, ".aa", [20, 20, 100, 88], 1200, 200), A(s, ".wa", POP, 420, 1150), 1650),
  },
  naive: {
    svg: () => at(-5, 19, at(96, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, a: [72, 14], c: [30, 40] }), 0.86) + g("mo", at(180, 214, cash(2, 66), 1)) + at(318, 372, man({ k: "b", ...suit, hair: 1, a: [66, 20], c: [-60, 60] }), 0.92, -0.92) + g("no", p("M304 130L236 136L304 144z", SKIN[0]![0])) + g("bu", at(290, 88, bubble(170, 78, at(-30, 14, gem(24)) + at(34, 26, car(R[0], R[1]), 0.26), "#FFFAF2", -1))), 0.95),
    play: (s) => (A(s, ".bu", POP, 460, 60), A(s, ".no", [SC(0.1, 1), SC(0.1, 1), SC(1.06, 1), N].map(O("100% 50%")), 1100, 500), A(s, ".mo", [T(-40, 6), T(-40, 6), T(28, 0), N], 1200, 600), 1850),
  },
  cynical: {
    svg: () => at(84, 372, man({ k: "a", top: M[2], top2: M[3], hair: 2, lean: -5, a: [30, 104], c: [26, 100] }), 0.86) + g("he", at(312, 372, man({ k: "b", top: G[1], top2: G[2], hair: 0, a: [66, 14], c: [50, 34] }), 0.86, -0.86) + at(226, 244, gift(P[0], P[1], R[0]), 0.4)) + g("th", p("M110 24C78 16 70 66 100 74C118 94 164 92 178 78C214 84 226 40 194 30C178 0 126 -2 110 24z", "#FFFAF2") + ci(108, 100, 7, "#FFFAF2") + at(122, 44, mask(C[1]), 0.62) + at(176, 74, cash(3, 50), 0.9)),
    play: (s) => (A(s, ".he", [T(70, 0, { opacity: 0 }), { opacity: 1 }], 560, 60), A(s, ".ah", [N, RO(-6), RO(5), RO(-6), RO(5), N], 1100, 600), A(s, ".th", [{ transform: "scale(0)" }, { transform: "scale(1.06)" }, N].map(O("10% 100%")), 480, 800), 1750),
  },
  ruthless: {
    svg: () => at(10, 22, g("s0", at(82, 366, `<g transform="rotate(-8)">${shop(G[1])}</g>`) + ln("M54 266L74 296L62 322", K, 5)) + g("s1", at(322, 366, `<g transform="rotate(8)">${shop(B[1])}</g>`) + ln("M348 266L328 296L340 322", K, 5)) + rc(130, 354, 140, 18, C[2], 3) + rc(134, 344, 60, 12, W[1], 3) + rc(200, 342, 64, 13, C[0], 3) + clip("M0 -16H400V400H0z", g("sh", p("M150 -20H242V216H150z", "#45434F") + p("M206 -20H242V216H206z", "#33313C") + p("M146 214H246V262C274 270 304 280 312 302C318 322 314 330 300 330H146z", W[3]) + rc(140, 326, 178, 16, K, 6) + ln("M240 272L262 262M252 284L276 274", W[1], 5))), 0.94),
    play: (s) => (A(s, ".sh", [T(0, -170), T(0, -190, { offset: 0.3 }), T(0, 0, { offset: 0.55 }), T(0, -10), N], 1300, 60, 0, "ease-in"), A(s, ".s0", [RO(8), RO(8, { offset: 0.5 }), RO(-4), N].map(O("50% 100%")), 1500, 60), A(s, ".s1", [RO(-8), RO(-8, { offset: 0.5 }), RO(4), N].map(O("50% 100%")), 1500, 60), 1700),
  },
  vicious: {
    svg: () => g("hd", at(212, 196, snarl() + ln("M-98 66L-19 72", R[0], 13) + ci(-58, 84, 7, M[0]), 1.62)) + g("cn", [0, 1, 2].map((i) => `<ellipse cx="${34 - i * 4}" cy="${300 + i * 26}" rx="17" ry="10" fill="none" stroke="${M[1]}" stroke-width="7" transform="rotate(64 ${34 - i * 4} ${300 + i * 26})"/>`).join("")) + g("gr", ln("M362 96L384 78M372 126H396M352 72L362 48", TN, 9)),
    play: (s) => (A(s, ".hd", [T(-26, 10), T(14, -6), T(-10, 4), T(12, -6), T(-6, 2), N], 1500, 60), A(s, ".jw", [RO(-16), RO(10), RO(-14), RO(8), RO(-10), N].map(O("10% 30%")), 1500, 60), A(s, ".gr", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], 1500, 200), 1800),
  },
  smug: {
    svg: () => g("fa", at(200, 210, face({ hair: 1, cut: "short", top: "#45434F", mouth: "firm", eyes: "open" }), 0.98) + p("M158 262H246V282H158z", SKIN[0]![0]) + `<path d="M172 274C196 280 224 276 240 256" fill="none" stroke="#7E3236" stroke-width="7" stroke-linecap="round"/>` + ln("M246 248C250 254 250 260 246 266", SKIN[0]![1], 5) + p("M142 190H194V206H142zM206 190H258V206H206z", SKIN[0]![0]) + ln("M146 206H190M210 206H254", K, 5) + p("M152 208C158 222 182 222 188 208zM212 208C218 222 242 222 248 208z", "#FFFDF8") + ci(174, 212, 5, W[3]) + ci(236, 212, 5, W[3])) + g("br", ln("M206 160C218 144 238 144 252 158", HAIR[1]!, 8)) + g("cr", at(200, 104, crown(), 0.86)),
    play: (s) => (A(s, ".fa", [N, RO(-4), RO(-4), RO(2), N].map(O("50% 100%")), 1500, 200), A(s, ".cr", [T(0, -80, { opacity: 0 }), { transform: "translate(4px,0) rotate(6deg)", opacity: 1 }, { transform: "translate(-10px,-2px) rotate(-7deg)" }, { transform: "translate(-10px,-2px) rotate(-7deg)" }, N], 1500, 60), A(s, ".br", [T(0, 12), T(0, 12), T(0, -4), N], 900, 800), 1780),
  },
  unwavering: {
    svg: () => at(140, 372, wheelchair({ top: B[0], top2: B[1], hair: 0 }), 1.14) + at(66, 372, man({ k: "b", top: R[0], dress: R[0], cut: "bun", hair: 1, a: [44, 50], c: [36, 50] }), 0.94) + [flower(74, P[0]), sun(24), leaf("#D98055", "#B9683F"), flake(30, S[1])].map((q, i) => g("s" + i, at(286 + (i % 2) * 70, [150, 116, 300, 262][i]!, q))).join("") + g("hh", at(150, 74, heart(24, R[0]))),
    play: (s) => ([0, 1, 2, 3].forEach((i) => A(s, ".s" + i, [{ transform: "translate(30px,0)", opacity: 0 }, { opacity: 1 }], 380, 60 + i * 340)), A(s, ".hh", [SC(1), SC(1.2), SC(1), SC(1.2), SC(1), SC(1.2), N].map(O("50% 50%")), 1800, 60), 1880),
  },
  tactful: {
    svg: () => at(82, 372, man({ k: "a", top: G[1], dress: G[1], cut: "bun", hair: 0, head: 10, a: [66, 20], c: [50, 40] }), 0.9) + at(330, 372, man({ k: "b", top: W[1], dress: W[1], cut: "long", hair: 1, a: [40, 40], c: [20, 30] }), 0.9, -0.9) + g("cu", p("M136 210C160 200 236 200 262 210C254 224 254 240 262 254C236 262 160 262 136 254C144 240 144 224 136 210z", P[0]) + ln("M142 214C168 222 228 222 256 214", P[1], 5)) + g("st", p("M168 206L172 172L196 160L222 168L232 206z", M[2]) + p("M204 164L222 168L232 206H212z", M[3]) + ln("M178 176L190 172", M[1], 5)),
    play: (s) => (A(s, ".cu", [T(-20, 0), N], 500, 60), A(s, ".st", [T(0, -120), T(0, -120, { offset: 0.15 }), T(0, 0, { offset: 0.7 }), T(0, -4), N], 1100, 200), A(s, ".cu", [N, SC(1.03, 0.86), SC(0.99, 1.04), N].map(O("50% 100%")), 600, 960), 1650),
  },
  spontaneous: {
    svg: () => g("ca", at(214, 350, car(R[0], R[1]), 1.4) + at(186, 236, suitcase(W[1], W[2]), 0.62) + at(256, 236, suitcase(B[1], B[2]), 0.46)) + g("wi", ln("M8 300H44M0 326H36M14 352H40", S[1], 8)) + at(92, 92, ci(0, 0, 62, M[2]) + ci(0, 0, 51, "#FFFAF2")) + g("sc", at(92, 92, ci(0, 0, 46, R[0], 'opacity=".28"'))) + g("mn", ln("M92 92V52", K, 7), [92, 92]) + g("hr", ln("M92 92L116 104", K, 9), [92, 92]),
    play: (s) => (A(s, ".mn", [RO(-360), N], 900, 60, 0, "ease-in-out"), A(s, ".hr", [RO(-30), N], 900, 60, 0, "ease-in-out"), A(s, ".sc", SHOW, 500, 60), A(s, ".ca", [T(-30, 0), T(-36, 0), T(-36, 0, { offset: 0.5 }), T(8, 0), N], 1700, 100), A(s, ".wi", [T(20, 0, { opacity: 0 }), { opacity: 1 }], 400, 1250), 1850),
  },
  eccentric: {
    svg: () => g("cr", at(236, 372, tub(at(12, -94, croc(), 0.94)), 1.16)) + g("me", at(66, 372, man({ k: "a", top: "#8E5C78", top2: "#6F465D", hair: 2, a: [80, 10], c: [50, 20] }), 0.86) + at(70, 74, topHat(), -0.5, 0.5)) + g("br", at(148, 224, rc(-22, -8, 44, 13, W[1], 5) + ln("M-16 8V16M-6 8V16M4 8V16M14 8V16", W[0], 4))) + g("bu", [[180, 238, 12], [214, 206, 9], [330, 226, 11], [300, 196, 7], [250, 216, 8]].map((q) => ci(q[0]!, q[1]!, q[2]!, S[0])).join("")),
    play: (s) => (A(s, ".br", [T(0, 0), T(34, 0), T(-4, 0), T(34, 0), T(-4, 0), N], 1700, 60), bend(s, ".aa", [70, 84, 70, 84, 70], 1700, 60), A(s, ".bu", [T(0, 12, { opacity: 0 }), T(0, -8, { opacity: 1 }), T(6, 4), T(-4, -6), N], 1700, 100), 1880),
  },
  versatile: {
    svg: () => [[106, 130, R[0], 0], [294, 130, "#FFFDF8", 1], [106, 316, "#5C6E5A", 2], [294, 316, K, 3]].map((q, i) => g("p" + i, at(q[0] as number, q[1] as number, bust({ top: q[2] as string, hair: 0, cut: i === 2 ? "bun" : "long" }), 1) + at(q[0] as number, (q[1] as number) - 78, [at(0, -2, crown(), 0.5), at(0, 70, ln("M-22 -22C-22 14 -2 14 0 26M22 -22C22 14 2 14 0 26", M[2], 5) + ci(0, 34, 9, M[1])), at(0, 18, steel(), 0.96), at(0, 8, gradCap(), 0.64)][i]!))).join("") + g("ma", at(200, 196, mask("#FFFDF8"), 0.72)),
    play: (s) => ([0, 1, 2, 3].forEach((i) => A(s, ".p" + i, [{ transform: "scaleX(0)" }, { transform: "scaleX(1.05)" }, N].map(O("50% 50%")), 380, 200 + i * 360)), A(s, ".ma", [N, RO(-14), RO(14), RO(-10), N], 1700, 60), 1800),
  },
  resilient: {
    svg: () => at(84, 330, `<g transform="rotate(-64)">${bike(R[0])}</g>`, 0.62) + g("me", at(250, 372, man({ f: true, k: "a", top: G[1], top2: G[2], legs: B[2], legs2: B[3], hair: 0, a: [-100, -86], c: [-100, -86], child: true }), 1.1)) + g("pt", at(268, 300, `<g transform="rotate(-30)">${rc(-15, -6, 30, 12, C[0], 5)}${rc(-5, -6, 10, 12, P[0])}</g>`)) + g("st", at(136, 120, star(13, TN)) + at(364, 96, star(16, TN))),
    play: (s) => (A(s, ".me", [{ transform: "translate(-196px,-10px) rotate(84deg)" }, { transform: "translate(-196px,-10px) rotate(84deg)" }, { transform: "rotate(-5deg)" }, N].map(O("50% 100%")), 1300, 60), A(s, ".pt", [{ opacity: 0 }, { opacity: 0, offset: 0.98 }, { opacity: 1 }], 1000, 60), bend(s, ".aa", [20, 20, 20, 100], 1500, 60), bend(s, ".ac", [-20, -20, -20, -100], 1500, 60), bend(s, ".ab", [10, 10, 10, 86], 1500, 60), bend(s, ".ad", [-10, -10, -10, -86], 1500, 60), A(s, ".st", POP, 380, 1450), 1880),
  },
  relentless: {
    svg: () => g("su", at(200, 156, sun(74, R[0]))) + g("wk", [0, 1, 2, 3, 4, 5].map((i) => at(48 + i * 61, 372, rc(-26, -62, 52, 62, "#FFFDF8", 5) + rc(-26, -62, 52, 16, R[0], 4) + at(0, -22, sun(9)))).join("")),
    play: (s) => (A(s, ".su", [{ transform: "rotate(0) scale(1)" }, { transform: "rotate(20deg) scale(1.06)" }, { transform: "rotate(40deg) scale(.97)" }, { transform: "rotate(66deg) scale(1.06)" }, { transform: "rotate(90deg) scale(1)" }].map(O("50% 50%")), 1850, 60, 0, "linear"), 1900),
  },
  impulsive: {
    svg: () => at(6, -16, at(112, 238, phone("", 150, 268)) + rc(56, 130, 112, 92, C[1], 6) + at(112, 214, shoe(B[1], B[2]), 0.62) + g("bt", rc(56, 262, 112, 48, R[0], 12) + ln("M88 274H98L106 294H130L136 280H104", "#FFFAF2", 5) + ci(110, 302, 4, "#FFFAF2") + ci(127, 302, 4, "#FFFAF2")) + g("ha", at(148, 338, `<g transform="rotate(-30)">${p("M-10 -54C-10 -66 10 -66 10 -54V-18C22 -22 34 -16 36 -4V22C36 40 26 48 8 48H-6C-20 48 -28 38 -34 22L-42 4C-44 -6 -32 -10 -26 -2L-10 14z", SKIN[0]![0])}</g>`, 1.1)) + [[286, 372, W[0], W[1], 120, 78], [282, 292, B[1], B[2], 92, 62], [298, 228, R[0], R[1], 78, 54], [286, 172, G[1], G[2], 60, 46], [292, 124, W[0], W[1], 44, 34]].map((q, i) => g("x" + i, at(q[0] as number, q[1] as number, box(q[2] as string, q[3] as string, q[4] as number, q[5] as number)))).join("")),
    play: (s) => (A(s, ".ha", [T(16, 20), T(-4, -14), T(6, 4), T(-4, -14), T(6, 4), T(-4, -14), T(6, 4), N], 1700, 60), A(s, ".bt", [N, SC(0.92), N, SC(0.92), N, SC(0.92), N].map(O("50% 50%")), 1500, 160), [0, 1, 2, 3, 4].forEach((i) => A(s, ".x" + i, DROP(140), 360, 260 + i * 290)), 1880),
  },
  apprehensive: {
    svg: () => p("M150 132L262 60L374 132z", C[1]) + rc(158, 132, 208, 20, C[2]) + rc(166, 152, 192, 200, C[0]) + [178, 212, 292, 326].map((x) => rc(x, 152, 20, 200, C[1])).join("") + rc(238, 236, 48, 116, W[3]) + rc(150, 352, 224, 20, C[2]) + at(262, 112, gradCap(), 0.5) + g("me", at(76, 372, man({ k: "a", top: R[0], dress: R[0], cut: "long", hair: 1, a: [44, 124], c: [30, 60], lean: -4 }), 0.72)) + g("bf", [[118, 262, 0.2], [134, 226, 0.15], [112, 206, 0.12]].map((q) => at(q[0]!, q[1]!, butterfly(TN, TN), q[2]!)).join("")),
    play: (s) => (A(s, ".me", [T(-20, 0), N, T(-10, 0), T(-3, 0), T(-8, 0), N], 1700, 60), A(s, ".bf", [T(-30, 6, { opacity: 0 }), T(4, -6, { opacity: 1 }), T(-6, 6), T(6, -6), T(-3, 4), N], 1700, 200), 1950),
  },
  indifferent: {
    svg: () => at(21, 7, at(92, 372, seated({ k: "a", top: M[2], top2: M[3], hair: 1, lean: -8, a: [50, 60], c: [46, 64] }, W[1], W[2]), 1.02, -1.02) + g("np", at(36, 210, newspaper(), 0.38)) + g("hu", at(176, 354, man({ k: "b", top: R[0], top2: R[1], hair: 0, a: [120, 40], c: [30, 80], l: [16, -30], n: [-4, -10] }), 0.68, 0.68, 80)) + g("sp", ln("M302 262L292 240M328 256V232M354 262L364 240", TN, 9)), 0.95),
    play: (s) => (bend(s, ".ba", [140, 100, 140, 100, 130], 1700, 60), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], 1700, 60), A(s, ".np", [N, N, T(0, -3), N], 1200, 400), 1850),
  },
  prolific: {
    svg: () => at(120, 372, table(200, 110, W[1], W[2])) + g("wr", at(64, 372, seated({ k: "a", top: R[0], top2: R[1], cut: "bun", hair: 2, lean: 10, a: [56, 26], c: [50, 30] }, W[1], W[2]), 0.92)) + rc(126, 254, 66, 8, "#FFFDF8", 1) + g("pn", at(140, 254, quill(C[0], C[2]), 0.5)) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => g("k" + i, rc(262 + [0, 6, -4, 3, -6, 5, -2, 6, -5, 2, 0][i]!, 346 - i * 28, 104, 26, [R[0], B[1], G[1], W[1], B[2], R[1]][i % 6]!, 3) + rc(270 + [0, 6, -4, 3, -6, 5, -2, 6, -5, 2, 0][i]!, 351 - i * 28, 8, 16, "#FFFAF2") + rc(352 + [0, 6, -4, 3, -6, 5, -2, 6, -5, 2, 0][i]!, 349 - i * 28, 14, 20, "#FFFDF8"))).join(""),
    play: (s) => (A(s, ".pn", [T(-8, 0), T(10, -4), T(-8, 0), T(14, -4), T(-6, 0), T(12, -3), N], 1800, 60), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((i) => A(s, ".k" + i, [T(-60, -30, { opacity: 0 }), T(0, -6, { opacity: 1 }), N], 260, 60 + i * 150)), 1880),
  },
  sarcastic: {
    svg: () => g("fa", at(140, 222, face({ hair: 0, cut: "short", top: R[0], mouth: "firm", eyes: "open", brows: "up" }), 0.9) + [109, 171].map((x) => p(`M${x - 17} 218C${x - 10} 205 ${x + 10} 205 ${x + 17} 218C${x + 10} 227 ${x - 10} 227 ${x - 17} 218z`, "#FFFDF8") + ci(x + 5, 212, 7, W[3]) + ci(x + 5, 212, 3.500, K) + ln(`M${x - 18} 214H${x + 18}`, SKIN[0]![1], 8)).join("")) + g("bu", at(232, 130, bubble(150, 100, at(-30, 28, thumb(G[1]), 0.42) + at(38, 0, star(26, G[1])), "#FFFAF2"))),
    play: (s) => (A(s, ".bu", POP, 460, 200), A(s, ".fa", [N, RO(-5), RO(-5), RO(3), N].map(O("50% 100%")), 1500, 200), 1780),
  },
  hostile: {
    svg: () => g("bu", at(236, 372, bus(), 1.06)) + g("cr", ln("M250 262L262 280L248 292M262 280L282 276M262 280L268 300", "#FFFDF8", 4)) + [[70, 132, -40], [138, 90, 30], [206, 142, 70]].map((q, i) => g("b" + i, at(q[0]!, q[1]!, `<g transform="rotate(${q[2]})">${bottle}</g>`))).join("") + g("fs", [[34, B[1], B[2], 0], [92, R[0], R[1], 2]].map((q) => at(q[0] as number, 342, fist(q[1] as string, q[2] as string, q[3] as number), 0.74)).join("")),
    play: (s) => ([0, 1, 2].forEach((i) => A(s, ".b" + i, [{ transform: "translate(-90px,160px) rotate(-260deg)", opacity: 0 }, { opacity: 1, offset: 0.2 }, N], 700, 60 + i * 380)), A(s, ".fs", [T(0, 20), T(0, -14), T(0, 10), T(0, -14), T(0, 8), N], 1700, 60), A(s, ".bu", [N, N, T(4, 0), T(-4, 0), N, T(4, 0), N], 1500, 300), A(s, ".cr", SHOW, 100, 1000), 1850),
  },
  avid: {
    svg: () => at(196, 372, seated({ k: "a", top: B[1], top2: B[2], hair: 0, head: 14, a: [52, 66], c: [50, 62] }, R[0], R[1]), 1.06) + g("bk", at(284, 236, openBook(W[2], 2), 0.46)) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => rc(26 + (i % 3) * 5, 346 - i * 26, 86, 24, [R[0], G[1], B[1], W[1]][i % 4]!, 3) + rc(34 + (i % 3) * 5, 350 - i * 26, 8, 16, "#FFFAF2")).join("") + [0, 1, 2, 3].map((i) => rc(312 - (i % 2) * 5, 346 - i * 26, 76, 24, [G[1], R[0], W[1], B[1]][i]!, 3) + rc(320 - (i % 2) * 5, 350 - i * 26, 8, 16, "#FFFAF2")).join("") + g("he", at(284, 146, heart(24, R[0]))) + g("pg", p("M284 226C300 206 316 204 328 210V226C312 220 298 224 284 234z", "#FFFDF8")),
    play: (s) => (A(s, ".pg", [{ transform: "scaleX(1)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(1)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(1)" }, { transform: "scaleX(-1)" }, { transform: "scaleX(1)" }].map(O("0% 50%")), 1800, 60), A(s, ".he", [SC(0.7), SC(1.2), SC(0.9), SC(1.2), SC(0.95), N].map(O("50% 50%")), 1800, 60), 1880),
  },
  knowledgeable: {
    svg: () => at(118, 312, profile(SKIN[0]![0], SKIN[0]![1]), 1.24) + at(96, 158, book(R[0], R[1], 40, 52)) + at(142, 170, book(B[1], B[2], 40, 52)) + at(116, 220, book(G[1], G[2], 40, 52)) + [[284, 74, B[0], B[1], 0.5], [330, 146, R[0], R[1], 0.44], [270, 212, W[0], W[1], 0.5], [340, 276, G[0], G[1], 0.42]].map((q, i) => g("b" + i, at(q[0] as number, q[1] as number, bird(q[2] as string, q[3] as string), q[4] as number, -(q[4] as number)) + ln(`M${(q[0] as number) - 28} ${(q[1] as number) + 30}H${(q[0] as number) + 28}`, M[1], 6))).join(""),
    play: (s) => ([0, 1, 2, 3].forEach((i) => A(s, ".b" + i, [{ transform: `translate(${[-170, -210, -150, -220][i]}px,${[90, 20, -30, -100][i]}px) scale(.2)`, opacity: 0 }, { opacity: 1, offset: 0.3 }, N].map(O("50% 50%")), 620, 100 + i * 380)), 1880),
  },
  meticulous: {
    svg: () => rc(24, 36, 270, 326, "#FFFDF8", 6) + rc(24, 36, 26, 326, W[1], 6) + [0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => g("b" + (r * 3 + c), at(94 + c * 74, 74 + r * 77, bird([B[0], R[0], W[0], G[0]][(r + c) % 4]!, [B[1], R[1], W[1], G[1]][(r + c) % 4]!), 0.32) + ln(`M${66 + c * 74} ${100 + r * 77}H${122 + c * 74}M${66 + c * 74} ${95 + r * 77}V${105 + r * 77}M${122 + c * 74} ${95 + r * 77}V${105 + r * 77}`, TN, 3) + tick(94 + c * 74, 116 + r * 77, 7, G[1], 4))).join("")).join("") + g("ru", at(338, 200, rc(-24, -164, 48, 328, W[0], 4) + Array.from({ length: 15 }, (_, i) => ln(`M-24 ${-150 + i * 21.500}H${i % 2 ? -10 : 0}`, W[3], 4)).join(""))),
    play: (s) => (A(s, ".ru", [T(0, -40), N], 500, 60), Array.from({ length: 12 }, (_, i) => i).forEach((i) => A(s, ".b" + i, SHOW, 160, 100 + i * 135)), 1880),
  },
};
