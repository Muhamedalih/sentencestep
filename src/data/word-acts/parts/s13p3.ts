/* Stage 13, part 3: how things and people are */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { backOf, bankHouse, bus, bush, bust, candle, castle, croissant, cross, crown, cup, drop, ear, fire, flower, glasses, glint, goldBar, heart, moon, openBook, openHand, palm, portrait, ring, shower, snowFall, tick, tower, wheat } from "../props";

export const PICS: Record<string, Pic> = {
  individual: {
    svg: () => g("o", [50, 116, 284, 350].map((x) => at(x, 92, backOf(M[2], M[3]), 0.62)).join("")) + g("k", at(222, 414, man({ k: "z", child: true, cut: "short", hair: 1, top: R[0], a: [56, 46], c: [46, 52], l: [88, -88], n: [84, -84], head: 10 }), 0.72, -0.72)) + g("ds", rc(126, 288, 92, 11, W[1], 4) + rc(166, 299, 11, 70, W[2]) + rc(142, 276, 50, 12, "#FFFAF2", 2)) + rc(212, 300, 60, 9, W[1], 3) + rc(238, 309, 9, 60, W[2]) + g("a", at(74, 372, man({ k: "a", cut: "bun", hair: 0, top: B[1], legs: K, legs2: "#2A313C", a: [62, 34], c: [-10, 14], lean: 16, head: 10 }), 0.9)) + g("tx", tx(336, 268, "1 : 1", TN, 50)),
    play: (s) => (A(s, ".o", [{ opacity: 1 }, { opacity: 1 }, { opacity: 0.4 }], 900, 60), A(s, ".k", SHOW, 300, 60), A(s, ".ds", SHOW, 300, 60), walk(s, "a", -90, 700, 350, 3), bend(s, ".aa", [-10, 62], 380, 1050), A(s, ".tx", POP, 420, 1350), 1800),
  },
  additional: {
    svg: () => g("tr", rc(28, 304, 230, 16, W[2], 8) + at(104, 304, cup(B[0], B[1]), 0.72) + at(200, 304, croissant(), 0.72) + rc(40, 320, 206, 8, W[3], 4)) + g("bl", rc(24, 30, 160, 170, C[0], 5) + tx(104, 70, "ROOM", K, 26) + tx(104, 116, "$60", K, 44) + ln("M44 136H164", C[2], 4) + tx(104, 176, "Breakfast", M[2], 24)) + g("pl", ci(300, 128, 74, R[0]) + tx(296, 146, "+$10", "#FFFAF2", 50)),
    play: (s) => (A(s, ".bl", SHOW, 340, 60), A(s, ".tr", FROM(-60, 0), 460, 450), A(s, ".pl", POP, 480, 1000), A(s, ".pl", [N, SC(1.07), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 360, 1490), 1900),
  },
  regular: {
    svg: () => g("cl", rc(24, 60, 230, 272, C[0], 9) + rc(24, 60, 230, 46, B[1], 9) + rc(24, 88, 230, 18, B[1]) + tx(139, 94, "M T W T F S S", "#FFFAF2", 23) + Array.from({ length: 28 }, (_, i) => rc(38 + (i % 7) * 29.5, 122 + Math.floor(i / 7) * 50, 23, 38, C[2], 3)).join("")) + [0, 1, 2, 3].map((i) => g("f", rc(38 + 4 * 29.5, 122 + i * 50, 23, 38, R[0], 3) + tick(38 + 4 * 29.5 + 11.5, 141 + i * 50, 7, "#FFFAF2", 5))).join("") + g("gm", at(326, 372, man({ f: true, k: "a", cut: "bun", hair: 2, top: P[1], dress: P[1], a: [-12, 8], c: [-12, 8] }), 0.86)) + g("ht", at(326, 74, heart(22))),
    play: (s) => (A(s, ".cl", SHOW, 320, 60), A(s, ".f", POP, 340, 400, 280), A(s, ".gm", SHOW, 340, 300), A(s, ".gm", [N, T(0, -8), N, T(0, -8), N, T(0, -8), N, T(0, -8), N], 1120, 400), A(s, ".ht", POP, 400, 1500), 1950),
  },
  entire: {
    svg: () => g("bk", at(176, 344, `<g transform="scale(1.5 1.7)">${openBook(R[0], 5)}</g>`)) + g("mo", at(338, 78, moon(34)) + at(268, 44, glint(9)) + at(380, 150, glint(8))) + g("br", rc(36, 118, 230, 24, M[3], 12)) + g("fl", rc(36, 118, 230, 24, G[0], 12)) + g("pc", tx(150, 98, "100%", G[0], 48)),
    play: (s) => (A(s, ".bk", SHOW, 340, 60), A(s, ".mo", [T(-120, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 1500, 150, 0, IO), A(s, ".br", SHOW, 300, 200), A(s, ".fl", WIPE("l"), 1150, 400, 0, "linear"), A(s, ".pc", POP, 420, 1500), 1950),
  },
  brief: {
    svg: () => g("tb", rc(20, 292, 230, 14, W[1], 5) + rc(126, 306, 18, 62, W[2]) + rc(90, 364, 90, 8, W[2], 3)) + g("p", [[60, "short", 1, B[1]], [134, "long", 0, R[0]], [208, "short", 2, G[1]]].map((q) => at(q[0] as number, 238, bust({ cut: q[1] as "long", hair: q[2] as number, top: q[3] as string }), 0.94)).join("")) + g("ck", ci(306, 118, 80, B[1]) + ci(306, 118, 68, "#FFFAF2") + rc(298, 22, 16, 18, B[2], 3) + [0, 90, 180, 270].map((a) => `<g transform="rotate(${a} 306 118)">${rc(303, 54, 6, 13, K, 2)}</g>`).join("")) + g("sl", p("M306 118V54A64 64 0 0 1 338 62.6z", TN)) + g("nd", ln("M306 118V62", K, 7) + ci(306, 118, 8, K), [306, 118]) + g("m", tx(320, 262, "5 min", TN, 50)),
    play: (s) => (A(s, ".tb", SHOW, 300, 60), A(s, ".p", SHOW, 300, 60), A(s, ".ck", SHOW, 300, 250), A(s, ".nd", [RO(0), RO(30)], 800, 550, 0, "linear"), A(s, ".sl", SHOW, 500, 850), A(s, ".m", POP, 420, 1300), A(s, ".p", [N, T(0, -10), N], 380, 1350), 1800),
  },
  quick: {
    svg: () => g("a", at(128, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: SKIN[0]![0], top2: SKIN[0]![1], bare: true, legs: SKIN[0]![0], legs2: SKIN[0]![1], shoe: SKIN[0]![0], a: [-150, -112], c: [-150, -112] }), 0.96) + p("M96 214H160C164 260 172 300 174 330H82C84 300 92 260 96 214z", "#FFFAF2") + p("M136 214H160C164 260 172 300 174 330H142C142 290 140 250 136 214z", C[1])) + g("sh", at(134, 70, shower(120), 0.9)) + g("ck", ci(306, 180, 72, R[0]) + ci(306, 180, 60, "#FFFAF2") + rc(297, 88, 18, 22, R[1], 4) + rc(284, 80, 44, 13, R[1], 5) + `<g transform="rotate(42 306 180)">${rc(300, 94, 12, 16, R[1], 3)}</g>`) + g("nd", ln("M306 180V130", K, 7) + ci(306, 180, 8, K), [306, 180]) + g("ln", ln("M206 150H232M196 182H226M206 214H232", TN, 8)) + g("m", tx(306, 318, "3 min", TN, 46)),
    play: (s) => (A(s, ".sh", SHOW, 300, 60), A(s, ".a", SHOW, 300, 60), A(s, ".wa", [T(-3, -30), T(3, 30), T(-3, -30), T(3, 30), N], 1300, 200, 0, "linear"), A(s, ".ck", POP, 380, 300), A(s, ".nd", [RO(0), RO(360)], 700, 650, 0, "linear"), A(s, ".ln", FROM(24, 0), 320, 950), A(s, ".m", POP, 400, 1350), 1800),
  },
  senior: {
    svg: () => g("l", ln("M200 178V212M80 252V212H320V252M200 212V252", M[1], 6)) + g("w", [[80, "short", 0, M[1]], [200, "long", 1, M[1]], [320, "short", 2, M[1]]].map((q) => at(q[0] as number, 330, bust({ cut: q[1] as "long", hair: q[2] as number, top: q[3] as string, grey: true }), 0.92)).join("")) + g("a", at(200, 124, bust({ cut: "bun", hair: 0, top: B[1] }), 1.16)) + g("bg", rc(266, 56, 118, 42, R[0], 7) + tx(325, 86, "BOSS", "#FFFAF2", 31) + p("M268 70L248 82L268 92z", R[0])) + g("bk", at(66, 172, bankHouse(), 0.46)),
    play: (s) => (A(s, ".w", FROM(0, 40), 400, 60), A(s, ".l", WIPE("b"), 420, 400, 0, IO), A(s, ".a", FROM(0, 60), 460, 700), A(s, ".bk", SHOW, 340, 900), A(s, ".bg", POP, 420, 1200), 1700),
  },
  active: {
    svg: () => g("a", at(208, 360, man({ k: "a", cut: "bun", hair: 2, top: R[0], legs: B[2], legs2: "#24405F", shoe: C[0], a: [62, 84], c: [-48, 88], l: [56, -34], n: [-34, -72], lean: 10, gear: rc(-19, -16, 42, 9, "#FFFAF2", 4) }), 1.1)) + g("ag", rc(296, 14, 92, 62, B[1], 9) + tx(342, 60, "80", "#FFFAF2", 46)) + g("ln", ln("M20 170H76M8 214H62M22 258H72", TN, 9)) + g("ds", ci(94, 352, 9, C[2]) + ci(72, 344, 6, C[2]) + ci(112, 344, 5, C[2])),
    play: (s) => (walk(s, "a", -260, 1500, 60, 8, 1), A(s, ".ds", [{ opacity: 0 }, { opacity: 1 }], 300, 1300), A(s, ".ln", FROM(60, 0), 380, 1150), A(s, ".ag", POP, 420, 1350), 1850),
  },
  attractive: {
    svg: () => g("of", rc(64, 60, 272, 220, B[1], 3) + rc(276, 60, 60, 220, B[2], 3) + Array.from({ length: 12 }, (_, i) => rc(84 + (i % 4) * 48, 80 + Math.floor(i / 4) * 44, 34, 30, S[0], 2)).join("") + rc(166, 222, 68, 58, C[0], 2) + ln("M200 222V280", B[2], 5)) + rc(0, 280, 400, 90, G[1]) + g("pt", p("M176 280H224L262 370H138z", C[1])) + g("bs", at(40, 292, bush(), 0.9) + at(360, 292, bush(), 0.9)) + [[34, 352, R[0]], [78, 330, P[0]], [116, 356, "#FFFAF2"], [284, 356, P[0]], [324, 330, R[0]], [368, 352, "#FFFAF2"]].map((q) => g("f", at(q[0] as number, q[1] as number, flower(66, q[2] as string), 0.98))).join("") + g("ht", at(200, 26, heart(20))),
    play: (s) => (A(s, ".of", RISE, 460, 60), A(s, ".pt", SHOW, 300, 400), A(s, ".bs", RISE, 380, 500), A(s, ".f", RISE, 420, 650, 110), A(s, ".ht", POP, 420, 1450), 1900),
  },
  absolute: {
    svg: () => g("er", at(100, 206, ear(), 2.1)) + g("nz", ln("M206 160H236L246 128L262 196L278 110L296 210L310 142L322 172L332 160H380", M[2], 9)) + g("fl", ln("M206 160H380", TN, 11)) + g("z", tx(294, 290, "0", TN, 100) + tx(294, 330, "noise", M[1], 30)),
    play: (s) => (A(s, ".er", SHOW, 340, 60), A(s, ".nz", [SC(1, 1), SC(1, 0.7), SC(1, 1), SC(1, 0.4), SC(1, 0.02, { opacity: 1 }), SC(1, 0, { opacity: 0 })].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1100, 200, 0, IO), A(s, ".nz", [{ opacity: 1 }, { opacity: 1 }, { opacity: 0 }], 1100, 200), A(s, ".fl", [{ opacity: 0 }, { opacity: 1 }], 200, 1100), A(s, ".z", POP, 440, 1300), 1800),
  },
  silent: {
    svg: () => g("a", at(158, 372, portrait({ hair: 0, cut: "long", mouth: "calm", eyes: "open", shirt: B[1] }), 1.14)) + g("fg", `<g transform="translate(-42 0)">` + p("M178 372L184 330C178 312 184 296 192 290V228C192 212 212 212 212 228V288C228 288 240 298 240 314L232 346V372z", SKIN[0]![0]) + ln("M212 290C204 296 204 306 212 310M214 314C206 320 206 328 214 332", SKIN[0]![1], 5) + rc(168, 354, 78, 30, B[2], 5) + "</g>") + g("sh", tx(338, 130, "shh...", TN, 42)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".fg", FROM(20, 90), 520, 500), A(s, ".sh", [SC(0.8, 0.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 1050), 1600),
  },
  romantic: {
    svg: () => rc(0, 190, 400, 90, B[2]) + ln("M30 216H90M140 240H210M260 214H330M330 252H384", B[0], 5) + p("M0 280H400V372H0z", C[2]) + g("mo", ci(200, 70, 42, C[0])) + g("a", at(86, 408, man({ k: "a", cut: "short", hair: 1, top: K, top2: "#2A313C", legs: K, legs2: "#2A313C", a: [52, 44], c: [44, 50], l: [88, -88], n: [84, -84] }), 0.84)) + g("b", at(314, 408, man({ k: "b", cut: "long", hair: 0, top: R[0], a: [52, 44], c: [44, 50], l: [88, -88], n: [84, -84] }), 0.84, -0.84)) + g("tb", p("M130 276H270L284 366H116z", "#FFFAF2") + p("M226 276H270L284 366H236z", C[1]) + rc(122, 268, 156, 12, C[0], 5)) + g("cn", candle(200, 268)) + g("ht", at(164, 128, heart(14)) + at(236, 112, heart(18))),
    play: (s) => (A(s, ".mo", FROM(0, 60), 600, 60), A(s, ".tb", SHOW, 300, 60), A(s, ".a", SHOW, 320, 300), A(s, ".b", SHOW, 320, 300), A(s, ".cn", POP, 380, 650), A(s, ".ht", [T(0, 60, { opacity: 0 }), T(0, -6, { opacity: 1 }), N], 700, 1050), 1800),
  },
  golden: {
    svg: () => g("su", ci(306, 86, 40, "#E9A58D")) + p("M0 270C100 236 300 236 400 270V372H0z", "#C99C62") + g("bk", at(200, 292, wheat(13, 380, 120), 1)) + g("fr", at(200, 368, wheat(9, 340, 190), 1)),
    play: (s) => (A(s, ".su", FROM(0, 60), 560, 60), A(s, ".bk", RISE, 480, 200), A(s, ".fr", RISE, 520, 500), A(s, ".wh", [N, RO(6), RO(-3), RO(6), RO(-2), N], 1400, 600, 25, IO), 2150),
  },
  pale: {
    svg: () => g("a", at(200, 372, portrait({ hair: 1, cut: "short", mouth: "sad", eyes: "open", brows: "sad", shirt: G[1] }), 1.14)) + g("wh", at(200, 372, `<g style="filter:saturate(.18) brightness(1.13)">${portrait({ hair: 1, cut: "short", mouth: "sad", eyes: "open", brows: "sad", shirt: G[1] })}</g>`, 1.14) + at(200, 372, p("M-118 0C-118 -52 -76 -62 -42 -72H42C76 -62 118 -52 118 0z", G[1]) + p("M42 -72C76 -62 118 -52 118 0H70C74 -34 60 -58 42 -72z", G[2]) + p("M-42 -72C-30 -50 30 -50 42 -72L30 -84H-30z", "#D9CEC6"), 1.14)) + g("dp", at(112, 118, drop(9)) + at(296, 138, drop(10)) + at(92, 160, drop(7))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".wh", [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], 1200, 200), A(s, ".dp", [T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1250), 1700),
  },
  raw: {
    svg: () => { const q = (x: number, y: number, c: string) => at(x, y, rc(-54, -34, 108, 38, "#FFFAF2", 18) + Array.from({ length: 11 }, (_, i) => el(-42 + i * 8.5, -14 + ((i * 7) % 12), 5, 3, C[1])).join("") + p("M-64 -26C-56 -62 40 -66 66 -34C58 -22 -46 -14 -64 -26z", c) + ln("M-38 -26L-26 -52M-14 -24L0 -56M12 -26L26 -54M36 -30L46 -48", "#F8D3C4", 5)); return g("bd", rc(30, 300, 340, 18, W[2], 5) + rc(56, 318, 22, 34, W[3]) + rc(322, 318, 22, 34, W[3])) + g("n", q(116, 298, "#E38C74")) + g("n", q(276, 298, "#C4504C")) + g("n", q(196, 224, "#E38C74")) + g("ck", ln("M300 60L214 190M340 74L232 196", W[1], 9)) + g("fr", at(86, 122, fire(1), 0.6) + cross(86, 82, 42, R[0], 13)); },
    play: (s) => (A(s, ".bd", SHOW, 300, 60), A(s, ".n", DROP(60), 420, 250, 180), A(s, ".ck", FROM(50, -60), 420, 900), A(s, ".fr", POP, 420, 1250), 1750),
  },
  royal: {
    svg: () => g("cs", at(200, 292, castle(C[1], C[2]), 1.05)) + g("cr", at(200, 84, crown(R[0], R[1]), 0.72)) + g("f", [[100, "beard", 2, R[0], 0.86], [172, "long", 0, B[1], 0.82], [238, "short", 1, G[1], 0.62], [294, "long", 0, P[0], 0.62]].map((q) => at(q[0] as number, 372 - 58 * (q[4] as number), bust({ cut: q[1] as "long", hair: q[2] as number, top: q[3] as string }), q[4] as number) + at(q[0] as number, 372 - 58 * (q[4] as number) - 62 * (q[4] as number), crown(W[0], W[1]), 0.36 * ((q[4] as number) / 0.8))).join("")),
    play: (s) => (A(s, ".cs", RISE, 560, 60), A(s, ".cr", DROP(60), 480, 550), A(s, ".f", FROM(0, 60), 480, 900), 1500),
  },
  mutual: {
    svg: () => g("a", at(76, 290, bust({ cut: "short", hair: 1, top: B[1] }), 1.4)) + g("b", at(324, 290, bust({ cut: "short", hair: 0, top: R[0] }), 1.4)) + g("r1", `<path d="M112 160C150 96 250 96 284 148" fill="none" stroke="${B[0]}" stroke-width="12" stroke-linecap="round"/>` + p("M262 150L298 172L302 128z", B[0]) + at(200, 74, heart(22, B[0]))) + g("r2", `<path d="M288 330C250 384 150 384 118 340" fill="none" stroke="${R[0]}" stroke-width="12" stroke-linecap="round"/>` + p("M138 336L102 316L98 360z", R[0]) + at(200, 328, heart(22, R[0]))),
    play: (s) => (A(s, ".a", FROM(-40, 0), 400, 60), A(s, ".b", FROM(40, 0), 400, 60), A(s, ".r1", WIPE("l"), 560, 550, 0, IO), A(s, ".r2", WIPE("r"), 560, 1050, 0, IO), 1750),
  },
  frequent: {
    svg: () => [0, 1, 2].map((i) => g("b", at(206, 122 + i * 112, bus([R[0], B[1], G[1]][i], [R[1], B[2], G[2]][i]), 0.64) + rc(296, 72 + i * 112, 98, 38, C[0], 6) + tx(345, 100 + i * 112, ["9:00", "9:10", "9:20"][i]!, K, 29) + rc(20, 122 + i * 112, 374, 7, M[2], 3))).join(""),
    play: (s) => (A(s, ".b", [T(-280, 0, { opacity: 0 }), T(-240, 0, { opacity: 1, offset: 0.1 }), N], 640, 60, 430, "ease-out"), 1650),
  },
  unknown: {
    svg: () => g("ev", rc(28, 142, 344, 216, C[0], 8) + p("M28 150L200 270L372 150z", C[1]) + ln("M34 148L200 264L366 148", C[2], 6) + rc(306, 296, 46, 46, B[0], 3)) + g("fr", rc(50, 296, 176, 44, "#FFFAF2", 5) + tx(138, 328, "From: ?", K, 32)) + g("who", ci(200, 104, 66, M[3]) + clip("M134 104A66 66 0 1 0 266 104A66 66 0 1 0 134 104z", at(200, 120, bust({ grey: true, top: M[2] }), 1.1)) + tx(200, 124, "?", TN, 86)),
    play: (s) => (A(s, ".ev", FROM(-60, 0), 460, 60), A(s, ".fr", WIPE("l"), 420, 500), A(s, ".who", POP, 480, 900), A(s, ".who", SHAKE(4), 460, 1400), 1900),
  },
  unusual: {
    svg: () => g("pm", at(140, 372, palm(250), 1.0)) + g("sn", p("M60 142C90 120 120 124 138 134C160 118 196 122 224 144C190 138 160 142 140 148C112 140 84 138 60 142z", "#FFFAF2") + p("M20 372C70 346 220 346 268 372z", "#FFFAF2")) + g("cl", rc(268, 46, 116, 128, C[0], 8) + rc(268, 46, 116, 38, G[1], 8) + tx(326, 74, "APRIL", "#FFFAF2", 27) + tx(326, 146, "12", K, 54)) + snowFall(16, 20, 240, 280, 12, 8) + g("ex", tx(330, 300, "?!", TN, 92)),
    play: (s) => (A(s, ".pm", RISE, 460, 60), A(s, ".cl", POP, 420, 350), A(s, ".sn", [T(6, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 650), A(s, ".ex", POP, 420, 1400), 1850),
  },
  acceptable: {
    svg: () => g("of", rc(24, 40, 352, 236, M[3], 6) + rc(38, 54, 324, 208, S[0], 3) + ln("M146 54V262M254 54V262", M[3], 8) + at(92, 262, tower(50, 130, B[0], C[0], 2), 1) + at(304, 262, tower(56, 160, B[0], C[0], 2), 1)) + g("a", at(166, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: C[0], legs: B[1], legs2: B[2], shoe: W[2], a: [-12, 6], c: [-40, 84] }), 1.12)) + g("rg", `<ellipse cx="166" cy="290" rx="62" ry="78" fill="none" stroke="${TN}" stroke-width="8"/>`) + g("ok", ci(316, 306, 50, G[1]) + tick(316, 306, 24, "#FFFAF2", 14)),
    play: (s) => (A(s, ".of", SHOW, 320, 60), A(s, ".a", FROM(-60, 0), 440, 250), A(s, ".rg", [SC(1.5, 1.5, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 800), A(s, ".ok", POP, 440, 1200), 1700),
  },
  rough: {
    svg: () => g("hd", at(136, 322, openHand(W[2], SKIN[1]![0], SKIN[1]![1]), 1.56)) + g("cr", `<g transform="translate(-6 -50)">` + ln("M92 230L104 246L96 262M128 218L136 238M168 226L160 246L172 258M190 244L198 262M110 286L124 296L118 314M160 284L150 300L164 312M100 158L108 170M138 130L130 146M172 140L178 156", SKIN[2]![1], 5) + "</g>") + g("st", at(318, 366, p("M-66 0L-78 -48L-36 -92L30 -84L72 -40L60 0z", M[1]) + p("M30 -84L72 -40L60 0H14L6 -48z", M[2]) + ln("M-50 -44L-34 -54M-24 -22L-6 -28M-20 -70L-6 -64", M[3], 5))) + g("zz", ln("M274 190L292 166L308 194L326 162L342 192L360 164L376 188", TN, 9)),
    play: (s) => (A(s, ".hd", FROM(0, 60), 440, 60), A(s, ".cr", WIPE("t"), 620, 450, 0, "linear"), A(s, ".st", FROM(50, 0), 420, 750), A(s, ".zz", WIPE("l"), 460, 1200, 0, "linear"), 1750),
  },
  false: {
    svg: () => g("pp", rc(44, 26, 312, 220, C[0], 7) + tx(200, 132, "2 + 2 = 5", K, 62) + ln("M80 176H320M80 204H250", C[2], 8)) + g("t", rc(44, 270, 146, 76, M[2], 10) + tx(117, 321, "TRUE", "#FFFAF2", 38)) + g("f", rc(210, 270, 146, 76, R[0], 10) + tx(283, 321, "FALSE", "#FFFAF2", 38)) + g("xx", cross(346, 44, 30, R[0], 15)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".t", SHOW, 300, 400), A(s, ".f", SHOW, 300, 400), A(s, ".f", [N, SC(0.92), SC(1.08), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 460, 950), A(s, ".xx", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 1300), 1700),
  },
  pure: {
    svg: () => g("b", at(120, 372, goldBar(), 1.12) + at(296, 372, goldBar(), 1.12)) + g("b2", at(206, 298, goldBar(), 1.12)) + g("rg", at(108, 136, ring(50, false)) + tx(108, 150, "24K", "#C99C62", 34)) + g("pc", tx(284, 160, "100%", TN, 66)) + g("gl", at(54, 80, glint(16)) + at(170, 74, glint(20)) + at(270, 226, glint(18))),
    play: (s) => (A(s, ".b", DROP(70), 440, 60), A(s, ".b2", DROP(110), 460, 350), A(s, ".rg", POP, 440, 750), A(s, ".pc", POP, 420, 1100), A(s, ".gl", [SC(0, 0, { opacity: 0 }), SC(1.2, 1.2, { opacity: 1 }), SC(0.9), N], 540, 1300), 1900),
  },
  alive: {
    svg: () => g("a", at(108, 372, portrait({ hair: 2, cut: "short", mouth: "laugh", eyes: "joy", shirt: B[1] }), 0.82)) + g("b", at(292, 372, portrait({ hair: 2, skin: 1, cut: "short", mouth: "smile", eyes: "open", brows: "up", shirt: G[1] }), 0.82) + at(292, 250, glasses(K, "#ffffff22"), 0.6)) + g("ht", at(200, 66, heart(36))) + g("ec", dr("M16 78H88L104 44L126 116L146 78H160", TN, 9) + dr("M240 78H292L308 44L330 116L350 78H386", TN, 9)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", SHOW, 320, 200), A(s, ".ht", POP, 400, 450), A(s, ".ec .dr", DRAW, 620, 800, 260, "linear"), A(s, ".ht", [N, SC(1.16), N, SC(1.16), N, SC(1.16), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1200, 860), 2100),
  },
};
