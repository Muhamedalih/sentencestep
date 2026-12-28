/* Stage 22, part 2: stories, poems and languages */
import { A, at, B, bend, C, ci, clip, DRAW, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { armchair, ball, bench, boat, bubble, bulb, bust, cake, candle, car, clock, coin, coins, cross, dog, face, fire, flower, gift, heart, hill, house, moon, openBook, pen, profile, table, thought, tick, tree } from "../props";
import { bouquet, brain, eiffel, flagOf, foxHead, giantHill, lapel, quill, smoke, stage } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const suit = { top: B[3], top2: "#26405F", legs: B[3], legs2: "#26405F", shoe: K };

export const PICS: Record<string, Pic> = {
  poet: {
    svg: () => p("M0 372C40 330 90 322 150 326L176 372z", W[1]) + g("se", p("M176 330C210 322 240 336 280 328S350 324 400 332V372H176z", B[1]) + ln("M220 346H262M300 354H350", B[0], 5)) + g("su", ci(320, 300, 40, "#E38C74")) + p("M176 330C210 322 240 336 280 328S350 324 400 332V372H176z", B[1]) + ln("M220 348H262M296 356H350", B[0], 5) + at(92, 412, man({ k: "a", top: W[2], top2: W[3], hair: 1, cut: "curly", l: [84, -80], n: [78, -84], a: [44, 62], c: [40, 70], head: 10 }), 0.94) + g("nb", at(166, 262, `<g transform="rotate(-14)">${rc(-26, -6, 54, 8, "#FFFDF8", 2) + rc(-26, 1, 54, 5, R[0], 2)}</g>`)) + g("ql", at(166, 252, quill(), 0.6)) + g("ht", at(214, 128, heart(24, TN)) + at(268, 84, heart(17, TN)) + at(300, 146, heart(12, TN))),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".nb", SHOW, 200, 60), A(s, ".su", [T(0, 32), N ], 1200, 60), A(s, ".ql", SHOW, 200, 60), A(s, ".ql", [T(-14, 0), T(6, -3), T(-8, 0), T(12, -3), N], 1400, 100), A(s, ".ht", [T(-40, 90, { opacity: 0 }), T(-10, 20, { opacity: 1 }), N], 1000, 700), 1850),
  },
  poetry: {
    svg: () => g("bk", at(200, 330, openBook(R[1], 0), 1.86)) + g("v0", [0, 1, 2, 3].map((i) => ln(`M${104 + [0, 12, 0, 18][i]!} ${212 + i * 20}H${160 - [0, 8, 4, 0][i]!}`, K, 5)).join("")) + g("v1", [0, 1, 2, 3].map((i) => ln(`M${240 + [0, 12, 0, 18][i]!} ${212 + i * 20}H${296 - [0, 8, 4, 0][i]!}`, K, 5)).join("")) + g("ro", at(200, 330, `<g transform="rotate(-24)">${flower(150)}</g>`)) + g("nt", at(108, 96, heart(26, TN)) + at(300, 84, heart(20, TN)) + ln("M120 144C160 110 180 150 214 122S270 128 290 108", TN, 6)),
    play: (s) => (A(s, ".bk", RISE.map(O("50% 100%")), 460, 60), A(s, ".v0", WIPE("t"), 500, 400), A(s, ".v1", WIPE("t"), 500, 750), A(s, ".ro", FROM(60, -30), 460, 1050), A(s, ".nt", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 600, 1250), 1900),
  },
  narrative: {
    svg: () => { const f = (x: number, y: number, c: string, inside: string, i: number) => g("f" + i, at(x, y, rc(-62, -50, 124, 100, c, 6) + rc(-54, -42, 108, 84, "#FFFDF8", 3) + clip("M-54 -42H54V42H-54z", inside))); return ln("M96 300H330", M[2], 6) + f(74, 116, W[1], at(0, 42, man({ f: true, k: "b", child: true, top: R[0], hair: 0 }), 0.24) + at(-34, 42, tree(66), 1) + at(36, 31, ball(11)), 0) + f(326, 116, B[1], at(-12, 42, man({ k: "m", top: R[0], hair: 2, a: [34, 20], lean: 10 }), 0.25) + ln("M18 42V8", W[2], 4) + at(36, 42, bench(), 0.24), 1) + [74, 200, 326].map((x) => ln(`M${x} 288V312`, M[2], 6)).join("") + tx(74, 356, "1960", TN, 40) + tx(326, 356, "2026", TN, 40) + g("a0", ln("M130 196C160 240 240 240 268 200", TN, 8) + ln("M246 204L270 196L276 222", TN, 8)) + g("a1", ln("M268 40C240 6 160 6 134 38", TN, 8) + ln("M130 16L132 42L158 36", TN, 8)) + g("dt", ci(74, 300, 12, R[0])); },
    play: (s) => (A(s, ".f0", SHOW, 260, 60), A(s, ".a0", WIPE("l"), 300, 400), A(s, ".dt", [N, N, T(252, 0), T(252, 0), N], 1500, 200, 0, IO), A(s, ".f1", SHOW, 260, 700), A(s, ".a1", WIPE("r"), 300, 1150), A(s, ".f0", [N, SC(1.08), N].map(O("50% 50%")), 360, 1450), 1850),
  },
  narrator: {
    svg: () => at(112, 372, man({ f: true, k: "a", child: true, top: R[0], top2: R[1], hair: 1, a: [-26, 128], c: [-26, 128], legs: B[2], legs2: B[3] }), 1.02) + g("bo", at(112, 262, openBook(B[1], 0), 0.62)) + g("bu", at(196, 176, bubble(190, 132, at(0, 0, rc(-82, -54, 164, 108, S[0], 6) + ci(48, -28, 14, "#E38C74") + clip("M-82 -54H82V54H-82z", p("M-82 28C-40 14 20 40 82 22V54H-82z", B[1]) + g("bt", at(-6, 34, boat(), 0.5)))), "var(--pw,#FFFAF2)"))),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".bo", SHOW, 200, 60), A(s, ".ah", [RO(0), RO(4), RO(-3), RO(3), N], 1500, 200), A(s, ".bu", [{ transform: "scale(0)" }, { transform: "none" }].map(O("0% 100%")), 460, 550), A(s, ".bt", [T(-40, 0), N], 1100, 750), 1900),
  },
  plot: {
    svg: () => { const f = (x: number, y: number, i: number, inside: string) => g("f" + i, at(x, y, rc(-82, -66, 164, 132, "var(--pw,#FFFAF2)", 6) + clip("M-82 -66H82V66H-82z", inside)) + at(x - 74, y - 58, ci(0, 0, 17, R[0]) + tx(0, 8, String(i + 1), "#FFFAF2", 23))); return f(104, 108, 0, at(-14, 62, man({ k: "b", top: B[1], hair: 0, a: [70, 0] }), 0.36) + ln("M16 8C32 30 38 26 52 40", R[0], 4) + `<circle cx="56" cy="46" r="9" fill="none" stroke="${R[0]}" stroke-width="4"/>`) + f(296, 108, 1, at(-26, 62, man({ k: "c", top: B[1], hair: 0, a: [150, -120], c: [30, 40] }), 0.36) + at(44, 62, tree(100), 1)) + f(200, 296, 2, at(-34, 78, man({ k: "e", top: B[1], hair: 0, l: [96, -96], n: [10, -100], a: [60, 20], c: [66, 10] }), 0.36) + at(34, 62, dog(), 0.62, -0.62) + at(0, -40, heart(11, R[0]))) + g("a0", ln("M190 108H206M198 98L210 108L198 118", TN, 7)) + g("a1", ln("M296 180V200C296 230 296 268 292 284M280 272L291 288L306 276", TN, 7)); },
    play: (s) => (A(s, ".f0", SHOW, 280, 60), A(s, ".a0", SHOW, 200, 460), A(s, ".f1", SHOW, 280, 620), A(s, ".cb", [RO(0), RO(10), RO(0), N], 400, 700), A(s, ".a1", SHOW, 200, 1060), A(s, ".f2", POP, 420, 1220), 1750),
  },
  tale: {
    svg: () => at(32, 0, at(84, 372, armchair(G[1], G[2]), 0.96) + at(82, 398, man({ k: "a", top: P[1], dress: "#8E5C78", cut: "bun", hair: 2, l: [84, -80], n: [78, -84], a: [46, 50], c: [60, 40], head: 6 }), 0.84) + at(232, 398, man({ k: "z", child: true, top: B[1], hair: 0, l: [96, -110], n: [88, -110], a: [30, 60], c: [40, 50], head: -16 }), 0.62, -0.62) + g("cl", at(170, 192, thought(at(8, -8, foxHead(), 0.74)), 1.02))),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".z", SHOW, 200, 60), bend(s, ".aa", [20, 70, 40, 66], 1500, 200), A(s, ".cl", [{ transform: "scale(0)" }, { transform: "scale(1.06)", offset: 0.7 }, { transform: "none" }].map(O("0% 100%")), 700, 500), A(s, ".zh", [RO(0), RO(-6), N], 600, 1100), 1750),
  },
  legend: {
    svg: () => rc(10, 40, 380, 332, "#1F2B45", 6) + g("mo", at(318, 98, moon(28))) + [[60, 80], [120, 120], [210, 74], [256, 150], [160, 60]].map((q) => ci(q[0]!, q[1]!, 3, "#FFFAF2")).join("") + clip("M10 40H390V372H10z", at(10, 340, giantHill(), 1.02) + rc(10, 338, 380, 34, G[2])) + at(262, 344, house(C[0], R[0]), 0.26) + at(304, 346, house(C[0], B[1]), 0.24) + at(340, 344, house(C[0], R[0]), 0.26) + g("zz", tx(120, 190, "Z", S[0], 34) + tx(150, 154, "z", S[0], 28)),
    play: (s) => (A(s, ".gi", [SC(1, 1), SC(1, 1.07), SC(1, 1), SC(1, 1.07), N].map(O("50% 100%")), 1900, 60), A(s, ".zz", [T(-10, 30, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 700), 1950),
  },
  myth: {
    svg: () => at(108, 372, profile(B[1], B[2]), 1.24) + g("br", at(106, 188, brain(), 0.82)) + g("pc", at(300, 176, `<circle r="72" fill="${M[3]}"/>` + p("M0 0V-72A72 72 0 0 1 42.300 -58.200z", R[0])) + tx(300, 326, "10%", TN, 54)) + g("xx", cross(300, 196, 84, TN, 17)),
    play: (s) => (A(s, ".br", POP, 420, 60), A(s, ".pc", FROM(40, 0), 420, 450), A(s, ".xx", POP, 460, 1150), A(s, ".br", [N, SC(1.1), N].map(O("50% 50%")), 420, 1350), 1850),
  },
  proverb: {
    svg: () => at(-50, 0, at(210, 372, table(220, 90), 1) + at(210, 282, cake(), 0.8) + at(140, 90, clock(48, 6, 72, "#FFFAF2")) + g("la", at(322, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, a: [70, 10], c: [60, 40], l: [30, -10], n: [-24, -20] }), 0.94, -0.94) + at(256, 214, gift(R[0], R[1], "#FFFAF2"), 0.42)) + g("wl", tick(224, 92, 26, G[1], 12))),
    play: (s) => (A(s, ".mh", [RO(-200), N], 1100, 60, 0, "linear"), A(s, ".la", [T(80, 0, { opacity: 0 }), T(60, 0, { opacity: 1, offset: 0.15 }), N], 900, 500, 0, "ease-out"), A(s, ".al", [RO(30), RO(-30), RO(30), N], 900, 500), A(s, ".an", [RO(-30), RO(30), RO(-30), N], 900, 500), A(s, ".wl", SHOW, 100, 1350), A(s, ".wl .dr", DRAW, 360, 1350), 1850),
  },
  metaphor: {
    svg: () => g("ti", at(96, 176, clock(74, 305, 60, "#FFFAF2"))) + g("eq", ln("M184 164H216M184 188H216", TN, 11)) + g("mo", at(300, 256, coins(6, 40), 1.1)) + g("dr", [[284, 90], [316, 66], [300, 128]].map((q) => at(q[0]!, q[1]!, coin(19))).join("")),
    play: (s) => (A(s, ".ti", POP, 420, 60), A(s, ".hh", [RO(-60), N], 1300, 200), A(s, ".mh", [RO(-540), N], 1300, 200), A(s, ".eq", SHOW, 260, 600), A(s, ".mo", WIPE("b"), 700, 800), A(s, ".dr", [T(0, -40, { opacity: 0 }), T(0, 40, { opacity: 1 }), T(0, -20, { opacity: 0.5 }), N], 900, 900), 1900),
  },
  tragedy: {
    svg: () => stage(p("M170 74H230L292 326H108z", "#F3C9A8", 'opacity=".18"') + g("d0", at(250, 314, man({ k: "b", top: B[0], hair: 0, a: [20, 10], c: [10, 10] }), 0.62, 0.62, -90)) + at(186, 338, man({ k: "a", top: M[1], top2: M[2], hair: 1, l: [96, -96], n: [10, -100], a: [58, 114], c: [50, 116], head: 26, lean: 14 }), 0.62) + g("sw", at(236, 288, `<g transform="rotate(8)">${rc(-2.500, -56, 5, 56, M[0], 2) + rc(-12, -60, 24, 5, W[2], 2) + rc(-2.500, -76, 5, 17, W[2], 2)}</g>`))) + g("ms", at(338, 70, `<g transform="rotate(12)">${p("M-34 -30C-34 -46 34 -46 34 -30C36 8 20 40 0 40S-36 8 -34 -30z", "#FFFDF8") + p("M-24 -8C-18 -18 -10 -16 -6 -8C-10 -4 -18 -2 -24 -8zM24 -8C18 -18 10 -16 6 -8C10 -4 18 -2 24 -8z", K) + p("M-17 26C-10 12 10 12 17 26C8 20 -8 20 -17 26z", R[1]) + p("M-16 0C-20 8 -12 12 -12 6z", B[0])}</g>`, 1.05)),
    play: (s) => (A(s, ".sw", [T(0, -50, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 60, 0, "ease-in"), A(s, ".a", SHOW, 300, 200), bend(s, ".ah", [0, 0, -26], 700, 400), A(s, ".at", [RO(0), RO(18), RO(8), RO(18), N], 1500, 400), A(s, ".ms", [{ transform: "translate(0,-40px)", opacity: 0 }, { transform: "none", opacity: 1 }], 460, 1200), 1850),
  },
  tragic: {
    svg: () => g("ca", at(118, 306, `<g transform="rotate(12)">${car(M[1], M[2])}</g>`, 1.08)) + rc(238, 40, 26, 332, W[2]) + rc(254, 40, 10, 332, W[3]) + ln("M206 62H296M214 90H288", W[3], 8) + g("cr", ln("M236 262L206 230L226 226L196 196", K, 6)) + g("sm", at(196, 236, smoke(120, M[1]), 1)) + g("fw", at(310, 326, bouquet(), 1.05, 1.05, 14)) + g("cn", candle(368, 340)),
    play: (s) => (A(s, ".ca", [T(-80, 0), T(12, 0, { offset: 0.55 }), T(-5, 0, { offset: 0.75 }), N], 800, 60, 0, "ease-in"), A(s, ".cr", SHOW, 120, 520), A(s, ".sm", [T(0, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 600), A(s, ".fw", FROM(40, 0), 460, 1150), A(s, ".cn", SHOW, 360, 1400), 1850),
  },
  rhyme: {
    svg: () => g("l0", rc(16, 54, 368, 108, B[3], 10) + at(76, 110, moon(28)) + tx(214, 128, "n", "#FFFAF2", 60) + tx(300, 128, "ight", "#EE8A78", 60)) + g("l1", rc(16, 192, 368, 108, "var(--pw,#FFFAF2)", 10) + at(76, 240, bulb(26), 1) + tx(224, 266, "l", K, 60) + tx(300, 266, "ight", R[0], 60)) + g("bw", ln("M250 324C262 346 340 346 352 324", TN, 8)),
    play: (s) => (A(s, ".l0", FROM(-50, 0), 420, 60), A(s, ".l1", FROM(50, 0), 420, 600), A(s, ".l0", [N, T(0, -10), N], 360, 1200), A(s, ".l1", [N, T(0, -10), N], 360, 1200), A(s, ".bw", WIPE("l"), 400, 1300), 1800),
  },
  translation: {
    svg: () => { const bk = (c: string, c2: string, t: string, f: string) => rc(-72, -210, 144, 210, c, 5) + rc(-72, -210, 16, 210, c2, 4) + rc(-44, -186, 104, 60, "#FFFAF2", 3) + tx(8, -146, t, c2, 22) + at(8, -62, f); const pic = at(0, 30, hill(70, 60), 1) + ci(-24, -34, 9, "#FFFAF2"); return g("b0", at(94, 330, bk(R[0], R[1], "РОМАН", pic))) + g("b1", at(306, 330, bk(B[1], B[2], "NOVEL", pic))) + g("ar", ln("M150 74C176 40 224 40 250 74", TN, 9) + ln("M232 74L252 78L258 56", TN, 9)); },
    play: (s) => (A(s, ".b0", FROM(-50, 0), 420, 60), A(s, ".ar", WIPE("l"), 400, 500), A(s, ".b1", [{ transform: "translate(-212px,0) scaleX(0)", opacity: 0 }, { transform: "translate(-212px,0) scaleX(1)", opacity: 1, offset: 0.25 }, N].map(O("50% 50%")), 1000, 700, 0, IO), 1850),
  },
  translator: {
    svg: () => at(210, 372, table(300, 104), 1) + at(92, 268, rc(-34, -86, 68, 86, R[0], 3) + rc(-34, -86, 9, 86, R[1], 2) + tx(5, -32, "Я", "#FFFAF2", 38)) + clip("M0 0H400V290H0z", at(212, 406, man({ f: true, k: "a", top: G[1], cut: "bun", hair: 0, a: [-12, 76], c: [-12, 76] }), 1)) + rc(60, 268, 300, 12, W[0]) + rc(84, 280, 252, 92, W[1]) + rc(280, 280, 56, 92, W[2]) + g("pp", at(222, 262, p("M-46 6L-34 -30H46L54 6z", "#FFFDF8"))) + g("wr", ln("M190 246H258M186 256H240", B[2], 5)) + g("pn", at(258, 250, pen(R[0], R[1]), 0.6)) + g("bk", at(330, 268, rc(-34, -86, 68, 86, B[1], 3) + rc(-34, -86, 9, 86, B[2], 2) + tx(5, -40, "R", "#FFFAF2", 38), 1)),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".pn", [T(-62, 0), T(-40, -6), T(-20, 0), T(-52, 8), T(-30, 4), N], 1500, 200), A(s, ".wr", WIPE("l"), 1300, 250), A(s, ".ah", [RO(0), RO(6), RO(0), RO(6), N], 1500, 200), A(s, ".bk", POP, 420, 1350), 1850),
  },
  interpreter: {
    svg: () => at(64, 372, man({ k: "b", ...suit, hair: 2, a: [40, 60], c: [14, 20], chest: lapel(R[0]) }), 0.86) + at(336, 372, man({ k: "c", ...suit, hair: 1, a: [40, 60], c: [14, 20], chest: lapel(B[1]) }), 0.86, -0.86) + at(200, 372, man({ f: true, k: "a", top: R[0], dress: R[0], cut: "bun", hair: 0, a: [-46, -34], c: [-46, -34] }), 0.86) + g("s0", at(74, 62, rc(-52, -34, 104, 54, R[1], 14) + p("M-10 18L0 34L12 18z", R[1]) + tx(0, 4, "Hola", "#FFFAF2", 34))) + g("s1", at(326, 62, rc(-52, -34, 104, 54, B[1], 14) + p("M10 18L0 34L-12 18z", B[1]) + tx(0, 4, "Hello", "#FFFAF2", 34))) + g("ar", ln("M144 48H248M230 32L250 48L230 64", TN, 8)),
    play: (s) => (A(s, ".s0", POP, 400, 100), bend(s, ".ba", [10, 60], 460, 100), A(s, ".ah", [RO(0), RO(-10), RO(-10), RO(10), N], 1500, 200), bend(s, ".ac", [-10, -30], 500, 300), A(s, ".ar", WIPE("l"), 420, 750), bend(s, ".aa", [10, 30], 600, 800), A(s, ".s1", POP, 420, 1150), 1750),
  },
  fluent: {
    svg: () => at(-36, 0, at(112, 372, man({ k: "a", top: R[0], top2: R[1], hair: 0, a: [70, 40], c: [40, 60] }), 1.02) + g("st", p("M150 116C190 70 220 160 262 112S330 92 392 120V186C340 160 310 170 270 184S200 220 150 126z", B[1]) + p("M150 118C190 90 220 172 262 130S330 112 392 138V156C330 134 300 140 266 156S194 170 150 122z", B[0])) + g("w0", tx(282, 148, "¡Hola! ¿Qué tal?", "#FFFAF2", 25)) + g("fl", at(288, 372, flagOf([R[0], "#D98055", R[0]], 150, 100), 1))),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".fl", RISE.map(O("50% 100%")), 420, 60), A(s, ".st", WIPE("l"), 900, 400), A(s, ".w0", WIPE("l"), 900, 550), bend(s, ".aa", [20, 70, 40, 74], 1500, 300), A(s, ".ah", [RO(0), RO(-5), RO(4), RO(-4), N], 1500, 300), 1900),
  },
  accent: {
    svg: () => at(118, 226, face({ hair: 1, cut: "short", top: "none", mouth: "smile", eyes: "open", brows: "calm" }), 0.84) + g("bt", at(0, 24, p("M34 126C30 70 100 40 172 62C210 74 206 102 190 112C140 96 80 104 34 126z", R[0]) + p("M150 58C205 70 208 100 190 112C176 104 160 102 150 100C166 90 166 74 150 58z", R[1]) + rc(108, 42, 7, 18, R[1], 3))) + g("bu", at(254, 222, bubble(180, 124, tx(-36, 18, "zis", K, 56) + at(56, 48, eiffel(100, R[0]), 0.96), "var(--pw,#FFFAF2)"))),
    play: (s) => (A(s, ".bt", [T(0, -70, { opacity: 0 }), T(0, 6, { opacity: 1, offset: 0.8 }), N], 460, 60), A(s, ".mo", [SC(1, 1), SC(0.8, 1.6), SC(1, 1), SC(0.8, 1.6), N].map(O("50% 50%")), 1100, 550), A(s, ".bu", [{ transform: "scale(0)" }, { transform: "none" }].map(O("0% 100%")), 460, 800), 1750),
  },
  slang: {
    svg: () => rc(0, 60, 400, 312, W[1]) + [0, 1, 2, 3, 4, 5, 6, 7].map((r) => ln(`M0 ${98 + r * 38}H400`, W[2], 3) + [0, 1, 2, 3, 4].map((i) => ln(`M${(r % 2 ? 40 : 0) + i * 80 + 20} ${60 + r * 38}V${98 + r * 38}`, W[2], 3)).join("")).join("") + g("gr", tx(200, 152, "Yo!", R[0], 92).replace("<text", `<text stroke="#FFFAF2" stroke-width="12" stroke-linejoin="round" paint-order="stroke" transform="rotate(-7 200 130)"`) + ln("M120 178C180 168 250 160 290 150", B[0], 9)) + at(84, 372, man({ k: "a", top: B[1], top2: B[2], cut: "cap", hair: 0, a: [70, 20], c: [20, 20] }), 0.62) + at(196, 372, man({ k: "b", top: G[1], top2: G[2], cut: "curly", hair: 1, a: [72, 20], c: [20, 20] }), 0.62, -0.62) + g("mu", at(330, 372, man({ f: true, k: "m", top: M[1], hair: 2, a: [-34, 128], c: [-34, 128] }), 0.64)),
    play: (s) => (A(s, ".gr", WIPE("l"), 600, 100), bend(s, ".aa", [20, 60, 84, 60], 1200, 500), bend(s, ".ba", [20, 60, 84, 60], 1200, 500), A(s, ".mh", [RO(0), RO(-10), RO(10), RO(-10), N], 1300, 500), 1850),
  },
  bilingual: {
    svg: () => at(200, 252, face({ hair: 0, cut: "short", top: "none", mouth: "smile", eyes: "open", brows: "calm" }), 0.96) + g("b0", rc(8, 40, 150, 76, R[0], 18) + p("M112 112L146 148L142 106z", R[0]) + tx(83, 94, "مرحبا", "#FFFAF2", 52)) + g("b1", rc(242, 40, 150, 76, B[1], 18) + p("M288 112L254 148L258 106z", B[1]) + tx(317, 92, "Hallo", "#FFFAF2", 42)),
    play: (s) => (A(s, ".b0", [{ transform: "scale(0)" }, { transform: "none" }].map(O("90% 100%")), 420, 150), A(s, ".b1", [{ transform: "scale(0)" }, { transform: "none" }].map(O("10% 100%")), 420, 950), A(s, ".mo", [SC(1, 1), SC(0.8, 1.5), SC(1, 1), SC(0.8, 1.5), N].map(O("50% 50%")), 700, 150), A(s, ".b0", [N, SC(1.07), N].map(O("50% 50%")), 340, 1450), A(s, ".b1", [N, SC(1.07), N].map(O("50% 50%")), 340, 1500), 1850),
  },
  handwriting: {
    svg: () => at(186, 220, `<g transform="rotate(-5)">${rc(-140, -170, 280, 320, "#FFFDF8", 4) + p("M100 -170H140V150H112C128 40 124 -80 100 -170z", "#EADCC8") + tx(-96, -118, "Rx", R[0], 52)}</g>`) + g("sc", ln("M74 134C84 110 94 150 104 128S120 146 128 126S150 148 160 130S190 140 214 124S240 138 268 122", B[2], 6) + ln("M80 186C88 160 100 204 110 178S122 200 138 176S160 196 178 180S206 192 250 170", B[2], 6) + ln("M82 238C98 214 100 256 118 230S140 250 150 232S184 244 200 226", B[2], 6)) + g("sg", ln("M190 300C210 260 216 330 232 292S256 316 290 278", B[2], 6)) + g("hd", at(300, 268, pen(R[0], R[1]), 0.9)),
    play: (s) => (A(s, ".sc", WIPE("l"), 1100, 100, 0, "linear"), A(s, ".hd", [T(-220, -140), T(-30, -146), T(-216, -90), T(-40, -96), T(-216, -36), T(-90, -40), T(-104, 20), N], 1700, 60, 0, "linear"), A(s, ".sg", WIPE("l"), 420, 1350), 1850),
  },
  spelling: {
    svg: () => { const t = (x: number, l: string, i: number, c: string = C[0]) => g("t" + i, at(x, 216, `<g transform="rotate(${[-3, 2, -2, 3, -2][i]})">${rc(-35, -44, 70, 88, c, 8) + rc(-35, 34, 70, 10, C[2], 5) + tx(0, 20, l, K, 56)}</g>`)); return t(48, "k", 0) + t(124, "n", 1) + t(200, "i", 2) + t(276, "f", 3) + t(352, "e", 4) + g("si", ln("M20 286H76", TN, 8) + ln("M34 148L62 122M34 122L62 148", TN, 8)); },
    play: (s) => ([0, 1, 2, 3, 4].forEach((i) => A(s, ".t" + i, [T(0, -120, { opacity: 0 }), T(0, 6, { opacity: 1, offset: 0.8 }), N], 380, 60 + i * 190)), A(s, ".si", POP, 400, 1250), 1700),
  },
  synonym: {
    svg: () => { const run = (k: string, c: string, c2: string) => man({ k, top: c, top2: c2, hair: k === "a" ? 0 : 1, lean: 14, a: [60, 86], c: [-50, 80], l: [62, -70], n: [-34, -60] }); return g("p0", at(98, 236, run("a", R[0], R[1]), 0.62)) + g("p1", at(292, 236, run("b", B[1], B[2]), 0.62)) + g("w0", rc(24, 268, 148, 60, R[0], 10) + tx(98, 311, "quick", "#FFFAF2", 40)) + g("w1", rc(228, 268, 148, 60, B[1], 10) + tx(302, 311, "fast", "#FFFAF2", 40)) + g("eq", ln("M186 289H214M186 307H214", TN, 8)) + g("sp", ln("M20 110H44M10 146H38M212 110H236M204 146H230", TN, 6)); },
    play: (s) => (A(s, ".p0", FROM(-60, 0), 460, 60), A(s, ".p1", FROM(-60, 0), 460, 60), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 900, 400), A(s, ".w0", SHOW, 260, 500), A(s, ".w1", [T(-204, 0, { opacity: 0 }), T(-204, 0, { opacity: 1, offset: 0.1 }), N], 800, 850, 0, IO), A(s, ".eq", POP, 360, 1500), 1900),
  },
  dialogue: {
    svg: () => { const b = (x: number, y: number, w: number, c: string, d: number, i: number) => g("b" + i, rc(x, y, w, 50, c, 14) + p(d > 0 ? `M${x + 18} ${y + 46}L${x + 6} ${y + 68}L${x + 40} ${y + 48}z` : `M${x + w - 18} ${y + 46}L${x + w - 6} ${y + 68}L${x + w - 40} ${y + 48}z`, c) + ln(`M${x + 18} ${y + 18}H${x + w - 20}M${x + 18} ${y + 33}H${x + w - 44}`, "#FFFFFFCC", 6)); return at(70, 308, bust({ top: R[0], cut: "long", hair: 0 }), 1.1) + at(330, 308, bust({ top: B[1], hair: 1, cut: "beard" }), 1.1) + b(24, 12, 176, R[0], 1, 0) + b(200, 76, 176, B[1], -1, 1) + b(24, 140, 150, R[0], 1, 2); },
    play: (s) => (A(s, ".b0", POP, 380, 80), A(s, ".b1", POP, 380, 620), A(s, ".b2", POP, 380, 1180), 1650),
  },
  storyteller: {
    svg: () => rc(10, 40, 380, 332, "#1F2B45", 6) + [[60, 80], [120, 60], [250, 90], [340, 70], [300, 130]].map((q) => ci(q[0]!, q[1]!, 3, "#FFFAF2")).join("") + rc(10, 352, 380, 20, W[3]) + g("fi", at(212, 354, fire(1.05))) + at(96, 384, man({ k: "a", top: "#FFFAF2", top2: "#EADCC8", dress: "#FFFAF2", hair: 2, l: [96, -100], n: [90, -104], a: [110, 30], c: [60, 40], head: 2 }), 0.78) + [[290, 0], [346, 1]].map((q, i) => at(q[0]!, 392, man({ k: "yz"[i]!, child: true, top: [R[0], G[1]][i]!, hair: q[1]!, l: [100, -110], n: [92, -112], a: [30, 60], c: [36, 60], head: -14 }), 0.64, -0.64)).join(""),
    play: (s) => (A(s, ".fi", [SC(1, 0.9), SC(1, 1.1), SC(1, 0.92), SC(1, 1.08), N].map(O("50% 100%")), 1800, 60), bend(s, ".aa", [40, 120, 80, 130, 100], 1800, 100), A(s, ".ah", [RO(0), RO(-6), RO(4), N], 1700, 100), A(s, ".yh", [RO(0), RO(-8), N], 900, 500), A(s, ".zh", [RO(0), RO(-8), N], 900, 800), 1950),
  },
};
