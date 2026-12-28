/* Stage 16, part 2: people, their groups and their country */
import { A, at, B, bend, C, ci, clip, DROP, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { bag, bankHouse, board, bolt, bowl, broccoli, bubble, bunting, bust, cane, car, castle, chainLinks, cheese, clapper, colosseum, cross, crown, dog, firework, fish, flag, folk, gradCap, guitar, heart, helicopter, helmet, house, masks, mosque, mountain, note1, note2, openBook, page, palette, phone, pizza, plate, portrait, radio, scissors, seatFront, soldier, star, tank, tick, tree, txl, warrior } from "../props";

export const PICS: Record<string, Pic> = {
  generation: {
    svg: () => { const b = (x: number, y: number, o: Parameters<typeof bust>[0], z = 0.62) => at(x, y, bust(o), z); return g("ln", ln("M124 84H276M200 84V148M96 148H304M96 148V170M304 148V170M96 252V276M46 276H146M46 276V290M146 276V290M304 252V276M254 276H354M254 276V290M354 276V290", M[1], 6)) + g("g1", b(108, 84, { hair: 2, cut: "bun", top: R[0] }) + b(292, 84, { hair: 2, cut: "beard", top: R[1] }) + rc(150, 24, 100, 42, TN, 7) + tx(200, 54, "1940", "#fff", 28)) + g("g2", b(96, 214, { hair: 0, cut: "long", top: B[1] }, 0.58) + b(304, 214, { hair: 1, cut: "short", top: B[1] }, 0.58)) + g("g3", [46, 146, 254, 354].map((x, i) => b(x, 334, { hair: i % 2, cut: i % 2 ? "long" : "short", top: G[1] }, 0.48)).join("")); },
    play: (s) => (A(s, ".g1", POP, 440, 60), A(s, ".ln", WIPE("t"), 1100, 450, 0, "linear"), A(s, ".g2", POP, 420, 800), A(s, ".g3", POP, 420, 1350), 1880),
  },
  majority: {
    svg: () => [["a", 60, R[0], "short", 0], ["c", 138, B[1], "long", 1], ["d", 216, G[1], "short", 1], ["b", 294, P[0], "curly", 0]].map((q, i) => g("p" + i, at(q[1] as number, 372, man({ k: q[0] as string, child: true, cut: q[3] as "short", hair: q[4] as number, top: q[2] as string, a: [22, 24], c: [-20, 20], l: [20, -8], n: [-20, -12], back: rc(-44, -92, 30, 56, B[2], 8) }), 0.78))).join("") + g("cr", at(352, 372, car(M[1], M[2]), 0.36)) + g("br", ln("M22 116V102H326V116", TN, 9)) + g("t", tx(174, 78, "80%", TN, 58)),
    play: (s) => ([0, 1, 2, 3].forEach((i) => A(s, ".p" + i, [T(-120, 0, { opacity: 0 }), T(-80, 0, { opacity: 1 }), N], 800, 60 + i * 140, 0, "ease-out")), A(s, ".cr", FROM(40, 0), 380, 800), A(s, ".br", WIPE("l"), 420, 1150, 0, "linear"), A(s, ".t", POP, 420, 1450), 1880),
  },
  minority: {
    svg: () => g("pi", p("M180 206L268 85A150 150 0 1 0 323 160z", G[1])) + g("sl", p("M196 192L284 71A150 150 0 0 1 339 146z", R[0])) + g("t1", tx(150, 240, "YES", "#FFFAF2", 54)) + g("a", at(344, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: R[0], a: [-150, -10], c: [-14, 8] }), 0.62)) + g("no", rc(328, 100, 66, 44, R[0], 6) + tx(361, 132, "NO", "#FFFAF2", 31)),
    play: (s) => (A(s, ".pi", POP, 460, 60), A(s, ".t1", SHOW, 320, 400), A(s, ".sl", [T(-16, 14), T(-16, 14, { offset: 0.5 }), T(4, -4), N], 1200, 60), A(s, ".a", FROM(0, 40), 420, 1000), A(s, ".no", POP, 380, 1350), 1780),
  },
  traditional: {
    svg: () => g("w", at(120, 372, man({ f: true, k: "a", cut: "scarf", hair: 0, top: R[0], legs: R[1], a: [-26, -10], c: [-14, 8] }) + folk("her", R[0], G[2]), 1.0)) + g("m", at(284, 372, man({ f: true, k: "b", cut: "cap", hair: 0, top: C[0], legs: C[1], a: [-14, 8], c: [-26, -10] }) + folk("him", C[0], B[2]), 1.0)) + g("bu", bunting(20, 380, 8, 9, 18)),
    play: (s) => (A(s, ".bu", WIPE("l"), 600, 60, 0, "linear"), A(s, ".w", FROM(-40, 0), 480, 350), A(s, ".m", FROM(40, 0), 480, 600), ["w", "m"].forEach((k) => A(s, "." + k, [N, T(0, -10), N, T(0, -10), N], 700, 1150)), 1880),
  },
  cultural: {
    svg: () => g("ma", at(112, 104, masks(), 0.92)) + g("gu", `<g transform="translate(318 366) rotate(12)">${guitar(W[0], W[1])}</g>`) + g("pa", at(124, 282, palette(), 0.84)) + g("n1", at(236, 82, note2(TN), 0.9)) + g("n2", at(222, 178, note1(TN), 0.7)),
    play: (s) => (A(s, ".ma", POP, 440, 60), A(s, ".gu", FROM(50, 0), 440, 400), A(s, ".pa", FROM(-40, 30), 440, 750), A(s, ".n1", [T(20, 40, { opacity: 0 }), T(0, -8, { opacity: 1 }), N], 600, 1100), A(s, ".n2", [T(20, 40, { opacity: 0 }), T(0, -8, { opacity: 1 }), N], 600, 1250), 1880),
  },
  religious: {
    svg: () => g("mo", at(178, 372, mosque(), 1.12)) + g("pg", at(338, 156, page(tx(0, -34, "FRI", R[0], 46), 112, 120, B[1]))),
    play: (s) => (A(s, ".mo", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 720, 60), A(s, ".pg", DROP(70), 480, 900), 1500),
  },
  belief: {
    svg: () => g("a", at(116, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: B[1], a: [-14, 8], c: [-24, 128] }), 1.02)) + g("ht", at(116, 194, heart(17, TN))) + g("in", [0, 1, 2].map((i) => at(236 + i * 56, 250, bust({ cut: (["short", "long", "beard"] as const)[i]!, hair: [0, 1, 2][i]!, skin: ([0, 2, 1] as const)[i]!, top: [R[0], G[1], C[1]][i]! }), 0.44)).join("") + at(292, 366, openBook(R[0], 4), 0.8) + at(236, 204, gradCap(), 0.2) + at(292, 204, gradCap(), 0.2) + at(348, 204, gradCap(), 0.2)) + g("ok", ci(292, 126, 32, G[0]) + tick(292, 126, 15, "#FFFAF2", 11)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".ht", POP, 420, 450), A(s, ".in", FROM(20, 20), 480, 800), A(s, ".ok", POP, 420, 1250), A(s, ".ht", [N, SC(1.25), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 1450), 1920),
  },
  council: {
    svg: () => g("bd", at(200, 74, board([-70, -35, 0, 35, 70].map((x) => at(x, 34, tree(66, G[0], G[1]), 1)).join(""), 230, 116)) + tx(200, 46, "+ 500", "#FFFAF2", 30)) + g("pe", [["a", 52, "short", R[0], 1], ["b", 126, "long", G[1], 0], ["d", 200, "beard", B[1], 0], ["e", 274, "bun", P[0], 0], ["x", 348, "short", M[1], 2]].map((q, i) => at(q[1] as number, 246, bust({ cut: q[2] as "short", hair: q[4] as number, top: q[3] as string, skin: ([1, 0, 0, 2, 0] as const)[i]! }), 0.78)).join("")) + g("hd", [90, 164, 312].map((x) => ln(`M${x} 270V206`, S[0], 15) + ci(x, 196, 12, SKIN[0]![0])).join("")) + g("ds", p("M14 276H386L372 366H28z", W[1]) + rc(6, 268, 388, 16, W[2], 4) + [52, 126, 200, 274, 348].map((x) => rc(x - 26, 300, 52, 20, C[0], 3) + ln(`M${x - 16} 310H${x + 16}`, M[1], 4)).join("")),
    play: (s) => (["pe", "ds"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".bd", FROM(0, -40), 420, 400), A(s, ".hd", [T(0, 70), T(0, -6), N], 520, 1000), 1600),
  },
  governor: {
    svg: () => g("hs", at(74, 332, house(R[0], R[1]), 0.72) + at(330, 336, house(B[0], B[1], R[0]), 0.7)) + g("a", at(200, 376, man({ f: true, k: "a", cut: "short", hair: 2, top: B[2], legs: B[3], shoe: G[2], a: [-52, -10], c: [-14, 8] }) + p("M-11 -230L0 -186L11 -230z", "#FFFAF2") + p("M-4 -226H4L6 -190L0 -182L-6 -190z", R[0]), 1.12)) + g("bg", at(182, 172, star(13, C[0]), 1)) + g("wt", p("M0 300C30 288 60 312 92 300S154 288 186 300S248 312 280 300S342 288 374 300S396 306 400 302V372H0z", B[0], 'opacity=".9"') + p("M0 332C40 322 80 344 120 332S200 322 240 332S330 344 400 330V372H0z", B[1])) + g("fl", at(292, 96, flag(R[0], 86))),
    play: (s) => (A(s, ".hs", SHOW, 340, 60), A(s, ".wt", [T(0, 60), N], 640, 200, 0, IO), A(s, ".a", [T(-120, 0, { opacity: 0 }), T(-90, 0, { opacity: 1 }), N], 760, 650, 0, "ease-out"), A(s, ".bg", [{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], 1450, 60), A(s, ".fl", SHOW, 340, 1400), 1800),
  },
  mayor: {
    svg: () => g("lb", at(236, 330, bankHouse(""), 1.7) + rc(166, 128, 140, 36, B[2], 4) + tx(236, 156, "LIBRARY", "#FFFAF2", 28)) + g("rb", ln("M10 286H390", R[0], 15)) + g("bo", p("M188 286C160 262 160 312 188 288C216 312 216 262 188 286z", R[1])) + g("a", at(94, 372, man({ f: true, k: "a", cut: "short", hair: 2, top: B[2], legs: B[3], a: [-44, 40], c: [-14, 8] }) + `<path d="M-24 -228C-22 -190 -8 -168 0 -166C8 -168 22 -190 24 -228" fill="none" stroke="${W[0]}" stroke-width="8" stroke-dasharray="7 4"/>` + ci(0, -162, 13, W[0]) + ci(0, -162, 7, R[0]), 1.0)) + g("sc", at(164, 262, scissors(R[0]), 0.42, 0.42, 100)),
    play: (s) => (A(s, ".lb", SHOW, 340, 60), ["rb", "bo"].forEach((k) => A(s, "." + k, SHOW, 340, 200)), A(s, ".a", FROM(-50, 0), 460, 400), A(s, ".sc", POP, 380, 800), A(s, ".sc", SHAKE(3), 380, 1150), A(s, ".bo", [N, T(0, 12), N], 360, 1400), 1800),
  },
  union: {
    svg: () => [["a", 76, B[1], 1], ["b", 200, R[0], 0], ["d", 324, G[1], 0]].map((q, i) => g("p" + i, at(q[1] as number, 372, man({ f: true, k: q[0] as string, cut: i === 2 ? "long" : "short", hair: i, skin: q[3] as 0, top: q[2] as string, a: [-150, -8], c: i ? [-30, -10] : [-14, 8], gear: at(0, -8, helmet(["#D98055", C[0], "#D98055"][i]!), 0.3) }), 0.84))).join("") + g("sg", rc(118, 12, 164, 70, C[0], 7) + tx(182, 62, "PAY", K, 44) + ln("M252 68V34", G[0], 11) + p("M234 42L252 18L270 42z", G[0])),
    play: (s) => ([0, 1, 2].forEach((i) => A(s, ".p" + i, FROM(0, 40), 400, 60 + i * 180)), A(s, ".sg", FROM(0, 60), 440, 700), [0, 1, 2].forEach((i) => A(s, ".p" + i, [N, T(0, -12), N, T(0, -12), N], 700, 1150)), 1900),
  },
  military: {
    svg: () => g("tk", at(248, 366, tank(), 1.1)) + g("so", at(84, 372, soldier(), 1.1)) + g("hc", at(256, 96, helicopter(G[1], G[2]), 0.62)),
    play: (s) => (A(s, ".so", SHOW, 340, 60), A(s, ".tk", FROM(120, 0), 700, 300, 0, "ease-out"), A(s, ".hc", [T(140, -20, { opacity: 0 }), T(100, -10, { opacity: 1 }), N], 800, 700, 0, "ease-out"), A(s, ".ro", [SC(1, 1), SC(0.3, 1), SC(1, 1), SC(0.3, 1), SC(1, 1)].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 800), 1650),
  },
  civil: {
    svg: () => { const land1 = "M40 120L96 74L176 84L206 130L184 176L212 214L180 262L200 330L112 346L52 300L30 214z", land2 = "M196 82L280 60L356 104L378 190L344 268L352 318L262 346L218 330L200 266L232 216L204 176L226 132z"; return g("l", p(land1, B[1]) + at(112, 330, man({ k: "a", cut: "short", hair: 0, top: B[2], legs: B[3], legs2: B[3], a: [90, 0], c: [74, 20], l: [24, -10], n: [-20, -10], gear: at(0, -8, helmet(B[2]), 0.3) }), 0.66)) + g("r", p(land2, R[0]) + at(296, 330, man({ k: "b", cut: "short", hair: 0, top: R[1], legs: R[2], legs2: R[2], a: [90, 0], c: [74, 20], l: [24, -10], n: [-20, -10], gear: at(0, -8, helmet(R[2]), 0.3) }), 0.66, -0.66)) + g("im", ln("M204 150V122M184 156L170 138M224 156L238 138", "#FFFAF2", 8)); },
    play: (s) => (A(s, ".l", [T(8, 0, { opacity: 0 }), T(8, 0, { opacity: 1 }), T(8, 0, { offset: 0.6 }), T(-5, 0), N], 1300, 60), A(s, ".r", [T(-6, 0, { opacity: 0 }), T(-6, 0, { opacity: 1 }), T(-6, 0, { offset: 0.6 }), T(5, 0), N], 1300, 60), A(s, ".im", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 700, 1050), 1800),
  },
  independence: {
    svg: () => g("po", rc(192, 24, 11, 316, M[1], 4) + ci(197, 22, 11, W[0])) + g("fg", p("M203 42C244 26 284 62 340 44V148C284 166 244 130 203 146z", G[1]) + p("M203 76C244 60 284 96 340 78V112C284 130 244 96 203 110z", "#FFFAF2")) + g("gd", p("M118 372L132 344H268L282 372z", M[2])) + g("cl", at(94, 318, chainLinks(2, 40), 0.9)) + g("cr", at(232, 318, chainLinks(2, 40), 0.9)) + g("no", tx(96, 116, "1960", TN, 60)) + g("fw", at(86, 214, firework(36, R[0], 10)) + at(330, 230, firework(30, G[0], 10))),
    play: (s) => (["po", "gd"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".fg", [T(0, 170), T(0, 170, { offset: 0.15 }), N], 1200, 60, 0, IO), A(s, ".cl", [T(24, 0), T(24, 0, { offset: 0.5 }), T(-8, 0), N], 900, 60), A(s, ".cr", [T(-24, 0), T(-24, 0, { offset: 0.5 }), T(8, 0), N], 900, 60), A(s, ".no", POP, 420, 1150), A(s, ".fw", POP, 440, 1350), 1850),
  },
  empire: {
    svg: () => g("co", at(172, 372, colosseum(), 1.04)) + g("wa", at(318, 372, warrior(R[0], R[1]), 0.86)) + g("ba", ln("M76 200V40", W[2], 9) + p("M36 52H116V150L76 132L36 150z", R[0]) + tx(76, 98, "ROMA", C[0], 24) + p("M46 40H106L98 28H54z", W[0])),
    play: (s) => (A(s, ".co", RISE, 620, 60), A(s, ".ba", FROM(0, -50), 460, 600), A(s, ".wa", FROM(60, 0), 520, 950), 1550),
  },
  volunteer: {
    svg: () => g("dg", at(292, 372, dog(W[0], W[2]), 0.94, -0.94)) + g("a", at(116, 372, man({ k: "a", cut: "long", hair: 0, top: G[1], a: [58, 6], c: [-8, 14], lean: 10 }), 1.06)) + g("ht", at(116, 196, heart(15, "#FFFAF2"))) + g("bw", at(214, 214, bowl("", R[0], R[1]), 0.34)) + g("no", ci(330, 82, 42, G[0]) + tx(330, 104, "$", "#FFFAF2", 62) + ln("M298 116L362 48", R[0], 13)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".ht", POP, 380, 300), A(s, ".bw", SHOW, 320, 300), A(s, ".dg", [T(120, 0, { opacity: 0 }), T(80, 0, { opacity: 1 }), N], 700, 550, 0, "ease-out"), A(s, ".no", POP, 440, 1250), 1720),
  },
  representative: {
    svg: () => [[44, 0], [104, 1], [44, 2], [104, 3]].map((q, i) => at(q[0]!, i < 2 ? 226 : 340, g("u", bust({ grey: true, cut: (["short", "long", "bun", "short"] as const)[i]! })), 0.64)).join("") + g("ar", ln("M144 200L190 224M144 312L190 284", TN, 9) + p("M184 208L206 232L174 236zM184 300L206 276L174 272z", TN)) + g("a", at(236, 372, man({ k: "a", cut: "long", hair: 1, top: R[0], a: [66, 20], c: [-8, 14] }), 0.82)) + g("st", at(208, 98, star(17, TN))) + g("b", at(348, 372, man({ k: "b", cut: "short", hair: 2, top: B[2], a: [12, 104], c: [-8, 12] }), 0.82, -0.82)) + g("wd", at(268, 120, bubble(110, 66, ""), 0.9)),
    play: (s) => (A(s, ".u", SHOW, 320, 60, 100), A(s, ".b", SHOW, 320, 200), A(s, ".a", [T(-120, 0, { opacity: 0 }), T(-90, 0, { opacity: 1 }), N], 700, 550, 0, "ease-out"), A(s, ".ar", SHOW, 320, 1000), A(s, ".st", POP, 380, 1200), A(s, ".wd", POP, 380, 1450), 1880),
  },
  conservative: {
    svg: () => g("a", at(112, 372, man({ f: true, k: "a", cut: "short", hair: 2, top: W[2], legs: M[3], a: [-62, -76], c: [-14, 8] }) + p("M-11 -230L0 -190L11 -230z", "#FFFAF2") + p("M-3 -222H3L5 -192L0 -186L-5 -192z", K), 1.06)) + g("ph", at(308, 118, phone("", 96, 176)) + at(308, 118, bolt(TN), 0.6)) + g("xx", cross(308, 118, 62, R[0], 18)) + g("ol", at(302, 366, radio(W[0], W[1]), 0.86)) + g("ok", tick(214, 246, 20, G[0], 12)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".ol", SHOW, 340, 200), A(s, ".ph", FROM(70, 0), 440, 550), bend(s, ".aa", [-14, -62], 340, 850), A(s, ".xx", POP, 400, 1100), A(s, ".ok", POP, 380, 1500), 1900),
  },
  regional: {
    svg: () => g("r1", p("M40 70L130 34L206 52L190 150L110 176L36 150z", G[1])) + g("r2", p("M216 54L316 40L372 104L352 182L252 176L200 150z", B[1])) + g("r3", p("M34 160L108 186L190 160L212 258L150 330L70 308L26 240z", R[0])) + g("r4", p("M200 160L250 186L352 192L368 268L300 346L160 334L222 260z", W[1])) + g("d", at(120, 100, plate(36, "")) + at(120, 100, fish(M[1], M[2]), 0.32)) + g("d", at(286, 110, plate(36, "")) + at(286, 116, cheese(), 0.52)) + g("d", at(114, 242, plate(36, "")) + at(114, 242, pizza(28, 6))) + g("d", at(286, 262, plate(36, "")) + at(286, 258, broccoli(), 0.6)),
    play: (s) => (["r1", "r2", "r3", "r4"].forEach((k, i) => A(s, "." + k, POP, 380, 60 + i * 130)), A(s, ".d", DROP(50), 420, 750, 230), 1850),
  },
  gender: {
    svg: () => g("pp", rc(50, 18, 300, 346, "#FFFAF2", 6) + rc(50, 18, 300, 40, B[1], 6) + rc(50, 44, 300, 14, B[1]) + tx(200, 48, "FORM", "#FFFAF2", 28)) + g("f1", txl(74, 98, "Name", M[2], 24) + ln("M154 100H326", C[2], 4) + txl(162, 94, "Sara", K, 25)) + g("f2", txl(74, 144, "Age", M[2], 24) + ln("M154 146H326", C[2], 4) + txl(162, 140, "29", K, 25)) + g("f3", txl(74, 196, "Gender", R[0], 30)) + g("m", `<circle cx="122" cy="262" r="25" fill="none" stroke="${B[1]}" stroke-width="10"/>` + ln("M141 243L166 218M144 218H166V240", B[1], 10) + rc(100, 308, 38, 38, "none", 5, `stroke="${M[2]}" stroke-width="5"`)) + g("w", `<circle cx="262" cy="244" r="25" fill="none" stroke="${R[0]}" stroke-width="10"/>` + ln("M262 270V300M246 286H278", R[0], 10) + rc(243, 308, 38, 38, "none", 5, `stroke="${M[2]}" stroke-width="5"`)) + g("ok", tick(264, 324, 19, G[0], 11)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".f1", WIPE("l"), 380, 300, 0, "linear"), A(s, ".f2", WIPE("l"), 380, 600, 0, "linear"), A(s, ".f3", POP, 360, 900), A(s, ".m", POP, 380, 1050), A(s, ".w", POP, 380, 1200), A(s, ".ok", POP, 380, 1550), 1950),
  },
  youth: {
    svg: () => g("a", at(86, 372, man({ k: "a", cut: "short", hair: 2, top: C[1], a: [22, 60], c: [6, 14], lean: 10, head: -8 }), 0.98)) + g("cn", at(146, 246, cane(), 0.98)) + g("ph", `<g transform="translate(274 154) rotate(4)">${rc(-104, -122, 208, 234, "#FFFAF2", 5) + clip("M-92 -110H92V78H-92z", rc(-92, -110, 184, 188, S[0]) + at(0, 78, mountain(220, 130, G[1], G[2]), 1) + at(0, 92, man({ f: true, k: "b", cut: "short", hair: 1, top: R[0], a: [-140, -10], c: [-140, -10] }), 0.56))}</g>`) + g("d", ci(150, 74, 7, C[0]) + ci(136, 92, 5, C[0])),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".cn", SHOW, 340, 60), A(s, ".d", POP, 340, 450), A(s, ".ph", [SC(0.3, 0.3, { opacity: 0 }), SC(1.04, 1.04, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "0% 0%" })), 620, 650), 1600),
  },
  elderly: {
    svg: () => g("se", at(300, 372, seatFront(B[1], B[2]), 1.0)) + g("sg", rc(236, 24, 128, 92, B[2], 9) + at(272, 100, man({ k: "z", cut: "short", hair: 2, top: "#FFFAF2", top2: C[1], legs: "#FFFAF2", legs2: C[1], shoe: "#FFFAF2", skin: 0, a: [30, 30], c: [4, 10], lean: 14 }), 0.23) + ln("M290 64V100", "#FFFAF2", 4) + tx(330, 82, "65+", "#FFFAF2", 30)) + g("a", at(116, 372, man({ k: "a", cut: "bun", hair: 2, top: R[0], legs: M[3], a: [26, 48], c: [6, 14], lean: 16, head: -4 }), 1.02)) + g("cn", at(196, 246, cane(), 1.0)),
    play: (s) => (A(s, ".se", SHOW, 340, 60), A(s, ".sg", FROM(0, -40), 420, 300), ["a", "cn"].forEach((k) => A(s, "." + k, [T(-110, 0, { opacity: 0 }), T(-80, 0, { opacity: 1 }), T(-40, 0), N], 1100, 500, 0, "ease-out")), 1700),
  },
  native: {
    svg: () => g("a", at(200, 372, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "open", brows: "calm", shirt: B[1] }), 0.82)) + g("b1", at(86, 186, bubble(154, 116, "", R[0])) + tx(114, 116, "مرحبا", "#FFFAF2", 42)) + g("ht", at(36, 48, heart(21, TN))) + g("b2", at(318, 184, bubble(118, 78, "", C[0], -1)) + tx(290, 146, "Hello", M[2], 32)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".b1", POP, 460, 450), A(s, ".ht", POP, 400, 850), A(s, ".b2", POP, 420, 1200), A(s, ".ht", [N, SC(1.2), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 380, 1500), 1900),
  },
  historical: {
    svg: () => g("fs", rc(66, 10, 150, 356, "#23262E", 4) + Array.from({ length: 13 }, (_, i) => rc(74, 20 + i * 27, 11, 14, C[0], 2) + rc(197, 20 + i * 27, 11, 14, C[0], 2)).join("")) + g("f", rc(92, 18, 98, 106, C[1]) + at(141, 120, castle(M[1], M[2]), 0.32)) + g("f", rc(92, 134, 98, 106, C[1]) + at(141, 238, warrior(R[0], R[1]), 0.31)) + g("f", rc(92, 250, 98, 106, C[1]) + at(141, 330, crown(R[0], R[1]), 0.62)) + g("cl", at(302, 366, clapper(), 1.0)) + g("yr", rc(236, 90, 146, 84, W[0], 6) + rc(228, 82, 14, 100, W[1], 7) + rc(376, 82, 14, 100, W[1], 7) + tx(309, 146, "1190", K, 42)),
    play: (s) => (A(s, ".fs", FROM(0, -80), 480, 60), A(s, ".f", SHOW, 340, 400, 230), A(s, ".yr", [SC(0.1, 1, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 460, 1050), A(s, ".cl", DROP(60), 420, 1350), 1850),
  },
  moral: {
    svg: () => g("b", at(250, 372, man({ k: "b", cut: "short", hair: 2, top: C[1], a: [22, 50], c: [4, 12], lean: 14 }), 0.9)) + g("cn", at(318, 258, cane(), 0.9)) + g("a", at(134, 372, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [52, 20], c: [4, 6], l: [12, -6], n: [-12, -8] }), 0.98)) + g("bg", at(122, 304, bag(G[0], G[1]), 0.58)) + g("ht", at(126, 200, heart(14, TN))) + g("sc", at(200, 50, heart(27, TN)) + tick(200, 48, 10, "#FFFAF2", 7)),
    play: (s) => (["b", "cn"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), ["a", "bg"].forEach((k) => A(s, "." + k, [T(-120, 0, { opacity: 0 }), T(-90, 0, { opacity: 1 }), N], 800, 350, 0, "ease-out")), A(s, ".ht", POP, 380, 1150), A(s, ".sc", POP, 420, 1400), 1880),
  },
};
