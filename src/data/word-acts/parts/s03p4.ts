/* Stage 3, part 4: work and money */
import { A, at, B, bend, C, ci, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { apple, arrow, bag, bread, briefcase, bubble, bust, cash, chefHat, clock, coin, coins, envelope, fish, gear, glint, hand, helmet, laptop, lens, milk, monitor, paper, pen, phone, priceTag, shoe, star, store, tick, tower, watch, words } from "../props";

const veg = () => at(0, 0, [-44, 0, 44].map((x, i) => ci(x, -40 + (i % 2 ? -14 : 0), 25, [R[0], G[0], R[0]][i]!) + ln(`M${x} ${-62 + (i % 2 ? -14 : 0)}l5 -10`, G[2], 6)).join("") + p("M-84 -30H84L70 24H-70z", W[1]) + rc(-86, -34, 172, 9, W[2]) + rc(-76, -8, 152, 8, W[2]));
const report = () => rc(-92, -250, 184, 250, "var(--pw,#FFFAF2)", 6) + rc(-92, -250, 184, 44, B[1], 6) + tx(0, -219, "REPORT", "#FFFAF2", 27);

export const PICS: Record<string, Pic> = {
  job: {
    svg: () => g("bc", at(200, 372, briefcase(), 1.32)) + g("h1", at(74, 176, helmet(), 1.02)) + g("h2", at(200, 158, chefHat(), 1.06)) + g("h3", at(326, 134, ln("M-26 -44C-34 0 -10 14 0 18C10 14 34 0 26 -44M0 18V40", M[1], 9) + ci(0, 48, 13, M[0]) + ci(0, 48, 6, M[2]))),
    play: (s) => (A(s, ".bc", RISE, 460, 60), ["h1", "h2", "h3"].forEach((q, i) => A(s, "." + q, [{ transform: `translate(${[126, 0, -126][i]}px,130px) scale(.2)`, opacity: 0 }, { transform: "translate(0,-12px) scale(1.05)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 620, 560 + i * 320)), 1900),
  },
  company: {
    svg: () => g("tw", at(204, 372, tower(176, 320, B[1], B[2], 4, 42) + rc(-34, -52, 68, 52, B[3], 3) + rc(-2, -52, 4, 52, S[0]) + rc(-46, -64, 92, 13, C[0], 3))) + g("lg", rc(138, 34, 132, 50, R[0], 8) + at(170, 59, star(16, "#FFFAF2")) + tx(222, 70, "CO.", "#FFFAF2", 33)) + g("pp", at(54, 372, man({ k: "a", top: G[1], top2: G[2], a: [14, 8], c: [-14, 14], l: [18, 4], n: [-16, 14] }), 0.42)) + g("pp", at(94, 372, man({ k: "b", top: R[0], cut: "long", hair: 1, a: [14, 8], c: [-14, 14], l: [18, 4], n: [-16, 14] }), 0.42)) + g("pq", at(350, 372, man({ k: "c", top: W[1], a: [14, 8], c: [-14, 14], l: [18, 4], n: [-16, 14] }), 0.42, -0.42)),
    play: (s) => (A(s, ".tw", RISE, 560, 60), A(s, ".lg", DROP(40), 420, 600), A(s, ".pp", FROM(-70, 0), 900, 800, 160, "ease-out"), A(s, ".pq", FROM(70, 0), 900, 950, 0, "ease-out"), 2000),
  },
  business: {
    svg: () => g("st", at(176, 372, store("SHOES", B[1], at(-34, 4, shoe(R[0], R[1]), 0.46) + at(36, 4, shoe(G[1], G[2]), 0.46)), 1.22)) + g("ow", at(338, 372, man({ f: true, k: "a", top: C[0], legs: M[3], cut: "short", hair: 0, a: [-10, 8], c: [-118, -14] }), 0.78) + at(338, 372, p("M-19 -178H19L25 -92H-25z", R[0]) + ln("M-14 -178L-9 -190M14 -178L9 -190", R[0], 4), 0.9)),
    play: (s) => (A(s, ".st", RISE, 520, 60), A(s, ".ow", FROM(50, 0), 460, 650), bend(s, ".ac", [-7, -118], 420, 1100), bend(s, ".ad", [5, 40, -6, 14], 700, 1300), 2100),
  },
  manager: {
    svg: () => ln("M200 178V222M80 272V222H320V272M200 222V272", C[2], 8, 'pathLength="1" class="_dr"') + g("on", at(200, 118, bust({ top: B[3], cut: "short", hair: 0 }) + p("M-13 10L0 44L13 10z", "#FFFAF2") + p("M-4 16H4L6 40L0 50L-6 40z", R[0]), 1.34)) + [[80, "long", 1], [200, "short", 0], [320, "bun", 0]].map((q) => g("of", at(q[0] as number, 330, bust({ cut: q[1] as "long", grey: true }), 0.82))).join(""),
    play: (s) => (A(s, ".on", POP, 480, 60), A(s, ".dr", DRAW, 700, 500, 0, IO), A(s, ".of", POP, 360, 1050, 150), 1900),
  },
  worker: {
    svg: () => at(-47, 0, at(150, 372, man({ f: true, k: "a", top: "#D98055", legs: B[2], cut: "bald", a: [-22, 96], c: [-12, 6] }), 1.16) + g("hx", at(150, 70, helmet("#D98055"), 1.12, 0.64) + at(150, 372, ln("M-18 -246V-160M18 -246V-160M-26 -186H26", C[0], 7), 1.16)) + g("gr", at(304, 268, gear(66)), [304, 268]) + g("g2", at(352, 142, gear(38, M[2], M[3])), [352, 142]) + g("wr", at(196, 226, `<g transform="rotate(38)">${rc(-6, -54, 12, 86, M[0], 5) + p("M-20 -86C-26 -66 -14 -50 0 -50S26 -66 20 -86L8 -72H-8z", M[0])}</g>`, 1.06))),
    play: (s) => (A(s, ".a", FROM(0, 40), 420, 60), A(s, ".hx", FROM(0, 40), 420, 60), A(s, ".gr", [RO(0), RO(180)], 2100, 100, 0, "linear"), A(s, ".g2", [RO(22), RO(-338 + 22)], 2100, 100, 0, "linear"), A(s, ".wr", [RO(-10), RO(14), RO(-10), RO(14), N], 1600, 500), 2300),
  },
  price: {
    svg: () => g("tg", ln("M92 156C40 120 30 60 78 30", C[2], 6) + at(78, 178, priceTag("$25", R[0]), 1.9)) + g("up", arrow(330, 372, 330, 290, TN, 14)),
    play: (s) => (A(s, ".tg", [RO(-50), RO(16), RO(-9), RO(4), N].map((k) => ({ ...k, transformOrigin: "10% 0" })), 1400, 60), A(s, ".up", FROM(0, 46), 480, 1250), 1800),
  },
  cost: {
    svg: () => g("bg", at(98, 296, bag(W[0], W[1]), 1.5)) + g("eq", rc(196, 192, 48, 13, TN, 5) + rc(196, 222, 48, 13, TN, 5)) + g("cs", at(320, 296, cash(6, 124))) + g("ct", at(320, 200, coins(3, 30))) + g("sm", tx(320, 346, "$30", TN, 42)),
    play: (s) => (A(s, ".bg", DROP(80), 480, 60), A(s, ".eq", SHOW, 240, 600), A(s, ".nt", DROP(80), 340, 800, 120), A(s, ".cn", DROP(80), 340, 1500, 110), A(s, ".sm", POP, 380, 1900), 2350),
  },
  cheap: {
    svg: () => g("vg", at(154, 344, veg(), 1.66)) + g("tg", at(250, 130, priceTag("$1", G[1], 92), 1.36)) + g("cn", at(56, 128, coin(38, "1"))),
    play: (s) => (A(s, ".vg", RISE, 480, 60), A(s, ".tg", DROP(60), 460, 650), A(s, ".cn", [T(0, -130, { opacity: 0 }), { transform: "scale(-1,1)", opacity: 1, offset: 0.5 }, { transform: "none", opacity: 1 }], 640, 1100), 1800),
  },
  expensive: {
    svg: () => g("wt", at(110, 200, watch(W[2]), 1.62)) + [[40, 90, 17], [190, 292, 13], [186, 110, 11]].map((q) => g("gl", at(q[0]!, q[1]!, glint(q[2]!, TN)))).join("") + g("cs", at(306, 372, cash(13, 138))) + g("tg", at(206, 118, priceTag("$9,000", R[0], 172), 0.98)),
    play: (s) => (A(s, ".wt", POP, 440, 60), A(s, ".gl", POP, 340, 450, 120), A(s, ".nt", DROP(70), 260, 700, 80), A(s, ".tg", DROP(40), 400, 1650), 2150),
  },
  earn: {
    svg: () => rc(190, 300, 196, 13, W[1], 5) + rc(206, 313, 11, 59, W[2]) + rc(360, 313, 11, 59, W[2]) + g("lp", at(300, 300, laptop("", B[0]), 0.62)) + rc(64, 296, 84, 13, B[3], 5) + rc(58, 200, 13, 172, B[3], 5) + rc(134, 308, 12, 64, B[3]) + at(104, 442, man({ top: G[1], top2: G[2], a: [44, 40], c: [52, 32], l: [88, -84], n: [82, -80], head: 8 }), 1.02) + [[236, 172], [300, 128], [364, 84]].map((q, i) => g("cn", at(q[0]!, q[1]!, coin(24 + i * 6)))).join("") + g("ar", arrow(206, 104, 306, 36, TN, 11)),
    play: (s) => (bend(s, ".mb", [36, 46, 34, 46, 34, 40], 1900, 100), bend(s, ".md", [36, 26, 38, 26, 38, 32], 1900, 100), A(s, ".cn", [T(0, 90, { opacity: 0 }), T(0, -10, { opacity: 1, offset: 0.7 }), { transform: "none", opacity: 1 }], 460, 500, 400), A(s, ".ar", FROM(-40, 28), 480, 1650), 2250),
  },
  meeting: {
    svg: () => [[70, "short", 0, B[1], 0], [156, "long", 1, R[0], 1], [244, "bun", 0, G[1], 0], [330, "short", 1, M[2], 2]].map((q) => g("pp", at(q[0] as number, 266, bust({ cut: q[1] as "long", hair: q[2] as number, top: q[3] as string, skin: q[4] as 0 }), 1.02))).join("") + rc(16, 298, 368, 18, W[1], 6) + rc(44, 316, 14, 56, W[2]) + rc(342, 316, 14, 56, W[2]) + g("pr", rc(62, 288, 44, 10, C[0], 2) + rc(176, 288, 48, 10, C[0], 2) + rc(296, 288, 44, 10, C[0], 2)) + g("b1", at(82, 152, bubble(92, 60, words(2, 58, B[1])))) + g("b2", at(322, 152, bubble(92, 60, words(2, 58, R[0]), C[0], -1))) + g("ck", at(200, 96, clock(42, 10, 0))),
    play: (s) => (A(s, ".pp", FROM(0, 40), 380, 60, 120), A(s, ".pr", SHOW, 240, 650), A(s, ".ck", POP, 380, 700), A(s, ".b1", POP, 400, 1000), A(s, ".b2", POP, 400, 1450), 2000),
  },
  project: {
    svg: () => g("bd", rc(22, 62, 356, 286, C[0], 10) + rc(22, 62, 356, 42, B[1], 10) + rc(22, 88, 356, 16, B[1]) + ln("M140 118V336M260 118V336", C[2], 4) + tx(81, 92, "To do", "#FFFAF2", 22) + tx(200, 92, "Doing", "#FFFAF2", 22) + tx(319, 92, "Done", "#FFFAF2", 22)) + [[40, 122, P[0]], [40, 178, S[1]], [160, 122, S[1]], [280, 122, G[0]], [280, 178, G[0]]].map((q) => g("nt", rc(q[0] as number, q[1] as number, 82, 46, q[2] as string, 5) + rc((q[0] as number) + 10, (q[1] as number) + 13, 56, 6, "#FFFAF2", 3) + rc((q[0] as number) + 10, (q[1] as number) + 26, 36, 6, "#FFFAF2", 3))).join("") + g("mv", rc(280, 234, 82, 46, R[0], 5) + tick(321, 257, 14, "#FFFAF2", 8)),
    play: (s) => (A(s, ".bd", FROM(0, 30), 420, 60), A(s, ".nt", POP, 320, 450, 120), A(s, ".mv", [T(-240, 0, { opacity: 0 }), T(-240, 0, { opacity: 1, offset: 0.15 }), T(-120, 0, { offset: 0.45 }), T(-120, 0, { offset: 0.6 }), N], 1300, 950, 0, IO), A(s, ".mv .dr", DRAW, 300, 2050), 2450),
  },
  report: {
    svg: () => g("p2", at(226, 372, rc(-92, -258, 184, 250, C[2], 6))) + g("p1", at(196, 372, report(), 1.18)) + [0, 1, 2, 3].map((i) => g("br", rc(112 + i * 44, 252 - [34, 58, 46, 88][i]!, 30, [34, 58, 46, 88][i]!, [B[0], B[1], R[0], G[1]][i]!, 3))).join("") + rc(104, 254, 184, 5, M[2]) + [278, 298, 318, 338].map((y, i) => g("ln", rc(104, y, i === 3 ? 116 : 184, 8, C[2], 4))).join(""),
    play: (s) => (A(s, ".p1", FROM(0, 50), 420, 60), A(s, ".p2", FROM(-30, 10), 380, 350), A(s, ".br", RISE, 380, 700, 150), A(s, ".ln", [SC(0, 1), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 300, 1300, 130), 2100),
  },
  email: {
    svg: () => g("lp", at(200, 372, laptop("", B[1]), 1.5)) + g("en", at(200, 236, envelope(178, C[0], C[0]) + g("at", ci(0, 10, 34, R[0]) + tx(0, 24, "@", "#FFFAF2", 46)), 1.06)),
    play: (s) => (A(s, ".lp", FROM(0, 40), 420, 60), A(s, ".en", [SC(0.2, 0.2, { opacity: 0 }), SC(1.08, 1.08, { opacity: 1, offset: 0.7 }), { transform: "none", opacity: 1 }], 520, 550), A(s, ".at", POP, 420, 1100), 1650),
  },
  computer: {
    svg: () => g("mo", at(190, 322, monitor(g("wd", rc(-86, -48, 88, 58, "var(--pw,#FFFAF2)", 4) + rc(-86, -48, 88, 13, R[0], 4) + words(3, 64, C[2]).replace(/^/, '<g transform="translate(-42 -8)">') + "</g>") + g("wd", rc(-10, -14, 92, 62, C[0], 4) + rc(-10, -14, 92, 13, G[1], 4) + rc(2, 28, 14, 12, B[0]) + rc(22, 18, 14, 22, B[1]) + rc(42, 8, 14, 32, R[0]) + rc(62, 22, 14, 18, B[0])), S[0]), 1.52)) + g("kb", p("M62 336H318L330 372H50z", M[1]) + [343, 352, 361].map((y, r) => Array.from({ length: 12 }, (_, i) => rc(70 - r * 3 + i * (20.4 + r * 0.5), y, 15, 6, C[0], 2)).join("")).join("")) + g("ms", el(362, 354, 19, 18, M[1]) + ln("M362 338V350", M[3], 4)),
    play: (s) => (A(s, ".mo", FROM(0, -30), 420, 60), A(s, ".kb", FROM(0, 30), 380, 350), A(s, ".ms", FROM(30, 0), 380, 550), A(s, ".wd", POP, 360, 850, 300), 1650),
  },
  send: {
    svg: () => g("ph", at(92, 226, phone("", 84, 160), 1.62) + rc(46, 150, 92, 84, B[0], 6) + p("M46 220L76 186L96 206L112 190L138 218V228a6 6 0 0 1 -6 6H52a6 6 0 0 1 -6 -6z", G[1]) + ci(114, 170, 9, "#F3C9A8")) + g("tr", ln("M172 266C222 262 244 218 292 152", TN, 7, 'stroke-dasharray="14 14"')) + g("pl", at(324, 108, p("M-62 14L62 -44L16 54L-4 22z", "var(--pw,#FFFAF2)") + p("M-4 22L62 -44L-34 24L-26 52z", C[1]) + p("M-4 22L62 -44L-26 52z", C[2]))),
    play: (s) => (A(s, ".ph", FROM(0, 40), 400, 60), A(s, ".pl", [T(-220, 130, { opacity: 0 }), T(-190, 146, { opacity: 1, offset: 0.2 }), T(-90, 100, { offset: 0.55 }), N], 1300, 600, 0, IO), A(s, ".tr", WIPE("l"), 1100, 800, 0, IO), 2100),
  },
  receive: {
    svg: () => g("en", at(204, 104, envelope(150, C[0], R[0]))) + g("ar", arrow(204, 176, 204, 238, TN, 13)) + g("tr", p("M56 262H112L136 304H272L296 262H352L374 316V358a14 14 0 0 1 -14 14H48a14 14 0 0 1 -14 -14V316z", B[1]) + p("M34 316H374V358a14 14 0 0 1 -14 14H48a14 14 0 0 1 -14 -14z", B[2])) + g("n1", ci(352, 268, 25, R[0]) + tx(352, 280, "1", "#FFFAF2", 33)),
    play: (s) => (A(s, ".tr", FROM(0, 40), 400, 60), A(s, ".en", [T(0, -150, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 450, 0, "ease-out"), A(s, ".ar", [T(0, -20, { opacity: 0 }), T(0, 10, { opacity: 1 }), T(0, -4), { transform: "none", opacity: 1 }], 800, 950), A(s, ".n1", POP, 400, 1500), 2000),
  },
  check: {
    svg: () => g("pp", at(168, 372, paper(264, 330, 0)) + [106, 176, 246, 316].map((y, i) => tx(66, y + 11, String(i + 1), M[2], 30) + rc(92, y - 6, 118, 12, C[2], 5)).join("")) + [106, 176, 246].map((y) => g("tk", tick(250, y, 18, G[1], 10))).join("") + g("ls", at(262, 296, lens(56))),
    play: (s) => (A(s, ".pp", FROM(0, 40), 400, 60), A(s, ".ls", [T(-20, -190, { opacity: 0 }), T(-20, -190, { opacity: 1, offset: 0.12 }), T(-10, -120), T(-10, -50), { transform: "none", opacity: 1 }], 1700, 350), A(s, ".tk .dr", DRAW, 280, 700, 430), 2200),
  },
  finish: {
    svg: () => rc(52, 60, 11, 312, M[1], 4) + rc(338, 60, 11, 312, M[1], 4) + g("bn", rc(44, 52, 312, 66, C[0], 5) + Array.from({ length: 26 }, (_, i) => (((i % 13) + Math.floor(i / 13)) % 2 ? "" : rc(44 + (i % 13) * 24, 52 + Math.floor(i / 13) * 12, 24, 12, K))).join("") + tx(200, 108, "FINISH", R[0], 33)) + at(206, 372, man({ top: R[0], top2: R[1], bare: true, legs: B[3], legs2: B[3], a: [156, 14], c: [150, 20], l: [44, -8], n: [-30, 56], head: -10 }), 0.74) + g("tp", ln("M62 262C110 280 164 270 218 254M230 256C276 272 312 288 338 262", TN, 8)),
    play: (s) => (A(s, ".bn", FROM(0, -30), 380, 60), walk(s, "m", -230, 1400, 300, 6, 1), A(s, ".m", SHOW, 180, 280), bend(s, ".ma", [30, -30, 30, -30, 60, 156], 1500, 350), bend(s, ".mc", [-30, 30, -30, 30, 60, 150], 1500, 350), A(s, ".tp", [T(-20, 6), T(20, -8), T(-6, 4), N], 700, 1400), 2200),
  },
  choose: {
    svg: () => rc(24, 312, 352, 18, W[1], 5) + rc(48, 330, 12, 42, W[2]) + rc(340, 330, 12, 42, W[2]) + [[50, 150, 40, B[1]], [94, 172, 34, G[1]], [132, 140, 42, W[2]], [236, 168, 38, B[0]], [278, 146, 34, P[1]], [316, 176, 36, G[0]]].map((q) => rc(q[0] as number, 312 - (q[1] as number), q[2] as number, q[1] as number, q[3] as string, 4) + rc((q[0] as number) + 6, 332 - (q[1] as number), (q[2] as number) - 12, 9, C[0], 2) + rc((q[0] as number) + 6, 288, (q[2] as number) - 12, 7, C[0], 2)).join("") + g("bk", rc(180, 74, 50, 172, R[0], 4) + rc(188, 96, 34, 11, C[0], 2) + rc(188, 220, 34, 8, C[0], 2)) + g("hn", at(300, 140, hand(B[1]), 1.02, -1.02, -4)) + g("gl", at(150, 70, glint(16, TN)) + at(132, 110, glint(10, TN))),
    play: (s) => (A(s, ".hn", [T(120, 90, { opacity: 0 }), T(-40, 90, { opacity: 1, offset: 0.2 }), T(54, 90, { offset: 0.42 }), T(0, 72, { offset: 0.6 }), T(0, 72, { offset: 0.68 }), N], 1800, 60, 0, IO), A(s, ".bk", [T(0, 66), T(0, 66, { offset: 0.68 }), N], 1800, 60, 0, IO), A(s, ".gl", POP, 380, 1800), 2250),
  },
  card: {
    svg: () => g("c2", at(214, 170, `<g transform="rotate(-20)">${rc(-140, -88, 280, 176, B[2], 17)}</g>`)) + g("c1", at(200, 216, `<g transform="rotate(-8)">${rc(-150, -94, 300, 188, R[0], 18) + p("M40 -94H132a18 18 0 0 1 18 18V76a18 18 0 0 1 -18 18H-20C40 60 70 -20 40 -94z", R[1]) + rc(-124, -40, 50, 38, W[0], 6) + ln("M-124 -21H-74M-99 -40V-2", W[2], 3) + ln("M-52 -34C-44 -26 -44 -16 -52 -8M-38 -42C-24 -30 -24 -12 -38 0", "#FFFAF2", 5) + tx(-22, 46, "4021  7733", "#FFFAF2", 32) + rc(-124, 64, 96, 9, "#ffffff88", 4) + ci(98, 62, 17, C[0], 'opacity=".9"') + ci(120, 62, 17, W[0], 'opacity=".9"')}</g>`)),
    play: (s) => (A(s, ".c1", [{ transform: "translateX(-260px) rotate(-30deg)", opacity: 0 }, { transform: "translateX(8px) rotate(3deg)", opacity: 1, offset: 0.75 }, { transform: "none", opacity: 1 }], 720, 80, 0, "ease-out"), A(s, ".c2", [{ transform: "rotate(12deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 480, 750), 1400),
  },
  bill: {
    svg: () => g("tr", el(200, 346, 172, 26, M[0]) + el(200, 340, 140, 16, M[1])) + g("bl", p("M104 24H296V340L280 328L264 340L248 328L232 340L216 328L200 340L184 328L168 340L152 328L136 340L120 328L104 340z", "var(--pw,#FFFAF2)") + tx(200, 68, "BILL", K, 34) + [[96, 84, "8"], [126, 64, "5"], [156, 96, "12"]].map((q) => rc(124, q[0] as number, q[1] as number, 9, C[2], 4) + tx(262, (q[0] as number) + 11, "$" + q[2], M[2], 19)).join("") + ln("M124 192H276", C[2], 4, 'stroke-dasharray="8 8"')) + g("tt", tx(152, 242, "Total", K, 25) + tx(250, 244, "$25", R[0], 33)) + g("cn", at(312, 326, coin(20)) + at(92, 330, coin(17))),
    play: (s) => (A(s, ".tr", FROM(0, 20), 360, 60), A(s, ".bl", [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }], 900, 350, 0, IO), A(s, ".tt", POP, 400, 1250), A(s, ".cn", DROP(60), 420, 1600), 2150),
  },
  account: {
    svg: () => g("cd", rc(28, 66, 344, 252, B[1], 18) + p("M230 66H354a18 18 0 0 1 18 18V300a18 18 0 0 1 -18 18H170C250 260 280 160 230 66z", B[2]) + tx(254, 130, "Account", "#FFFAF2", 38) + rc(166, 148, 144, 10, "#ffffff77", 5) + rc(54, 206, 292, 88, C[0], 12)) + g("us", ci(98, 138, 42, C[0]) + ci(98, 126, 16, B[2]) + p("M68 168C70 142 126 142 128 168C112 184 84 184 68 168z", B[2])) + ["$0", "$50", "$200"].map((t, i) => g("n" + i, tx(200, 268, t, i === 2 ? G[1] : K, 50), undefined, i < 2 ? 'opacity="0"' : "")).join("") + g("cn", at(98, 250, coin(25)) + at(306, 250, coin(25))),
    play: (s) => (A(s, ".cd", FROM(0, 40), 420, 60), A(s, ".us", POP, 400, 400), A(s, ".n0", [{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 1, offset: 0.95 }, { opacity: 0 }], 900, 60), A(s, ".n1", [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }], 600, 900), A(s, ".n2", SHOW, 80, 1480), A(s, ".n2", [N, SC(1.16), N], 380, 1500), A(s, ".cn", DROP(110), 480, 700), 2050),
  },
  number: {
    svg: () => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => g("k", rc(64 + (i % 3) * 96, 24 + Math.floor(i / 3) * 90, 80, 76, [R[0], C[0], B[1]][(i + Math.floor(i / 3)) % 3]!, 14) + tx(104 + (i % 3) * 96, 79 + Math.floor(i / 3) * 90, String(n), (i + Math.floor(i / 3)) % 3 === 1 ? K : "#FFFAF2", 48))).join("") + g("k", rc(160, 294, 80, 76, G[1], 14) + tx(200, 349, "0", "#FFFAF2", 48)),
    play: (s) => (A(s, ".k", POP, 320, 80, 120), A(s, ".k", [N, SC(0.88), N], 260, 1450, 60), 2250),
  },
  list: {
    svg: () => g("pp", rc(66, 34, 268, 338, C[0], 8) + rc(66, 34, 268, 26, R[0], 8) + Array.from({ length: 8 }, (_, i) => rc(84 + i * 31, 24, 8, 24, M[1], 4)).join("") + [106, 172, 238, 304].map((y) => rc(92, y - 17, 34, 34, "var(--pw,#FFFAF2)", 7)).join("")) + g("it", at(182, 130, milk(), 0.36) + rc(212, 100, 88, 11, C[2], 5)) + g("it", at(184, 194, bread(), 0.4) + rc(220, 166, 72, 11, C[2], 5)) + g("it", at(182, 256, apple(20)) + rc(212, 232, 96, 11, C[2], 5)) + g("it", at(182, 304, fish(), 0.32) + rc(220, 298, 66, 11, C[2], 5)) + [106, 172].map((y) => tick(109, y, 15, G[1], 9)).join("") + g("pn", at(286, 356, pen(B[1], B[3]), 1.1)),
    play: (s) => (A(s, ".pp", FROM(0, 40), 400, 60), A(s, ".it", FROM(-20, 0), 340, 400, 230), A(s, ".dr", DRAW, 260, 1400, 380), A(s, ".pn", [T(-120, -120, { opacity: 0 }), T(-184, -248, { opacity: 1, offset: 0.25 }), T(-160, -262, { offset: 0.42 }), T(-184, -182, { offset: 0.55 }), T(-160, -196, { offset: 0.72 }), { transform: "none", opacity: 1 }], 1050, 1150, 0, "linear"), 2250),
  },
};
