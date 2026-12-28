/* Stage 17, part 3: words that join and measure */
import { A, at, B, bend, C, ci, clip, DROP, el, FROM, G, g, IO, K, ln, M, man, N, NO, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, ball, bankHouse, bed, bolt, bus, bust, chickenLeg, cloche, clock, cloud, coin, cross, deskLamp, door, fire, fireTruck, fork, glass, guitar, house, knife, lock, moon, openBook, oven, plate, portrait, pot, rainFall, sandwich, star, steam, table, thumb, tick, tower, train, txl } from "../props";

export const PICS: Record<string, Pic> = {
  moreover: {
    svg: () => g("fl", rc(26, 214, 100, 132, W[1], 5) + rc(36, 224, 80, 122, C[0]) + rc(48, 238, 24, 26, S[1]) + at(76, 346, man({ f: true, k: "a", cut: "short", hair: 0, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.36)) + g("sz", ln("M26 196H126M34 188L26 196L34 204M118 188L126 196L118 204", M[1], 5) + tx(76, 178, "SMALL", M[1], 25)) + g("n1", cross(76, 120, 18, R[0], 11)) + g("pl", tx(170, 292, "+", TN, 88)) + g("rd", ln("M206 346C250 346 236 296 276 290S300 246 336 240", M[2], 14) + ln("M206 346C250 346 236 296 276 290S300 246 336 240", "#FFFAF2", 3, 'stroke-dasharray="7 11"')) + g("of", at(344, 236, tower(56, 104, B[1], B[2], 2, 26), 1)) + g("fr", tx(284, 372, "20 km", M[1], 28)) + g("n2", cross(346, 98, 18, R[0], 11)),
    play: (s) => (A(s, ".fl", SHOW, 320, 60), A(s, ".sz", SHOW, 320, 300), A(s, ".n1", POP, 360, 550), A(s, ".pl", POP, 420, 900), A(s, ".rd", WIPE("l"), 500, 1150, 0, "linear"), A(s, ".of", RISE, 380, 1500), A(s, ".fr", SHOW, 300, 1600), A(s, ".n2", POP, 360, 1850), 2250),
  },
  furthermore: {
    svg: () => g("pg", rc(84, 24, 232, 348, C[0], 8) + rc(84, 24, 232, 60, B[1], 8) + rc(84, 66, 232, 18, B[1]) + tx(200, 70, "PLAN", "#FFFAF2", 40)) + g("r1", rc(104, 104, 192, 106, "#FFFAF2", 6) + at(152, 158, coin(30)) + txl(192, 168, "cheap", K, 30)) + g("k1", ci(302, 108, 21, G[0]) + tick(302, 108, 10, "#FFFAF2", 8)) + g("pl", ci(200, 222, 22, TN) + ln("M189 222H211M200 211V233", "#FFFAF2", 7)) + g("r2", rc(104, 236, 192, 106, "#FFFAF2", 6) + at(150, 290, thumb(B[1]), 0.36) + txl(192, 300, "easy", K, 30)) + g("k2", ci(302, 240, 21, G[0]) + tick(302, 240, 10, "#FFFAF2", 8)),
    play: (s) => (A(s, ".pg", SHOW, 320, 60), A(s, ".r1", FROM(-30, 0), 380, 300), A(s, ".k1", POP, 360, 600), A(s, ".pl", POP, 400, 950), A(s, ".r2", FROM(-30, 0), 380, 1250), A(s, ".k2", POP, 360, 1550), 1980),
  },
  nevertheless: {
    svg: () => g("gd", rc(10, 354, 380, 18, R[1], 3) + [30, 100, 170, 240, 310].map((x) => rc(x, 361, 38, 4, "#F5EBDD", 2)).join("")) + g("fl", rc(202, 74, 9, 280, M[0], 3) + g("fg", [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((q) => rc(106 + q * 24, 78 + r * 19, 24, 19, (r + q) % 2 ? B[3] : "#F5EBDD")).join("")).join(""), [202, 116])) + g("ru", at(149, 70.8, `<rect x="152" y="142" width="92" height="42" rx="10" fill="none" stroke="${M[0]}" stroke-width="6"/>` + rc(246, 154, 8, 18, M[0], 3) + g("lv", rc(160, 150, 14, 26, R[0], 4)) + g("sh", p("M112 328C108 292 110 262 120 246C132 252 148 250 160 238C170 256 190 284 222 292C254 298 296 300 302 328z", B[1]) + p("M112 328C110 306 110 286 113 268C130 282 140 304 142 328z", B[3]) + p("M222 292C254 298 296 300 302 328H238C242 312 236 300 222 292z", C[1]) + p("M150 328C164 306 176 290 184 274L198 284C194 300 190 314 188 328z", C[0]) + ln("M172 262l18-12M184 274l18-12M197 284l17-11M211 290l15-10", C[0], 5) + p("M106 326H304C310 340 302 354 286 354H128C112 354 104 342 106 326z", C[0]) + p("M108 342H303C299 350 294 354 286 354H128C118 354 111 350 108 342z", C[2]), [290, 350]), 0.8)),
    play: (s) => (A(s, ".gd", WIPE("l"), 340, 60), A(s, ".fl", RISE, 340, 200), A(s, ".ru", [T(-300, 0, { opacity: 0 }), T(-268, 0, { opacity: 1, offset: 0.08 }), T(-216, 0, { offset: 0.24 }), T(-199, 0, { offset: 0.4 }), T(-197, 0, { offset: 0.62, easing: "cubic-bezier(.6,0,.2,1)" }), { transform: "none", opacity: 1 }], 2100, 250), A(s, ".sh", [N, { transform: "translateY(-26px) rotate(-12deg)", offset: 0.07 }, NO(0.14), { transform: "translateY(-14px) rotate(-7deg)", offset: 0.21 }, NO(0.28), NO(0.4), SC(1, 0.9, { offset: 0.5 }), SC(1, 0.9, { offset: 0.6 }), { transform: "translateY(-34px) rotate(-14deg)", offset: 0.76 }, N], 2100, 250, 0, IO), A(s, ".fg", [N, SC(0.84, 1), SC(1.05, 1), N], 700, 2000), 2700),
  },
  meanwhile: {
    svg: () => g("ck", at(200, 84, clock(56, 7, 0, R[0]))) + g("l", at(92, 372, oven("", M[2], M[3]), 0.62) + at(92, 236, pot(R[0], R[1]), 0.52)) + g("st", steam(76, 178, 3, 18)) + g("tb", at(298, 372, table(170, 96), 1)) + g("pt", el(298, 270, 38, 9, "#FFFAF2") + el(298, 268, 25, 5, C[1]), [298, 270]) + g("fk", at(240, 276, fork(80), 0.6)) + g("kn", at(356, 276, knife(80), 0.6)) + g("ln", ln("M200 160V340", M[2], 4, 'stroke-dasharray="3 13"')),
    play: (s) => (A(s, ".ck", POP, 400, 60), A(s, ".ln", SHOW, 320, 250), ["l", "tb"].forEach((k) => A(s, "." + k, SHOW, 340, 350)), A(s, ".ck .mh", [RO(-180), N], 1300, 700, 0, "linear"), A(s, ".st", [T(0, 14, { opacity: 0 }), T(0, -4, { opacity: 1 }), N], 900, 700), A(s, ".pt", DROP(50), 380, 700), A(s, ".fk", DROP(50), 380, 1000), A(s, ".kn", DROP(50), 380, 1300), 2050),
  },
  consequently: {
    svg: () => g("bu", at(118, 122, bus(B[1], B[2]), 0.72)) + g("dt", ln("M34 134H10M34 108H20", M[1], 6)) + g("m", at(296, 152, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [70, 50], c: [-50, 60], l: [50, -10], n: [-34, -60], lean: 12 }), 0.44, -0.44)) + g("ar", arrow(200, 178, 200, 224, TN, 14)) + g("do", at(104, 372, door(W[1], W[2]), 0.62)) + g("ck", at(266, 296, clock(66, 9, 20, R[0]))),
    play: (s) => (A(s, ".m", SHOW, 300, 60), A(s, ".bu", [T(70, 0, { opacity: 0 }), T(60, 0, { opacity: 1 }), N], 900, 60, 0, "ease-in"), A(s, ".dt", SHOW, 300, 850), A(s, ".ar", FROM(0, -26), 400, 1000), A(s, ".do", SHOW, 320, 1250), A(s, ".ck", POP, 420, 1300), A(s, ".ck .mh", [RO(-120), N], 600, 1500), 2150),
  },
  accordingly: {
    svg: () => g("f1", at(66, 158, fire(0.36))) + g("a1", arrow(128, 132, 172, 132, TN, 10)) + g("g1", at(258, 160, glass(76, 0.8), 0.92)) + g("f2", at(74, 372, fire(0.86))) + g("a2", arrow(154, 326, 190, 326, TN, 14)) + g("g2", at(300, 372, fireTruck(), 0.88)),
    play: (s) => (A(s, ".f1", POP, 380, 60), A(s, ".a1", FROM(-20, 0), 320, 350), A(s, ".g1", POP, 380, 550), A(s, ".f2", RISE, 480, 950), A(s, ".a2", FROM(-20, 0), 320, 1350), A(s, ".g2", FROM(110, 0), 560, 1450), 2100),
  },
  likewise: {
    svg: () => g("a", at(104, 372, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "joy", shirt: R[0] }), 0.84)) + g("b0", at(296, 372, portrait({ hair: 1, cut: "short", mouth: "calm", eyes: "open", shirt: B[1] }), 0.84)) + g("b1", at(296, 372, portrait({ hair: 1, cut: "short", mouth: "smile", eyes: "joy", shirt: B[1] }), 0.84)) + g("ar", ln("M126 84C156 40 236 40 268 74", TN, 10) + p("M250 82L284 98L282 60z", TN)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".b0", [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.98 }, { opacity: 0 }], 1500, 200), A(s, ".ar", WIPE("l"), 480, 850), A(s, ".b1", SHOW, 300, 1400), A(s, ".b1", [N, SC(1.03), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 300, 1650), 2000),
  },
  similarly: {
    svg: () => g("a", at(122, 372, man({ f: true, k: "a", child: true, cut: "bun", hair: 0, dress: R[0], top: R[0], a: [-20, 8], c: [-24, 8] }), 0.98)) + g("b", at(278, 372, man({ f: true, k: "b", child: true, cut: "bun", hair: 0, dress: B[1], top: B[1], a: [-24, 8], c: [-20, 8] }), 0.98)) + g("bw", [122, 278].map((x, i) => at(x, 0, p("M0 74L-24 60V88zM0 74L24 60V88z", [B[1], R[0]][i]!) + ci(0, 74, 6, "#FFFAF2"))).join("")) + g("eq", tx(200, 128, "≈", TN, 76)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", [T(-156, 0, { opacity: 0 }), T(-150, 0, { opacity: 1 }), N], 820, 400, 0, IO), A(s, ".bw", POP, 380, 1150), A(s, ".eq", POP, 420, 1400), 1900),
  },
  ultimately: {
    svg: () => g("w", at(200, 372, man({ f: true, k: "w", cut: "long", hair: 0, top: R[0], a: [-14, 8], c: [-136, -20] }), 0.98)) + [[44, 128, B[1], 1], [44, 250, G[1], 0], [356, 128, M[2], 2], [356, 250, W[2], 1]].map((q, i) => g("h", at(q[0] as number, q[1] as number, bust({ top: q[2] as string, hair: q[3] as 0 | 1 | 2, cut: i % 2 ? "long" : "short" }), 0.46))).join("") + g("a0", arrow(88, 128, 126, 152, M[1], 7) + arrow(88, 250, 128, 238, M[1], 7) + arrow(312, 128, 274, 152, M[1], 7) + arrow(312, 250, 272, 238, M[1], 7)) + g("ok", ci(140, 66, 38, G[0]) + tick(140, 66, 18, "#FFFAF2", 13)),
    play: (s) => (A(s, ".h", POP, 340, 60, 110), A(s, ".a0", [{ opacity: 0 }, { opacity: 1 }], 420, 650), A(s, ".w", SHOW, 340, 900), bend(s, ".wc", [14, 136], 480, 1200), A(s, ".ok", POP, 460, 1500), 2020),
  },
  essentially: {
    svg: () => [108, 292].map((x) => g("in", rc(x - 58, 100, 116, 224, M[3], 14) + rc(x - 46, 114, 92, 104, G[1], 4) + rc(x - 26, 134, 52, 46, K, 3) + ln(`M${x - 14} 192V208M${x} 192V208M${x + 14} 192V208`, W[0], 4) + rc(x - 46, 230, 92, 80, "#FFFAF2", 4) + tx(x, 280, "+", R[0], 34))).join("") + g("c0", rc(12, 40, 74, 128, R[0], 12) + ci(34, 64, 11, K) + ci(34, 64, 5, S[1])) + g("c1", rc(314, 40, 74, 128, B[1], 12) + ci(336, 64, 11, K) + ci(336, 64, 5, S[1]) + ci(362, 64, 11, K)) + g("eq", tx(200, 246, "=", TN, 76)),
    play: (s) => (A(s, ".in", SHOW, 260, 60), A(s, ".c0", [{ transform: "translate(59px,108px) scale(1.6,1.76)", opacity: 1 }, { transform: "translate(59px,108px) scale(1.6,1.76)", opacity: 1, offset: 0.4 }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1500, 60, 0, IO), A(s, ".c1", [{ transform: "translate(-59px,108px) scale(1.6,1.76)", opacity: 1 }, { transform: "translate(-59px,108px) scale(1.6,1.76)", opacity: 1, offset: 0.4 }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1500, 60, 0, IO), A(s, ".eq", POP, 420, 1550), 2020),
  },
  specifically: {
    svg: () => g("bm", p("M108 250L158 229L334 302L172 356z", "#F3C9A8", 'opacity=".5"')) + g("lp", at(92, 372, deskLamp(R[0]), 1.3)) + g("bk", at(250, 372, openBook(B[1], 4), 0.94)),
    play: (s) => (A(s, ".lp", SHOW, 340, 60), A(s, ".bk", RISE, 440, 450), A(s, ".bm", [{ opacity: 0 }, { opacity: 0.5 }, { opacity: 0.1 }, { opacity: 0.5 }], 620, 1000), 1700),
  },
  precisely: {
    svg: () => g("ck", at(200, 112, clock(92, 6, 0, B[1]))) + g("tm", rc(116, 214, 168, 48, K, 7) + tx(200, 249, "6:00:00", "#FFFAF2", 33)) + g("rl", rc(14, 366, 372, 6, M[2])) + g("tr", at(200, 366, train(R[0], R[1]), 0.72)),
    play: (s) => (A(s, ".ck", POP, 420, 60), A(s, ".rl", WIPE("l"), 400, 200), A(s, ".ck .mh", [RO(-60), RO(-48), RO(-36), RO(-24), RO(-12), N], 900, 400, 0, "steps(5)"), A(s, ".tm", POP, 380, 1250), A(s, ".tr", [T(-60, 0, { opacity: 0 }), T(-40, 0, { opacity: 1 }), T(-40, 0), N], 1100, 700, 0, IO), 1950),
  },
  necessarily: {
    svg: () => g("a", at(104, 236, cloche(), 0.86)) + g("t1", tx(104, 292, "$$$", R[0], 50)) + g("s1", [0, 1, 2, 3, 4].map((i) => at(48 + i * 28, 338, star(12, i < 2 ? TN : M[3]))).join("")) + g("b", at(296, 236, sandwich(), 0.8)) + g("t2", tx(296, 292, "$", G[0], 50)) + g("s2", [0, 1, 2, 3, 4].map((i) => at(240 + i * 28, 338, star(12, TN))).join("")) + g("ne", tx(200, 296, "≠", TN, 56)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".t1", POP, 360, 250), A(s, ".b", SHOW, 320, 500), A(s, ".t2", POP, 360, 700), A(s, ".s1", WIPE("l"), 460, 950, 0, "linear"), A(s, ".s2", WIPE("l"), 460, 1200, 0, "linear"), A(s, ".ne", POP, 400, 1600), 2050),
  },
  presumably: {
    svg: () => g("mo", at(58, 70, moon(30))) + g("hs", at(142, 372, house(B[3], "#24405F", "#23262E"), 1.18) + p("M142 200L238 262V372H46V262z", "#1B2433", 'opacity=".62"')) + g("a", at(320, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [30, 122], c: [-6, 12], head: -10 }), 0.76, -0.76)) + g("d", ci(290, 134, 6, C[0]) + ci(280, 116, 9, C[0])) + g("th", rc(186, 14, 180, 92, C[0], 34)) + g("no", at(236, 98, man({ f: true, k: "b", cut: "short", hair: 2, top: M[1], legs: M[1], a: [-14, 8], c: [-14, 8] }), 0.25) + cross(236, 60, 24, R[0], 8) + tx(312, 84, "?", TN, 66)),
    play: (s) => (["mo", "hs"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".a", FROM(50, 0), 460, 300), A(s, ".d", POP, 320, 750), A(s, ".th", POP, 420, 900), A(s, ".no", SHOW, 360, 1250), 1750),
  },
  literally: {
    svg: () => g("w1", rc(24, 60, 190, 84, B[1], 7) + tx(119, 118, "ALPHA", "#FFFAF2", 48)) + g("w2", rc(220, 60, 156, 84, R[0], 7) + tx(298, 118, "BET", "#FFFAF2", 48)) + g("a1", arrow(119, 160, 119, 212, TN, 12)) + g("a2", arrow(298, 160, 298, 212, TN, 12)) + g("l1", tx(119, 356, "A", B[0], 168)) + g("l2", tx(298, 356, "B", R[0], 168)),
    play: (s) => (A(s, ".w1", [T(3, 0, { opacity: 0 }), T(3, 0, { opacity: 1 }), T(3, 0), N], 800, 60), A(s, ".w2", [T(-6, 0, { opacity: 0 }), T(-6, 0, { opacity: 1 }), T(-6, 0), N], 800, 60), A(s, ".a1", FROM(0, -26), 320, 900), A(s, ".l1", POP, 420, 1100), A(s, ".a2", FROM(0, -26), 320, 1350), A(s, ".l2", POP, 420, 1550), 2050),
  },
  previously: {
    svg: () => g("bk", at(116, 372, bankHouse("BANK"), 0.86), undefined, 'opacity=".5"') + g("g", at(196, 372, man({ f: true, k: "b", cut: "long", hair: 2, top: M[2], legs: M[3], a: [-14, 8], c: [-14, 8] }), 0.6), undefined, 'opacity=".75"') + g("n", at(318, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: R[0], a: [-14, 8], c: [-14, 8] }), 0.94)) + g("ar", ln("M306 62C270 24 200 20 156 60", TN, 11) + p("M174 74L136 82L146 44z", TN)),
    play: (s) => (A(s, ".n", SHOW, 340, 60), A(s, ".ar", WIPE("r"), 640, 500, 0, IO), A(s, ".bk", [T(30, 0, { opacity: 0 }), { transform: "none", opacity: 0.5 }], 480, 1000), A(s, ".g", [{ opacity: 0 }, { opacity: 0.75 }], 420, 1300), 1850),
  },
  initially: {
    svg: () => g("p1", rc(20, 92, 212, 230, C[0], 8) + at(82, 314, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [16, 100], c: [20, 96] }), 0.62, -0.62) + at(170, 314, man({ k: "b", cut: "short", hair: 1, top: R[0], a: [16, 100], c: [20, 96] }), 0.62) + at(126, 142, bolt(R[0]), 0.44)) + g("n1", rc(92, 34, 68, 68, R[0], 10) + tx(126, 86, "1", "#FFFAF2", 52)) + g("ar", arrow(244, 210, 270, 210, TN, 11)) + g("p2", rc(282, 154, 102, 118, C[0], 6) + at(312, 266, man({ k: "e", cut: "short", hair: 0, top: B[1], a: [80, 10], c: [10, 10] }), 0.33) + at(356, 266, man({ k: "h", cut: "short", hair: 1, top: R[0], a: [80, 10], c: [10, 10] }), 0.33, -0.33) + tx(333, 142, "2", M[1], 34), undefined, 'opacity=".6"'),
    play: (s) => (A(s, ".p1", SHOW, 340, 60), A(s, ".n1", POP, 440, 450), A(s, ".n1", [N, SC(1.12), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 320, 950), A(s, ".ar", FROM(-20, 0), 320, 1150), A(s, ".p2", [T(20, 0, { opacity: 0 }), { transform: "none", opacity: 0.6 }], 420, 1350), 1850),
  },
  regardless: {
    svg: () => g("cl", at(200, 72, cloud(290, M[2]))) + g("rn", rainFall(74, 128, 250, 210, 4, B[0], 8)) + g("a", at(84, 372, man({ k: "a", child: true, cut: "short", hair: 0, top: R[0], a: [-40, 20], c: [50, 20], l: [58, -10], n: [-14, -10], lean: -8 }), 0.74)) + g("b", at(334, 372, man({ k: "b", child: true, cut: "long", hair: 1, top: B[1], a: [60, 30], c: [-40, 20], l: [20, -30], n: [-20, -20] }), 0.74, -0.74)) + g("fb", at(206, 330, ball(24, C[0]))) + g("pd", el(208, 366, 70, 6, B[1])),
    play: (s) => (A(s, ".cl", [T(-60, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 60), A(s, ".rn", [{ opacity: 0 }, { opacity: 1 }], 380, 400), A(s, ".pd", SHOW, 300, 600), A(s, ".a", FROM(-60, 0), 420, 650), A(s, ".b", FROM(60, 0), 420, 750), A(s, ".fb", [T(-50, 16, { opacity: 0 }), T(-46, 16, { opacity: 1 }), T(20, -70), T(66, -10), T(10, -40), N], 1200, 950, 0, "linear"), 2200),
  },
  altogether: {
    svg: () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => g("h", at(48 + (i % 6) * 61, i < 6 ? 60 : 226, bust({ top: [R[0], B[1], G[1], M[2], P[1], B[0]][(i * 5) % 6], hair: ([0, 1, 2, 0, 1, 3] as const)[i % 6], cut: i % 3 === 1 ? "long" : "short" }), 0.32))).join("") + g("tb", rc(20, 106, 360, 64, W[1], 8) + rc(20, 154, 360, 16, W[2], 6) + [0, 1, 2, 3, 4, 5].map((i) => el(48 + i * 61, 130, 18, 7, "#FFFAF2")).join("")) + g("br", ln("M24 266C24 284 40 282 100 282S196 280 200 296C204 280 240 282 300 282S376 284 376 266", TN, 7)) + g("n", tx(200, 368, "12", TN, 74)),
    play: (s) => (A(s, ".tb", SHOW, 340, 60), A(s, ".h", POP, 280, 300, 75), A(s, ".br", [{ clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(-10px)" }], 460, 1350), A(s, ".n", POP, 440, 1700), 2200),
  },
  somehow: {
    svg: () => g("wl", rc(30, 96, 340, 276, C[0], 3) + p("M10 102L60 34H340L390 102z", R[0]) + p("M10 102L20 88H380L390 102z", R[1])) + g("dd", at(108, 372, door(B[1], B[2]), 0.92) + at(108, 280, lock(M[1], M[2]), 0.5)) + g("wn", rc(222, 160, 118, 128, W[1], 4) + rc(232, 170, 98, 108, B[3]) + rc(214, 286, 134, 12, W[2], 3)) + g("lg", clip("M232 120H330V372H232z", at(300, 392, man({ k: "b", cut: "short", hair: 0, top: G[1], a: [20, 20], c: [-10, 20], l: [80, -80], n: [6, -4], lean: 20 }), 0.7, -0.7))) + g("q", tx(196, 150, "?", TN, 60)),
    play: (s) => (["wl", "wn"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".dd", SHOW, 320, 60), A(s, ".dd", SHAKE(3), 400, 600), A(s, ".lg", [T(40, 60, { opacity: 0 }), T(30, 40, { opacity: 1 }), N], 800, 1050, 0, IO), A(s, ".q", SHOW, 300, 1700), 2050),
  },
  somewhat: {
    svg: () => { const bk = (x: number, top: number, c: string, d: string, k: string) => g("bo " + k, rc(x, 358, 158, 14, c, 4)) + g("pg " + k, p(`M${x + 10} ${top + 14}H${x + 150}V358H${x + 10}z`, C[0]) + p(`M${x + 118} ${top + 14}H${x + 150}V358H${x + 118}z`, C[1]) + Array.from({ length: Math.floor((344 - top) / 11) }, (_, i) => rc(x + 12, 348 - i * 11, 138, 1.6, C[2])).join("")) + g("sp " + k, p(`M${x} ${top}h18v${372 - top}h-18z`, d)); return bk(24, 146, B[1], B[2], "k1") + g("cv k1", rc(24, 146, 158, 14, B[1], 4)) + bk(218, 146, R[0], R[1], "k2") + g("ex", rc(228, 118, 140, 28, TN) + rc(230, 127, 136, 1.6, "#0003") + rc(230, 136, 136, 1.6, "#0003") + rc(218, 116, 18, 44, R[1]) + rc(228, 146, 140, 15, C[0]) + rc(336, 146, 32, 15, C[1]) + rc(230, 150, 136, 1.6, C[2]), [290, 160]) + g("up", rc(218, 104, 158, 14, R[0], 4)) + g("lv", ln("M24 146H214", M[1], 2.5, 'stroke-dasharray="7 8"')); },
    play: (s) => (A(s, ".k1", DROP(120), 420, 60), A(s, ".k2", DROP(120), 420, 260), A(s, ".up", [T(0, -80, { opacity: 0 }), { opacity: 1, offset: 0.12 }, T(0, 42, { offset: 0.3 }), T(0, 42, { offset: 0.62 }), { transform: "none", opacity: 1 }], 1700, 260), A(s, ".lv", WIPE("l"), 420, 820), A(s, ".ex", [SC(1, 0), N], 560, 1360), 2100),
  },
  significantly: {
    svg: () => g("a", rc(40, 296, 96, 76, B[0], 3) + rc(108, 296, 28, 76, B[1], 3)) + g("la", tx(88, 280, "$2", B[0], 42)) + g("b", rc(220, 92, 112, 280, R[0], 3) + rc(300, 92, 32, 280, R[1], 3), [276, 372]) + g("lb", tx(276, 74, "$8", R[0], 62)) + g("ar", ln("M96 224C130 190 156 130 184 84", TN, 13) + p("M160 84L196 52L204 100z", TN)),
    play: (s) => (A(s, ".a", RISE, 400, 60), A(s, ".la", SHOW, 320, 300), A(s, ".ar", WIPE("b"), 700, 700, 0, IO), A(s, ".b", [SC(1, 0), SC(1, 0.27), SC(1, 0.27), SC(1, 1.03), N], 1200, 450, 0, IO), A(s, ".lb", POP, 420, 1550), 2050),
  },
  primarily: {
    svg: () => g("bd", at(164, 372, bed(R[0], R[1]), 0.9)) + g("sg", rc(92, 60, 214, 66, B[1], 7) + tx(199, 108, "GUESTS", "#FFFAF2", 46) + ln("M132 60V34M266 60V34", M[1], 5)) + g("n1", ci(54, 93, 28, TN) + tx(54, 107, "1", "#FFFAF2", 40)) + g("sm", at(362, 372, guitar(M[1], M[2]), 0.44) + tx(362, 226, "2", M[1], 32), undefined, 'opacity=".7"'),
    play: (s) => (A(s, ".bd", SHOW, 340, 60), A(s, ".sg", DROP(60), 460, 400), A(s, ".n1", POP, 420, 850), A(s, ".sm", [T(30, 0, { opacity: 0 }), { transform: "none", opacity: 0.7 }], 420, 1250), 1750),
  },
  seldom: {
    svg: () => g("cl", rc(36, 34, 328, 338, C[0], 10) + rc(36, 34, 328, 58, B[1], 10) + rc(36, 76, 328, 16, B[1]) + ln("M106 24V52M294 24V52", M[1], 10)) + Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, q) => g("d", rc(54 + q * 50, 108 + r * 51, 42, 42, "#FFFAF2", 4))).join("")).join("") + g("bb", rc(204, 261, 42, 42, R[0], 4) + p("M212 272C212 268 215 266 219 266H231C235 266 238 268 238 272V283C238 287 235 289 231 289H224L215 297V288C213 287 212 285 212 283z", "#FFFAF2")),
    play: (s) => (A(s, ".cl", SHOW, 340, 60), A(s, ".d", SHOW, 160, 300, 38), A(s, ".bb", POP, 460, 1450), A(s, ".bb", [N, SC(1.2), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 320, 1900), 2280),
  },
  afterwards: {
    svg: () => g("a", at(92, 214, plate(66), 1) + at(92, 214, chickenLeg(), 0.46)) + g("n1", tx(92, 330, "1", M[1], 54)) + g("ar", arrow(176, 214, 216, 214, TN, 14)) + g("b", at(272, 292, man({ k: "b", cut: "long", hair: 0, top: R[0], a: [30, 20], c: [-34, 14], l: [26, -6], n: [-24, -14] }), 0.62) + at(342, 292, man({ k: "d", cut: "short", hair: 1, top: B[1], a: [30, 20], c: [-34, 14], l: [26, -6], n: [-24, -14] }), 0.62)) + g("n2", tx(304, 354, "2", TN, 54)) + g("mo", at(356, 54, moon(24))),
    play: (s) => (A(s, ".a", POP, 440, 60), A(s, ".n1", SHOW, 300, 350), A(s, ".ar", FROM(-26, 0), 380, 800), A(s, ".mo", SHOW, 320, 1000), A(s, ".b", FROM(-50, 0), 700, 1100), A(s, ".n2", POP, 380, 1600), 2050),
  },
};
