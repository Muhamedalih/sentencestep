/* Stage 7, part 3: what people and things are like */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { apple, backOf, ball, bread, bubble, bust, butterfly, camera, car, coin, column, cup, door, drop, dumbbell, face, fire, gem, gift, glint, globe, heart, house, key, leaf, mapSheet, milk, moon, obelisk, palm, pin, sofa, stall, star, sun, thought, thumb, tick, tower, tree, trophy } from "../props";

const down = (c: string) => `<g transform="scale(1 -1)">${at(0, 6, thumb(c), 0.44)}</g>`;

export const PICS: Record<string, Pic> = {
  serious: {
    svg: () => g("fc", at(164, 206, face({ hair: 1, eyes: "open", mouth: "firm", brows: "angry", top: "#3B4450" }), 1.02)) + g("ex", at(326, 116, p("M-52 44L0 -52L52 44z", R[0]) + rc(-6, -18, 12, 34, "#FFFAF2", 4) + ci(0, 29, 7, "#FFFAF2"))),
    play: (s) => (A(s, ".fc", [SC(0.9, 0.9, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 60%" })), 460, 60), A(s, ".br", [T(0, -14), T(0, -14, { offset: 0.4 }), N], 900, 200), A(s, ".ex", POP, 460, 900), A(s, ".ex", [N, SC(1.1), N], 380, 1450), 1900),
  },
  honest: {
    svg: () => g("a", at(200, 312, bust({ cut: "short", hair: 0, top: B[1] }), 1.2) + at(200, 346, heart(15, R[0]))) + g("th", at(158, 216, thought(at(8, 10, down(M[2]), 1.12), C[1], -1), 0.92)) + g("sp", at(248, 214, bubble(136, 90, at(4, 2, down(R[0]), 1.12)), 1)) + g("eq", ln("M186 98H214M186 118H214", TN, 10)),
    play: (s) => (A(s, ".a", FROM(0, 24), 380, 60), A(s, ".th", [SC(0, 0), SC(1.05), N].map((k) => ({ ...k, transformOrigin: "100% 100%" })), 480, 400), A(s, ".sp", [SC(0, 0), SC(1.05), N].map((k) => ({ ...k, transformOrigin: "10% 100%" })), 480, 950), A(s, ".eq", POP, 360, 1450), 1900),
  },
  polite: {
    svg: () => at(286, 372, man({ k: "b", cut: "bun", hair: 2, top: P[1], legs: P[1], legs2: "#A9635F", a: [44, 30], c: [30, 34] }), 0.98, -0.98) + at(112, 372, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [30, 100], c: [-10, 8], lean: 26, head: 16 }), 0.98) + g("sb", at(150, 118, bubble(196, 72, tx(0, 11, "Thank you", K, 30)), 1)) + g("gf", at(214, 236, gift(R[0], R[1], C[0]), 0.42)),
    play: (s) => (A(s, ".b", SHOW, 280, 60), A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".gf", [T(40, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 450), A(s, ".at", [RO(0), RO(0, { offset: 0.3 }), RO(38, { offset: 0.65 }), RO(38, { offset: 0.8 }), N], 1300, 550, 0, IO), A(s, ".sb", [SC(0, 0), SC(1.05), N].map((k) => ({ ...k, transformOrigin: "20% 100%" })), 460, 1000), 1950),
  },
  rude: {
    svg: () => at(300, 372, man({ k: "b", cut: "bun", hair: 1, top: R[0], a: [60, 90], c: [20, 90] }), 0.98, -0.98) + at(110, 372, man({ k: "a", cut: "cap", hair: 0, top: G[1], a: [100, 20], c: [-20, 40], child: true, lean: -8 }), 0.88) + g("sb", at(120, 104, bubble(190, 74, tx(0, 14, "Shut up!", R[0], 38)), 1)) + g("ln", ln("M330 74L348 54M344 104L368 96M306 62L310 38", TN, 9)),
    play: (s) => (A(s, ".b", SHOW, 280, 60), A(s, ".a", FROM(-24, 0), 380, 60), bend(s, ".aa", [10, 10, 116, 90, 110, 100], 1200, 350), A(s, ".sb", [SC(0, 0), SC(1.12), N].map((k) => ({ ...k, transformOrigin: "20% 100%" })), 380, 800), A(s, ".sb", SHAKE(5), 420, 1180), A(s, ".bt", [RO(0), RO(0, { offset: 0.5 }), RO(10), N], 900, 700), A(s, ".ln", POP, 340, 1250), 1900),
  },
  brave: {
    svg: () => g("fr", at(66, 372, fire(1.2)) + at(338, 372, fire(1.1)) + at(300, 372, fire(0.7)) + at(118, 372, fire(0.74))) + g("a", at(200, 372, man({ k: "a", cut: "bald", top: "#8A4A32", top2: "#6E3826", legs: "#8A4A32", legs2: "#6E3826", shoe: K, a: [64, 60], c: [60, 66], l: [18, 4], n: [-18, 16], gear: p("M-24 -8C-24 -44 24 -44 24 -10L36 -4H-30z", R[0]) + rc(2, -28, 12, 14, C[0], 3), chest: ln("M-18 -40H19", C[0], 7) }), 1.12)) + g("kd", at(244, 238, `<g transform="rotate(-72)">${at(0, 60, man({ k: "z", child: true, cut: "short", hair: 3, top: B[0], legs: B[2], a: [30, 20], c: [20, 20], l: [24, -30], n: [14, -30] }), 0.5)}</g>`)),
    play: (s) => (A(s, ".fr", SHOW, 300, 60), A(s, ".fm", [SC(1, 1), SC(1.08, 1.12), SC(0.94, 0.9), SC(1.05, 1.1), SC(0.95, 0.94), N], 1900, 60), walk(s, "a", -110, 1500, 150, 5), A(s, ".a", FROM(-110, 0), 1500, 150, 0, "ease-out"), A(s, ".kd", FROM(-110, 0), 1500, 150, 0, "ease-out"), 2000),
  },
  strong: {
    svg: () => g("cr", at(200, 122, car(R[0], R[1]), 1.02)) + g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: B[1], legs: B[2], bare: true, a: [-158, -14], c: [-158, -14], l: [-14, 0], n: [-14, 0] }), 0.84)) + g("ln", ln("M96 214C80 226 80 244 96 256M304 214C320 226 320 244 304 256", TN, 9)),
    play: (s) => (A(s, ".a", SHOW, 280, 60), A(s, ".cr", [T(0, 120, { opacity: 0 }), T(0, 120, { opacity: 1, offset: 0.15 }), T(0, 96, { offset: 0.4 }), T(0, 100, { offset: 0.5 }), T(0, -8, { offset: 0.85 }), { transform: "none", opacity: 1 }], 1400, 60, 0, IO), A(s, ".aa", [RO(80), RO(80, { offset: 0.45 }), N], 1300, 60, 0, IO), A(s, ".ac", [RO(-80), RO(-80, { offset: 0.45 }), N], 1300, 60, 0, IO), A(s, ".ln", POP, 340, 1450), 1950),
  },
  weak: {
    svg: () => at(-43, 0, at(150, 372, man({ k: "a", cut: "short", hair: 0, top: M[1], top2: M[2], a: [22, 6], c: [34, 4], l: [34, -44], n: [10, -50], lean: 40, head: 24 }), 1.0) + g("db", at(262, 350, dumbbell(), 0.72)) + g("sw", at(222, 128, drop(12)) + at(246, 156, drop(10)) + at(196, 110, drop(9))) + g("bt", at(330, 96, rc(-44, -26, 88, 52, M[1], 10) + rc(43, -11, 10, 22, M[1], 4) + rc(-36, -18, 72, 36, "var(--bg,#2B2F38)", 5) + rc(-32, -14, 13, 28, R[0], 3)))),
    play: (s) => (A(s, ".a", SHOW, 260, 60), A(s, ".db", SHOW, 260, 60), A(s, ".at", [RO(6), RO(6, { offset: 0.2 }), RO(46, { offset: 0.5 }), RO(36, { offset: 0.65 }), RO(44, { offset: 0.8 }), N], 1700, 60, 0, IO), A(s, ".db", [N, RO(-3), RO(3), RO(-2), N], 700, 900), A(s, ".sw", [T(-6, -20, { opacity: 0 }), T(4, 14, { opacity: 1 }), T(-6, -20, { opacity: 0 }), { transform: "none", opacity: 1 }], 1000, 850), A(s, ".bt", POP, 400, 1450), 1950),
  },
  rich: {
    svg: () => [[132, 124, B[1], B[2]], [240, 248, G[1], G[2]], [128, 372, R[0], R[1]]].map((q) => g("cr", at(q[0] as number, q[1] as number, car(q[2] as string, q[3] as string), 0.78))).join("") + g("a", at(326, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: "#3B4450", legs: "#2F3642", legs2: "#232933", a: [-16, 104], c: [-14, -10], chest: "" }), 0.98)) + g("cn", at(232, 72, coin(24)) + at(258, 132, gem(24)) + at(278, 62, coin(17))),
    play: (s) => (A(s, ".a", SHOW, 280, 60), A(s, ".cr", FROM(-120, 0), 520, 250, 260, "ease-out"), A(s, ".cn", DROP(50), 460, 1350), 1950),
  },
  poor: {
    svg: () => g("a", at(148, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: M[1], top2: M[2], legs: "#7A6A5C", legs2: "#6A5B4F", shoe: "#5B4636", a: [-36, 20], c: [-36, 20], head: 6 }), 1.08) + p("M116 226L88 246L96 262L122 244z", "var(--pw,#FFFAF2)") + p("M180 226L208 246L200 262L174 244z", "var(--pw,#FFFAF2)") + rc(154, 170, 22, 22, W[1], 2) + ln("M154 176h-4M154 186h-4M176 176h4M176 186h4M160 170v-4M170 170v-4M160 192v4M170 192v4", K, 2.500) + rc(126, 306, 18, 20, B[0], 2)) + g("pl", at(304, 356, el(0, 0, 74, 16, "var(--pw,#FFFAF2)") + el(0, -3, 52, 9, C[1]) + p("M-14 -8C-14 -22 14 -22 16 -8z", W[1]))) + g("cn", at(262, 170, coin(17, ""))),
    play: (s) => (A(s, ".a", FROM(0, 24), 380, 60), A(s, ".pl", FROM(30, 0), 400, 500), A(s, ".cn", [T(-40, 40, { opacity: 0 }), T(-20, -20, { opacity: 1 }), { transform: "none", opacity: 1 }], 520, 850), A(s, ".cn", [N, T(0, 176)], 380, 1370, 0, "ease-in"), 1800),
  },
  healthy: {
    svg: () => g("ht", at(200, 122, heart(74, R[0]))) + dr("M96 122H152L170 92L194 156L214 104L228 122H304", "#FFFAF2", 10) + g("f", at(104, 330, apple(44))) + g("f", p("M178 288C186 340 240 372 296 344C300 340 298 332 292 332C250 336 212 318 194 284C188 276 178 280 178 288z", "#E6B26E") + p("M178 288C178 280 188 276 194 284L190 296z", W[3])) + g("f", at(330, 300, ln("M0 -40C4 -54 14 -60 24 -62", W[2], 6) + [[-22, -24], [0, -28], [22, -24], [-12, -4], [11, -4], [0, 17]].map((q) => ci(q[0]!, q[1]!, 15, "#7C6BA0") + ci(q[0]! - 5, q[1]! - 5, 4, "#ffffff55")).join("")) + ""),
    play: (s) => (A(s, ".f", RISE, 420, 60, 180), A(s, ".ht", POP, 480, 650), A(s, ".dr", DRAW, 620, 1050, 0, "linear"), A(s, ".ht", [N, SC(1.07), N, SC(1.07), N], 800, 1250), 2150),
  },
  modern: {
    svg: () => rc(20, 40, 360, 332, M[1], 5) + rc(20, 320, 360, 52, C[2]) + g("wn", rc(48, 62, 304, 214, S[0]) + at(90, 276, tower(46, 120, B[1], B[2], 2, 26)) + at(146, 276, tower(40, 164, B[0], B[1], 2, 26)) + at(258, 276, tower(48, 136, B[1], B[2], 2, 26)) + at(316, 276, tower(40, 98, B[0], B[1], 2, 26)) + ln("M200 62V276M48 62H352V276H48z", "#FFFAF2", 8)) + g("sf", at(150, 356, sofa(M[3], K), 0.72)) + g("lp", ln("M320 40V104", K, 5) + p("M294 132C294 96 346 96 346 132z", R[0])) + g("tb", rc(270, 326, 84, 7, "#FFFAF2", 3) + ln("M286 333L280 362M338 333L344 362", K, 5)),
    play: (s) => (A(s, ".wn", SHOW, 420, 60), A(s, ".sf", FROM(-60, 0), 460, 450), A(s, ".lp", FROM(0, -60), 460, 700), A(s, ".tb", FROM(50, 0), 420, 950), 1500),
  },
  ancient: {
    svg: () => g("cl", [[122, 236], [196, 236], [270, 236]].map((q) => at(q[0]!, 372, column(q[1]!, W[0], W[1]), 1.02)).join("") + p("M84 134H232L226 106H92z", W[1]) + rc(84, 118, 150, 16, W[2]) + p("M250 134H312L300 120L306 112L284 104L262 108z", W[1])) + g("ob", at(44, 372, obelisk(300))) + g("pl", at(356, 372, palm(), 0.86)) + g("st", p("M296 372L306 348H336L346 372z", W[1]) + p("M66 372L74 356H92L98 372z", W[1])) + g("su", at(334, 60, sun(22))),
    play: (s) => (A(s, ".ob", RISE, 520, 60), A(s, ".cl", RISE, 640, 300), A(s, ".st", DROP(60), 420, 850), A(s, ".pl", RISE, 440, 950), A(s, ".su", POP, 400, 1200), 1650),
  },
  famous: {
    svg: () => g("a", at(196, 372, man({ f: true, k: "a", cut: "curly", skin: 1, hair: 1, top: R[0], legs: C[0], bare: true, a: [-150, -14], c: [-14, -8] }), 1.04) + tx(196, 216, "10", "#FFFAF2", 38)) + g("bl", at(150, 350, ball(24))) + [[54, 300, 1], [340, 300, -1], [48, 168, 1], [352, 172, -1]].map((q) => g("cm", at(q[0]!, q[1]!, camera(), 0.52))).join("") + [[92, 262], [302, 262], [88, 128], [312, 132]].map((q) => g("fl", at(q[0]!, q[1]!, glint(28, TN)))).join("") + g("st", at(196, 34, star(19, TN))),
    play: (s) => (A(s, ".a", FROM(0, 30), 420, 60), A(s, ".bl", SHOW, 300, 200), A(s, ".cm", POP, 380, 420, 120), A(s, ".fl", (i) => [SC(0, 0, { opacity: 0 }), SC(1.4, 1.4, { opacity: 1 }), SC(0.3, 0.3, { opacity: 0 }), SC(i % 2 ? 0.3 : 1.3, i % 2 ? 0.3 : 1.3, { opacity: i % 2 ? 0 : 1 }), { transform: "none", opacity: 1 }], 1000, 900, 90), A(s, ".st", POP, 400, 1500), 2150),
  },
  popular: {
    svg: () => g("nt", ln("M166 236V104M262 214V82", R[0], 12) + p("M160 100L268 76V104L160 128z", R[0]) + el(144, 236, 29, 21, R[0], 'transform="rotate(-18 144 236)"') + el(240, 214, 29, 21, R[0], 'transform="rotate(-18 240 214)"')) + [[60, 90, 22], [112, 46, 17], [330, 84, 24], [286, 40, 17], [42, 168, 15], [360, 160, 16], [306, 150, 18], [98, 144, 18]].map((q) => g("h", at(q[0]!, q[1]!, heart(q[2]!)))).join("") + [[44, B[0], 0], [106, P[0], 1], [168, G[0], 3], [230, W[0], 0], [292, B[1], 1], [354, R[1], 0]].map((q) => g("p", at(q[0] as number, 372, backOf(q[1] as string, HAIR[q[2] as number]!), 0.84))).join("") + g("hd", ln("M22 306L14 268M126 306L136 266M190 306L184 268M270 306L282 266M334 306L342 270", SKIN[0][0], 9)),
    play: (s) => (A(s, ".nt", POP, 460, 60), A(s, ".p", FROM(0, 50), 380, 350, 60), A(s, ".hd", FROM(0, 50), 380, 650), A(s, ".h", [T(0, 90, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 750, 90), A(s, ".p", [N, T(0, -9), N, T(0, -9), N], 900, 1050, 50), 2250),
  },
  local: {
    svg: () => g("st", at(250, 372, stall(R[0]), 0.98)) + g("hs", at(62, 372, house(B[1], B[2], R[0]), 0.56)) + g("pt", `<path d="M62 246C80 190 180 90 236 100" fill="none" stroke="${TN}" stroke-width="9" stroke-dasharray="2 17" stroke-linecap="round"/>`) + g("pn", at(250, 122, pin(0.62))) + g("tx", rc(10, 128, 104, 44, C[0], 8) + tx(62, 160, "200 m", K, 28)),
    play: (s) => (A(s, ".hs", RISE, 420, 60), A(s, ".pt", WIPE("l"), 520, 450, 0, "linear"), A(s, ".st", RISE, 520, 700), A(s, ".pn", DROP(60), 440, 1150), A(s, ".tx", POP, 380, 1400), 1850),
  },
  correct: {
    svg: () => g("pp", rc(44, 70, 312, 210, C[0], 9) + tx(200, 196, "7 × 8 = 56", K, 56) + ln("M76 230H324", C[2], 6)) + g("ok", ci(300, 288, 66, G[1]) + tick(300, 288, 32, "#FFFAF2", 17)),
    play: (s) => (A(s, ".pp", FROM(0, 30), 420, 60), A(s, ".ok", [SC(2, 2, { opacity: 0 }), SC(0.94, 0.94, { opacity: 1, offset: 0.7 }), { transform: "none", opacity: 1 }], 460, 700), A(s, ".ok .dr", DRAW, 320, 1050), 1600),
  },
  perfect: {
    svg: () => g("su", at(80, 82, sun(42))) + g("tr", at(312, 360, tree(270), 1)) + g("bl", p("M36 372L92 312H300L356 372z", R[0]) + p("M106 372L132 312H172L160 372zM222 372L216 312H254L282 372z", C[0]) + p("M62 344H330L342 356H50z", C[0], 'opacity=".7"')) + g("bk", at(166, 344, p("M-48 -46H48L38 0H-38z", W[0]) + ln("M-42 -30H42M-38 -14H38", W[2], 5) + `<path d="M-36 -46C-36 -96 36 -96 36 -46" fill="none" stroke="${W[2]}" stroke-width="8"/>`)) + g("ap", at(244, 340, apple(15)) + at(92, 350, cup(C[0], C[1]), 0.4)) + g("tn", tx(196, 92, "24°", TN, 58)) + g("bf", at(226, 176, butterfly(), 0.42)),
    play: (s) => (A(s, ".su", POP, 440, 60), A(s, ".tr", RISE, 520, 200), A(s, ".bl", SHOW, 340, 600), A(s, ".bk", DROP(50), 420, 850), A(s, ".ap", DROP(40), 380, 1100), A(s, ".tn", POP, 420, 1250), A(s, ".bf", [T(70, -50, { opacity: 0 }), T(30, 14, { opacity: 1 }), { transform: "none", opacity: 1 }], 700, 1150), 1950),
  },
  final: {
    svg: () => g("l1", ln("M40 92H84V148H40M84 120H128M40 232H84V288H40M84 260H128", M[1], 8)) + g("r1", ln("M360 92H316V148H360M316 120H272M360 232H316V288H360M316 260H272", M[1], 8)) + g("l2", ln("M128 120V260M128 190H160", TN, 10)) + g("r2", ln("M272 120V260M272 190H240", TN, 10)) + g("tr", at(200, 256, trophy(), 0.72)) + g("lb", rc(116, 316, 168, 50, R[0], 8) + tx(200, 353, "FINAL", "#FFFAF2", 38)) + [[34, 92, R[0]], [34, 148, B[0]], [34, 232, G[0]], [34, 288, C[1]], [366, 92, W[0]], [366, 148, P[0]], [366, 232, B[1]], [366, 288, M[2]]].map((q) => g("t", ci(q[0] as number, q[1] as number, 15, q[2] as string))).join(""),
    play: (s) => (A(s, ".t", POP, 320, 60, 40), A(s, ".l1", WIPE("l"), 420, 450), A(s, ".r1", WIPE("r"), 420, 450), A(s, ".l2", WIPE("l"), 360, 850), A(s, ".r2", WIPE("r"), 360, 850), A(s, ".tr", POP, 460, 1150), A(s, ".lb", FROM(0, 30), 380, 1400), 1900),
  },
  total: {
    svg: () => g("rc", p("M96 34H304V356L282 340L260 356L238 340L216 356L194 340L172 356L150 340L128 356L106 340L96 356z", C[0])) + [[92, apple(15), "$20"], [142, bread(), "$18"], [192, milk(), "$12"]].map((q, i) => g("rw", at(136, (q[0] as number) + [-2, 10, 14][i]!, q[1] as string, [1, 0.3, 0.26][i]!) + rc(166, (q[0] as number) - 5, 46, 9, C[2], 4) + tx(262, (q[0] as number) + 9, q[2] as string, K, 32))).join("") + g("ln", ln("M118 226H282", K, 6)) + g("tt", rc(108, 246, 184, 60, R[0], 8) + tx(200, 290, "= $50", "#FFFAF2", 46)),
    play: (s) => (A(s, ".rc", WIPE("t"), 520, 60), A(s, ".rw", FROM(-30, 0), 340, 450, 230), A(s, ".ln", WIPE("l"), 260, 1150), A(s, ".tt", POP, 460, 1350), 1900),
  },
  common: {
    svg: () => [[78, 196, "short", 0, B[1], 1], [200, 196, "short", 1, G[1], 1], [322, 196, "long", 0, M[1], 0], [78, 352, "long", 3, M[1], 0], [200, 352, "short", 3, R[0], 1], [322, 352, "beard", 1, W[1], 1]].map((q) => g(q[5] ? "a" : "o", at(q[0] as number, (q[1] as number) - 40, bust({ cut: q[2] as "short", hair: q[3] as number, top: q[4] as string, grey: !q[5] }), 0.94))).join("") + [[78, 196], [200, 196], [200, 352], [322, 352]].map((q) => g("nm", rc(q[0]! - 47, q[1]! - 20, 94, 32, C[0], 5) + rc(q[0]! - 47, q[1]! - 20, 94, 8, R[0], 3) + tx(q[0]!, q[1]! + 7, "Ahmed", K, 23))).join(""),
    play: (s) => (A(s, ".a", FROM(0, 24), 360, 60, 90), A(s, ".o", FROM(0, 24), 360, 240, 90), A(s, ".nm", POP, 380, 750, 200), 1850),
  },
  available: {
    svg: () => g("dw0", at(150, 372, door(B[1], B[2]), 1.5)) + g("sn", ln("M218 232V262", K, 5) + rc(178, 258, 96, 62, G[1], 8) + tx(226, 300, "FREE", "#FFFAF2", 31)) + g("mo", at(330, 98, moon(30))) + g("ky", at(330, 236, key(), 0.68)) + g("ok", ci(330, 316, 28, G[1]) + tick(330, 316, 13, "#FFFAF2", 9)),
    play: (s) => (A(s, ".dw0", FROM(0, 24), 420, 60), A(s, ".mo", DROP(40), 400, 350), A(s, ".sn", DROP(40), 420, 700), A(s, ".sn", [RO(-9), RO(7), RO(-4), N].map((k) => ({ ...k, transformOrigin: "42% 0" })), 700, 1000), A(s, ".ky", POP, 380, 1200), A(s, ".ok", POP, 400, 1450), 1900),
  },
  necessary: {
    svg: () => g("ls", rc(150, 40, 220, 322, C[0], 9) + rc(218, 26, 84, 30, M[2], 7)) + [[106, 0], [184, 1], [258, 1], [322, 1]].map((q, i) => g("rw", `<rect x="172" y="${q[0]! - 15}" width="30" height="30" rx="5" fill="none" stroke="${q[1] ? C[2] : R[0]}" stroke-width="6"/>` + (i ? rc(220, q[0]! - 6, [104, 84, 118][i - 1]!, 12, C[2], 5) : tx(288, 114, "PASSPORT", R[0], 23)))).join("") + g("ps", at(88, 236, `<g transform="rotate(-9)">${rc(-62, -90, 124, 180, B[2], 9) + rc(-62, -90, 16, 180, B[3], 6) + at(8, -10, globe(28), 1) + ln("M-18 46H34", W[0], 6)}</g>`)) + g("ex", at(88, 86, tx(0, 20, "!", TN, 96))) + g("tk", tick(188, 104, 15, R[0], 9)),
    play: (s) => (A(s, ".ls", FROM(30, 0), 420, 60), A(s, ".rw", SHOW, 260, 400, 90), A(s, ".ps", [{ transform: "translate(-60px,40px) rotate(-20deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 520, 800), A(s, ".tk .dr", DRAW, 300, 1300), A(s, ".ex", POP, 440, 1450), 1950),
  },
  useful: {
    svg: () => g("mp", at(200, 214, mapSheet("M-104 58C-60 20 -40 60 -8 22S40 -10 60 -34"), 1.16)) + g("me", ci(80, 282, 14, B[1]) + ci(80, 282, 6, "#FFFAF2")) + g("pn", at(270, 176, pin(0.72))) + g("tb", at(344, 316, thumb(B[1]), 0.6)),
    play: (s) => (A(s, ".mp", [SC(0.25, 1, { opacity: 0 }), SC(1.03, 1, { opacity: 1 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 600, 60), A(s, ".me", POP, 340, 550), A(s, ".rt", WIPE("l"), 720, 800, 0, "linear"), A(s, ".pn", DROP(60), 420, 1300), A(s, ".tb", FROM(40, 30), 400, 1500), 1950),
  },
  normal: {
    svg: () => [[74, 0, "short", B[1], 0], [200, 1, "long", R[0], 1], [326, 3, "short", G[1], 0]].map((q, i) => g("f", at(q[0] as number, 206, face({ hair: q[1] as number, cut: q[2] as "short", eyes: "side", mouth: "sad", brows: "sad", top: q[3] as string, skin: q[4] as 0 }), 0.56) + at((q[0] as number) + 40, 150 - (i % 2) * 4, drop(9)))).join("") + rc(16, 292, 368, 14, W[1], 5) + rc(42, 306, 13, 66, W[2]) + rc(345, 306, 13, 66, W[2]) + [74, 200, 326].map((x) => g("pp", p(`M${x - 40} 292L${x - 30} 270H${x + 42}L${x + 36} 292z`, C[0]) + ln(`M${x - 18} 279H${x + 26}`, C[2], 4))).join("") + g("bk", `<path d="M40 104V84H360V104" fill="none" stroke="${TN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` + ci(200, 60, 24, G[1]) + tick(200, 60, 11, "#FFFAF2", 8)),
    play: (s) => (A(s, ".pp", SHOW, 260, 60), A(s, ".f", FROM(0, 24), 400, 150, 260), A(s, ".bk", FROM(0, -20), 420, 1300), 1800),
  },
  natural: {
    svg: () => p("M64 136H220L204 366H80z", S[0], 'opacity=".35"') + clip("M66 160H218L204 362H80z", g("jc", rc(60, 214, 164, 160, "#E09A5A") + rc(60, 208, 164, 11, "#EDB882"))) + ln("M64 136L80 366H204L220 136", S[1], 8) + ln("M178 88L142 330", R[0], 10) + g("or", ci(300, 286, 62, "#D98055") + ci(300, 286, 50, "#EDB882") + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => p("M0 -6L-14 -40C-8 -46 8 -46 14 -40z", "#E09A5A", `transform="translate(300 286) rotate(${a})"`)).join("")) + g("lf", at(300, 226, leaf(), 0.9, 0.9, 40)) + g("pc", tx(300, 128, "100%", G[0], 54)),
    play: (s) => (A(s, ".or", POP, 460, 60), A(s, ".lf", POP, 380, 420), A(s, ".jc", [T(0, 160), N], 900, 500, 0, IO), A(s, ".pc", POP, 440, 1300), 1800),
  },
};
