/* Stage 15, part 1: what we do when we study */
import { A, at, B, bend, C, ci, clip, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, backOf, bag, ball, bin, bone, book, bottle, box, bricks, bulb, bust, calculator, cigarette, coatOn, compass, cross, crystal, dumbbell, gear, glint, globe, gradCap, heart, helmet, lens, mapSheet, microscope, officeChair, openBook, oven, pen, phone, portrait, priceTag, profile, shoe, stamp, suitcase, tangle, tick, tv } from "../props";

export const PICS: Record<string, Pic> = {
  define: {
    svg: () => g("bk", at(200, 356, `<g transform="scale(1.7 1.5)">${openBook(B[1], 0)}</g>`)) + g("w", rc(38, 28, 170, 66, R[0], 8) + tx(123, 74, "honest", "#FFFAF2", 40)) + g("eq", tx(236, 76, "=", TN, 60)) + g("m", rc(262, 12, 128, 98, C[0], 8) + tx(326, 52, "tells the", K, 25) + tx(326, 88, "truth", G[1], 32)) + g("l", ln("M60 190H166M60 218H166M60 246H140", C[2], 8) + ln("M234 190H340M234 218H340M234 246H310", C[2], 8)) + g("hl", rc(56, 176, 114, 26, P[0], 5, 'opacity=".55"')),
    play: (s) => (A(s, ".bk", SHOW, 320, 60), A(s, ".l", SHOW, 320, 200), A(s, ".hl", WIPE("l"), 320, 500, 0, "linear"), A(s, ".w", [T(-10, 110, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 750), A(s, ".eq", POP, 320, 1150), A(s, ".m", [SC(0.6, 0.6, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1350), 1820),
  },
  calculate: {
    svg: () => g("ph", at(290, 200, calculator("$24"), 1.22)) + g("i1", at(66, 118, box(G[1], G[2], 74, 66)) + at(98, 74, priceTag("$9", R[0], 84), 0.7)) + g("i2", at(66, 236, bottle(0.8), 0.52) + at(98, 182, priceTag("$3", R[0], 84), 0.7)) + g("i3", at(66, 358, bag(P[0], P[1]), 0.6) + at(98, 300, priceTag("$12", R[0], 104), 0.7)),
    play: (s) => (A(s, ".ph", SHOW, 320, 60), ["i1", "i2", "i3"].forEach((k, i) => A(s, "." + k, FROM(-50, 0), 380, 250 + i * 260)), A(s, ".ph", [N, SC(1.03), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 360, 1300), 1750),
  },
  analyze: {
    svg: () => g("ms", at(136, 366, microscope(), 1.24)) + g("tb", `<g transform="translate(286 86) rotate(18)">${rc(-18, -70, 36, 130, S[0], 16) + rc(-14, -22, 28, 78, R[0], 13) + rc(-23, -80, 46, 16, M[2], 5)}</g>`) + g("rp", rc(246, 176, 138, 186, "#FFFAF2", 5) + rc(246, 176, 138, 34, B[1], 5) + tx(315, 201, "BLOOD", "#FFFAF2", 24)) + [[232, 86, G[0]], [266, 58, R[0]], [300, 100, G[0]], [334, 72, G[0]]].map((q) => g("b", rc(262, q[0] as number, q[1] as number, 18, q[2] as string, 4))).join(""),
    play: (s) => (A(s, ".ms", SHOW, 320, 60), A(s, ".tb", DROP(60), 420, 250), A(s, ".tb", [N, T(-60, 40), N], 640, 700, 0, IO), A(s, ".rp", FROM(30, 0), 380, 900), A(s, ".b", WIPE("l"), 340, 1150, 170, "linear"), 1980),
  },
  summarize: {
    svg: () => g("lg", rc(38, 34, 140, 176, C[2], 3) + rc(30, 26, 140, 176, C[1], 3) + rc(22, 18, 140, 176, "#FFFAF2", 3) + Array.from({ length: 11 }, (_, i) => ln(`M36 ${36 + i * 14}H${i % 4 === 3 ? 110 : 148}`, C[2], 6)).join("")) + g("l2", rc(38, 250, 140, 118, C[1], 3) + rc(30, 242, 140, 118, "#FFFAF2", 3) + Array.from({ length: 7 }, (_, i) => ln(`M44 ${258 + i * 14}H${i % 3 === 2 ? 110 : 156}`, C[2], 6)).join("")) + g("ar", p("M196 120L250 176V200L196 256z", TN)) + g("sm", rc(266, 116, 124, 146, "#FFFAF2", 6) + rc(266, 116, 124, 14, R[0], 6) + [1, 2, 3].map((n, i) => tx(284, 168 + i * 36, String(n), R[0], 26) + ln(`M302 ${159 + i * 36}H376`, K, 8)).join("")),
    play: (s) => (A(s, ".lg", SHOW, 320, 60), A(s, ".l2", SHOW, 320, 200), A(s, ".ar", WIPE("l"), 420, 550, 0, "linear"), A(s, ".lg", [N, { transform: "translateX(10px) scale(.97)" }, N], 420, 650), A(s, ".sm", [T(-90, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 950), 1550),
  },
  distinguish: {
    svg: () => { const tw = (k: string) => man({ f: true, k, cut: "short", hair: 0, top: B[1], legs: M[3], a: [-12, 8], c: [-12, 8] }); return g("a", at(96, 372, tw("a"), 1.04)) + g("b", at(304, 372, tw("b"), 1.04)) + g("ln", at(200, 130, lens(46))) + g("q", tx(202, 148, "?", TN, 54)); },
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", SHOW, 320, 200), A(s, ".ln", [T(-104, -36, { opacity: 0 }), T(-104, -36, { opacity: 1 }), T(-104, 10), T(104, -36), T(104, 10), N], 1300, 450, 0, IO), A(s, ".q", POP, 400, 1650), 2080),
  },
  highlight: {
    svg: () => g("pp", rc(50, 24, 260, 336, "#FFFAF2", 5) + ln("M78 66H282M78 100H282M78 236H282M78 270H282M78 304H200M78 134H130M250 134H282M78 202H282M78 168H120", C[2], 9)) + g("h1", rc(138, 116, 104, 34, G[0], 5)) + g("h2", rc(128, 152, 122, 34, G[0], 5)) + tx(190, 143, "brave", K, 29) + tx(190, 179, "ancient", K, 29) + g("pn", `<g transform="translate(252 172) rotate(34)">${p("M-9 -20L-4 2H6L11 -20z", G[1]) + rc(-15, -44, 32, 26, C[1], 4) + rc(-18, -160, 38, 118, G[1], 9) + rc(6, -160, 14, 118, G[2], 7)}</g>`),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".h1", WIPE("l"), 480, 550, 0, "linear"), A(s, ".h2", WIPE("l"), 480, 1200, 0, "linear"), A(s, ".pn", [T(-114, -38, { opacity: 0 }), T(-114, -38, { opacity: 1, offset: 0.2 }), T(-8, -38, { offset: 0.52 }), T(-122, 0, { offset: 0.66 }), N], 1500, 200, 0, "linear"), 1850),
  },
  outline: {
    svg: () => g("pp", rc(56, 20, 268, 346, "#FFFAF2", 5) + [0, 1, 2, 3, 4].map((i) => ci(56, 60 + i * 66, 7, M[2])).join("")) + g("t", rc(92, 44, 196, 40, B[1], 5) + tx(190, 73, "My town", "#FFFAF2", 27)) + [["1", 122], ["2", 200], ["3", 278]].map((q) => g("p", ci(108, (q[1] as number) + 2, 17, R[0]) + tx(108, (q[1] as number) + 11, q[0] as string, "#FFFAF2", 24) + ln(`M138 ${q[1]}H290`, K, 9) + ln(`M158 ${(q[1] as number) + 26}H262M158 ${(q[1] as number) + 46}H240`, C[2], 7) + ci(144, (q[1] as number) + 26, 4, M[1]) + ci(144, (q[1] as number) + 46, 4, M[1]))).join("") + g("bl", at(352, 86, bulb(36), 0.86)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".bl", POP, 420, 250), A(s, ".t", WIPE("l"), 360, 550, 0, "linear"), A(s, ".p", FROM(-20, 0), 360, 850, 270), 1800),
  },
  demonstrate: {
    svg: () => g("ov", at(276, 372, oven(el(0, -8, 44, 8, W[2]) + p("M-40 -10C-36 -44 36 -44 40 -10z", W[0])), 1.04)) + g("a", at(134, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: R[0], a: [-74, -24], c: [-20, 80] }), 1.0)) + [28, 88].map((x, i) => g("v", at(x, 384, backOf([B[1], G[1]][i], HAIR[[1, 2][i]!]!), 0.76))).join("") + g("n", ci(236, 62, 21, TN) + tx(236, 72, "1", "#fff", 28)) + g("n", ci(288, 62, 21, TN) + tx(288, 72, "2", "#fff", 28)) + g("n", ci(340, 62, 21, TN) + tx(340, 72, "3", "#fff", 28)),
    play: (s) => (A(s, ".ov", SHOW, 320, 60), A(s, ".a", SHOW, 320, 200), A(s, ".v", FROM(0, 40), 360, 350, 120), bend(s, ".aa", [-7, -84, -66, -80, -74], 1100, 650), bend(s, ".ab", [5, -24], 380, 650), A(s, ".n", POP, 340, 850, 330), 1900),
  },
  convince: {
    svg: () => g("a", at(98, 372, profile(R[0], R[1]), 1.16)) + g("b", at(302, 372, profile(B[1], B[2]), 1.16, -1.16)) + g("b1", at(82, 236, bulb(30), 0.9)) + g("ar", `<path d="M96 108C130 40 268 40 302 104" fill="none" stroke="${TN}" stroke-width="12" stroke-linecap="round"/>` + p("M280 98L306 126L318 90z", TN)) + g("b2", at(318, 236, bulb(30), 0.9)),
    play: (s) => (A(s, ".a", FROM(-40, 0), 400, 60), A(s, ".b", FROM(40, 0), 400, 60), A(s, ".b1", POP, 400, 450), A(s, ".ar", WIPE("l"), 560, 800, 0, IO), A(s, ".b2", [SC(0, 0, { opacity: 0 }), SC(1.2, 1.2, { opacity: 1 }), N], 480, 1300), 1820),
  },
  persuade: {
    svg: () => g("d", at(142, 372, man({ k: "a", cut: "short", hair: 2, top: B[1], a: [30, 60], c: [-6, 14] }), 1.02)) + g("k", at(290, 372, man({ k: "b", child: true, cut: "long", hair: 0, top: R[0], a: [96, 14], c: [80, 20] }), 0.84, -0.84)) + g("wb", at(56, 372, bin(M[1], M[2], false), 0.76)) + g("cg", `<g transform="translate(56 236) rotate(-24)">${cigarette()}</g>`) + g("no", cross(56, 176, 24, R[0], 13)) + g("ht", at(330, 84, heart(20)) + at(244, 60, heart(15))),
    play: (s) => (A(s, ".d", SHOW, 320, 60), A(s, ".wb", SHOW, 320, 60), A(s, ".k", FROM(60, 0), 440, 250), A(s, ".k", [N, T(-5, 0), N, T(-5, 0), N], 700, 700), A(s, ".cg", [{ transform: "translate(140px,-70px) rotate(20deg)", opacity: 0 }, { transform: "translate(130px,-60px) rotate(20deg)", opacity: 1 }, { transform: "translate(60px,-80px)" }, N], 760, 900, 0, IO), A(s, ".no", POP, 360, 1550), A(s, ".ht", POP, 380, 1500), 1950),
  },
  educate: {
    svg: () => g("hd", at(232, 372, profile(B[1], B[2]), 1.66)) + g("in", at(222, 160, globe(38))) + g("i2", at(226, 262, openBook(R[0], 3), 0.5)) + g("cp", at(222, 44, gradCap(), 0.8)) + g("o1", at(52, 130, book(G[1], G[2], 60, 80), 1)) + g("o2", at(50, 320, suitcase(W[1], W[2]), 0.62)) + g("ar", arrow(98, 100, 132, 124, TN, 11) + arrow(98, 276, 128, 258, TN, 11)),
    play: (s) => (A(s, ".hd", SHOW, 340, 60), A(s, ".o1", FROM(-40, 0), 380, 250), A(s, ".o2", FROM(-40, 0), 380, 400), A(s, ".ar", FROM(-20, 0), 320, 700), A(s, ".in", [T(-110, 100, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 850), A(s, ".i2", [T(-120, -110, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 1000), A(s, ".cp", DROP(60), 440, 1450), 1920),
  },
  adjust: {
    svg: () => g("ch", at(168, 366, officeChair(R[0], R[1]), 1.5)) + g("sp", ln("M326 92V330", TN, 12) + p("M304 106L326 64L348 106zM304 316L326 358L348 316z", TN)) + g("mk", ln("M296 150H312M296 210H312M296 270H312", M[1], 6)),
    play: (s) => (A(s, ".ch", SHOW, 320, 60), A(s, ".sp", SHOW, 320, 300), A(s, ".mk", SHOW, 320, 300), A(s, ".up", [T(0, 24), T(0, 24, { offset: 0.2 }), T(0, -16, { offset: 0.5 }), T(0, 14, { offset: 0.75 }), N], 1500, 350, 0, IO), 1950),
  },
  confirm: {
    svg: () => g("cl", rc(24, 66, 200, 226, C[0], 9) + rc(24, 66, 200, 54, R[0], 9) + rc(24, 104, 200, 16, R[0]) + tx(124, 106, "MONDAY", "#FFFAF2", 33) + tx(124, 190, "10:00", K, 56) + ln("M56 226H192M56 252H160", C[2], 8)) + g("ph", at(310, 200, phone("", 118, 218)) + ci(310, 162, 34, G[1]) + at(310, 162, p("M-14 -14C-22 -4 4 24 14 16L18 6L8 0L2 6C-2 4 -6 -2 -7 -6L-2 -12L-8 -20z", "#FFFAF2"), 1.1) + tx(310, 262, "Yes!", G[1], 36)) + g("st", at(136, 320, stamp("CONFIRMED", G[1], 31, 222))),
    play: (s) => (A(s, ".cl", SHOW, 320, 60), A(s, ".ph", FROM(50, 0), 420, 250), A(s, ".ph", SHAKE(5), 480, 700), A(s, ".st", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1200), 1650),
  },
  estimate: {
    svg: () => g("wl", at(20, 366, bricks(5, 4, 44, 24), 1)) + g("rs", rc(20, 176, 224, 190, "none", 2, `stroke="${M[1]}" stroke-width="5" stroke-dasharray="14 11"`)) + g("a", at(306, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: G[1], a: [-40, 128], c: [-14, 8], gear: at(0, -8, helmet(), 0.3) }), 0.94)) + g("th", rc(96, 14, 190, 92, C[0], 40) + ci(276, 112, 9, C[0]) + ci(290, 126, 6, C[0]) + tx(190, 74, "≈ 2 weeks", K, 29)),
    play: (s) => (A(s, ".wl", SHOW, 320, 60), A(s, ".a", SHOW, 320, 200), A(s, ".rs", WIPE("b"), 640, 550, 0, "linear"), A(s, ".th", POP, 460, 1150), 1700),
  },
  predict: {
    svg: () => g("cb", at(200, 372, crystal(), 1.42)) + g("y", tx(200, 188, "2050", B[2], 56)) + g("q", tx(200, 246, "?", TN, 60)) + g("gl", at(66, 100, glint(17)) + at(336, 86, glint(20)) + at(348, 240, glint(14)) + at(54, 240, glint(13))),
    play: (s) => (A(s, ".cb", SHOW, 360, 60), A(s, ".y", [{ opacity: 0 }, { opacity: 0.5 }, { opacity: 0.2 }, { opacity: 1 }], 900, 450), A(s, ".q", POP, 420, 1200), A(s, ".gl", [SC(0, 0, { opacity: 0 }), SC(1.3, 1.3, { opacity: 1 }), N], 480, 1350), 1880),
  },
  recall: {
    svg: () => g("a", at(116, 372, portrait({ hair: 0, cut: "long", mouth: "calm", eyes: "side", brows: "up", shirt: B[1] }), 0.88)) + g("ph", `<g transform="translate(308 108) rotate(4)">${rc(-70, -86, 140, 186, "#FFFAF2", 5) + rc(-60, -76, 120, 118, S[0]) + clip("M-60 -76H60V42H-60z", at(0, 16, bust({ cut: "short", hair: 1, top: R[0] }), 0.98)) + ln("M-44 88H44", K, 4)}</g>`) + g("nm", tx(303, 188, "? ? ?", TN, 30)) + g("d", ci(214, 200, 9, C[0]) + ci(230, 176, 13, C[0])),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".d", POP, 340, 450), A(s, ".ph", POP, 440, 650), A(s, ".nm", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 900, 1050), 1980),
  },
  concentrate: {
    svg: () => g("tv", at(322, 214, tv("", M[2]), 0.62)) + g("wv", ln("M252 120C238 134 238 154 252 168M234 104C212 128 212 160 234 184", M[1], 9)) + g("xx", cross(322, 142, 40, R[0], 16)) + g("a", at(96, 440, man({ k: "a", cut: "short", hair: 1, top: G[1], a: [50, 44], c: [42, 50], l: [88, -88], n: [84, -84], head: 18 }), 1.04)) + g("ds", rc(140, 288, 170, 14, W[1], 4) + rc(284, 302, 13, 70, W[2]) + at(196, 288, openBook(R[0], 4), 0.56)) + g("fc", ln("M126 188L160 236M142 178L196 234", TN, 6, 'stroke-dasharray="3 12"')),
    play: (s) => (A(s, ".ds", SHOW, 320, 60), A(s, ".a", SHOW, 320, 60), A(s, ".tv", FROM(40, 0), 380, 300), A(s, ".wv", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }, { opacity: 0.35 }], 1100, 550), A(s, ".fc", WIPE("t"), 460, 1100), A(s, ".xx", [SC(1.6, 1.6, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1450), 1880),
  },
  specialize: {
    svg: () => g("a", at(94, 372, man({ f: true, k: "x", cut: "long", hair: 0, top: S[0], legs: B[2], a: [-70, -14], c: [-14, 8] }) + coatOn(), 1.06)) + g("o1", at(222, 52, heart(32, M[1]))) + g("o2", at(340, 48, bone(M[1], M[2]), 0.5)) + g("ch", at(284, 366, man({ f: true, k: "b", child: true, cut: "short", hair: 1, skin: 1, top: R[0], a: [-14, 8], c: [-14, 8] }), 0.92)) + g("rg", `<ellipse cx="284" cy="262" rx="76" ry="112" fill="none" stroke="${TN}" stroke-width="9"/>`),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".o1", POP, 360, 350), A(s, ".o2", POP, 360, 500), A(s, ".ch", FROM(0, 30), 380, 650), A(s, ".o1", [{ opacity: 1 }, { opacity: 0.45 }], 360, 1150), A(s, ".o2", [{ opacity: 1 }, { opacity: 0.45 }], 360, 1150), A(s, ".rg", [SC(1.4, 1.4, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 1150), bend(s, ".xa", [-14, -70], 380, 1250), 1720),
  },
  participate: {
    svg: () => [["b", 0, B[1], 62, "short", 0], ["e", 1, G[1], 154, "long", 0], ["j", 0, R[0], 246, "curly", 1], ["x", 1, P[1], 338, "bun", 0]].map((q, i) => g("p" + i, at(q[3] as number, 372, man({ f: true, k: q[0] as string, cut: q[4] as "short", hair: q[1] as number, skin: q[5] as 0, top: q[2] as string, bare: true, legs: K, legs2: K, shoe: C[0], a: [-14, 8], c: [-14, 8] }), 0.84))).join("") + g("s", at(62, 78, ball(26))) + g("s", at(154, 78, ci(0, 0, 26, "#D98055") + ln("M-26 0H26M0 -26V26M-18 -18C-6 -8 -6 8 -18 18M18 -18C6 -8 6 8 18 18", K, 3))) + g("s", at(246, 104, dumbbell(), 0.44)) + g("s", at(338, 100, shoe(C[0], C[2]), 0.56)),
    play: (s) => ([0, 1, 2, 3].forEach((i) => (A(s, ".p" + i, FROM(0, 40), 380, 60 + i * 130), A(s, ".p" + i, [N, T(0, -12), N], 360, 1000 + i * 150))), A(s, ".s", DROP(40), 380, 700, 160), 1850),
  },
  explore: {
    svg: () => { const hs = (x: number, w: number, h: number, c: string, c2: string) => rc(x, 372 - h, w, h, c) + p(`M${x} ${372 - h}h${w}v14h-${w}z`, c2) + p(`M${x + w / 2 - 15} 372V${372 - 52}A15 15 0 0 1 ${x + w / 2 + 15} ${372 - 52}V372z`, W[3]) + p(`M${x + w / 2 - 9} ${372 - h + 62}V${372 - h + 42}A9 9 0 0 1 ${x + w / 2 + 9} ${372 - h + 42}V${372 - h + 62}z`, B[2]); return g("ct", hs(196, 74, 226, C[1], C[2]) + hs(262, 72, 176, W[0], W[1]) + hs(328, 72, 252, C[2], W[1])) + g("a", at(96, 372, man({ k: "a", cut: "cap", hair: 0, top: R[0], a: [52, 60], c: [44, 60], l: [22, -10], n: [-22, -14], back: rc(-46, -92, 32, 66, G[1], 9) }), 0.98)) + g("mp", at(158, 184, mapSheet(), 0.34)) + g("cp", at(168, 66, compass(40))); },
    play: (s) => (A(s, ".ct", RISE, 520, 60), walk(s, "a", -110, 1300, 200, 6), A(s, ".mp", [T(-110, 0, { opacity: 0 }), T(-100, 0, { opacity: 1 }), N], 1300, 200, 0, "cubic-bezier(.3,.1,.5,1)"), A(s, ".cp", POP, 420, 1250), A(s, ".nd", [RO(-60), RO(30), N], 700, 1300, 0, IO), 2050),
  },
  publish: {
    svg: () => g("np", rc(30, 60, 250, 300, "#FFFAF2", 3) + tx(155, 104, "THE NEWS", K, 37) + ln("M46 118H264", K, 5) + rc(46, 134, 104, 88, B[0], 2) + ln("M164 142H264M164 162H264M164 182H264M164 202H230M46 330H150M46 310H150", C[2], 7)) + g("lt", rc(158, 226, 112, 118, C[0], 3) + rc(158, 226, 112, 118, "none", 3, `stroke="${R[0]}" stroke-width="6"`) + tx(214, 254, "Letters", R[0], 22) + ln("M172 272H256M172 290H256M172 308H256M172 326H224", M[1], 6)) + g("st", [0, 1, 2, 3, 4].map((i) => g("c", rc(292 + (i % 2) * 5, 344 - i * 20, 92, 16, i % 2 ? C[1] : "#FFFAF2", 2))).join("")) + g("ar", arrow(338, 150, 338, 220, TN, 13)),
    play: (s) => (A(s, ".np", FROM(0, 40), 420, 60), A(s, ".lt", [T(140, -170, { opacity: 0 }), T(120, -150, { opacity: 1 }), N], 720, 450, 0, IO), A(s, ".c", DROP(50), 300, 1050, 100), A(s, ".ar", SHOW, 300, 1450), 1800),
  },
  revise: {
    svg: () => g("pp", rc(54, 22, 250, 342, "#FFFAF2", 5) + tx(179, 66, "REPORT", K, 34) + ln("M80 98H278M80 128H278M80 158H278M80 188H278M80 218H278M80 248H278M80 278H278M80 308H200", C[2], 9)) + g("m1", ln("M130 128H196", R[0], 7) + ln("M150 112L162 100L174 112", R[0], 5)) + g("m2", `<ellipse cx="226" cy="188" rx="46" ry="20" fill="none" stroke="${R[0]}" stroke-width="6"/>`) + g("m3", ln("M80 262H164", R[0], 6)) + g("pn", at(272, 200, pen(R[0], R[2]), 1.1)) + g("ok", tick(330, 318, 28, G[0], 16)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".m1", WIPE("l"), 320, 500, 0, "linear"), A(s, ".m2", WIPE("l"), 340, 900, 0, "linear"), A(s, ".m3", WIPE("l"), 320, 1300, 0, "linear"), A(s, ".pn", [T(-142, -72, { opacity: 0 }), T(-142, -72, { opacity: 1 }), T(-76, -72), T(-90, -12), N, T(-190, 62), T(-108, 62), N], 1300, 400, 0, "linear"), A(s, ".ok", POP, 380, 1600), 1980),
  },
  classify: {
    svg: () => g("sh", [122, 236, 350].map((y) => rc(24, y, 352, 12, W[1], 2)).join("") + rc(24, 20, 10, 342, W[2]) + rc(366, 20, 10, 342, W[2])) + [["ART", R[0], R[1], 0], ["SCIENCE", B[1], B[2], 1], ["SPORT", G[1], G[2], 2]].map((q) => g("r" + q[3], [0, 1, 2, 3, 4, 5].map((i) => rc(158 + i * 33, 48 + (q[3] as number) * 114 - (i % 3) * 6, 27, 74 + (i % 3) * 6, (i % 2 ? q[2] : q[1]) as string, 2) + rc(162 + i * 33, 64 + (q[3] as number) * 114, 19, 5, C[0])).join("")) + g("l", rc(42, 64 + (q[3] as number) * 114, 104, 42, "#FFFAF2", 5) + tx(94, 92 + (q[3] as number) * 114, q[0] as string, q[1] as string, q[0] === "SCIENCE" ? 20 : 26))).join(""),
    play: (s) => (A(s, ".sh", SHOW, 300, 60), A(s, ".l", FROM(-24, 0), 340, 250, 120), [0, 1, 2].forEach((i) => A(s, ".r" + i, FROM(110, i === 1 ? 0 : i ? -60 : 60), 480, 700 + i * 260)), 1750),
  },
  simplify: {
    svg: () => g("tg", at(96, 150, tangle(R[0]), 0.94)) + g("ph", at(218, 200, phone("", 92, 176)) + at(218, 200, gear(26, B[1], B[2]))) + g("ln", ln("M276 200H372", G[0], 11) + p("M362 180L392 200L362 220z", G[0])),
    play: (s) => (A(s, ".tg", SHOW, 360, 60), A(s, ".tg", [N, RO(8), RO(-6), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 600, 400), A(s, ".ph", POP, 440, 700), A(s, ".ln", WIPE("l"), 520, 1150, 0, "linear"), 1700),
  },
  rewrite: {
    svg: () => g("ol", `<g transform="translate(84 298)">${p("M-54 -10L-40 -50L-6 -62L34 -50L56 -16L48 34L12 54L-34 46L-60 20z", C[1]) + p("M-6 -62L34 -50L56 -16L48 34L12 54L6 0z", C[2]) + ln("M-40 -50L-10 -14L-34 46M-10 -14L34 -50M-10 -14L48 34M-54 -10L-10 -14", M[1], 3)}</g>`) + g("pp", rc(156, 22, 222, 312, "#FFFAF2", 5)) + [0, 1, 2, 3, 4, 5].map((i) => g("l" + i, ln(`M182 ${70 + i * 40}H${i === 5 ? 280 : 352}`, B[1], 9))).join("") + g("pn", at(284, 270, pen(B[1], B[2]), 1.1)) + g("ar", `<path d="M84 210C84 150 104 124 138 112" fill="none" stroke="${TN}" stroke-width="10" stroke-linecap="round"/>` + p("M130 92L156 106L136 128z", TN)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".ol", [T(150, -140, { opacity: 0 }), T(120, -120, { opacity: 1 }), T(0, 8), N], 640, 100, 0, "ease-in"), A(s, ".ar", SHOW, 300, 700), [0, 1, 2, 3, 4, 5].forEach((i) => A(s, ".l" + i, WIPE("l"), 170, 750 + i * 180, 0, "linear")), A(s, ".pn", [T(-104, -200, { opacity: 0 }), T(68, -200, { opacity: 1 }), T(-104, -160), T(68, -160), T(-104, -120), T(68, -120), T(-104, -80), T(68, -80), T(-104, -40), T(68, -40), T(-104, 0), N], 1100, 750, 0, "linear"), 1950),
  },
};
