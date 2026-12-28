/* Stage 15, part 4: how things change and how much */
import { A, at, B, bend, C, ci, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { apple, arrow, baby, bed, book, box, bus, capsule, car, cat, chair, clock, coat, cup, dna, flake, heart, house, jeans, milk, mortar, openBook, page, passport, phone, plant, priceTag, rays, shakeHands, shirt, simCard, sock, stamp, star, strawHat, thermo, tick, tower, turnRing, warn, washer } from "../props";

export const PICS: Record<string, Pic> = {
  development: {
    svg: () => g("k0", at(58, 330, baby(B[0], B[1]), 0.72)) + g("k1", at(146, 372, man({ f: true, k: "a", child: true, cut: "short", hair: 0, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.5)) + g("k2", at(232, 372, man({ f: true, k: "b", child: true, cut: "short", hair: 0, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.76)) + g("k3", at(332, 372, man({ f: true, k: "d", cut: "short", hair: 0, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.96)) + g("ar", ln("M36 236L200 92", TN, 11) + p("M178 88L218 76L204 114z", TN)) + g("fo", at(60, 84, milk(), 0.5) + at(118, 66, apple(22))),
    play: (s) => (A(s, ".fo", SHOW, 320, 60), [0, 1, 2, 3].forEach((i) => A(s, ".k" + i, [SC(0.7, 0.4, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 440, 150 + i * 330)), A(s, ".ar", WIPE("l"), 1100, 400, 0, "linear"), 1750),
  },
  reduction: {
    svg: () => g("ct", at(128, 200, coat(B[1], B[2]), 1.42)) + g("t1", at(248, 116, priceTag("$80", M[2], 112), 1.12)) + g("st", ln("M262 142L372 90", R[0], 11)) + g("ar", arrow(312, 166, 312, 212, TN, 14)) + g("t2", at(248, 278, priceTag("$40", R[0], 112), 1.24)),
    play: (s) => (A(s, ".ct", SHOW, 340, 60), A(s, ".t1", FROM(40, 0), 380, 300), A(s, ".st", WIPE("l"), 300, 800, 0, "linear"), A(s, ".ar", FROM(0, -24), 300, 1050), A(s, ".t2", DROP(60), 440, 1250), 1750),
  },
  loss: {
    svg: () => g("of", rc(14, 60, 150, 312, M[2], 4) + [0, 1, 2, 3].map((r) => [0, 1, 2].map((q) => rc(30 + q * 42, 80 + r * 54, 30, 32, (r + q) % 3 ? S[0] : M[3], 2)).join("")).join("") + rc(66, 304, 46, 68, K, 3) + ci(102, 340, 4, C[0])) + g("a", at(258, 372, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [46, 82], c: [40, 84], head: 26, lean: 8, l: [14, -8], n: [-14, -12] }), 1.02) + at(316, 238, box(W[0], W[1], 92, 58))) + g("bx", at(296, 176, plant(G[1], G[2], R[0]), 0.4) + at(334, 176, cup(R[0], R[1]), 0.36)),
    play: (s) => (A(s, ".of", SHOW, 320, 60), ["a", "bx"].forEach((k) => A(s, "." + k, [T(-150, 0, { opacity: 0 }), T(-120, 0, { opacity: 1 }), N], 1200, 250, 0, "cubic-bezier(.3,.1,.5,1)")), A(s, ".al", [RO(-22), RO(18), RO(-16), N], 1150, 250), A(s, ".an", [RO(22), RO(-18), RO(16), N], 1150, 250), A(s, ".ah", [RO(-26), RO(-26), N], 700, 1050, 0, IO), 1800),
  },
  gain: {
    svg: () => [["1 YEAR", B[1], B[2], 0], ["2 YEARS", G[1], G[2], 1], ["3 YEARS", R[0], R[1], 2]].map((q) => g("b" + q[3], rc(104, 326 - (q[3] as number) * 50, 192, 46, q[1] as string, 4) + rc(252, 326 - (q[3] as number) * 50, 44, 46, q[2] as string, 4) + tx(184, 359 - (q[3] as number) * 50, q[0] as string, "#FFFAF2", 28))).join("") + g("a", at(200, 224, man({ f: true, k: "a", cut: "long", hair: 0, top: C[0], legs: K, legs2: K, a: [-118, -20], c: [-14, 8] }), 0.66)) + g("bc", at(286, 34, star(17, TN))) + g("pl", [330, 280, 230].map((y) => tx(68, y + 38, "+", G[0], 50)).join("")),
    play: (s) => (A(s, ".a", [T(0, 150), T(0, 150, { offset: 0.2 }), T(0, 92, { offset: 0.36 }), T(0, 100, { offset: 0.5 }), T(0, 42, { offset: 0.64 }), T(0, 50, { offset: 0.78 }), T(0, -8, { offset: 0.92 }), N], 1500, 60, 0, IO), [0, 1, 2].forEach((i) => A(s, ".b" + i, FROM(-160, 0), 340, 380 + i * 420)), A(s, ".pl", WIPE("b"), 1100, 500, 0, "linear"), A(s, ".bc", POP, 380, 1550), 1950),
  },
  trend: {
    svg: () => { const h = (x: number, y: number, z: number) => at(x, y, house(R[0], R[1], B[1]) + rc(-34, -64, 68, 48, M[3], 5) + rc(-28, -58, 56, 36, S[0], 2) + rc(-42, -16, 84, 8, M[1], 3), z); return g("ax", ln("M36 30V352H380", M[1], 8)) + g("h", h(86, 336, 0.36)) + g("h", h(186, 336, 0.56)) + g("h", h(302, 336, 0.8)) + g("ln", dr("M56 262L132 226L200 170L262 138L352 46", TN, 12)) + g("en", p("M328 44L368 28L362 72z", TN)); },
    play: (s) => (A(s, ".ax", SHOW, 320, 60), A(s, ".h", RISE, 420, 250, 330), A(s, ".ln .dr", DRAW, 1050, 350, 0, "linear"), A(s, ".en", POP, 300, 1400), 1800),
  },
  extend: {
    svg: () => g("ps", at(86, 118, passport(), 0.98)) + g("vs", at(262, 84, stamp("VISA", R[0], 48, 168))) + g("m1", at(96, 366, page(tx(0, -52, "MAY", K, 50), 150, 146, B[1]))) + g("m2", at(300, 366, page(tx(0, -52, "JUNE", K, 48), 158, 146, G[1]))) + g("pl", ci(196, 296, 24, TN) + tx(196, 311, "+", "#fff", 42)) + g("br", ln("M196 184H372", TN, 10) + p("M362 164L392 184L362 204z", TN)),
    play: (s) => (A(s, ".ps", SHOW, 320, 60), A(s, ".vs", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 300), A(s, ".m1", FROM(0, 30), 380, 550), A(s, ".br", WIPE("l"), 560, 950, 0, "linear"), A(s, ".m2", [T(-190, 0, { opacity: 0 }), T(-150, 0, { opacity: 1 }), N], 620, 1000, 0, IO), A(s, ".pl", POP, 340, 1550), 1920),
  },
  adopt: {
    svg: () => g("hm", p("M24 132L200 18L376 132z", "none", `stroke="${R[0]}" stroke-width="13" stroke-linejoin="round"`)) + g("m", at(96, 372, man({ f: true, k: "a", cut: "long", hair: 1, top: G[1], a: [-30, -8], c: [-14, 8] }), 0.76)) + g("k", at(200, 372, man({ f: true, k: "d", child: true, cut: "long", hair: 0, skin: 1, top: R[0], a: [-58, -20], c: [-58, -20] }), 0.6)) + g("f", at(304, 372, man({ f: true, k: "x", cut: "short", hair: 1, top: B[1], a: [-14, 8], c: [-30, -8] }), 0.76)) + g("ht", at(200, 96, heart(27))),
    play: (s) => (A(s, ".m", FROM(-30, 0), 380, 60), A(s, ".f", FROM(30, 0), 380, 60), A(s, ".k", [T(0, 60, { opacity: 0 }), T(0, 30, { opacity: 1 }), T(0, -8), N], 720, 550), A(s, ".hm", WIPE("l"), 560, 1000, 0, "linear"), A(s, ".ht", POP, 420, 1450), 1900),
  },
  switch: {
    svg: () => g("ph", at(196, 196, phone("", 156, 292)) + rc(152, 150, 90, 108, M[1], 8)) + g("s1", at(56, 262, simCard(M[2], C[1]), 1.1) + at(20, 346, priceTag("$30", M[2], 100), 0.74)) + g("s2", at(197, 204, simCard(G[1], C[0]), 1.1)) + g("p2", at(294, 118, priceTag("$15", G[1], 100), 0.98)) + g("ar", arrow(326, 204, 262, 204, TN, 13)),
    play: (s) => (A(s, ".ph", SHOW, 320, 60), A(s, ".s1", [T(141, -58), T(141, -58, { offset: 0.35 }), N], 900, 60, 0, IO), A(s, ".p2", FROM(40, 0), 380, 850), A(s, ".s2", [T(150, 0, { opacity: 0 }), T(130, 0, { opacity: 1 }), N], 700, 1000, 0, IO), A(s, ".ar", SHOW, 320, 1500), 1900),
  },
  decrease: {
    svg: () => g("ax", ln("M30 90V352H376", M[1], 8)) + [[52, 230], [130, 168], [208, 104], [286, 48]].map((q, i) => g("b", rc(q[0]!, 348 - q[1]!, 60, q[1]!, i === 3 ? G[1] : R[i % 2]!, 3))).join("") + g("wn", at(82, 66, warn(30, R[0])) + at(202, 84, car(M[2], M[3]), 0.36) + at(290, 84, car(B[1], B[2]), 0.36, -0.36) + ln("M246 40V24M232 46L222 34M260 46L270 34", TN, 6)) + g("ar", ln("M160 142L330 256", TN, 13) + p("M336 228L352 270L308 264z", TN)),
    play: (s) => (A(s, ".ax", SHOW, 320, 60), A(s, ".wn", SHOW, 320, 250), A(s, ".b", RISE, 420, 450, 220), A(s, ".ar", WIPE("l"), 520, 1250, 0, "linear"), 1800),
  },
  advance: {
    svg: () => g("s", rc(20, 296, 112, 76, B[2], 3)) + g("s", rc(136, 232, 112, 140, B[1], 3)) + g("s", rc(252, 168, 128, 204, G[1], 3)) + g("i1", at(76, 292, mortar(), 0.72)) + g("i2", at(192, 214, `<g transform="rotate(-24)">${capsule(R[0], C[0])}</g>`, 0.9)) + g("i3", at(318, 160, dna(136), 0.98)) + g("ar", ln("M34 196L186 72", TN, 12) + p("M164 66L206 54L192 94z", TN)),
    play: (s) => (A(s, ".s", RISE, 420, 60, 330), A(s, ".i1", POP, 360, 400), A(s, ".i2", POP, 360, 740), A(s, ".i3", WIPE("b"), 420, 1080, 0, "linear"), A(s, ".ar", WIPE("l"), 460, 1350, 0, "linear"), 1850),
  },
  balance: {
    svg: () => rc(6, 178, 16, 194, W[2]) + rc(378, 178, 16, 194, W[2]) + g("rp", `<path d="M14 182Q200 208 386 182" fill="none" stroke="${C[1]}" stroke-width="6"/>`) + g("wk", at(200, 200, man({ f: true, k: "a", cut: "bun", hair: 0, top: R[0], legs: K, legs2: K, a: [-74, 10], c: [-74, 10], l: [0, 0] }), 0.62) + `<path d="M50 104Q200 44 350 104" fill="none" stroke="${M[1]}" stroke-width="8" stroke-linecap="round"/>` + ci(50, 104, 9, G[0]) + ci(350, 104, 9, G[0]), [200, 198]) + g("ar", `<path d="M120 292C160 326 240 326 280 292" fill="none" stroke="${TN}" stroke-width="10" stroke-linecap="round"/>` + p("M106 306L112 272L142 292zM294 306L288 272L258 292z", TN)),
    play: (s) => (A(s, ".rp", SHOW, 320, 60), A(s, ".wk", SHOW, 320, 60), A(s, ".wk", [RO(0), RO(15), RO(-13), RO(9), RO(-6), RO(3), N], 1500, 350, 0, IO), A(s, ".ar", SHOW, 380, 900), 1950),
  },
  cycle: {
    svg: () => g("wm", at(142, 368, washer(), 1.5)) + g("rn", at(142, 258, turnRing(92, TN, 12)), [142, 258]) + g("ck", at(326, 134, clock(50, 12, 40))) + g("t", tx(326, 226, "40", TN, 54) + tx(326, 264, "min", M[1], 34)),
    play: (s) => (A(s, ".wm", SHOW, 340, 60), A(s, ".wm", [N, T(-3, 0), T(3, 0), T(-3, 0), T(3, 0), T(-2, 0), N], 1100, 450), A(s, ".rn", [RO(-300, { opacity: 0 }), RO(-240, { opacity: 1 }), N], 1500, 350, 0, IO), A(s, ".ck", POP, 380, 500), A(s, ".mh", [RO(0), RO(240)], 900, 800, 0, IO), A(s, ".t", POP, 400, 1450), 1900),
  },
  recovery: {
    svg: () => g("bd", at(118, 372, bed(B[1], B[2]), 0.66)) + g("sk", at(40, 200, thermo(0.95), 0.52)) + g("ar", ln("M132 176C160 116 196 104 232 108", TN, 12) + p("M224 86L254 112L222 132z", TN)) + g("a", at(322, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: G[1], a: [-146, -14], c: [-146, -14] }), 1.0)) + g("pl", ci(118, 74, 34, G[0]) + p("M109 52H127V65H140V83H127V96H109V83H96V65H109z", "#FFFAF2")),
    play: (s) => (A(s, ".bd", SHOW, 340, 60), A(s, ".sk", SHOW, 320, 200), A(s, ".pl", POP, 380, 600), A(s, ".ar", WIPE("l"), 420, 850, 0, "linear"), A(s, ".a", [T(-150, 40, { opacity: 0 }), T(-60, 6, { opacity: 1 }), N], 560, 950), A(s, ".a", [N, T(0, -16), N], 360, 1550), 1950),
  },
  movement: {
    svg: () => g("ct", at(226, 366, cat(W[0], W[1]), 0.96)) + g("tr", rc(104, 60, 112, 312, W[2]) + rc(176, 60, 40, 312, W[3]) + p("M104 372L72 372L108 320zM216 372L250 372L212 322z", W[2]) + ln("M124 150V230M148 250V330M132 110V128", W[3], 6)) + g("lv", p("M20 40C40 -20 280 -30 300 36C340 60 310 130 262 116C230 150 90 146 66 114C18 124 -10 70 20 40z", G[1]) + p("M300 36C340 60 310 130 262 116C230 150 170 148 130 138C230 130 270 100 300 36z", G[2])) + g("ln", ln("M330 268C344 282 344 304 330 318M352 252C374 276 374 312 352 334", TN, 9)),
    play: (s) => (A(s, ".tr", SHOW, 320, 60), A(s, ".lv", SHOW, 320, 60), A(s, ".ct", [T(-108, 0), T(-108, 0, { offset: 0.2 }), T(-50, 0, { offset: 0.4 }), T(-80, 0, { offset: 0.6 }), T(4, 0, { offset: 0.9 }), N], 1500, 60, 0, IO), A(s, ".ln", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 700, 1150), 1900),
  },
  collapse: {
    svg: () => g("l", p("M0 196H112L124 214L108 236L118 252L92 262C70 274 62 320 60 372H0z", M[1]) + p("M0 196H112L118 206H0z", M[2]) + ln("M20 236H60M40 262H78M12 288H50", M[2], 5)) + g("r", p("M400 196H290L278 212L294 232L282 250L308 262C330 274 338 320 340 372H400z", M[1]) + p("M400 196H290L284 206H400z", M[2]) + ln("M380 236H336M360 262H322M388 288H350", M[2], 5)) + g("wt", p("M52 338C80 326 100 350 130 338S180 326 208 338S260 350 288 338S330 328 350 338V372H52z", B[0])) + g("f1", `<g transform="translate(164 270) rotate(28)">${p("M-38 -20H34L42 6L30 24H-30L-42 4z", M[1]) + p("M-38 -20H34L38 -8H-40z", M[2])}</g>`) + g("f2", `<g transform="translate(242 306) rotate(-34)">${p("M-34 -18H36L30 20H-26L-38 6z", M[1]) + p("M-34 -18H36L34 -7H-36z", M[2])}</g>`) + g("f3", p("M194 228L214 222L222 238L206 248zM136 316L152 308L160 322L144 330zM206 330L220 326L224 338L210 342z", M[2])) + g("sp", ln("M176 322L166 296M212 326L214 300M262 326L276 300", S[0], 7)),
    play: (s) => (["l", "r"].forEach((k) => A(s, "." + k, SHOW, 260, 60)), A(s, ".wt", SHOW, 260, 60), A(s, ".f1", [{ transform: "translate(0px,-52px) rotate(-28deg)" }, { transform: "translate(0px,-52px) rotate(-26deg)", offset: 0.4 }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1250, 60, 0, "ease-in"), A(s, ".f2", [{ transform: "translate(4px,-88px) rotate(34deg)" }, { transform: "translate(4px,-88px) rotate(32deg)", offset: 0.46 }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1350, 60, 0, "ease-in"), A(s, ".f3", [T(0, -70, { opacity: 0 }), T(0, -50, { opacity: 1 }), N], 600, 700, 0, "ease-in"), A(s, ".sp", [T(0, 24, { opacity: 0 }), T(0, -8, { opacity: 1 }), N], 480, 1250), 1800),
  },
  burst: {
    svg: () => g("ry", at(200, 170, rays(118, 44, 12, TN, 11))) + g("sh", [[150, 116, 20], [262, 124, 70], [126, 196, -30], [272, 208, 140], [204, 92, 0], [198, 246, 190]].map((q) => at(q[0]!, q[1]!, p("M-20 10C-24 -10 -6 -22 14 -16C6 -8 10 4 20 8C4 6 -8 8 -20 10z", R[0]) + p("M-20 10C-8 8 4 6 20 8C8 14 -8 18 -20 10z", R[1]), 1.1, 1.1, q[2]!)).join("")) + g("bl", el(200, 122, 62, 70, R[0]) + el(178, 96, 12, 20, "#ffffff55") + p("M188 190H212L200 176z", R[1])) + g("st", `<path d="M200 190C214 230 184 262 204 300S196 350 200 368" fill="none" stroke="${C[2]}" stroke-width="5" stroke-linecap="round"/>` + p("M190 186H210L200 172z", R[1])),
    play: (s) => (A(s, ".st", SHOW, 280, 60), A(s, ".bl", [SC(0.4, 0.4, { opacity: 1 }), SC(0.8, 0.8, { opacity: 1, offset: 0.4 }), SC(1.12, 1.12, { opacity: 1, offset: 0.8 }), SC(1.22, 1.22, { opacity: 1, offset: 0.98 }), SC(1.3, 1.3, { opacity: 0 })].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1050, 60, 0, "ease-in"), A(s, ".sh", [SC(0.2, 0.2, { opacity: 0 }), SC(1.14, 1.14, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 1090), A(s, ".ry", [SC(0.4, 0.4, { opacity: 0 }), SC(1.06, 1.06, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 1090), 1750),
  },
  stable: {
    svg: () => rc(24, 36, 352, 216, M[3], 14) + rc(40, 52, 320, 166, "#23323A", 5) + g("l1", ln("M52 132H66L76 84L92 184L104 104L116 162L128 74L142 190L152 126L166 150", R[0], 7)) + g("l2", ln("M166 134H196L206 110L218 158L228 134H262L272 110L284 158L294 134H346", G[0], 7)) + g("dy", tx(108, 240, "DAY 1-2", "#FFFAF2", 20) + tx(270, 240, "DAY 3", "#FFFAF2", 20)) + rc(184, 252, 32, 46, M[1]) + rc(130, 296, 140, 14, M[2], 5) + g("ht", at(322, 322, heart(32, R[0])) + tick(66, 330, 26, G[0], 14)),
    play: (s) => (A(s, ".l1", WIPE("l"), 750, 200, 0, "linear"), A(s, ".l2", WIPE("l"), 850, 950, 0, "linear"), A(s, ".dy", SHOW, 320, 60), A(s, ".ht", SHOW, 320, 1500), A(s, ".ht", [N, SC(1.05), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 300, 1800), 2100),
  },
  extreme: {
    svg: () => g("sn", p("M0 330C60 306 130 338 200 324S340 306 400 330V372H0z", "#FFFAF2") + p("M0 352C80 338 160 362 240 350S360 342 400 352V372H0z", S[0])) + g("th", at(112, 334, thermo(0.1, B[1]), 1.4)) + g("tx", tx(264, 118, "-50°", B[0], 76)) + g("pl", ln("M296 326V272M296 304L276 286M296 292L314 276", W[2], 7) + p("M296 272C286 262 288 250 296 242C304 250 306 262 296 272z", G[1])) + g("fk", at(216, 190, flake(20, S[1])) + at(352, 176, flake(26, S[1])) + at(200, 40, flake(15, S[1])) + at(368, 40, flake(17, S[1])) + at(230, 262, flake(14, S[1]))),
    play: (s) => (A(s, ".sn", SHOW, 320, 60), A(s, ".th", SHOW, 320, 60), A(s, ".lv", [SC(1, 6), SC(1, 6, { offset: 0.2 }), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1000, 250, 0, IO), A(s, ".fk", [T(0, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 1100, 500), A(s, ".pl", SHOW, 340, 800), A(s, ".tx", POP, 440, 1250), 1750),
  },
  rapidly: {
    svg: () => g("hs", at(56, 372, house(R[0], R[1]), 0.5)) + [[126, 62, 150, B[1], B[2], 2], [194, 66, 224, M[1], M[2], 2], [268, 60, 180, G[1], G[2], 2], [340, 72, 296, B[0], B[1], 2]].map((q) => g("t", at(q[0] as number, 372, tower(q[1] as number, q[2] as number, q[3] as string, q[4] as string, q[5] as number, 32)))).join("") + g("ln", ln("M104 206V148M170 128V72M268 170V112", TN, 10) + p("M88 156L104 126L120 156zM154 80L170 50L186 80zM252 120L268 90L284 120z", TN)),
    play: (s) => (A(s, ".hs", SHOW, 300, 60), A(s, ".t", [SC(1, 0.02), SC(1, 1.05), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 380, 400, 160), A(s, ".ln", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1200), 1700),
  },
  constantly: {
    svg: () => g("k", at(130, 372, man({ k: "a", child: true, cut: "curly", hair: 0, top: R[0], a: [84, -10], c: [16, 30], head: -12 }), 0.74)) + g("b", at(296, 372, man({ f: true, k: "d", cut: "long", hair: 0, top: B[1], a: [-20, 128], c: [-14, 8] }), 1.02)) + g("q0", tx(196, 128, "?", TN, 76)) + g("q1", tx(140, 104, "?", TN, 60)) + g("q2", tx(90, 124, "?", TN, 50)) + g("q3", tx(50, 158, "?", TN, 42)) + g("q4", tx(232, 66, "?", TN, 62)),
    play: (s) => (A(s, ".k", SHOW, 320, 60), A(s, ".b", SHOW, 320, 60), [3, 2, 1, 0, 4].forEach((n, i) => A(s, ".q" + n, POP, 320, 350 + i * 260)), bend(s, ".aa", [84, 60, 90, 62, 88, 64, 84], 1400, 350), 1850),
  },
  frequently: {
    svg: () => g("bs", at(200, 140, bus(R[0], R[1]), 0.86)) + ["MON", "TUE", "WED", "THU", "FRI"].map((t, i) => g("d", rc(16 + i * 75, 186, 68, 176, C[0], 7) + rc(16 + i * 75, 186, 68, 36, i === 2 ? M[2] : R[0], 7) + tx(50 + i * 75, 212, t, "#FFFAF2", 22) + at(50 + i * 75, 262, clock(26, 8, i === 2 ? 0 : [15, 20, 0, 10, 25][i]!)) + (i === 2 ? tick(50 + i * 75, 330, 14, G[0], 9) : tx(50 + i * 75, 340, "LATE", R[0], 22)))).join(""),
    play: (s) => (A(s, ".bs", [T(-220, 0, { opacity: 0 }), T(-160, 0, { opacity: 1 }), N], 800, 60, 0, "ease-out"), A(s, ".d", POP, 360, 650, 210), 1850),
  },
  largely: {
    svg: () => [48, 124, 200, 276].map((x, i) => g("f", at(x, 372, man({ f: true, k: ["a", "b", "d", "x"][i]!, cut: i % 2 ? "long" : "short", hair: [0, 1, 0, 2][i]!, skin: ([0, 1, 0, 0] as const)[i]!, top: [G[1], G[0], G[1], G[0]][i]!, legs: B[2], legs2: B[3], shoe: K, a: [-14, 8], c: [-14, 8] }), 0.66) + at(x, 192, strawHat(), 0.72))).join("") + g("o", at(354, 372, man({ f: true, k: "e", cut: "short", hair: 1, top: M[2], legs: K, legs2: K, a: [-14, 8], c: [-14, 8] }), 0.66)) + g("br", ln("M20 142V128H306V142", TN, 8)) + g("pc", rc(20, 72, 360, 34, M[2], 6) + rc(20, 72, 288, 34, G[1], 6) + tx(164, 98, "80%", "#FFFAF2", 28)),
    play: (s) => (A(s, ".f", FROM(0, 40), 380, 60, 160), A(s, ".o", FROM(0, 40), 380, 750), A(s, ".br", WIPE("l"), 420, 1050, 0, "linear"), A(s, ".pc", WIPE("l"), 520, 1250, 0, "linear"), 1850),
  },
  entirely: {
    svg: () => g("hs", at(200, 170, shakeHands(B[1], G[1]), 1.24)) + g("br", rc(26, 276, 348, 74, C[0], 12)) + g("fi", rc(36, 286, 328, 54, G[0], 7)) + g("t", tx(200, 328, "100%", "#FFFAF2", 46)) + g("ok", ci(200, 66, 34, G[0]) + tick(200, 66, 16, "#FFFAF2", 11)),
    play: (s) => (A(s, ".hs", SHOW, 340, 60), A(s, ".hs", [N, T(0, 8), N, T(0, 8), N], 700, 450), A(s, ".br", SHOW, 300, 300), A(s, ".fi", WIPE("l"), 1000, 550, 0, "linear"), A(s, ".t", POP, 380, 1450), A(s, ".ok", POP, 380, 1600), 2000),
  },
  relatively: {
    svg: () => { const d = (x: number, y: string, n: number, c: string) => rc(x - 76, 22, 152, 196, "#FFFAF2", 5) + tx(x, 62, y, c, 38) + ln(`M${x - 56} 86H${x + 56}M${x - 56} 110H${x + 56}M${x - 56} 134H${x + 56}M${x - 56} 158H${x + 56}M${x - 56} 182H${x + 10}`, C[2], 8) + [0, 1, 2, 3, 4].map((i) => rc(x - 75 + i * 31, 336 - i * 20, 26, 28 + i * 20, i < n ? c : "none", 3, i < n ? "" : `stroke="${M[1]}" stroke-width="4"`)).join(""); return g("a", d(98, "2027", 5, R[0])) + g("b", d(302, "2028", 2, G[1])) + g("gt", tx(200, 146, "&gt;", TN, 62)); },
    play: (s) => (A(s, ".a", FROM(-30, 0), 440, 60), A(s, ".b", FROM(30, 0), 440, 550), A(s, ".gt", POP, 420, 1150), A(s, ".b", [N, T(0, -10), N], 360, 1450), 1850),
  },
  mess: {
    svg: () => g("bd", at(264, 330, bed(B[1], B[2]), 0.82)) + g("i", `<g transform="translate(322 238) rotate(24) scale(.62)">${shirt(R[0], R[1])}</g>`) + g("i", `<g transform="translate(196 216) rotate(-68) scale(.46)">${jeans(B[2], B[3])}</g>`) + g("i", `<g transform="translate(122 352) rotate(-90) scale(.92)">${chair(W[1], W[2])}</g>`) + g("i", at(190, 366, sock(G[0], G[1]), 0.34) + `<g transform="translate(140 220) rotate(150) scale(.34)">${sock(P[0], P[1])}</g>`) + g("i", `<g transform="translate(262 356) rotate(74)">${book(R[0], R[1], 40, 56)}</g>` + at(318, 366, openBook(G[1], 3), 0.4)) + g("i", `<g transform="translate(372 340) rotate(80) scale(.5)">${cup(C[0], C[1])}</g>`) + g("i", at(60, 130, `<g transform="rotate(14)">${rc(-46, -40, 92, 74, W[2], 3) + rc(-37, -31, 74, 56, S[0]) + p("M-37 25L-10 -8L10 12L20 0L37 25z", G[1])}</g>`)),
    play: (s) => (A(s, ".bd", SHOW, 320, 60), A(s, ".i", [{ transform: "translateY(-150px) rotate(-60deg)", opacity: 0 }, { transform: "translateY(4px)", opacity: 1 }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 480, 300, 170, "ease-in"), 1950),
  },
};
