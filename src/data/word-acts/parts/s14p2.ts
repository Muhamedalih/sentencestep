/* Stage 14, part 2: money */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, bag, bankHouse, bath, book, bottle, bowl, box, bus, bust, candle, car, cart, cash, coin, coins, cup, drop, factory, flower, gauge, gem, glint, goldBar, gradCap, heart, house, key, megaphone, mountain, phone, portrait, priceTag, pump, reach, receipt, sack, safe, shoe, star5, steam, store, suitcase, thumb, tick, ticket, tower, umbrella, vase, wallet } from "../props";

export const PICS: Record<string, Pic> = {
  financial: {
    svg: () => g("h", [["short", 1, B[1], 92, 1], ["long", 0, R[0], 156, 0.96]].map((q) => at(q[3] as number, 372, portrait({ hair: q[1] as number, cut: q[0] as "long", mouth: "sad", eyes: "side", brows: "sad", shirt: q[2] as string }), 0.62 * (q[4] as number))).join("")) + g("wl", at(306, 366, wallet(), 0.92)) + g("cn", at(306, 230, coin(24, "$"))) + g("bi", at(66, 20, receipt(74, 126)) + at(144, 32, receipt(74, 126)) + tx(66, 104, "$90", R[0], 27) + tx(144, 116, "$60", R[0], 27)) + g("b2", at(222, 16, receipt(74, 126)) + tx(222, 100, "$75", R[0], 27)) + g("dn", arrow(330, 60, 330, 148, R[0], 16)),
    play: (s) => (A(s, ".h", SHOW, 340, 60), A(s, ".wl", SHOW, 320, 200), A(s, ".bi", DROP(70), 440, 400), A(s, ".b2", DROP(70), 440, 700), A(s, ".dn", FROM(0, -40), 420, 1000), A(s, ".cn", [T(0, 60, { opacity: 0 }), T(0, -10, { opacity: 1 }), N], 480, 1250), 1800),
  },
  economic: {
    svg: () => g("ct", at(56, 372, tower(66, 130, B[1], S[0], 3), 1) + at(130, 372, tower(70, 190, M[2], C[0], 3), 1) + at(204, 372, tower(66, 150, B[2], S[0], 3), 1) + at(282, 372, bankHouse(), 0.6) + at(362, 372, factory(), 0.32)) + g("gr", dr("M30 58L96 92L142 70L214 150L258 128L340 222", TN, 15) + p("M318 224L354 242L352 200z", TN)) + g("co", at(330, 76, coin(44, "$")) + ln("M318 34L334 62L318 84L338 116", "#23262E", 6)),
    play: (s) => (A(s, ".ct", RISE, 480, 60), A(s, ".gr .dr", DRAW, 760, 500, 0, "linear"), A(s, ".gr path:last-child", SHOW, 160, 1200), A(s, ".co", DROP(60), 460, 1000), A(s, ".co", SHAKE(5), 400, 1450), 1880),
  },
  fee: {
    svg: () => g("mu", at(136, 368, bankHouse("MUSEUM"), 1.4)) + g("tk", at(318, 120, ticket("$2", R[0], R[1], "#FFFAF2", 56), 0.66)) + g("cn", at(300, 236, coin(26, "$"))) + g("hd", at(316, 248, reach(G[1]), 0.8, 0.8, 24)),
    play: (s) => (A(s, ".mu", RISE, 520, 60), A(s, ".hd", FROM(70, 40), 460, 500), A(s, ".cn", FROM(70, 40), 460, 500), A(s, ".cn", [N, T(-26, -8), N], 460, 980), A(s, ".tk", [T(-90, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 1150), 1700),
  },
  rate: {
    svg: () => g("bk", at(118, 368, bankHouse(), 1.16)) + g("pc", tx(140, 142, "3%", TN, 112)) + g("c1", at(264, 368, coins(2, 26))) + g("c2", at(322, 368, coins(4, 26))) + g("c3", at(376, 368, coins(6, 26), 0.92)) + g("ar", ln("M250 268L340 156", G[0], 13) + p("M322 158L352 140L350 176z", G[0])),
    play: (s) => (A(s, ".bk", SHOW, 340, 60), A(s, ".pc", POP, 480, 350), A(s, ".c1", RISE, 340, 750), A(s, ".c2", RISE, 340, 950), A(s, ".c3", RISE, 340, 1150), A(s, ".ar", WIPE("l"), 420, 1350, 0, "linear"), 1850),
  },
  demand: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: S[0], legs: S[1], legs2: B[0], a: [-12, 10], c: [-12, 10], gear: rc(-20, -46, 40, 18, "#FFFAF2", 4) + rc(-3, -45, 6, 16, R[0]) + rc(-8, -40, 16, 6, R[0]) }), 0.94)) + g("h1", at(252, 156, reach(R[0]), 0.92)) + g("h2", at(256, 256, reach(G[1]), 0.92, 0.92, 8)) + g("h3", at(148, 156, reach(B[1], 1), 0.92, -0.92)) + g("h4", at(144, 256, reach(P[1]), 0.92, -0.92, -8)) + g("tx", rc(62, 6, 276, 52, R[0], 7) + tx(200, 43, "WE NEED YOU!", "#FFFAF2", 31)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".h1", FROM(110, 0), 460, 400), A(s, ".h3", FROM(-110, 0), 460, 600), A(s, ".h2", FROM(110, 0), 460, 800), A(s, ".h4", FROM(-110, 0), 460, 1000), A(s, ".tx", POP, 420, 1300), 1750),
  },
  expense: {
    svg: () => [["RENT", 300, R[0], 0], ["FOOD", 170, B[1], 1], ["BUS", 92, G[1], 2], ["PHONE", 64, M[2], 3]].map((q, i) => g("r", rc(86, 34 + i * 86, q[1] as number, 62, q[2] as string, 6) + (i < 2 ? tx(86 + (q[1] as number) / 2, 78 + i * 86, q[0] as string, "#FFFAF2", i ? 34 : 46) : `<text x="${96 + (q[1] as number)}" y="${74 + i * 86}" font-family="var(--font-inter),Inter,sans-serif" font-weight="800" font-size="26" fill="${M[1]}">${q[0]}</text>`))).join("") + g("i", at(42, 96, house(), 0.34) + at(42, 178, bowl(p("M-60 0C-50 -40 50 -40 60 0z", C[0])), 0.34) + at(42, 262, bus(), 0.25) + at(42, 324, phone("", 34, 58))),
    play: (s) => (A(s, ".i", SHOW, 340, 60), A(s, ".r", WIPE("l"), 520, 300, 230, IO), 1600),
  },
  valuable: {
    svg: () => g("pt", at(200, 134, `<g>${rc(-130, -112, 260, 214, W[2], 4) + rc(-118, -100, 236, 190, W[0], 2) + rc(-104, -86, 208, 162, "#B9C3B4") + clip("M-104 -86H104V76H-104z", ci(46, -40, 22, "#E9A58D") + at(-30, 76, mountain(190, 110, G[1], G[2])) + p("M-104 40C-40 20 40 40 104 24V76H-104z", B[1]))}</g>`)) + g("rp", rc(48, 256, 12, 108, W[1]) + rc(340, 256, 12, 108, W[1]) + ci(54, 252, 11, W[0]) + ci(346, 252, 11, W[0]) + el(54, 366, 26, 7, W[2]) + el(346, 366, 26, 7, W[2]) + `<path d="M54 270C110 340 290 340 346 270" fill="none" stroke="${R[0]}" stroke-width="14"/>`) + g("tg", at(290, 214, priceTag("$1M", R[0], 116), 0.86)) + g("gl", at(92, 40, glint(18)) + at(324, 60, glint(15)) + at(116, 214, glint(14))),
    play: (s) => (A(s, ".pt", DROP(60), 460, 60), A(s, ".rp", FROM(0, 50), 440, 500), A(s, ".tg", POP, 420, 950), A(s, ".gl", [SC(0, 0, { opacity: 0 }), SC(1.3, 1.3, { opacity: 1 }), SC(0.9), N], 560, 1250), 1850),
  },
  wealth: {
    svg: () => g("sf", at(196, 372, safe(at(-32, 0, goldBar(), 0.42) + at(32, 0, goldBar(), 0.42) + at(0, -28, goldBar(), 0.42) + at(0, -62, cash(5, 78), 0.96)), 1.36)) + g("gd", at(58, 372, coins(4, 24)) + at(352, 372, coins(5, 24))) + g("gm", at(70, 206, gem(30, S[1])) + at(110, 262, gem(20, R[0]))) + g("gl", at(150, 118, glint(14)) + at(56, 150, glint(13)) + at(364, 216, glint(15))),
    play: (s) => (A(s, ".sf", SHOW, 340, 60), A(s, ".sd", [{ transform: "scaleX(-2.4)" }, { transform: "scaleX(-1)" }, N].map((k) => ({ ...k, transformOrigin: "0% 50%" })), 700, 300, 0, IO), A(s, ".gd", RISE, 420, 950), A(s, ".gm", POP, 420, 1100), A(s, ".gl", [SC(0, 0, { opacity: 0 }), SC(1.3, 1.3, { opacity: 1 }), N], 480, 1350), 1880),
  },
  fortune: {
    svg: () => g("sp", at(80, 330, rc(-58, -50, 116, 50, P[0], 18) + rc(-42, -40, 84, 30, P[1], 12) + tx(0, -17, "SOAP", "#FFFAF2", 24)) + ci(54, 254, 13, "none", `stroke="${S[1]}" stroke-width="4"`) + ci(88, 236, 18, "none", `stroke="${S[1]}" stroke-width="4"`) + ci(116, 262, 9, "none", `stroke="${S[1]}" stroke-width="4"`)) + g("ar", arrow(150, 306, 184, 306, TN, 13)) + g("m", at(246, 372, cash(5, 96))) + g("m", at(346, 372, cash(5, 96))) + g("m", at(296, 302, cash(5, 96))) + g("m", at(250, 232, cash(3, 92))) + g("m", at(346, 232, cash(4, 92))) + g("m", at(298, 172, cash(4, 92))) + g("cn", at(298, 74, coin(38, "$"))) + g("gl", at(228, 116, glint(15)) + at(370, 122, glint(15))),
    play: (s) => (A(s, ".sp", SHOW, 340, 60), A(s, ".ar", FROM(-20, 0), 320, 400), A(s, ".m", DROP(80), 380, 550, 130), A(s, ".cn", POP, 400, 1350), A(s, ".gl", SHOW, 300, 1500), 1850),
  },
  luxury: {
    svg: () => g("a", `<g transform="translate(0 -34)">` + at(140, 268, bust({ cut: "bun", hair: 0, top: SKIN[0]![0] }), 1.24) + ln("M118 224C124 230 132 230 136 224M148 224C152 230 160 230 166 224M130 248C138 256 148 256 154 248", W[3], 4) + "</g>") + g("bt", at(196, 368, bath(), 1.24)) + g("fo", [[56, 224, 20], [84, 208, 24], [196, 214, 24], [230, 222, 20], [262, 212, 22], [294, 226, 16], [170, 226, 18], [112, 228, 18]].map((q) => ci(q[0]!, q[1]!, q[2]!, "#FFFAF2") + ci(q[0]! + 5, q[1]! + 5, q[2]! * 0.6, S[0])).join("")) + g("st", steam(226, 96, 3, 34)) + g("cd", at(366, 372, candle(0, 0), 0.9)) + g("fl", at(28, 372, vase(W[0], W[1]), 0.42) + at(28, 312, flower(74, R[0]), 0.8)),
    play: (s) => (A(s, ".bt", SHOW, 320, 60), A(s, ".a", FROM(0, 40), 440, 200), A(s, ".fo", RISE, 460, 500), A(s, ".st", [T(0, 16, { opacity: 0 }), T(0, -8, { opacity: 1 }), N], 800, 750), A(s, ".cd", POP, 380, 1000), A(s, ".fl", SHOW, 340, 1150), A(s, ".fo", [N, T(4, -3), T(-3, 0), N], 700, 1100, 0, IO), 1900),
  },
  deposit: {
    svg: () => g("nw", rc(20, 150, 116, 92, G[1], 9) + tx(78, 214, "$50", "#FFFAF2", 46)) + g("lt", rc(146, 150, 234, 92, "none", 9, `stroke="${M[1]}" stroke-width="6" stroke-dasharray="14 11"`) + tx(263, 214, "$200", M[1], 50)) + g("t1", tx(78, 128, "NOW", G[0], 36) + tick(78, 280, 24, G[0], 13)) + g("t2", tx(263, 128, "LATER", M[1], 32) + at(262, 366, suitcase(R[0], R[1]), 0.9)) + g("hd", at(78, 70, coin(24, "$"))),
    play: (s) => (A(s, ".lt", SHOW, 320, 60), A(s, ".nw", SHOW, 200, 60), A(s, ".hd", DROP(60), 440, 300), A(s, ".nw", [SC(0.9, 0.9), SC(1.08), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 700), A(s, ".t1", POP, 400, 850), A(s, ".t2", FROM(60, 0), 480, 1200), 1750),
  },
  finance: {
    svg: () => g("bk", at(116, 366, rc(-96, -240, 184, 236, B[1], 6) + rc(-96, -240, 26, 236, B[2], 6) + rc(-88, -14, 176, 14, "#FFFAF2", 3) + tx(12, -186, "FINANCE", "#FFFAF2", 29) + rc(-40, -84, 22, 40, S[0]) + rc(-10, -106, 22, 62, S[0]) + rc(20, -134, 22, 90, S[0]) + ln("M-46 -100L-4 -128L24 -146L54 -164", TN, 7))) + g("cp", at(116, 98, gradCap(), 0.84)) + g("ar", arrow(222, 250, 252, 250, TN, 12)) + g("bh", at(324, 366, bankHouse(), 0.76)) + g("cn", at(324, 210, coin(30, "$"))),
    play: (s) => (A(s, ".bk", FROM(0, 50), 460, 60), A(s, ".cp", DROP(70), 460, 550), A(s, ".ar", FROM(-20, 0), 320, 950), A(s, ".bh", RISE, 460, 1100), A(s, ".cn", POP, 380, 1450), 1850),
  },
  consumer: {
    svg: () => g("a", at(86, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], legs: B[1], legs2: B[2], a: [44, 44], c: [38, 50], l: [18, -8], n: [-18, -12] }), 1.02)) + g("ct", at(260, 372, cart(at(-34, 0, box(G[1], G[2], 40, 56), 1) + at(8, 0, bottle(0.8), 0.46) + at(42, 0, box(P[0], P[1], 36, 44), 1)), 1.06)) + g("pt", rc(196, 20, 190, 84, C[0], 9) + tx(246, 76, "$9", M[1], 42) + ln("M218 62H276", R[0], 7) + tx(334, 78, "$6", R[0], 52)) + g("ar", arrow(292, 116, 292, 172, TN, 13)),
    play: (s) => (walk(s, "a", -110, 1100, 60, 5), A(s, ".ct", [T(-110, 0, { opacity: 0 }), T(-95, 0, { opacity: 1 }), N], 1100, 60, 0, "cubic-bezier(.3,.1,.5,1)"), A(s, ".pt", POP, 440, 1000), A(s, ".ar", FROM(0, -26), 380, 1350), 1780),
  },
  consume: {
    svg: () => g("pu", at(62, 366, pump(R[0], R[1]), 1.02)) + g("cr", at(262, 368, p("M-126 -30V-104L-96 -170H40L84 -108L128 -96V-30z", G[1]) + p("M-82 -156H-30V-112H-102zM-20 -156H32L62 -112H-20z", S[0]) + p("M-126 -30V-54H128V-30z", G[2]) + ci(-70, -30, 32, K) + ci(-70, -30, 15, M[1]) + ci(74, -30, 32, K) + ci(74, -30, 15, M[1]) + rc(112, -88, 14, 18, C[0], 3), 0.94)) + g("ga", at(262, 146, gauge(0.08, 78))) + tx(180, 166, "E", M[1], 30) + tx(344, 166, "F", M[1], 30) + g("dr", at(150, 214, drop(13, R[0])) + at(128, 180, drop(10, R[0]))),
    play: (s) => (A(s, ".pu", SHOW, 320, 60), A(s, ".cr", FROM(-40, 0), 460, 60), A(s, ".ga", SHOW, 320, 200), A(s, ".nd", [RO(150), RO(150, { offset: 0.15 }), RO(80), RO(30), N], 1200, 450, 0, IO), A(s, ".cr", [N, T(2, -2), N, T(2, -2), N, T(2, -2), N], 900, 550), A(s, ".dr", [T(-20, 0, { opacity: 0 }), T(16, 4, { opacity: 1 }), N], 600, 700), 1780),
  },
  producer: {
    svg: () => g("s1", at(84, 366, sack("COFFEE"), 1.12)) + g("s2", at(214, 366, sack("COFFEE"), 1.12)) + g("s3", at(150, 226, sack("BRAZIL"), 1.12)) + g("pl", ln("M330 366C326 300 336 220 326 120", G[2], 8) + [[330, 320, 1], [330, 270, -1], [330, 220, 1], [328, 170, -1], [326, 128, 1]].map((q) => `<g transform="translate(${q[0]} ${q[1]}) scale(${q[2]} 1)">${p("M0 0C16 -30 48 -34 62 -30C54 -8 28 6 0 0z", G[1])}</g>` + ci(q[0]! + 12 * q[2]!, q[1]! + 14, 9, R[0]) + ci(q[0]! - 10 * q[2]!, q[1]! + 6, 9, R[1])).join("")) + g("bn", [[272, 356, 20], [292, 366, -30], [252, 366, 60]].map((q) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">${el(0, 0, 13, 9, W[2]) + ln("M-10 0C-4 -4 4 4 10 0", W[3], 3)}</g>`).join("")),
    play: (s) => (A(s, ".pl", RISE, 560, 60), A(s, ".s1", DROP(70), 420, 450), A(s, ".s2", DROP(70), 420, 700), A(s, ".s3", DROP(90), 440, 950), A(s, ".bn", [T(0, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1300), 1750),
  },
  buyer: {
    svg: () => g("hs", at(118, 368, house(R[0], R[1]), 1.12)) + g("sg", rc(172, 278, 8, 94, W[2]) + rc(126, 230, 104, 56, "#FFFAF2", 4) + tx(178, 269, "SOLD", R[0], 33)) + g("a", at(318, 372, man({ k: "a", cut: "short", hair: 1, top: B[1], a: [66, 22], c: [-6, 14] }), 0.96, -0.96)) + g("cs", at(238, 196, cash(4, 70), 0.8)) + g("ky", at(196, 66, key(W[0], W[2]), 0.74)),
    play: (s) => (A(s, ".hs", SHOW, 340, 60), walk(s, "a", 110, 800, 150, 4), bend(s, ".aa", [0, 66], 380, 850), A(s, ".cs", POP, 380, 950), A(s, ".sg", DROP(80), 460, 1150), A(s, ".ky", FROM(-70, 50), 460, 1450), 1950),
  },
  dealer: {
    svg: () => g("sg", rc(30, 14, 340, 62, R[0], 7) + tx(200, 60, "USED CARS", "#FFFAF2", 44) + rc(60, 76, 10, 70, M[2]) + rc(330, 76, 10, 70, M[2])) + g("c1", at(96, 220, car(B[1], B[2]), 0.72) + at(106, 118, priceTag("$3K", G[1], 112), 0.6)) + g("c2", at(308, 220, car(G[1], G[2]), 0.72) + at(318, 118, priceTag("$4K", G[1], 112), 0.6)) + g("c3", at(290, 368, car(C[1], C[2]), 0.92)) + g("a", at(110, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: K, legs: K, legs2: K, a: [-70, -44], c: [-26, 84] }) + p("M-10 -224L0 -160L10 -224z", "#FFFAF2") + p("M-4 -218H4L6 -178L0 -168L-6 -178z", R[0]), 0.76)),
    play: (s) => (A(s, ".sg", FROM(0, -30), 380, 60), A(s, ".c1", FROM(-60, 0), 420, 250), A(s, ".c2", FROM(60, 0), 420, 400), A(s, ".c3", FROM(80, 0), 440, 600), A(s, ".a", FROM(-50, 0), 420, 850), bend(s, ".aa", [-7, -70], 380, 1250), bend(s, ".ab", [5, -44], 380, 1250), 1700),
  },
  commercial: {
    svg: () => g("t", at(66, 250, tower(100, 230, B[1], S[0], 4, 34)) + at(200, 250, tower(116, 180, M[2], C[0], 4, 34)) + at(334, 250, tower(100, 210, B[2], S[0], 4, 34))) + g("s1", at(68, 322, store("CAFE", R[0], "", 260, 230, 48), 0.49)) + g("s2", at(200, 322, store("SHOES", G[1], "", 260, 230, 48), 0.49)) + g("s3", at(332, 322, store("BOOKS", B[1], "", 260, 230, 48), 0.49)) + rc(0, 322, 400, 50, M[2]) + ln("M16 348H384", C[0], 5, 'stroke-dasharray="26 18"') + g("a", at(128, 366, man({ k: "a", cut: "long", hair: 0, top: P[0], a: [0, 10], c: [-10, 12], l: [18, -8], n: [-18, -12] }), 0.36) + at(140, 340, bag(R[0], R[1]), 0.18)) + g("b", at(268, 366, man({ k: "b", cut: "short", hair: 1, top: C[0], a: [0, 10], c: [-10, 12], l: [18, -8], n: [-18, -12] }), 0.36, -0.36) + at(256, 340, bag(W[0], W[1]), 0.18)),
    play: (s) => (A(s, ".t", RISE, 480, 60), ["s1", "s2", "s3"].forEach((k, i) => A(s, "." + k, RISE, 380, 450 + i * 180)), walk(s, "a", -100, 900, 900, 4), walk(s, "b", 100, 900, 900, 4), 1850),
  },
  advertise: {
    svg: () => g("ph", at(236, 200, phone("", 176, 330))) + g("ad", rc(158, 64, 156, 170, C[0], 5) + at(236, 176, cup(R[0], R[1]), 0.94) + rc(158, 184, 156, 50, R[0], 5) + tx(236, 220, "50% OFF", "#FFFAF2", 30)) + g("lk", at(182, 270, heart(17)) + tx(262, 279, "1,240", K, 32) + ln("M170 308H300", M[1], 7)) + g("mg", at(74, 196, megaphone(B[1], B[2]), 0.72)) + g("wv", ln("M328 76L356 58M332 114H366M328 152L356 170", TN, 9)),
    play: (s) => (A(s, ".ph", SHOW, 320, 60), A(s, ".mg", FROM(-50, 0), 420, 250), A(s, ".mg", SHAKE(5), 460, 700), A(s, ".ad", FROM(0, 70), 480, 750), A(s, ".lk", POP, 380, 1200), A(s, ".wv", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 600, 1300), 1920),
  },
  worth: {
    svg: () => g("bk", at(152, 356, book(B[1], B[2], 170, 220)) + at(156, 246, star5(0, 0), 1.1)) + g("ar", `<path d="M252 118A92 92 0 1 1 226 306" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + p("M246 286L206 304L238 334z", TN)) + g("x2", tx(279, 232, "x2", TN, 54)) + g("tu", at(74, 90, thumb(G[1]), 0.6)),
    play: (s) => (A(s, ".bk", SHOW, 340, 60), A(s, ".bk", [N, RO(-4), RO(3), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 500, 400), A(s, ".ar", WIPE("t"), 620, 650, 0, IO), A(s, ".x2", POP, 440, 1100), A(s, ".tu", POP, 420, 1400), 1880),
  },
  poverty: {
    svg: () => g("hs", p("M44 366V186L226 158V366z", W[1]) + p("M226 158L300 190V366H226z", W[2]) + ln("M80 184V366M118 178V366M156 172V366M192 166V366", W[2], 4) + p("M24 190L228 144L322 184L312 200L228 166L30 208z", M[2]) + p("M82 176L130 165L136 184L88 196z", R[1]) + rc(140, 246, 54, 120, W[3], 2) + rc(66, 236, 46, 44, "#23262E", 2) + ln("M66 236L112 280M112 236L66 280", W[0], 6) + p("M238 230L280 240V278L238 272z", M[1])) + g("a", at(338, 372, man({ f: true, k: "a", child: true, cut: "short", hair: 1, skin: 1, top: C[2], legs: W[2], legs2: W[2], shoe: SKIN[1]![0], a: [-6, 70], c: [-6, 70], head: 10 }) + rc(-6, -132, 20, 18, M[2]), 0.8)) + g("bw", at(338, 262, bowl("", M[1], M[2]), 0.3)) + g("dr", at(170, 128, drop(9)) + at(206, 104, drop(8)) + at(64, 140, drop(8))),
    play: (s) => (A(s, ".hs", RISE, 480, 60), A(s, ".a", SHOW, 420, 500), A(s, ".bw", SHOW, 420, 800), A(s, ".dr", [T(0, -40, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 600, 1000), 1650),
  },
  charity: {
    svg: () => g("bx", at(140, 368, rc(-104, -170, 208, 170, R[0], 8) + rc(52, -170, 52, 170, R[1], 8) + rc(-114, -186, 228, 26, R[1], 5) + rc(-44, -180, 88, 9, K, 4) + at(-10, -92, heart(44, "#FFFAF2")) + tx(-10, -20, "CHILDREN", "#FFFAF2", 28))) + g("bn", at(140, 146, rc(-52, -28, 104, 56, G[1], 4) + rc(-44, -20, 88, 40, "none", 3, `stroke="${G[0]}" stroke-width="3"`) + tx(0, 12, "$10", "#FFFAF2", 34))) + g("hd", at(174, 116, reach(B[1]), 0.92, 0.92, -14)) + g("k", at(294, 372, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "joy", shirt: P[0] }), 0.44) + at(362, 372, portrait({ hair: 1, skin: 1, cut: "short", mouth: "laugh", eyes: "joy", shirt: G[1] }), 0.4)),
    play: (s) => (A(s, ".bx", SHOW, 320, 60), A(s, ".bn", [T(90, -70, { opacity: 0 }), T(30, -30, { opacity: 1 }), T(0, 0), T(0, 14), N], 900, 300, 0, IO), A(s, ".hd", [T(90, -70, { opacity: 0 }), T(30, -30, { opacity: 1 }), T(0, 0), T(0, 14), N], 900, 300, 0, IO), A(s, ".k", FROM(0, 60), 440, 1150), A(s, ".k", [N, T(0, -8), N], 360, 1600), 1980),
  },
  insurance: {
    svg: () => g("cr", at(152, 366, car(B[1], B[2]), 1.22) + p("M262 304L246 316L260 322L240 338L276 344L286 318z", "#23262E") + ln("M224 290L238 302M206 262L222 270L214 284", "#FFFAF2", 4)) + g("bm", ln("M294 262L316 246M300 292H330M292 236L302 212", TN, 9)) + g("um", at(152, 246, umbrella(R[0], R[1]), 1.3)) + g("cs", at(334, 366, cash(5, 92))) + g("ok", tick(334, 268, 20, G[0], 12)),
    play: (s) => (A(s, ".cr", FROM(-60, 0), 380, 60), A(s, ".cr", SHAKE(6), 380, 450), A(s, ".bm", SHOW, 200, 470), A(s, ".um", DROP(90), 520, 850), A(s, ".cs", FROM(0, 40), 420, 1250), A(s, ".ok", POP, 380, 1500), 1920),
  },
  retail: {
    svg: () => g("sh", rc(24, 24, 230, 344, W[2], 5) + rc(36, 36, 206, 320, W[0]) + [0, 1, 2].map((r) => rc(30, 122 + r * 104, 218, 12, W[2])).join("")) + [0, 1, 2].map((r) => [0, 1].map((c) => g("i", at(90 + c * 100, 120 + r * 104, shoe([R[0], B[1], G[1], P[1], K, C[0]][r * 2 + c], [R[1], B[2], G[2], R[1], M[3], C[2]][r * 2 + c]), 0.5))).join("")).join("") + g("a", at(326, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.94)) + g("bg", at(366, 300, bag(R[0], R[1]), 0.44)) + g("no", rc(272, 14, 110, 46, G[1], 7) + tx(327, 49, "1 pair", "#FFFAF2", 28)),
    play: (s) => (A(s, ".sh", SHOW, 320, 60), A(s, ".i", POP, 300, 250, 90), A(s, ".a", FROM(60, 0), 420, 800), A(s, ".bg", [T(-190, -60, { opacity: 0 }), T(-150, -60, { opacity: 1 }), N], 560, 1050), A(s, ".no", POP, 380, 1450), 1850),
  },
  owe: {
    svg: () => g("a", at(70, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: B[1], a: [-34, 20], c: [-34, 20], head: 6 }) + p("M-26 -128L-50 -108L-34 -92L-20 -110zM26 -128L50 -108L34 -92L20 -110z", "#FFFAF2"), 0.98)) + g("b", at(330, 372, man({ f: true, k: "b", cut: "short", hair: 1, top: R[0], a: [-14, 8], c: [-60, -8] }), 0.98)) + g("nt", `<g transform="translate(200 96) rotate(-4)">${rc(-80, -62, 160, 124, "#FFFAF2", 4) + tx(0, -14, "I OWE YOU", K, 25) + tx(0, 38, "$50", R[0], 50)}</g>`) + g("ar", ln("M138 218H246", TN, 12, 'stroke-dasharray="20 14"') + p("M240 198L272 218L240 238z", TN)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", SHOW, 320, 60), A(s, ".nt", DROP(60), 460, 450), A(s, ".ar", WIPE("l"), 480, 950, 0, "linear"), bend(s, ".bc", [-14, -60], 380, 1150), bend(s, ".bd", [8, -8], 380, 1150), 1650),
  },
};
