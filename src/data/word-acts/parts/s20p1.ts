/* Stage 20, part 1: what people are like */
import { A, at, B, bend, C, ci, clip, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { armchair, bubble, bust, cake, car, clock, coin, dog, flower, gift, hand, heart, lens, lock, moon, openBook, page, phone, priceTag, star, sun, table, trophy } from "../props";
import { blast, clap, crown, donkey, lapel, mic, piano, tune } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const suit = { top: B[3], top2: "#26405F", legs: B[3], legs2: "#26405F", shoe: K };
const burn = (k: string) => at(142, 372, man({ f: true, k, top: SKIN[0][0], top2: SKIN[0][1], bare: true, legs: B[2], hair: 0, a: [-16, 10], c: [-16, 10] }), 1.04);

export const PICS: Record<string, Pic> = {
  ambitious: {
    svg: () => [0, 1, 2, 3, 4].map((i) => g("st", rc(20 + i * 60, 330 - i * 46, 62, 42 + i * 46, i % 2 ? B[2] : B[1], 2) + rc(20 + i * 60, 330 - i * 46, 62, 7, B[0], 2))).join("") + rc(320, 146, 62, 226, B[1], 2) + rc(320, 146, 62, 7, B[0], 2) + g("ch", at(350, 146, armchair(R[0], R[1]), 0.42) + at(350, 44, crown(W[0], W[1]), 0.42)) + g("up", at(224, 192, man({ k: "a", ...suit, top: R[0], top2: R[1], cut: "bun", hair: 1, a: [60, 20], c: [-30, 30], l: [52, -58], n: [-18, 10], lean: 10 }), 0.58)),
    play: (s) => (A(s, ".st", RISE, 300, 60, 90), A(s, ".ch", POP, 400, 520), walk(s, "a", 0, 1300, 700, 5, 0.6), A(s, ".up", [T(-180, 138, { opacity: 0 }), T(-168, 130, { opacity: 1, offset: 0.08 }), N ], 1300, 700, 0, "linear"), 2050),
  },
  stubborn: {
    svg: () => at(286, 372, g("dk", donkey(), [40, 0]), 1.04) + at(86, 372, man({ k: "a", top: R[0], top2: R[1], cut: "cap", hair: 1, a: [92, -6], c: [86, 2], l: [40, 0], n: [6, 0], lean: -20 }), 0.9) + g("rp", ln("M146 138L178 224", W[0], 6)),
    play: (s) => (A(s, ".a", [RO(1.5), RO(-1.5), RO(1), RO(-2), RO(1), N], 1800, 60, 0, IO), A(s, ".dk", [RO(0), RO(-3), RO(1), RO(-3), RO(1), N], 1800, 60, 0, IO), A(s, ".rp", [T(0, 0), T(-3, 0), T(3, 0), T(-4, 0), T(2, 0), N], 1800, 60, 0, IO), 1950),
  },
  generous: {
    svg: () => at(74, 372, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [62, 16], c: [54, 26], lean: 4 }), 0.94) + [[222, 0.62, B[1], 2, "short"], [286, 0.7, R[0], 1, "long"], [350, 0.62, W[1], 0, "bun"]].map((q, i) => at(q[0] as number, 372, man({ f: true, k: "y" + i, top: q[2] as string, skin: ([0, 1, 2] as const)[i]!, hair: q[3] as number, cut: q[4] as "bun", a: [-28, 96], c: [-28, 96] }), q[1] as number)).join("") + [[222, 0.42], [286, 0.46], [350, 0.42]].map((q, i) => g("gf", at(q[0]!, [262, 246, 262][i]!, gift(([R, B, G] as const)[i]![0], C[0]), q[1]!))).join(""),
    play: (s) => (bend(s, ".aa", [20, 62, 40, 62, 40, 62], 1500, 60), A(s, ".gf", (i) => [T(-86 - i * 64, -16, { opacity: 0 }), T(-86 - i * 64, -16, { opacity: 1, offset: 0.1 }), T(-40 - i * 32, -70, { offset: 0.55 }), N], 620, 200, 430, "ease-out"), [0, 1, 2].forEach((i) => (bend(s, `.y${i}a`, [-8, -8, -28], 700, 200 + i * 430), bend(s, `.y${i}c`, [-8, -8, -28], 700, 200 + i * 430))), 1950),
  },
  arrogant: {
    svg: () => rc(118, 250, 164, 122, C[1], 3) + rc(226, 250, 56, 122, C[2], 3) + rc(106, 236, 188, 18, C[0], 3) + rc(106, 358, 188, 14, C[2], 3) + g("up", at(200, 238, man({ k: "a", ...suit, hair: 1, a: [-34, 96], c: [-40, 100], lean: -10, head: -26, chest: lapel() }), 0.7)) + [[46, B[1], 0], [352, R[0], 1]].map((q, i) => at(q[0] as number, 372, man({ k: "y" + i, top: q[1] as string, hair: q[2] as number, cut: i ? "long" : "short", a: [6, 12], c: [-4, 12], head: -18 }), 0.44, i ? -0.44 : 0.44)).join(""),
    play: (s) => ([0, 1].forEach((i) => A(s, ".y" + i, SHOW, 260, 60)), A(s, ".up", FROM(0, 40), 460, 60), A(s, ".ah", [RO(26), RO(26, { offset: 0.3 }), RO(-6), N], 1100, 350, 0, IO), A(s, ".a", [RO(8), RO(8, { offset: 0.3 }), RO(-3), N], 1100, 350, 0, IO), 1650),
  },
  modest: {
    svg: () => at(150, 372, man({ k: "a", top: R[0], top2: R[1], cut: "long", hair: 1, a: [82, 70], c: [-52, -20], head: 10, lean: 2 }), 1) + g("tp", at(60, 262, trophy(), 0.5)) + g("cp", at(300, 130, clap(B[1]), 0.8)) + g("cp", at(350, 210, clap(G[1]), 0.8)) + g("cp", at(300, 300, clap(W[1]), 0.8)),
    play: (s) => (A(s, ".cp", POP, 340, 60, 120), A(s, ".cp", [N, SC(0.84, 1), N, SC(0.84, 1), N, SC(0.84, 1), N].map(O("50% 50%")), 1300, 600, 60), A(s, ".tp", [T(130, -30), T(130, -30, { offset: 0.35 }), N], 1100, 200, 0, IO), bend(s, ".ac", [60, 60, -52], 1100, 200), bend(s, ".ab", [70, 96, 70, 96, 70], 900, 1050), 2000),
  },
  humble: {
    svg: () => g("ps", at(270, 24, rc(-84, 0, 168, 214, B[2], 4) + rc(-76, 8, 152, 198, B[3], 3) + at(0, 122, bust({ top: R[0], hair: 0 }), 1.3) + [-48, 0, 48].map((x) => at(x, 32, star(14, "#FFFAF2"))).join(""))) + at(110, 372, man({ k: "a", top: R[0], top2: R[1], hair: 0, a: [56, 26], c: [30, 40], lean: 10, head: 8, hold: `<g transform="rotate(66)">${ln("M0 -70V122", W[1], 7) + p("M-20 116H20L28 150H-28z", W[0]) + rc(-20, 110, 40, 9, R[1], 2)}</g>` }), 0.88) + g("ds", [[262, 366, 7], [286, 362, 5], [304, 368, 8]].map((q) => ci(q[0]!, q[1]!, q[2]!, M[1])).join("")),
    play: (s) => (A(s, ".ps", FROM(0, -30), 420, 60), A(s, ".a", SHOW, 200, 60), A(s, ".a", [RO(0), RO(4), RO(-2), RO(4), RO(-2), N], 1500, 400, 0, IO), bend(s, ".aa", [56, 70, 48, 70, 48, 56], 1500, 400), A(s, ".ds", [T(-40, 0), T(-10, 0), T(-26, 0), T(6, 0), N], 1500, 400, 0, IO), 1950),
  },
  selfish: {
    svg: () => at(30, 0, at(112, 372, man({ k: "a", child: true, top: R[0], top2: R[1], hair: 0, a: [40, 44], c: [36, 50], head: -8, lean: -4 }), 0.92, -0.92) + g("ck", at(86, 262, cake(), 0.62)) + at(294, 372, man({ k: "z", child: true, top: B[1], top2: B[2], hair: 1, a: [56, 26], c: [50, 32], head: 14 }), 0.84, -0.84) + g("pl", at(224, 262, el(0, 0, 36, 9, C[1]) + el(0, -2, 22, 5, C[2])))),
    play: (s) => (A(s, ".z", FROM(24, 0), 340, 60), A(s, ".pl", FROM(24, 0), 340, 60), A(s, ".ck", [T(80, 0), T(80, 0, { offset: 0.35 }), T(-6, 0, { offset: 0.8 }), N], 1100, 60, 0, IO), A(s, ".a", [RO(0), RO(0), RO(-5), N], 900, 700), bend(s, ".zh", [0, 0, 14], 700, 1050), bend(s, ".aa", [56, 60, 40], 1000, 60), 1850),
  },
  cruel: {
    svg: () => g("dg", at(200, 354, dog(), 1.5)) + rc(70, 352, 260, 20, M[3], 4) + g("cg", [82, 118, 154, 190, 226, 262, 298].map((x) => rc(x, 156, 9, 200, M[1], 2)).join("") + rc(70, 146, 260, 16, M[2], 4) + ln("M174 146C174 122 224 122 224 146", M[2], 8)) + g("lk", at(324, 352, lock(R[0], R[1]), 0.5)),
    play: (s) => (A(s, ".cg", [T(0, -170, { opacity: 0 }), T(0, -150, { opacity: 1, offset: 0.2 }), N], 640, 60, 0, "ease-in"), A(s, ".lk", POP, 360, 720), A(s, ".dg", [T(0, 0), T(-14, 0), T(12, 0), T(-10, 0), T(6, 0), N], 1300, 700, 0, IO), 2050),
  },
  greedy: {
    svg: () => { const heap = [[8, 0], [7, 1], [6, 2], [4, 3], [2, 4]].map((q) => Array.from({ length: q[0]! }, (_, i) => at(200 + (i - (q[0]! - 1) / 2) * 42 + (q[1]! % 2 ? 4 : 0), 352 - q[1]! * 30, coin(20))).join("")).join(""); return at(200, 372, man({ f: true, k: "a", top: P[1], cut: "bald", hair: 2, a: [-58, 74], c: [-58, 74], head: 0 }), 1) + g("hp", heap) + g("cn", at(74, 232, coin(20))) + g("cn", at(330, 210, coin(20))); },
    play: (s) => (A(s, ".hp", [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 700, 60, 0, "ease-out"), bend(s, ".aa", [-110, -110, -58], 1000, 200), bend(s, ".ac", [-110, -110, -58], 1000, 200), A(s, ".cn", (i) => [T(i ? 60 : -60, -60, { opacity: 0 }), N], 520, 900, 180), A(s, ".cn", (i) => [N, T(i ? -10 : 10, 6), N], 500, 1500), 2000),
  },
  impatient: {
    svg: () => at(-38, 0, g("ck", at(276, 104, clock(66, 11, 55))) + at(118, 372, man({ k: "a", child: true, top: R[0], top2: R[1], hair: 1, a: [60, 70], c: [56, 76], l: [6, -30], n: [-6, 0], head: -14 }), 0.92) + g("gf", at(256, 372, gift(B[1], R[0]), 1.06)) + g("ar", ln("M276 14A90 90 0 0 1 366 104", TN, 9) + ln("M348 88L366 106L384 88", TN, 9))),
    play: (s) => (A(s, ".gf", SHOW, 200, 60), A(s, ".ck", SHOW, 200, 60), A(s, ".al", [RO(0), RO(24), RO(0), RO(24), RO(0), RO(24), N].map((k) => k), 1500, 200), A(s, ".gf", [RO(0), RO(-3), RO(3), RO(-3), RO(3), N], 900, 500), A(s, ".ar", [RO(-90, { opacity: 0 }), RO(-60, { opacity: 1, offset: 0.2 }), N].map(O("0 100%")), 900, 500), bend(s, ".aa", [60, 76, 52, 76, 60], 1300, 400), 1900),
  },
  shy: {
    svg: () => at(170, 372, man({ k: "a", top: B[1], top2: B[2], hair: 1, a: [36, 50], c: [20, 30], head: 18 }), 0.94) + g("bl", ci(182, 128, 9, P[0])) + g("fl", at(218, 268, flower(60, R[0]), 0.8)) + rc(30, 60, 128, 312, W[1], 3) + [0, 1, 2, 3, 4, 5, 6, 7].map((r) => ln(`M30 ${96 + r * 39}H158M${r % 2 ? 72 : 100} ${60 + r * 39}V${96 + r * 39}`, W[2], 3)).join("") + at(330, 372, man({ k: "z", top: P[1], dress: P[1], cut: "long", hair: 1, a: [12, 14], c: [-10, 12] }), 0.9),
    play: (s) => (walk(s, "z", -40, 700, 60, 3), A(s, ".a", [T(-86, 0), T(-86, 0, { offset: 0.2 }), T(0, 0, { offset: 0.5 }), T(-40, 0, { offset: 0.75 }), N], 1900, 60, 0, IO), A(s, ".fl", [T(-86, 0), T(-86, 0, { offset: 0.2 }), T(0, 0, { offset: 0.5 }), T(-40, 0, { offset: 0.75 }), N], 1900, 60, 0, IO), A(s, ".bl", SHOW, 300, 1750), 2100),
  },
  sociable: {
    svg: () => { const o = [[70, 118, 2, "short", B[1], 0], [330, 118, 0, "long", W[1], 1], [52, 262, 1, "bun", C[2], 0], [348, 262, 3, "short", G[1], 2]] as const; return g("ls", ln("M200 200L96 130M200 200L304 130M200 214L86 268M200 214L314 268", TN, 8)) + o.map((q, i) => g("o" + i, at(q[0], q[1], bust({ top: q[4], hair: q[2], cut: q[3], skin: q[5] }), 0.86))).join("") + at(200, 372, man({ f: true, k: "a", top: R[0], cut: "long", hair: 1, a: [-116, -20], c: [-116, -20] }), 0.86) + g("ht", at(200, 56, heart(24))); },
    play: (s) => (A(s, ".a", FROM(0, 24), 340, 60), [0, 1, 2, 3].forEach((i) => A(s, ".o" + i, POP, 380, 350 + i * 230)), A(s, ".ls", SHOW, 420, 1100), bend(s, ".aa", [-10, -120, -104, -116], 1100, 200), bend(s, ".ac", [-10, -120, -104, -116], 1100, 200), A(s, ".ht", POP, 380, 1450), 1900),
  },
  bold: {
    svg: () => at(12, 26, p("M14 372V232H120L132 262L112 300L126 340L116 372z", M[1]) + p("M14 232H120L132 262H14z", G[1]) + p("M390 372V262H290L276 288L296 322L282 372z", M[2]) + p("M390 262H290L276 288H390z", G[1]) + at(204, 206, man({ k: "a", top: R[0], top2: R[1], cut: "long", hair: 1, l: [70, -30], n: [-58, -30], a: [120, 10], c: [-60, 20], lean: 10 }), 0.72) + g("ln", ln("M92 176C104 154 116 140 132 128M72 206C80 190 86 180 92 172", TN, 8)), 0.93),
    play: (s) => (A(s, ".a", [T(-150, 24, { opacity: 0 }), T(-130, 24, { opacity: 1, offset: 0.15 }), T(-104, 24, { offset: 0.4 }), T(-40, -40, { offset: 0.75 }), N], 1500, 60, 0, "ease-in-out"), bend(s, ".al", [-20, 20, -20, 30, 70], 1500, 60), bend(s, ".an", [20, -20, 20, -30, -58], 1500, 60), bend(s, ".aa", [-20, 20, -20, 60, 120], 1500, 60), A(s, ".ln", WIPE("l"), 420, 1350), 1850),
  },
  cautious: {
    svg: () => g("cr", at(262, 372, car(M[1], M[2]), 1.08) + g("tg", at(262, 196, priceTag("$900", R[0], 128), 0.9))) + at(70, 372, man({ k: "a", top: B[1], top2: B[2], hair: 1, a: [66, 14], c: [-20, 90], lean: 16, head: 12 }), 0.88) + g("ls", at(186, 266, lens(34), 1)),
    play: (s) => (A(s, ".cr", FROM(60, 0), 420, 60), walk(s, "a", -50, 600, 300, 3), A(s, ".ls", FROM(-50, 0), 500, 500), A(s, ".ls", [T(0, 0), T(24, 34), T(10, 60), T(-6, 20), N], 1200, 850, 0, IO), 2100),
  },
  careless: {
    svg: () => g("pl", rc(214, 172, 26, 200, C[1], 2) + rc(208, 160, 38, 16, C[2], 2)) + g("gt", `<g transform="rotate(20 330 372)">` + [250, 276, 302, 328].map((x) => rc(x, 200, 9, 164, K, 2) + p(`M${x - 3} 202L${x + 4.5} 182L${x + 12} 202z`, K)).join("") + ln("M246 232H340M246 330H340", K, 8) + "</g>", [330, 372]) + g("cr", at(142, 372, car(R[0], R[1]), 0.98)) + g("bg", at(258, 300, blast(44))) + g("ph", at(130, 196, phone("", 40, 68), 1)),
    play: (s) => (A(s, ".cr", [T(-300, 0), T(14, 0, { offset: 0.8 }), N], 760, 60, 0, "ease-in"), A(s, ".gt", [RO(-20), RO(-20, { offset: 0.5 }), RO(6), N], 1100, 160), A(s, ".bg", [{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1.2)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }].map(O("50% 50%")), 340, 660), A(s, ".pl", [T(0, 0), T(3, 0), T(-3, 0), N], 400, 700), A(s, ".ph", POP, 380, 1200), 1700),
  },
  sensitive: {
    svg: () => at(-42, 0, g("sn", at(326, 82, sun(46))) + g("ry", ln("M286 122L246 162M272 92L222 118M304 142L284 190", TN, 8)) + g("wh", burn("a")) + g("rd", clip("M142 0H300V206H142z", burn("z").replaceAll(SKIN[0][0], "#DE7F70").replaceAll(SKIN[0][1], R[0]))) + g("cm", at(330, 372, rc(-28, -112, 56, 92, "#FFFAF2", 8, `stroke="${C[2]}" stroke-width="3"`) + rc(-28, -84, 56, 40, B[1]) + rc(-16, -20, 32, 20, B[2], 3) + ci(0, -64, 11, "#FFFAF2")))),
    play: (s) => (A(s, ".sn", POP, 420, 60), A(s, ".ry", SHOW, 340, 450), A(s, ".ry", [{ opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 1100, 800), A(s, ".rd", SHOW, 800, 650), A(s, ".cm", POP, 380, 1550), 2000),
  },
  mature: {
    svg: () => g("sh", at(262, 372, man({ f: true, k: "z", top: M[2], top2: M[2], dress: M[2], legs: M[2], legs2: M[2], shoe: M[2], cut: "bun", hair: 1, a: [-34, 96], c: [-34, 96] }).replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${M[2]}"`).replace(/stroke="#[0-9A-Fa-f]{6}"/g, `stroke="${M[2]}"`), 1.1)) + at(118, 372, man({ f: true, k: "a", child: true, top: R[0], dress: R[0], cut: "bun", hair: 1, a: [-34, 96], c: [-34, 96] }), 0.86) + g("ag", at(118, 64, tx(0, 0, "15", TN, 58))),
    play: (s) => (A(s, ".a", FROM(0, 24), 340, 60), A(s, ".ag", POP, 360, 350), A(s, ".sh", [{ transform: "translate(-140px,0) scale(.6)", opacity: 0 }, { transform: "translate(-120px,0) scale(.64)", opacity: 1, offset: 0.15 }, { transform: "none", opacity: 1 }].map(O("50% 100%")), 1100, 750, 0, IO), 1950),
  },
  talented: {
    svg: () => at(262, 372, piano(), 1.1) + at(84, 372, rc(-34, -88, 68, 12, K, 4) + ln("M-24 -76L-28 0M24 -76L28 0", K, 6)) + at(82, 390, man({ k: "a", child: true, top: R[0], top2: R[1], hair: 1, l: [82, -76], n: [78, -72], a: [62, 26], c: [54, 34], head: 4 }), 0.92) + g("n0", at(150, 122, tune(TN), 0.9)) + g("n1", at(226, 72, tune(TN, true), 0.9)) + g("n2", at(318, 96, tune(TN), 0.8)) + g("st", at(44, 44, star(26, R[0]))),
    play: (s) => (A(s, ".a", SHOW, 200, 60), bend(s, ".aa", [50, 70, 54, 72, 52, 70, 62], 1700, 100), bend(s, ".ac", [66, 48, 68, 50, 66, 48, 54], 1700, 100), [0, 1, 2].forEach((i) => A(s, ".n" + i, [T(-20, 70, { opacity: 0 }), T(8, 20, { opacity: 1, offset: 0.5 }), N], 620, 300 + i * 320)), A(s, ".st", POP, 420, 1450), 1950),
  },
  courage: {
    svg: () => g("lt", p("M176 0H224L306 300H94z", "#F3C9A8", 'opacity=".34"')) + rc(80, 262, 240, 26, W[2], 3) + at(186, 264, man({ f: true, k: "a", top: B[1], hair: 1, a: [-34, 24], c: [-34, 24] }), 0.66) + at(232, 264, mic(120), 0.9) + g("ht", at(172, 146, heart(15))) + [[42, 366, 0.9], [94, 372, 1], [148, 366, 0.9], [200, 372, 1], [252, 366, 0.9], [306, 372, 1], [358, 366, 0.9]].map((q, i) => g("cr", at(q[0]!, q[1]!, ci(0, -50, 25, "#26304A") + p("M-40 0C-38 -22 -22 -28 0 -28S38 -22 40 0z", "#26304A") + ci(0, -50, 21, B[3]) + p("M-35 0C-33 -18 -18 -24 0 -24S33 -18 35 0z", B[3]), q[2]! * (i % 2 ? 1 : 0.96)))).join(""),
    play: (s) => (A(s, ".cr", RISE, 340, 60, 70), A(s, ".lt", SHOW, 400, 500), walk(s, "a", -90, 800, 500, 4), A(s, ".ht", [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.3)", opacity: 1, offset: 0.4 }, { transform: "scale(.9)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }].map(O("50% 50%")), 600, 1350), 2000),
  },
  coward: {
    svg: () => at(116, 372, man({ k: "a", top: M[2], top2: M[3], hair: 1, l: [58, -20], n: [-48, -60], a: [70, 70], c: [-60, 60], lean: 16, head: -10 }), 0.8, -0.8) + g("ln", ln("M196 176H232M200 208H244M196 240H228", TN, 8)) + at(292, 372, man({ k: "z", child: true, top: R[0], top2: R[1], hair: 0, a: [60, 60], c: [-14, 20] }), 0.72) + g("dg", at(362, 372, dog(), 0.42, -0.42)),
    play: (s) => (A(s, ".dg", FROM(50, 0), 360, 60), A(s, ".dg", [T(0, 0), T(-6, -4), N, T(-6, -4), N], 700, 450), walk(s, "a", -150, 1500, 500, 7, 1), A(s, ".ln", SHOW, 300, 1300), 2050),
  },
  witty: {
    svg: () => rc(10, 40, 250, 160, W[2], 5) + rc(20, 50, 230, 140, "#2F5E50", 2) + tx(100, 140, "1+1=", "#FFFAF2", 54) + g("anz", tx(210, 140, "11", P[0], 54)) + at(328, 372, man({ k: "a", child: true, top: R[0], top2: R[1], hair: 0, a: [132, 10], c: [-10, 20], head: -8 }), 0.96, -0.96) + g("ha", at(172, 282, bubble(112, 60, tx(0, 12, "Ha ha", K, 32)), 1)) + [[60, 1, "short", B[1]], [138, 3, "long", G[1]]].map((q, i) => g("y" + i, at(q[0] as number, 330, bust({ hair: q[1] as number, cut: q[2] as "long", top: q[3] as string }), 0.74))).join(""),
    play: (s) => (A(s, ".a", FROM(30, 0), 340, 60), A(s, ".anz", WIPE("l"), 420, 500), bend(s, ".aa", [120, 138, 126, 136, 132], 700, 350), A(s, ".ha", POP, 420, 1000), [0, 1].forEach((i) => A(s, ".y" + i, [T(0, 0), T(0, -9), T(0, 0), T(0, -9), T(0, 0), T(0, -7), N], 900, 1050 + i * 60)), 2050),
  },
  eager: {
    svg: () => [[74, 0], [200, 1], [326, 2]].map((q) => { const i = q[1]!; return at(q[0]!, 334, man({ f: true, k: "y" + i, child: true, top: [B[1], R[0], G[1]][i]!, hair: [1, 0, 3][i]!, skin: ([0, 0, 1] as const)[i]!, cut: (["short", "long", "curly"] as const)[i]!, a: [-172, 0], c: [-14, 20] }), 0.84); }).join("") + [74, 200, 326].map((x) => at(x, 372, table(108, 82, W[1], W[2])) + at(x - 8, 290, openBook(B[1], 2), 0.3)).join(""),
    play: (s) => ([0, 1, 2].forEach((i) => (A(s, ".y" + i, [T(0, 34), T(0, 34, { offset: 0.2 }), T(0, -8), T(0, 4), T(0, -8), T(0, 2), N], 1700, 60 + i * 110), bend(s, `.y${i}a`, [-14, -14, -176, -164, -176, -166, -172], 1700, 60 + i * 110))), 2000),
  },
  thoughtful: {
    svg: () => g("pg", at(200, 134, page(at(0, -42, heart(24)), 96, 112))) + at(88, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, a: [58, 26], c: [50, 34] }), 0.92) + at(330, 372, man({ k: "z", top: R[0], top2: R[1], dress: R[0], cut: "long", hair: 1, a: [44, 92], c: [40, 96] }), 0.88, -0.88) + g("ck", at(202, 246, cake(), 0.56) + [-22, 0, 22].map((x) => rc(199 + x, 160, 6, 24, B[0], 1) + p(`M${202 + x} 142C${209 + x} 150 ${208 + x} 158 ${202 + x} 158S${195 + x} 150 ${202 + x} 142z`, "#D98055")).join("")),
    play: (s) => (A(s, ".pg", POP, 420, 60), walk(s, "a", -90, 900, 400, 4), A(s, ".ck", [T(-90, 0), N], 900, 400, 0, "cubic-bezier(.3,.1,.5,1)"), bend(s, ".za", [6, 6, 50, 44], 900, 1000), bend(s, ".zc", [4, 4, 46, 40], 900, 1000), 2000),
  },
  stingy: {
    svg: () => { const cube = (x: number, y: number) => at(x, y, p("M0 -46L24 -36V-8L0 2L-24 -8V-36z", "#FFFAF2") + p("M0 -26L24 -36V-8L0 2z", C[1]) + p("M0 -26L-24 -36V-8L0 2z", C[0])); return [0, 1, 2, 3].map((i) => g("cb", cube(60 + i * 62, 368) + tx(60 + i * 62, 300, String(i + 1), TN, 40))).join("") + g("jr", at(330, 372, rc(-46, -132, 92, 132, S[0], 12, 'opacity=".75"') + cube(-18, -8) + cube(18, -8) + cube(-2, -44) + rc(-50, -156, 100, 28, W[1], 6) + at(0, -96, lock(R[0], R[1]), 0.5))) + g("hn", at(214, 170, hand(M[2]), 1.0)); },
    play: (s) => (A(s, ".jr", SHOW, 240, 60), A(s, ".hn", [T(-150, 20), T(-150, 60), T(-90, 20), T(-90, 60), T(-28, 20), T(-28, 60), T(0, 20), T(0, 50), N], 1800, 60, 0, IO), A(s, ".cb", SHOW, 240, 260, 430), 2000),
  },
  mysterious: {
    svg: () => p("M10 30H390V372H10z", "#26304A") + p("M10 210C60 180 100 196 140 176C190 154 230 190 280 172C320 160 360 182 390 176V226H10z", "#1B2338") + rc(10, 222, 380, 150, B[3]) + at(66, 76, moon(20)) + g("rf", rc(212, 246, 96, 8, G[0], 4, 'opacity=".9"') + rc(226, 264, 68, 7, G[0], 4, 'opacity=".7"') + rc(240, 282, 40, 6, G[0], 3, 'opacity=".5"')) + g("gl", p("M244 186H276L312 240H208z", G[0], 'opacity=".3"') + el(260, 178, 76, 40, G[0], 'opacity=".22"') + el(260, 178, 52, 25, G[0], 'opacity=".45"') + el(260, 178, 30, 13, "#FFFAF2")) + g("fg", rc(20, 204, 170, 14, "#8E96A3", 7, 'opacity=".5"') + rc(230, 196, 150, 12, "#8E96A3", 6, 'opacity=".4"')) + at(94, 334, p("M-58 -14H58C50 8 36 12 0 12S-50 8 -58 -14z", W[3]) + clip("M-60 -140H60V-12H-60z", at(0, 40, man({ k: "a", top: K, top2: K, legs: K, hair: 1, a: [74, 20], c: [10, 20], head: -8 }), 0.52))),
    play: (s) => (A(s, ".gl", [T(-120, 20, { opacity: 0 }), T(-90, -20, { opacity: 1, offset: 0.25 }), T(30, 16, { offset: 0.6 }), T(-10, -10, { offset: 0.85 }), { transform: "none", opacity: 1 }], 1950, 60, 0, IO), A(s, ".rf", [T(-120, 0, { opacity: 0 }), T(-90, 0, { opacity: 1, offset: 0.25 }), T(30, 0, { offset: 0.6 }), T(-10, 0, { offset: 0.85 }), { transform: "none", opacity: 1 }], 1950, 60, 0, IO), A(s, ".fg", [T(-10, 0), T(10, 0), N], 1950, 60, 0, IO), 2100),
  },
};
