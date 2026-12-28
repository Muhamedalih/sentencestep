/* Stage 18, part 2: getting work, doing it and being paid for it */
import { A, at, B, bend, C, ci, clip, DRAW, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, book, box, briefcase, bust, cash, clock, coin, coins, cross, cup, drop, gear, glint, globe, hand, heart, helmet, laptop, leaf, moon, note, page, pen, plant, sun, table, tick, tree, truck } from "../props";
import { barrow, diploma, easel, factory, folder, gradCap, lapel, seated, tune } from "../props-late";

const suit = { top: B[3], top2: "#26405F", legs: B[3], legs2: "#26405F", shoe: K };
const over = "#D98055";

export const PICS: Record<string, Pic> = {
  recruit: {
    svg: () => [58, 142, 226].map((x) => g("so", at(x, 372, man({ f: true, k: "v", top: G[2], legs: G[2], shoe: K, cut: "bald", a: [-5, 3], c: [-5, 3] }), 0.98) + at(x, 82, helmet(G[1]), 0.62))).join("") + at(326, 372, man({ f: true, k: "a", top: R[0], a: [-5, 3], c: [-5, 3] }), 0.98) + g("hm", at(326, 82, helmet(G[1]), 0.62)),
    play: (s) => (A(s, ".so", FROM(0, 30), 380, 60, 130), A(s, ".a", [T(110, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 800, 500, 0, "ease-out"), A(s, ".hm", DROP(90), 520, 1250), A(s, ".a", [N, SC(1, 0.97), N ], 260, 1700), 2050),
  },
  candidate: {
    svg: () => at(74, 372, seated({ k: "a", ...suit, a: [40, 40], c: [44, 36], chest: lapel(), hair: 1 }, W[1], W[2]), 0.98) + at(228, 372, table(150, 100, W[1], W[2])) + at(336, 372, seated({ k: "z", top: G[1], top2: G[2], cut: "bun", hair: 2, a: [52, 46], c: [30, 80] }, B[3], "#26405F"), 0.98, -0.98) + g("cv", at(214, 208, rc(-58, -148, 116, 148, "var(--pw,#FFFAF2)", 6) + rc(-46, -134, 44, 50, S[0], 3) + ci(-24, -114, 11, B[1]) + p("M-42 -84C-42 -102 -6 -102 -6 -84z", B[1]) + rc(8, -128, 40, 8, C[2], 4) + rc(8, -110, 30, 8, C[2], 4) + [-68, -50, -32].map((y, i) => rc(-46, y, i === 2 ? 56 : 92, 8, C[2], 4)).join(""))),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".z", SHOW, 300, 200), A(s, ".cv", [T(-70, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 500), bend(s, ".zb", [46, 70, 46, 66, 46], 1000, 1100), A(s, ".zh", [N, RO(7), N, RO(7), N], 900, 1150), 2150),
  },
  applicant: {
    svg: () => [[60, M[1], M[2]], [142, M[1], M[2]]].map((q, i) => g("qu", at(q[0] as number, 372, man({ k: "q" + i, top: q[1] as string, top2: q[2] as string, legs: M[2], legs2: M[3], hair: 1, a: [30, 76], c: [4, 10], hold: `<g transform="rotate(-70)">${rc(-20, -46, 40, 52, C[0], 3) + rc(-13, -36, 26, 4, C[2]) + rc(-13, -26, 26, 4, C[2])}</g>` }), 0.92))).join("") + at(226, 372, man({ k: "a", top: R[0], top2: R[1], a: [68, 34], c: [6, 14] }), 0.92) + rc(306, 256, 84, 14, W[1], 4) + rc(314, 270, 70, 102, W[2]) + g("fm", at(316, 186, rc(-50, -84, 100, 128, "var(--pw,#FFFAF2)", 5) + rc(-38, -72, 30, 34, S[0], 3) + ci(-23, -60, 7, B[1]) + p("M-35 -38C-35 -50 -11 -50 -11 -38z", B[1]) + rc(4, -68, 34, 6, C[2], 3) + rc(4, -54, 26, 6, C[2], 3) + [-26, -8, 10, 28].map((y) => rc(-38, y - 3, 11, 11, C[2], 2) + rc(-20, y, 56, 6, C[2], 3)).join(""))) + g("tk", [-26, -8, 10].map((y) => tick(284, 186 + y + 2, 8, G[1], 5)).join("")),
    play: (s) => (A(s, ".qu", FROM(-40, 0), 420, 60, 130), walk(s, "a", -60, 600, 200, 3), bend(s, ".aa", [10, 68], 420, 800), A(s, ".fm", [T(-60, 30, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 850), A(s, ".tk .dr", DRAW, 240, 1350, 180), 2100),
  },
  qualification: {
    svg: () => g("dp", at(196, 252, diploma(), 1.4)) + g("cp", at(200, 84, gradCap(), 1.5)),
    play: (s) => (A(s, ".dp", FROM(0, 60), 480, 60), A(s, ".cp", [{ transform: "translate(60px,-120px) rotate(40deg)", opacity: 0 }, { transform: "translate(20px,-40px) rotate(-16deg)", opacity: 1, offset: 0.55 }, { transform: "none", opacity: 1 }], 900, 600), 1650),
  },
  competent: {
    svg: () => g("bad", `<g transform="rotate(20 96 92)">${rc(22, 88, 148, 14, M[1], 3)}</g>` + at(150, 162, cup(M[0], M[1]), 0.5, 0.5, 70) + at(100, 92, `<g transform="rotate(20)">${book(M[0], M[2], 34, 66)}</g>`) + at(92, 372, man({ f: true, k: "a", top: M[1], legs: M[2], hair: 1, a: [-34, -96], c: [-12, 6] }), 0.68) + cross(160, 344, 20, R[0], 12)) + g("ok", rc(224, 96, 160, 14, W[1], 3) + rc(240, 110, 10, 20, W[2]) + rc(358, 110, 10, 20, W[2]) + at(246, 96, book(B[1], B[2], 28, 76)) + at(276, 96, book(R[0], R[1], 30, 86)) + at(346, 96, plant(), 0.44)) + at(292, 372, man({ f: true, k: "z", top: over, legs: B[2], a: [-26, 100], c: [-10, 6] }), 0.74) + g("tk", tick(364, 338, 26, G[1], 15)),
    play: (s) => (A(s, ".bad", SHOW, 380, 60), A(s, ".z", FROM(30, 0), 400, 450), A(s, ".ok", [T(0, 24, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 800), A(s, ".tk .dr", DRAW, 420, 1350), 1900),
  },
  employer: {
    svg: () => g("nt", at(204, 188, note(92), 1)) + at(104, 372, man({ k: "a", ...suit, hair: 2, a: [56, 26], c: [4, 14], chest: lapel() }), 1.14) + at(306, 372, man({ k: "z", top: over, top2: "#B9683F", legs: B[1], legs2: B[2], cut: "bald", a: [50, 34], c: [4, 12] }), 1, -1) + g("hx", at(304, 108, helmet(R[0]), 0.68, -0.68)),
    play: (s) => (A(s, ".a", FROM(-40, 0), 420, 60), A(s, ".z", FROM(-30, 0), 420, 200), A(s, ".hx", FROM(30, 0), 420, 200), bend(s, ".aa", [-6, 56], 520, 550), A(s, ".nt", [T(-50, 40, { opacity: 0 }), T(-6, 0, { opacity: 1, offset: 0.6 }), T(18, 2, { offset: 0.85 }), { transform: "none", opacity: 1 }], 900, 700), A(s, ".zh", [N, RO(8), N], 460, 1550), 2100),
  },
  employ: {
    svg: () => g("fc", at(256, 372, factory(R[0], R[1]), 1.16)) + g("sg", rc(184, 128, 9, 100, M[2]) + rc(282, 128, 9, 120, M[2]) + rc(162, 88, 152, 60, C[0], 7) + tx(238, 132, "JOBS", G[1], 44)) + [[44, G[1], G[2], 0], [98, B[1], B[2], 1], [152, C[1], C[2], 0]].map((q, i) => at(q[0] as number, 372, man({ k: "w" + i, top: q[1] as string, top2: q[2] as string, hair: q[3] as number, a: [18, 10], c: [-18, 14], l: [20, 4], n: [-18, 16] }), 0.62)).join("") + [44, 98, 152].map((x) => g("hx", at(x + 1, 205, helmet(over), 0.44))).join(""),
    play: (s) => (A(s, ".fc", RISE, 460, 60), A(s, ".sg", DROP(50), 420, 450), [0, 1, 2].forEach((i) => (walk(s, "w" + i, -120, 1000, 700, 5), A(s, ".w" + i, SHOW, 200, 700))), A(s, ".hx", DROP(60), 420, 1500, 120), 2200),
  },
  employment: {
    svg: () => g("np", `<g transform="rotate(-4 200 200)">${rc(50, 34, 300, 324, C[1], 5) + rc(42, 28, 300, 324, C[0], 5) + tx(192, 88, "JOBS", K, 56) + rc(58, 102, 268, 5, K) + [[58, 122], [202, 122], [58, 236], [202, 236]].map((q, i) => rc(q[0]!, q[1]!, 124, 100, "none", 4, `stroke="${C[2]}" stroke-width="4"`) + at(q[0]! + 32, q[1]! + 58, [briefcase(), helmet(over), gear(40), truck(M[0], B[1])][i]!, [0.26, 0.44, 0.5, 0.2][i]!) + rc(q[0]! + 64, q[1]! + 22, 48, 7, C[2], 3) + rc(q[0]! + 64, q[1]! + 38, 38, 7, C[2], 3) + rc(q[0]! + 14, q[1]! + 74, 96, 7, C[2], 3)).join("")}</g>`) + g("rg", `<ellipse cx="258" cy="164" rx="82" ry="68" fill="none" stroke="${R[0]}" stroke-width="10" pathLength="1" class="_dr"/>`) + g("pn", at(312, 118, pen(R[0], R[2]), 1.15)),
    play: (s) => (A(s, ".np", FROM(0, 50), 460, 60), A(s, ".dr", DRAW, 900, 800, 0, "linear"), A(s, ".pn", [T(28, 46, { opacity: 0 }), T(28, 46, { opacity: 1, offset: 0.1 }), T(-54, 114, { offset: 0.32 }), T(-136, 46, { offset: 0.55 }), T(-54, -22, { offset: 0.78 }), { transform: "none", opacity: 1 }], 1080, 700, 0, "linear"), 1900),
  },
  retirement: {
    svg: () => g("es", at(294, 372, easel(clip("M-66 -54H66V54H-66z", rc(-66, -54, 132, 108, S[0]) + g("pt", at(34, -26, ci(0, 0, 14, "#E38C74")) + p("M-66 20C-30 -14 10 24 66 -4V54H-66z", G[0]) + p("M-66 40C-20 14 30 44 66 24V54H-66z", G[1]) + at(-34, 34, tree(60))))), 1.16)) + at(120, 372, seated({ k: "a", top: R[0], top2: R[1], hair: 2, a: [62, 40], c: [34, 60], hold: `<g transform="rotate(-60)">${rc(-3, -6, 6, 40, W[2], 3) + rc(-5, -26, 10, 22, B[1], 4)}</g>` }, W[1], W[2]), 1.12) + g("su", at(56, 62, sun(28))),
    play: (s) => (A(s, ".su", POP, 420, 60), A(s, ".pt", WIPE("l"), 1500, 400, 0, "linear"), bend(s, ".aa", [50, 74, 48, 76, 52, 62], 1700, 300), bend(s, ".ab", [46, 30, 50, 28, 44, 40], 1700, 300), 2150),
  },
  trainee: {
    svg: () => rc(232, 150, 150, 222, M[2], 10) + rc(334, 150, 48, 222, M[3], 10) + rc(250, 170, 74, 50, S[0], 4) + ci(264, 246, 10, R[0]) + ci(292, 246, 10, G[0]) + ci(320, 246, 10, over) + g("gr", at(286, 308, gear(30, M[0], M[3])), [286, 308]) + g("lv", ln("M352 262L330 214", M[0], 9) + ci(330, 212, 11, R[0]), [352, 262]) + at(60, 372, man({ k: "o", top: B[1], top2: B[2], cut: "bald", hair: 2, a: [62, 22], c: [4, 14] }), 1.04) + at(60, 101, helmet("var(--pw,#FFFAF2)"), 0.68) + at(166, 372, man({ k: "a", top: over, top2: "#B9683F", cut: "bald", skin: 1, a: [70, 28], c: [50, 50], head: 4 }), 0.9) + at(168, 138, helmet(G[0]), 0.62),
    play: (s) => (bend(s, ".oa", [6, 62], 560, 200), bend(s, ".aa", [10, 10, 70], 900, 600), A(s, ".gr", [RO(0), RO(0, { offset: 0.5 }), RO(270)], 2100, 0, 0, "linear"), A(s, ".lv", [RO(30), RO(30), N], 700, 900), 2150),
  },
  supervisor: {
    svg: () => rc(18, 180, 128, 14, W[1], 3) + rc(28, 194, 14, 178, W[2]) + rc(120, 194, 14, 178, W[2]) + ln("M42 226L120 262M42 298L120 334", W[2], 7) + at(80, 180, man({ k: "a", ...suit, a: [40, 84], c: [44, 70], head: 14, chest: lapel(), hold: `<g transform="rotate(-96)">${rc(-26, -52, 52, 66, W[0], 4) + rc(-20, -44, 40, 52, C[0], 2) + rc(-12, -34, 24, 4, C[2]) + rc(-12, -24, 24, 4, C[2]) + rc(-10, -57, 20, 10, M[2], 3)}</g>` }), 0.56) + [[220, G[1], G[2]], [318, R[0], R[1]]].map((q, i) => at(q[0] as number, 372, seated({ k: "w" + i, top: q[1] as string, top2: q[2] as string, a: [44, 44], c: [50, 38], head: 8 }, M[2], M[3]), 0.6) + at((q[0] as number) + 48, 372, table(56, 60, W[1], W[2]) + at(4, -60, laptop("", B[0]), 0.22))).join("") + g("ey", ln("M120 40L300 210M120 40L212 210", TN, 5, 'stroke-dasharray="10 12"')),
    play: (s) => (A(s, ".a", DROP(40), 460, 60), A(s, ".ey", WIPE("t"), 700, 700, 0, IO), A(s, ".ah", [RO(-14), RO(-14), RO(8), RO(-4), N], 1500, 600), bend(s, ".w0b", [36, 52, 36, 52, 44], 1700, 300), bend(s, ".w1b", [52, 36, 52, 36, 44], 1700, 300), 2200),
  },
  supervise: {
    svg: () => p("M112 292H400V372H112z", B[0]) + p("M112 292H400V304H112z", S[1]) + p("M0 280H124V372H0z", C[1]) + p("M0 280H124V292H0z", C[0]) + at(66, 280, man({ k: "a", top: "var(--pw,#FFFAF2)", top2: C[1], legs: "var(--pw,#FFFAF2)", legs2: C[1], cut: "bun", a: [26, 100], c: [-4, 10], head: 10 }), 0.88) + [[190, 0, 0], [270, 1, 1], [348, 0, 2]].map((q) => g("kd", at(q[0]!, 296, ln("M-30 -6C-34 -30 -26 -40 -20 -44M30 -6C34 -30 26 -40 20 -44", SKIN[q[2] as 0][0], 9) + el(0, -26, 19, 22, SKIN[q[2] as 0][0]) + p("M-19 -28C-22 -58 22 -58 19 -28C10 -40 -10 -40 -19 -28z", HAIR[q[1]!]!)))).join("") + g("wv", ln("M120 300C136 290 150 290 166 300S196 310 212 300S242 290 258 300S288 310 304 300S334 290 350 300S380 310 398 300", "#FFFAF2", 5)) + g("ey", ln("M122 62L186 212M128 56L262 212M132 50L340 210", TN, 6, 'stroke-dasharray="11 13"')) + g("rg", at(350, 354, `<circle r="26" fill="none" stroke="${R[0]}" stroke-width="13"/><circle r="26" fill="none" stroke="#FFFAF2" stroke-width="13" stroke-dasharray="20 21"/>`, 0.7, 1)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 420, 60), A(s, ".kd", [T(0, 6), T(0, -8), T(0, 6), T(0, -6), N], 2000, 100, 100), A(s, ".wv", [T(-14, 0), T(8, 0), T(-8, 0), N], 2000, 100), A(s, ".ey", WIPE("l"), 800, 650, 0, IO), A(s, ".ah", [RO(12), RO(12), RO(-4), N], 1300, 600), 2150),
  },
  labor: {
    svg: () => g("mv", at(124, 372, man({ k: "a", top: over, top2: "#B9683F", legs: B[1], legs2: B[2], cut: "bald", bare: true, a: [38, 26], c: [42, 24], l: [30, -8], n: [-28, 16], lean: 16 }), 1.06) + at(174, 91, helmet(over), 0.7) + at(276, 372, barrow([[-30, -84], [2, -84], [34, -84], [-14, -102], [18, -102], [2, -120]].map((q) => rc(q[0]! - 15, q[1]! - 8, 30, 16, R[0], 2) + rc(q[0]! - 15, q[1]! + 3, 30, 5, R[1])).join("")), 1.16)) + [[122, 92], [108, 122], [128, 64]].map((q) => g("dp", at(q[0]!, q[1]!, drop(8)))).join(""),
    play: (s) => (A(s, ".mv", [T(-190, 0), N], 1700, 60, 0, "linear"), walk(s, "a", 0, 1700, 60, 7), A(s, ".wh", [RO(-540), N], 1700, 60, 0, "linear"), A(s, ".dp", FROM(14, -14), 320, 1500, 130), 2150),
  },
  wage: {
    svg: () => g("ck", at(112, 170, clock(94, 9, 0, B[1]) + g("wd", p("M0 0V-79A79 79 0 0 1 39.500 -68.400z", TN, 'opacity=".0"')))) + g("hr", tx(112, 326, "1 h", TN, 54)) + g("eq", rc(222, 156, 42, 13, TN, 5) + rc(222, 184, 42, 13, TN, 5)) + g("nt", at(330, 150, note(122))) + g("nt", at(330, 198, coin(24))) + g("n9", tx(330, 326, "$9", G[0], 54)),
    play: (s) => (A(s, ".ck", POP, 420, 60), A(s, ".mh", [RO(-360), RO(0)], 900, 450, 0, IO), A(s, ".hh", [RO(240), RO(270)], 900, 450, 0, IO), A(s, ".hr", SHOW, 300, 1200), A(s, ".eq", SHOW, 200, 1350), A(s, ".nt", DROP(60), 380, 1450, 150), A(s, ".n9", POP, 360, 1800), 2250),
  },
  pension: {
    svg: () => at(96, 372, man({ f: true, k: "a", top: P[1], dress: P[1], cut: "bun", hair: 2, c: [-16, -4], a: [-34, -66] }), 1) + g("cn", ln("M36 238V368", W[2], 8) + ln("M36 238C36 224 20 224 18 236", W[2], 8)) + g("pg", at(302, 190, page(tx(0, -44, "1", K, 84), 150, 160, B[1]))) + g("cs", at(262, 372, cash(3, 104))) + g("cs", at(346, 372, coins(3, 24))) + g("ar", arrow(296, 226, 296, 286, TN, 12)),
    play: (s) => (A(s, ".a", FROM(0, 30), 420, 60), A(s, ".cn", FROM(0, 30), 420, 60), A(s, ".pg", POP, 440, 450), A(s, ".ar", FROM(0, -30), 380, 950), A(s, ".cs", [T(0, -50, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1200, 220), 1950),
  },
  bonus: {
    svg: () => g("st", at(102, 372, cash(8, 150))) + g("pl", rc(196, 296, 50, 14, TN, 5) + rc(214, 278, 14, 50, TN, 5)) + g("bn", at(316, 372, cash(5, 128) + rc(-11, -78, 22, 78, R[0]) + p("M0 -78C-24 -116 -62 -110 -54 -88C-48 -76 -20 -78 0 -78zM0 -78C24 -116 62 -110 54 -88C48 -76 20 -78 0 -78z", R[0]) + ci(0, -80, 9, R[2]))) + g("pg", at(110, 206, page(tx(0, -40, "31", K, 74), 150, 152))) + [[262, 220, 15], [372, 226, 19], [316, 196, 13]].map((q) => g("gl", at(q[0]!, q[1]!, glint(q[2]!, TN)))).join(""),
    play: (s) => (A(s, ".pg", POP, 420, 60), A(s, ".st .nt", DROP(70), 280, 350, 60), A(s, ".pl", POP, 340, 1050), A(s, ".bn", DROP(110), 540, 1250), A(s, ".gl", POP, 320, 1700, 90), 2150),
  },
  incentive: {
    svg: () => at(-32, 0, g("mv", at(140, 372, man({ k: "a", top: B[1], top2: B[2], a: [54, 78], c: [-44, 72], l: [50, -10], n: [-34, 52], lean: 14, back: ln("M-6 -30L-34 -128C10 -170 90 -176 160 -160", W[2], 7) }), 1.04)) + g("cr", g("sw", ln("M334 88V150", C[2], 4) + at(334, 176, note(96)), [334, 88]))),
    play: (s) => (A(s, ".mv", [T(-150, 0), N], 1800, 60, 0, "ease-out"), walk(s, "a", 0, 1800, 60, 9, 1), A(s, ".cr", [T(-150, 0), N], 1800, 60, 0, "ease-out"), A(s, ".sw", [RO(14), RO(-10), RO(10), RO(-8), RO(6), RO(-3), N], 1900, 60), 2000),
  },
  personnel: {
    svg: () => g("dr", rc(66, 58, 268, 314, M[2], 6) + rc(80, 74, 240, 298, M[0]) + rc(198, 74, 4, 298, M[2])) + g("cr", rc(168, 6, 64, 64, R[0], 8) + rc(193, 16, 14, 44, "#FFFAF2", 2) + rc(178, 31, 44, 14, "#FFFAF2", 2)) + [[96, "short", 2, 0, "var(--pw,#FFFAF2)", B[1]], [200, "bun", 0, 0, B[0], B[0]], [304, "short", 1, 2, G[0], G[0]]].map((q, i) => g("pp", at(q[0] as number, 372, man({ f: true, k: "p" + i, top: q[4] as string, legs: q[5] as string, cut: q[1] as "short", hair: q[2] as number, skin: q[3] as 0, a: [-8, 4], c: [-8, 4], chest: ln("M-14 -98L-2 -60L12 -98", i ? R[0] : M[2], 4) + rc(-14, -62, 24, 32, "#FFFAF2", 3) + rc(-9, -56, 14, 12, B[1], 2) + rc(-9, -40, 14, 4, C[2]) }), 0.96))).join(""),
    play: (s) => (A(s, ".dr", SHOW, 300, 60), A(s, ".cr", POP, 420, 300), A(s, ".pp", FROM(0, 40), 440, 650, 260), 1750),
  },
  assign: {
    svg: () => g("hn", at(180, 66, hand(B[3]), 1.2)) + [[70, G[0]], [200, B[0]], [330, R[0]]].map((q, i) => g("cd", at(q[0] as number, 202, rc(-48, -58, 96, 92, C[0], 8) + rc(-48, -58, 96, 14, q[1] as string, 6) + at(0, 2, [globe(24), at(0, 28, leaf(), 0.66), heart(20, R[0])][i]!)))).join("") + [70, 200, 330].map((x, i) => g("pp", at(x, 372, bust({ cut: (["short", "long", "short"] as const)[i]!, hair: [0, 1, 3][i]!, top: [G[1], B[1], R[0]][i]!, skin: ([0, 1, 0] as const)[i]! }), 1.02, 1.02))).join("").replace(/372\)/g, "314)"),
    play: (s) => (A(s, ".pp", FROM(0, 40), 380, 60, 90), A(s, ".hn", [T(-130, 0, { opacity: 0 }), T(-120, 0, { opacity: 1, offset: 0.2 }), T(-20, 0, { offset: 0.5 }), T(60, 0, { offset: 0.8 }), { transform: "none", opacity: 1 }], 1700, 350), A(s, ".cd", [{ transform: "translate(0,-110px) scale(.4)", opacity: 0 }, { transform: "none", opacity: 1 }], 460, 700, 380), 2150),
  },
  dedicate: {
    svg: () => g("mc", ln("M132 372V186", M[2], 6) + rc(104, 364, 56, 8, M[3], 4) + rc(124, 166, 26, 34, M[3], 12)) + at(76, 372, man({ k: "a", top: R[0], top2: R[1], a: [58, 48], c: [30, 70], head: -8 }), 1.04) + g("nt", at(176, 122, tune(TN, true), 0.8)) + g("nt", at(226, 76, tune(TN), 0.8)) + g("ht", at(276, 128, heart(30, R[0]))) + g("mo", at(318, 314, bust({ cut: "bun", hair: 2, top: P[1] }), 1.24)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".mc", FROM(-30, 0), 380, 60), A(s, ".mo", FROM(40, 0), 420, 250), A(s, ".nt", [{ transform: "translate(-60px,50px) scale(.3)", opacity: 0 }, { transform: "none", opacity: 1 }], 620, 650, 260), A(s, ".ht", [{ transform: "translate(-140px,30px) scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], 700, 1150), A(s, ".ht", [N, SC(1.14), N], 360, 1850), 2300),
  },
  dedication: {
    svg: () => rc(236, 30, 134, 124, B[3], 5) + rc(244, 38, 118, 108, "#26304A", 3) + rc(300, 38, 6, 108, B[3]) + g("mn", at(334, 74, moon(18))) + rc(130, 268, 260, 14, W[1], 4) + rc(146, 282, 12, 90, W[2]) + rc(362, 282, 12, 90, W[2]) + at(86, 372, seated({ k: "a", top: G[1], top2: G[2], cut: "bun", a: [50, 46], c: [40, 60], head: 14 }, W[1], W[2]), 1.08) + g("lp", ln("M176 268V214L206 184", M[2], 6) + p("M190 168L232 188L204 212z", R[0]) + rc(158, 262, 36, 7, M[2], 3)) + Array.from({ length: 7 }, (_, i) => g("pp", rc(286 + (i % 2) * 4, 256 - i * 13, 82, 11, i % 2 ? C[1] : C[0], 2))).join("") + g("wk", rc(196, 260, 66, 8, C[0], 2)) + g("ck", at(190, 82, clock(36, 11, 0))),
    play: (s) => (A(s, ".mh", [RO(-720), RO(0)], 1800, 100, 0, IO), A(s, ".hh", [RO(270), RO(330)], 1800, 100, 0, IO), A(s, ".mn", [T(-60, 40), N], 1800, 100, 0, IO), A(s, ".pp", [T(-80, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 320, 300, 230), bend(s, ".ab", [40, 52, 40, 52, 40, 46], 1800, 100), 2150),
  },
  productive: {
    svg: () => g("su", at(74, 66, sun(30))) + rc(120, 282, 270, 14, W[1], 4) + rc(136, 296, 12, 76, W[2]) + rc(362, 296, 12, 76, W[2]) + at(72, 372, seated({ k: "a", top: B[1], top2: B[2], a: [44, 44], c: [52, 36] }, W[1], W[2]), 0.92) + at(168, 282, laptop("", B[0]), 0.4) + Array.from({ length: 11 }, (_, i) => g("pp", rc(236 + ((i * 5) % 7), 268 - i * 17, 118, 14, i % 2 ? C[1] : C[0], 3))).join("") + g("tk", tick(296, 52, 30, G[1], 16)),
    play: (s) => (A(s, ".su", POP, 380, 60), bend(s, ".ab", [36, 54, 36, 54, 36, 54, 44], 1700, 100), bend(s, ".ad", [50, 30, 50, 30, 50, 30, 36], 1700, 100), A(s, ".pp", [T(-90, -20, { opacity: 0 }), { transform: "none", opacity: 1 }], 260, 250, 125), A(s, ".tk .dr", DRAW, 340, 1750), 2200),
  },
  efficiency: {
    svg: () => { const w = (deg: number) => { const a = ((deg - 90) * Math.PI) / 180; return deg >= 360 ? ci(0, 0, 50, R[0], 'opacity=".85"') : p(`M0 0V-50A50 50 0 ${deg > 180 ? 1 : 0} 1 ${(50 * Math.cos(a)).toFixed(1)} ${(50 * Math.sin(a)).toFixed(1)}z`, G[0]); }; const f = (d: number, c: string) => ci(0, 0, 66, c) + ci(0, 0, 55, "var(--pw,#FFFAF2)") + w(d) + ln("M0 0V-42", K, 6) + ci(0, 0, 6, K); return at(-10, 4, g("a", at(82, 104, f(360, M[1]))) + g("b1", at(212, 142, box(W[0], W[1], 76, 58))) + ln("M20 200H380", C[2], 4, 'stroke-dasharray="4 14"') + g("b", at(82, 296, f(90, G[1]))) + [[212, 334], [296, 334], [212, 268], [296, 268]].map((q) => g("b2", at(q[0]!, q[1]!, box(W[0], W[1], 76, 58)))).join("") + g("up", arrow(378, 336, 378, 220, TN, 13)), 0.99); },
    play: (s) => (A(s, ".a", POP, 380, 60), A(s, ".b1", DROP(40), 420, 700), A(s, ".b", POP, 380, 1000), A(s, ".b2", DROP(40), 300, 1200, 110), A(s, ".up", FROM(0, 50), 380, 1700), 2150),
  },
  delegate: {
    svg: () => at(82, 372, man({ k: "a", ...suit, a: [70, 14], c: [30, 80], chest: lapel() }), 1.14) + [[318, 124], [318, 248], [318, 372]].map((q, i) => g("pp", at(q[0]!, q[1]! - 30, bust({ cut: (["long", "short", "bun"] as const)[i]!, hair: [1, 0, 3][i]!, top: [R[0], G[1], W[1]][i]!, skin: ([1, 0, 0] as const)[i]! }), 0.66)) + g("fd", at(q[0]! - 74, q[1]!, folder([R[0], G[0], W[0]][i]!, [R[1], G[1], W[1]][i]!), 0.72))).join("") + g("ar", arrow(170, 128, 200, 100, TN, 9) + arrow(176, 212, 206, 222, TN, 9) + arrow(150, 268, 196, 316, TN, 9)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".pp", FROM(40, 0), 380, 250, 90), bend(s, ".aa", [20, 70], 460, 600), A(s, ".fd", (i) => [{ transform: `translate(-120px,${[96, -20, -140][i]}px) scale(.6)`, opacity: 0 }, { transform: "none", opacity: 1 }], 560, 800, 230), A(s, ".ar", SHOW, 360, 1700), 2150),
  },
  undertake: {
    svg: () => at(200, 372, man({ f: true, k: "a", top: R[0], bare: true, a: [-150, -14], c: [-150, -14], l: [-12, 8], n: [-12, 8] }), 0.84) + g("bk", rc(72, -4, 256, 106, M[2], 10) + p("M260 -4H318a10 10 0 0 1 10 10V92a10 10 0 0 1 -10 10H246z", M[3]) + tx(196, 70, "TASK", "#FFFAF2", 60)) + [[140, 170], [260, 164]].map((q) => g("dp", at(q[0]!, q[1]!, drop(8)))).join(""),
    play: (s) => (A(s, ".bk", [T(0, 270), T(0, 270, { offset: 0.2 }), T(0, 130, { offset: 0.55 }), T(0, -5, { offset: 0.9 }), N], 1500, 100, 0, IO), bend(s, ".aa", [30, 34, 80, 140, 150], 1500, 100), bend(s, ".ac", [-30, -34, -80, -140, -150], 1500, 100), A(s, ".dp", FROM(0, -16), 340, 1500, 140), 2050),
  },
};
