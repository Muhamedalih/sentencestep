/* Stage 17, part 2: ideas, limits and points of view */
import { A, at, B, bend, C, ci, dr, DRAW, DROP, FROM, G, g, HIDE, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, bolt, book, briefcase, brush, car, chefHat, cigarette, clapper, clock, cloud, coin, cross, door, drop, eye, glint, heart, helmet, house, lock, moon, mountain, openBook, pine, placard, plane, priceTag, rainFall, rays, star, suitcase, tick, tv, waterPump } from "../props";

export const PICS: Record<string, Pic> = {
  assumption: {
    svg: () => g("tp", rc(92, 34, 216, 84, B[1], 6) + rc(268, 34, 40, 84, B[2], 6) + tx(184, 93, "PLAN", "#FFFAF2", 54) + rc(92, 124, 216, 84, B[0], 6) + rc(268, 124, 40, 84, B[1], 6) + ln("M120 152H240M120 178H210", "#FFFAF2", 10), [308, 212]) + g("bs", `<rect x="96" y="216" width="208" height="152" rx="6" fill="none" stroke="${TN}" stroke-width="8" stroke-dasharray="20 14"/>` + tx(200, 334, "?", TN, 118)),
    play: (s) => (A(s, ".bs", SHOW, 340, 60), A(s, ".tp", DROP(120), 480, 350), A(s, ".tp", [RO(0), RO(7), RO(3), RO(9), RO(5), N], 1000, 950, 0, IO), A(s, ".bs", [{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], 700, 1000), 2000),
  },
  implication: {
    svg: () => g("a", at(76, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [60, 40], c: [10, 20] }), 0.94)) + g("b", at(326, 372, man({ k: "b", cut: "long", hair: 1, top: B[1], a: [16, 124], c: [-6, 10], head: 8 }), 0.94, -0.94)) + g("hd", `<rect x="120" y="14" width="152" height="72" rx="18" fill="none" stroke="${TN}" stroke-width="5" stroke-dasharray="9 10"/>` + tx(196, 64, "LAZY", TN, 42)) + g("sy", rc(114, 96, 150, 60, C[0], 18) + p("M128 146L108 170L156 152z", C[0]) + tx(189, 137, "Tired?", K, 34)),
    play: (s) => (["a", "b"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".sy", POP, 420, 400), A(s, ".hd", [T(-30, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 1050), bend(s, ".ba", [10, 124], 420, 1300), 1900),
  },
  interpretation: {
    svg: () => g("pm", rc(128, 214, 144, 158, C[0], 6) + tx(200, 246, "POEM", R[0], 24) + [0, 1, 2, 3, 4].map((i) => rc(148, 260 + i * 21, [96, 72, 104, 64, 88][i]!, 9, C[2], 4)).join("")) + g("a1", arrow(140, 204, 112, 168, TN, 10)) + g("a2", arrow(260, 204, 288, 168, TN, 10)) + g("t1", rc(14, 26, 164, 130, C[0], 44) + at(96, 90, heart(44, R[0]))) + g("t2", rc(222, 26, 164, 130, B[3], 44) + at(304, 90, moon(34), 1) + at(262, 62, glint(10)) + at(350, 122, glint(9))),
    play: (s) => (A(s, ".pm", RISE, 440, 60), A(s, ".a1", FROM(20, 24), 340, 500), A(s, ".t1", POP, 440, 700), A(s, ".a2", FROM(-20, 24), 340, 1050), A(s, ".t2", POP, 440, 1250), 1780),
  },
  evaluation: {
    svg: () => g("bt", rc(44, 226, 100, 146, C[0], 12) + rc(52, 196, 84, 32, R[0], 6) + rc(44, 262, 100, 62, B[0]) + rc(84, 272, 20, 42, "#FFFAF2", 2) + rc(73, 283, 42, 20, "#FFFAF2", 2)) + g("cp", rc(178, 190, 128, 182, W[1], 6) + rc(188, 206, 108, 156, "#FFFAF2", 2) + rc(214, 182, 56, 22, M[2], 5)) + [0, 1, 2, 3].map((i) => g("tk", tick(206, 232 + i * 34, 10, G[0], 8) + rc(226, 226 + i * 34, [58, 44, 54, 38][i]!, 10, C[2], 5))).join("") + g("y1", rc(40, 40, 140, 104, C[0], 8) + rc(40, 40, 140, 34, B[1], 8) + tx(110, 66, "YEAR", "#FFFAF2", 24) + tx(110, 132, "1", K, 54)) + g("y2", rc(212, 40, 140, 104, C[0], 8) + rc(212, 40, 140, 34, R[0], 8) + tx(282, 66, "YEAR", "#FFFAF2", 24) + tx(282, 132, "2", K, 54)),
    play: (s) => (A(s, ".bt", SHOW, 320, 60), A(s, ".cp", SHOW, 320, 200), A(s, ".y1", POP, 400, 450), A(s, ".y2", POP, 400, 1100), A(s, ".tk", WIPE("l"), 260, 700, 260, "linear"), 1900),
  },
  assessment: {
    svg: () => g("mt", at(268, 372, mountain(250, 190), 1)) + g("cl", at(284, 150, cloud(196, M[1])) + at(246, 208, bolt(TN), 0.9) + at(330, 206, bolt(TN), 0.7)) + g("a", at(82, 372, man({ k: "a", cut: "short", hair: 1, top: G[1], a: [34, 122], c: [-8, 10], back: rc(-46, -96, 32, 62, R[0], 8) }), 0.96)) + g("sy", rc(20, 14, 146, 58, C[0], 16) + p("M74 64L88 92L108 66z", C[0]) + tx(93, 57, "WAIT", R[0], 42)),
    play: (s) => (A(s, ".mt", SHOW, 320, 60), A(s, ".a", FROM(-50, 0), 480, 150), A(s, ".cl", [T(90, 0, { opacity: 0 }), T(-10, 0, { opacity: 1 }), N], 800, 500), bend(s, ".aa", [-8, 34], 420, 1000), A(s, ".sy", POP, 420, 1450), 1900),
  },
  recommendation: {
    svg: () => g("a", at(86, 372, man({ k: "a", cut: "short", hair: 2, top: B[1], a: [82, 12], c: [72, 24] }), 1.0)) + g("b", at(322, 372, man({ k: "b", child: true, cut: "long", hair: 0, top: R[0], a: [96, 20], c: [84, 30], back: rc(-46, -92, 32, 60, G[1], 8) }), 0.82, -0.82)) + g("bk", at(208, 188, book(R[0], R[1], 78, 100), 0.86)) + g("st", [0, 1, 2, 3, 4].map((i) => g("sr", at(120 + i * 42, 58, star(18, TN)))).join("")),
    play: (s) => (["a", "b"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".bk", [T(-52, 8, { opacity: 0 }), T(-40, 4, { opacity: 1 }), N], 720, 400, 0, IO), A(s, ".sr", POP, 340, 1050, 110), 1900),
  },
  objection: {
    svg: () => g("hs", at(262, 372, house(B[1], B[2]), 1.12)) + g("tg", at(190, 78, priceTag("$900,000", R[0], 214), 0.84)) + g("no", cross(284, 78, 42, TN, 13)) + g("a", at(84, 372, man({ k: "a", cut: "long", hair: 0, top: G[1], a: [100, 60], c: [-8, 12] }), 0.98)),
    play: (s) => (A(s, ".hs", SHOW, 340, 60), A(s, ".a", FROM(-50, 0), 460, 200), A(s, ".tg", DROP(80), 460, 650), bend(s, ".aa", [-8, 100], 440, 1100), A(s, ".no", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 1350), 1800),
  },
  contradiction: {
    svg: () => g("a", at(118, 372, man({ k: "a", cut: "short", hair: 1, top: B[1], a: [66, 60], c: [-8, 12] }), 1.08)) + g("cg", at(228, 176, `<g transform="rotate(-8)">${cigarette()}</g>`, 1)) + g("sy", rc(196, 18, 188, 108, C[0], 26) + p("M206 104L168 122L230 122z", C[0]) + at(290, 72, cigarette(), 0.66) + `<circle cx="290" cy="72" r="42" fill="none" stroke="${R[0]}" stroke-width="9"/>` + ln("M261 43L319 101", R[0], 9)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".sy", POP, 460, 400), A(s, ".cg", [T(-50, 90, { opacity: 0 }), T(-44, 80, { opacity: 1 }), N], 720, 1000, 0, IO), bend(s, ".aa", [10, 66], 720, 1000), A(s, ".cg", SHAKE(3), 300, 1750), 2050),
  },
  exception: {
    svg: () => [64, 134, 204, 274, 344].map((x, i) => (i === 3 ? "" : g("o", at(x, 372, man({ f: true, k: "c" + i, cut: "short", hair: 1, top: B[1], legs: B[3], a: [-14, 8], c: [-14, 8] }), 0.62)))).join("") + g("r", at(274, 312, man({ f: true, k: "x", cut: "long", hair: 0, top: R[0], legs: R[2], a: [-14, 8], c: [-14, 8] }), 0.62)) + [64, 134, 204, 344].map((x) => g("co", at(x, 134, coin(21)))).join("") + g("no", cross(274, 70, 17, TN, 9)),
    play: (s) => (A(s, ".o", SHOW, 320, 60, 90), A(s, ".r", [T(0, 60, { opacity: 0 }), T(0, 60, { opacity: 1 }), N], 900, 400, 0, IO), A(s, ".co", POP, 340, 700, 130), A(s, ".no", POP, 400, 1400), 1850),
  },
  expectation: {
    svg: () => g("a", at(78, 372, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [16, 24], c: [-6, 12], head: -16 }), 0.7)) + g("b1", `<rect x="156" y="236" width="84" height="134" rx="4" fill="none" stroke="${C[2]}" stroke-width="6" stroke-dasharray="14 11"/>` + at(198, 210, star(17, C[2])) + tx(198, 318, "?", C[2], 58)) + g("ln", ln("M150 236H384", C[2], 4, 'stroke-dasharray="4 12"')) + g("b2", rc(276, 112, 90, 260, R[0], 4) + rc(338, 112, 28, 260, R[1], 4), [320, 372]) + g("cp", at(320, 74, clapper(), 0.44)) + g("st", at(306, 160, star(17, "#FFFAF2")) + at(306, 204, star(17, "#FFFAF2")) + at(306, 248, star(17, "#FFFAF2")) + at(306, 292, star(17, "#FFFAF2")) + at(306, 336, star(17, "#FFFAF2"))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b1", SHOW, 340, 300), A(s, ".ln", WIPE("l"), 460, 600, 0, "linear"), A(s, ".b2", [SC(1, 0), SC(1, 0.52), SC(1, 0.52), SC(1, 1.03), N], 1100, 750, 0, IO), A(s, ".st", SHOW, 320, 1650), A(s, ".cp", POP, 400, 1750), 2200),
  },
  prospect: {
    svg: () => g("a", at(72, 372, man({ k: "a", cut: "short", hair: 0, top: G[1], a: [8, 12], c: [-6, 10], head: 26, lean: 6 }), 0.92)) + g("sc", at(136, 372, suitcase(R[0], R[1]), 0.62)) + g("d", ci(110, 92, 7, C[0]) + ci(126, 76, 10, C[0])) + g("th", rc(140, 18, 246, 190, C[0], 54)) + g("rt", ln("M174 164C214 58 312 58 352 164", B[0], 6, 'stroke-dasharray="3 13"') + ci(174, 166, 9, R[0]) + ci(352, 166, 9, R[0])) + g("pl", at(262, 80, plane(M[2], R[0]), 0.5)) + g("t", tx(263, 164, "14 h", K, 48)),
    play: (s) => (["a", "sc"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".d", POP, 320, 350), A(s, ".th", POP, 440, 550), A(s, ".rt", WIPE("l"), 800, 900, 0, "linear"), A(s, ".pl", [T(-70, 50, { opacity: 0 }), T(-56, 36, { opacity: 1 }), N], 900, 900), A(s, ".t", POP, 420, 1550), 2000),
  },
  priority: {
    svg: () => g("p2", rc(24, 294, 112, 78, M[2], 4) + tx(80, 350, "2", "#FFFAF2", 50) + at(80, 290, car(B[1], B[2]), 0.5)) + g("p3", rc(264, 318, 112, 54, M[3], 4) + tx(320, 360, "3", "#FFFAF2", 40) + at(320, 316, tv(), 0.4)) + g("p1", rc(136, 238, 128, 134, R[0], 4) + rc(228, 238, 36, 134, R[1], 4) + tx(190, 334, "1", "#FFFAF2", 84)) + g("hm", at(200, 238, house(R[0], R[1]), 0.88)) + g("ry", at(200, 130, rays(134, 16, 7, TN, 8, -66, 66))),
    play: (s) => (A(s, ".p3", RISE, 380, 60), A(s, ".p2", RISE, 380, 300), A(s, ".p1", RISE, 460, 600), A(s, ".hm", DROP(100), 480, 950), A(s, ".ry", SHOW, 340, 1450), 1850),
  },
  scope: {
    svg: () => g("rg", `<rect x="26" y="92" width="238" height="272" rx="26" fill="none" stroke="${TN}" stroke-width="9"/>`) + g("ls", rc(62, 72, 166, 44, R[0], 8) + tx(145, 104, "LESSON", "#FFFAF2", 32)) + g("in", at(92, 172, tx(0, 0, "ABC", B[0], 46)) + at(196, 172, tx(0, 0, "123", G[0], 46)) + at(145, 336, openBook(B[1], 4), 0.8)) + g("q", rc(300, 150, 84, 84, M[2], 16) + tx(342, 214, "?", "#FFFAF2", 66)) + g("x", cross(342, 278, 19, R[0], 11)),
    play: (s) => (A(s, ".in", SHOW, 340, 60), A(s, ".ls", SHOW, 320, 250), A(s, ".rg", [{ clipPath: "inset(-10px 100% -10px -10px)" }, { clipPath: "inset(-10px)" }], 760, 450, 0, "linear"), A(s, ".q", [T(60, 0, { opacity: 0 }), T(-24, 0, { opacity: 1 }), T(10, 0), N], 700, 1150), A(s, ".x", POP, 380, 1600), 2020),
  },
  dimension: {
    svg: () => g("fl", `<path d="M96 150H252V306H96z" fill="${M[1]}"/>`) + g("cu", p("M96 150H252V306H96z", R[0]) + p("M96 150L156 92H312L252 150z", P[0]) + p("M252 150L312 92V248L252 306z", R[2])) + g("ax", arrow(262, 330, 330, 266, TN, 9)) + g("t2", tx(174, 356, "2D", M[1], 40)) + g("t3", tx(174, 356, "3D", TN, 40)) + g("br", at(112, 106, brush(R[0]), 0.62, 0.62, 30)),
    play: (s) => (A(s, ".fl", POP, 420, 60), A(s, ".t2", SHOW, 320, 250), A(s, ".br", [T(120, 40, { opacity: 0 }), T(90, 60, { opacity: 1 }), N], 700, 650), A(s, ".cu", [{ clipPath: "inset(58px 60px 0 0)", opacity: 0 }, { clipPath: "inset(58px 60px 0 0)", opacity: 1 }, { clipPath: "inset(0)", opacity: 1 }], 900, 900, 0, IO), A(s, ".t2", HIDE, 260, 1500), A(s, ".t3", POP, 380, 1600), A(s, ".ax", FROM(-20, 20), 380, 1650), 2100),
  },
  viewpoint: {
    svg: () => g("n", rc(140, 258, 120, 114, C[0], 8) + tx(200, 356, "6", R[0], 116)) + g("a", at(66, 372, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [70, 20], c: [-6, 12] }), 0.8)) + g("b", at(334, 372, man({ k: "b", cut: "long", hair: 1, top: G[1], a: [70, 20], c: [-6, 12] }), 0.8, -0.8)) + g("s1", rc(26, 32, 92, 82, C[0], 20) + p("M50 104L64 128L82 106z", C[0]) + tx(72, 98, "6", B[1], 70)) + g("s2", rc(282, 32, 92, 82, C[0], 20) + p("M318 106L336 128L350 104z", C[0]) + tx(328, 98, "9", G[1], 70)),
    play: (s) => (A(s, ".n", SHOW, 320, 60), A(s, ".a", FROM(-40, 0), 420, 250), A(s, ".s1", POP, 400, 600), A(s, ".b", FROM(40, 0), 420, 900), A(s, ".n", [RO(0), RO(180), RO(180), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1000, 1000, 0, IO), A(s, ".s2", POP, 400, 1400), 2050),
  },
  notion: {
    svg: () => g("a", at(94, 372, man({ k: "a", cut: "short", hair: 1, top: R[0], a: [36, 122], c: [-6, 12], head: -16 }), 1.06)) + g("d", ci(150, 118, 8, C[0]) + ci(170, 100, 11, C[0])) + g("th", rc(182, 26, 202, 184, C[0], 62)) + g("fg", at(284, 176, briefcase(M[1], M[2]), 0.8), undefined, 'opacity=".45"') + g("fo", at(250, 150, cloud(110, "#FFFAF2")) + at(322, 126, cloud(96, "#FFFAF2"))) + g("q", tx(284, 84, "?", TN, 52)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".d", POP, 320, 300), A(s, ".th", POP, 440, 500), A(s, ".fg", [T(0, 10, { opacity: 0 }), { transform: "none", opacity: 0.45 }], 560, 850), A(s, ".fo", [T(40, 0, { opacity: 0 }), T(-14, 0, { opacity: 1 }), N], 1000, 950), A(s, ".q", POP, 380, 1500), 1950),
  },
  controversy: {
    svg: () => g("lw", rc(144, 26, 112, 142, C[0], 6) + tx(200, 66, "LAW", K, 36) + [0, 1, 2].map((i) => rc(162, 82 + i * 24, 76 - i * 10, 9, C[2], 4)).join("")) + [[52, 0, G[0], "YES"], [122, 1, G[1], "YES"], [278, 1, R[1], "NO"], [348, 0, R[0], "NO"]].map((q, i) => g("p" + (i < 2 ? 0 : 1), at(q[0] as number, 372, man({ f: true, k: "e" + i, cut: i % 2 ? "long" : "short", hair: q[1] as 0 | 1, top: B[i % 2 ? 1 : 0], a: i < 2 ? [-14, 8] : [-152, -6], c: i < 2 ? [-152, -6] : [-14, 8] }), 0.62))).join("") + g("c0", at(30, 170, placard("YES", G[0], "#FFFAF2", 30, 76), 0.9)) + g("c1", at(370, 170, placard("NO", R[0], "#FFFAF2", 32, 76), 0.9)) + g("bz", at(200, 238, bolt(TN), 0.94)),
    play: (s) => (A(s, ".lw", DROP(60), 440, 60), A(s, ".p0", FROM(-50, 0), 420, 400, 100), A(s, ".p1", FROM(50, 0), 420, 600, 100), A(s, ".c0", [T(-50, 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 600), A(s, ".c1", [T(50, 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 800), A(s, ".bz", POP, 400, 1250), A(s, ".c0", [N, T(0, -10), N, T(0, -6), N], 600, 1400), A(s, ".c1", [N, T(0, -10), N, T(0, -6), N], 600, 1550), 2200),
  },
  dilemma: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: B[1], a: [-64, -44], c: [-64, -44] }), 0.92)) + g("j1", at(72, 128, chefHat(), 0.68) + tx(72, 44, "JOB 1", R[0], 31)) + g("j2", at(328, 112, helmet("#D98055"), 0.72) + tx(328, 44, "JOB 2", B[0], 31)) + g("q", tx(200, 74, "?", TN, 70)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".j1", POP, 420, 300), A(s, ".j2", POP, 420, 500), A(s, ".j1", [N, T(0, 16), T(0, -12), T(0, 10), N], 1200, 950, 0, IO), A(s, ".j2", [N, T(0, -16), T(0, 12), T(0, -10), N], 1200, 950, 0, IO), A(s, ".q", POP, 400, 1500), 2180),
  },
  analogy: {
    svg: () => g("ht", at(98, 196, heart(74, R[0])) + ln("M74 118V82M112 122C112 92 132 88 140 78", B[1], 16) + ln("M98 262V300", R[1], 16)) + g("eq", tx(200, 226, "=", TN, 84)) + g("pm", at(300, 372, waterPump(B[1], B[2]), 1)) + g("dp", at(98, 330, drop(10, R[0])) + at(98, 356, drop(8, R[0]))),
    play: (s) => (A(s, ".ht", POP, 440, 60), A(s, ".pm", FROM(40, 0), 440, 450), A(s, ".eq", POP, 400, 850), A(s, ".ht", [N, SC(1.1), N, SC(1.1), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 1150), A(s, ".pm .hv", [N, RO(26), N, RO(26), N], 900, 1150, 0, IO), A(s, ".dp", FROM(0, -30), 420, 1500), 2100),
  },
  reference: {
    svg: () => g("pg", rc(24, 60, 212, 312, C[0], 6) + [0, 1, 2, 4, 5, 6].map((i) => rc(48, 92 + i * 38, [164, 150, 164, 0, 158, 140, 164][i]!, 12, C[2], 6)).join("") + rc(42, 200, 128, 24, P[0], 6) + rc(48, 206, 108, 12, R[0], 6)) + g("n1", tx(196, 220, "[1]", R[0], 30)) + g("ar", dr("M222 208C262 208 262 160 292 150", TN, 7) + p("M286 134L310 142L294 162z", TN)) + g("bk", rc(284, 172, 104, 140, B[1], 5) + rc(284, 172, 14, 140, B[2], 5) + rc(308, 192, 68, 40, C[0], 3) + tx(342, 221, "1", R[0], 32)),
    play: (s) => (A(s, ".pg", SHOW, 340, 60), A(s, ".n1", POP, 400, 500), A(s, ".ar .dr", DRAW, 520, 850), A(s, ".ar", SHOW, 200, 850), A(s, ".bk", FROM(40, 0), 440, 1200), A(s, ".bk", [N, SC(1.07), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 320, 1650), 2020),
  },
  theme: {
    svg: () => g("bk", at(200, 372, openBook(B[1], 4), 1.36)) + g("ht", at(200, 118, heart(66, R[0]))) + g("sm", at(118, 296, heart(15, TN)) + at(284, 296, heart(15, TN)) + at(94, 326, heart(11, TN)) + at(306, 326, heart(11, TN))),
    play: (s) => (A(s, ".bk", RISE, 460, 60), A(s, ".sm", [{ opacity: 0 }, { opacity: 1 }], 420, 550), A(s, ".ht", [{ transform: "translate(0,130px) scale(.1)", opacity: 0 }, { transform: "translate(0,60px) scale(.5)", opacity: 1 }, { transform: "scale(1.08)" }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 850), 1850),
  },
  emphasis: {
    svg: () => g("bd", rc(28, 40, 344, 300, W[2], 8) + rc(42, 54, 316, 272, G[2], 4) + ln("M80 340L62 372M320 340L338 372", W[3], 11)) + g("sm", tx(200, 104, "Math", "#CFE0D6", 32) + tx(200, 300, "Art", "#CFE0D6", 32)) + g("mu", tx(200, 218, "MUSIC", "#FFFAF2", 82), [200, 190]) + g("un", ln("M72 242H328", TN, 12)),
    play: (s) => (A(s, ".bd", SHOW, 340, 60), A(s, ".sm", SHOW, 320, 350), A(s, ".mu", [SC(0.4, 0.4, { opacity: 0 }), SC(0.4, 0.4, { opacity: 1 }), SC(1.08), N], 900, 600, 0, IO), A(s, ".un", WIPE("l"), 420, 1450), 1920),
  },
  insight: {
    svg: () => g("bk", at(200, 372, openBook(R[0], 0), 1.42)) + g("jl", rc(112, 84, 176, 208, M[3], 4) + rc(122, 94, 156, 198, "#23262E") + at(200, 292, man({ f: true, k: "b", cut: "short", hair: 1, top: "#D98055", legs: "#B76A46", a: [-18, 10], c: [-18, 10] }), 0.58) + [140, 170, 200, 230, 260].map((x) => rc(x - 4, 94, 8, 198, M[1])).join("") + rc(122, 182, 156, 8, M[1])) + g("ey", at(200, 40, eye(108, B[1]))),
    play: (s) => (A(s, ".bk", RISE, 440, 60), A(s, ".jl", [SC(1, 0, { opacity: 0 }), SC(1, 0.1, { opacity: 1 }), SC(1, 1.03), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 780, 500), A(s, ".ey", POP, 440, 1300), A(s, ".ey", [N, SC(1, 0.12), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 260, 1780), 2100),
  },
  phenomenon: {
    svg: () => g("cl", at(200, 92, cloud(300, M[2])) + at(272, 116, cloud(180, M[3]))) + g("hl", p("M10 372C70 316 130 318 190 342S310 316 390 372z", G[2])) + g("ts", at(78, 346, pine(90), 0.8) + at(330, 350, pine(80), 0.8)) + g("l1", p("M208 140L150 250H190L168 344L250 216H206L236 140z", TN)) + g("l2", ln("M300 146L282 188L304 196L288 236", TN, 8)) + g("l3", ln("M112 142L124 178L104 188L112 218", TN, 8)),
    play: (s) => (A(s, ".hl", RISE, 400, 60), A(s, ".ts", RISE, 380, 250), A(s, ".cl", [T(-80, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 300), A(s, ".l3", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 420, 950), A(s, ".l2", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 420, 1150), A(s, ".l1", [{ opacity: 0, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, clipPath: "inset(0)" }, { opacity: 0.2, clipPath: "inset(0)" }, { opacity: 1, clipPath: "inset(0)" }], 560, 1350), 1980),
  },
  circumstance: {
    svg: () => g("do", at(276, 372, door(B[1], B[2]), 1.18)) + g("sg", rc(222, 122, 112, 50, "#FFFAF2", 5) + tx(278, 157, "NEVER", R[0], 30)) + g("lk", rc(212, 232, 136, 14, M[1], 3) + at(278, 262, lock(W[0], W[1]), 0.5)) + g("c0", at(82, 66, cloud(92, M[1])) + rainFall(48, 88, 64, 30, 2, B[0], 4)) + g("c1", at(82, 196, moon(32))) + g("c2", at(82, 336, clock(36, 12, 0, R[0]))) + [92, 200, 322].map((y, i) => g("a" + i, arrow(140, y, 190, [150, 206, 268][i]!, TN, 9))).join(""),
    play: (s) => (A(s, ".do", SHOW, 340, 60), A(s, ".lk", SHOW, 320, 250), A(s, ".sg", POP, 380, 400), [0, 1, 2].forEach((i) => (A(s, ".c" + i, POP, 360, 700 + i * 330), A(s, ".a" + i, FROM(-26, 0), 300, 860 + i * 330))), A(s, ".lk", SHAKE(3), 300, 1850), 2180),
  },
};
