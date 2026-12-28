/* Stage 16, part 4: aims, links and what we are like */
import { A, at, B, bend, C, ci, clip, DROP, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { armchair, arrow, barbell, bed, bricks, briefcase, bubble, bulb, butterfly, chainLinks, chocoBar, clock, cloud, cross, cup, dart, drop, fish, flag, flower, glint, heart, helmet, house, openBook, pine, plane, policeCap, portrait, priceTag, profile, rainFall, rays, rocket, shakeHands, shield, signpost, star, steam, store, tangle, target, teaGlass, tick, umbrella, warn, wifi } from "../props";

export const PICS: Record<string, Pic> = {
  aim: {
    svg: () => g("tg", at(246, 176, target(124, R[0]))) + g("dt", at(246, 176, dart(K, B[1]), 0.94)) + g("a", at(76, 436, man({ k: "a", child: true, cut: "short", hair: 0, top: G[1], a: [50, 52], c: [42, 58], l: [88, -88], n: [84, -84], head: 14 }), 0.94)) + g("bk", at(154, 316, openBook(B[1], 4), 0.5)) + g("bx", rc(44, 318, 62, 54, W[1], 4)),
    play: (s) => (A(s, ".tg", POP, 460, 60), ["a", "bk", "bx"].forEach((k) => A(s, "." + k, SHOW, 340, 400)), A(s, ".dt", [T(150, -110, { opacity: 0 }), T(120, -88, { opacity: 1 }), N], 380, 1000, 0, "ease-in"), A(s, ".tg", [N, T(-6, 4), N], 260, 1380), 1700),
  },
  concern: {
    svg: () => g("a", at(108, 372, portrait({ hair: 0, cut: "long", mouth: "calm", eyes: "side", brows: "sad", shirt: B[1] }), 0.9)) + g("d", ci(202, 164, 8, C[0]) + ci(222, 142, 11, C[0])) + g("th", rc(204, 14, 184, 118, C[0], 44)) + g("in", rc(222, 92, 148, 26, M[2], 3) + [230, 256, 282, 308, 334].map((x) => rc(x, 96, 15, 18, "#FFFAF2")).join("") + at(272, 107, man({ k: "b", child: true, cut: "short", hair: 1, top: R[0], a: [30, 20], c: [-20, 10], l: [18, -6], n: [-18, -10] }), 0.24) + at(306, 107, man({ k: "d", child: true, cut: "long", hair: 0, top: G[1], a: [20, 20], c: [-30, 10], l: [18, -6], n: [-18, -10] }), 0.24)) + g("wn", at(308, 236, warn(48, R[0]))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".d", POP, 340, 450), A(s, ".th", POP, 440, 650), A(s, ".in", FROM(-20, 0), 440, 900), A(s, ".wn", POP, 420, 1300), A(s, ".wn", [N, SC(1.1), N].map((k) => ({ ...k, transformOrigin: "50% 60%" })), 360, 1720), 2080),
  },
  intention: {
    svg: () => g("hd", at(150, 372, profile(B[1], B[2]), 1.62)) + g("hm", at(142, 208, house(R[0], R[1]), 0.62)) + g("ht", at(142, 82, heart(17, TN))) + g("sg", rc(290, 190, 98, 58, C[0], 5) + tx(339, 231, "SALE", R[0], 34) + rc(334, 248, 11, 124, W[2])) + g("no", cross(339, 219, 46, R[0], 14)),
    play: (s) => (A(s, ".hd", SHOW, 340, 60), A(s, ".hm", POP, 420, 400), A(s, ".ht", POP, 380, 700), A(s, ".sg", FROM(0, 50), 420, 950), A(s, ".no", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1350), 1780),
  },
  determination: {
    svg: () => g("mt", p("M10 372L228 70L262 112L300 96L392 372z", M[1]) + p("M228 70L262 112L300 96L392 372H250L272 220z", M[2]) + p("M228 70L262 112L240 150L214 128L188 126z", "#FFFAF2")) + g("fg", at(232, 76, flag(R[0], 66))) + g("a", at(138, 222, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [142, 10], c: [116, 30], l: [64, -70], n: [-14, -34], lean: 26, back: rc(-44, -92, 30, 58, G[1], 8) }), 0.52, 0.52)) + g("sw", at(104, 70, drop(7, S[1])) + at(90, 98, drop(6, S[1]))) + g("tr", ln("M34 354L62 310L56 288L92 262L96 236L118 224", C[0], 5, 'stroke-dasharray="2 13"')),
    play: (s) => (A(s, ".mt", RISE, 480, 60), A(s, ".fg", POP, 380, 450), A(s, ".tr", WIPE("b"), 900, 550, 0, "linear"), A(s, ".a", [T(-94, 132, { opacity: 0 }), T(-90, 126, { opacity: 1 }), T(-56, 78), T(-66, 92), T(-20, 30), T(-28, 40), N], 1300, 500, 0, IO), A(s, ".sw", POP, 360, 1600), 1980),
  },
  imagination: {
    svg: () => g("bx", at(106, 372, rc(-78, -84, 156, 84, W[0], 4) + rc(26, -84, 52, 84, W[1], 4) + p("M-78 -84L-104 -58L-96 -50L-70 -78zM78 -84L104 -58L96 -50L70 -78z", W[1]))) + clip("M0 0H400V290H0z", g("kd", at(106, 392, man({ f: true, k: "a", child: true, cut: "short", hair: 0, top: R[0], a: [-140, -20], c: [-140, -20] }), 0.86))) + g("d", ci(186, 178, 8, C[0]) + ci(206, 156, 11, C[0])) + g("th", ci(292, 100, 88, B[3]) + ci(224, 110, 46, B[3]) + ci(352, 128, 40, B[3])) + g("rk", at(298, 174, rocket(), 0.66, 0.66, 28)) + g("pl", ci(230, 86, 17, "#E38C74") + `<ellipse cx="230" cy="86" rx="28" ry="7" fill="none" stroke="${C[0]}" stroke-width="4" transform="rotate(-18 230 86)"/>` + at(250, 134, glint(8)) + at(278, 40, glint(8)) + at(366, 112, glint(9)) + ci(346, 146, 8, G[0])),
    play: (s) => (["bx", "kd"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".d", POP, 340, 450), A(s, ".th", POP, 480, 650), A(s, ".pl", SHOW, 380, 1000), A(s, ".rk", [T(-60, 100, { opacity: 0 }), T(-46, 78, { opacity: 1 }), N], 760, 1000, 0, IO), A(s, ".fm", [N, SC(0.8, 1.3), N, SC(0.85, 1.2), N], 760, 1000), 1850),
  },
  wisdom: {
    svg: () => g("ch", at(112, 372, armchair(W[1], W[2]), 1.24)) + g("a", at(104, 432, man({ k: "a", cut: "short", hair: 2, top: B[2], a: [70, 40], c: [50, 30], l: [86, -84], n: [82, -80], head: 6, gear: p("M-2 14C2 24 6 44 14 50C22 40 26 22 24 8C18 16 8 18 -2 14z", HAIR[2]!) }), 1.0)) + g("k1", at(272, 416, man({ k: "b", child: true, cut: "short", hair: 0, top: R[0], a: [40, 30], c: [30, 30], l: [92, -50], n: [84, -40], head: -8 }), 0.72, -0.72)) + g("k2", at(352, 416, man({ k: "d", child: true, cut: "long", hair: 1, top: G[1], a: [40, 30], c: [30, 30], l: [92, -50], n: [84, -40], head: -8 }), 0.72, -0.72)) + g("ld", at(230, 84, bulb(42))) + g("ry", at(230, 84, rays(60, 18, 7, "#F3C9A8", 8, -100, 100))),
    play: (s) => (["ch", "a"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".k1", FROM(30, 0), 400, 350), A(s, ".k2", FROM(30, 0), 400, 500), A(s, ".ld", [T(-80, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 850), A(s, ".ry", [SC(0.7, 0.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1350), 1800),
  },
  reputation: {
    svg: () => g("st", at(200, 372, store("RESTAURANT", R[0], at(0, 4, fish(B[0], B[1]), 0.7), 260, 230, 30), 0.92)) + g("s", [0, 1, 2, 3, 4].map((i) => g("sr", at(112 + i * 44, 126, star(19, TN)))).join("")) + g("b1", at(66, 104, bubble(104, 74, ""), 0.9) + at(84, 52, fish(M[1], M[2]), 0.28)) + g("b2", at(200, 86, bubble(90, 62, "", C[0]), 0.9) + at(218, 42, heart(15, TN))) + g("b3", at(338, 104, bubble(104, 74, "", C[0], -1), 0.9) + tick(320, 52, 17, G[0], 11)),
    play: (s) => (A(s, ".st", SHOW, 340, 60), A(s, ".sr", POP, 340, 350, 130), A(s, ".b1", POP, 400, 1000), A(s, ".b2", POP, 400, 1200), A(s, ".b3", POP, 400, 1400), 1850),
  },
  reality: {
    svg: () => g("a", at(54, 372, man({ k: "a", child: true, cut: "short", hair: 0, top: R[0], a: [16, 24], c: [-6, 12], head: -20 }), 0.62)) + g("d", ci(84, 180, 6, C[0]) + ci(98, 162, 9, C[0])) + g("th", rc(18, 44, 158, 100, C[0], 46)) + g("p1", at(98, 96, plane(M[1], M[2]), 0.42)) + g("ar", arrow(178, 220, 214, 220, TN, 15)) + g("p2", at(292, 82, plane(), 0.76, 0.76, -8)) + g("b", at(300, 372, man({ f: true, k: "b", cut: "short", hair: 0, top: B[2], legs: B[3], a: [-140, -16], c: [-14, 8], gear: at(0, -14, policeCap(), 0.4) }), 0.72)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".d", POP, 320, 300), A(s, ".th", POP, 400, 450), A(s, ".p1", SHOW, 340, 700), A(s, ".ar", FROM(-24, 0), 340, 900), A(s, ".b", FROM(0, 40), 420, 1100), A(s, ".p2", [T(-120, 70, { opacity: 0 }), T(-80, 40, { opacity: 1 }), N], 800, 1050, 0, "ease-out"), 1900),
  },
  possibility: {
    svg: () => g("cl", at(128, 112, cloud(200, M[1]))) + g("rn", rainFall(56, 160, 140, 110, 3, B[0], 6)) + g("t", tx(314, 126, "40%", B[0], 58)) + g("q", tx(310, 212, "?", TN, 72)) + g("um", at(304, 346, umbrella(R[0], R[1]), 0.66)),
    play: (s) => (A(s, ".cl", [T(-90, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 640, 60), A(s, ".t", POP, 420, 600), A(s, ".rn", [{ opacity: 0 }, { opacity: 0.5 }, { opacity: 0.1 }, { opacity: 1 }], 900, 700), A(s, ".q", POP, 400, 1100), A(s, ".um", FROM(0, 40), 420, 1350), 1820),
  },
  probability: {
    svg: () => g("o", Array.from({ length: 48 }, (_, i) => ci(34 + (i % 8) * 47, 40 + Math.floor(i / 8) * 40, 14, M[2])).join("")) + g("me", ci(34 + 5 * 47, 40 + 2 * 40, 21, TN) + at(34 + 5 * 47, 120, star(12, "#fff"))) + g("t", rc(36, 286, 328, 74, C[0], 10) + tx(200, 338, "1 / 1,000,000", K, 42)),
    play: (s) => (A(s, ".o", WIPE("t"), 760, 60, 0, "linear"), A(s, ".me", [SC(0, 0, { opacity: 0 }), SC(1.5, 1.5, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 520, 850), A(s, ".t", POP, 440, 1250), 1720),
  },
  importance: {
    svg: () => g("s1", rc(16, 304, 92, 62, M[2], 6) + tx(62, 344, "GAMES", "#FFFAF2", 22)) + g("s2", rc(24, 246, 76, 52, M[1], 6) + tx(62, 281, "TV", "#FFFAF2", 28)) + g("w", rc(124, 96, 188, 270, R[0], 10) + rc(270, 96, 42, 270, R[1], 10) + tx(197, 208, "HARD", "#FFFAF2", 38) + tx(197, 254, "WORK", "#FFFAF2", 38)) + g("st", at(196, 144, star(20, "#FFFAF2"))) + g("ex", tx(218, 78, "!", TN, 88)) + g("a", at(354, 372, man({ k: "a", child: true, cut: "short", hair: 0, top: B[1], a: [60, 30], c: [10, 20], head: -18 }), 0.76, -0.76)),
    play: (s) => (A(s, ".s1", SHOW, 320, 60), A(s, ".s2", SHOW, 320, 200), A(s, ".a", SHOW, 320, 200), A(s, ".w", [SC(0.4, 0.2, { opacity: 0 }), SC(1.02, 1.04, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 700, 500), A(s, ".st", POP, 380, 1150), A(s, ".ex", POP, 420, 1350), 1800),
  },
  relation: {
    svg: () => g("bd", at(98, 262, bed(B[1], B[2]), 0.58) + tx(120, 176, "z", M[1], 34) + tx(144, 148, "z", M[1], 46)) + g("ht", at(312, 206, heart(66, R[0])) + ln("M262 200H290L302 176L320 228L332 200H362", "#FFFAF2", 8)) + g("a1", `<path d="M112 108C150 42 250 42 288 100" fill="none" stroke="${TN}" stroke-width="12" stroke-linecap="round"/>` + p("M294 72L300 116L262 102z", TN)) + g("a2", `<path d="M288 306C250 364 150 364 112 302" fill="none" stroke="${TN}" stroke-width="12" stroke-linecap="round"/>` + p("M106 330L100 286L138 300z", TN)),
    play: (s) => (A(s, ".bd", FROM(-30, 0), 420, 60), A(s, ".ht", FROM(30, 0), 420, 350), A(s, ".a1", WIPE("l"), 520, 750, 0, IO), A(s, ".a2", WIPE("r"), 520, 1150, 0, IO), A(s, ".ht", [N, SC(1.07), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 340, 1600), 1980),
  },
  connection: {
    svg: () => g("hs", at(108, 366, house(R[0], R[1]), 0.92) + at(36, 368, pine(110), 0.8)) + g("mt", ln("M306 366L318 214L330 366M310 320H326M313 280H323", M[1], 7) + ci(318, 206, 9, R[0])) + g("wv", ln("M286 188C276 198 276 214 286 224M262 170C244 190 244 222 262 242M350 188C360 198 360 214 350 224M374 170C392 190 392 222 374 242", TN, 9)) + g("ln", ln("M168 236C190 214 214 206 240 206", TN, 8, 'stroke-dasharray="2 17"')) + g("wi", at(108, 112, wifi(66, M[2])) + ci(108, 106, 11, TN)) + g("sn", tx(320, 110, "...", TN, 80)),
    play: (s) => (A(s, ".hs", SHOW, 320, 60), A(s, ".mt", RISE, 420, 200), A(s, ".wv", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 900, 550), A(s, ".ln", WIPE("r"), 700, 750, 0, "linear"), A(s, ".wi", SHOW, 380, 1150), A(s, ".sn", [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 640, 1300, 0, "linear"), 1980),
  },
  link: {
    svg: () => g("su", at(58, 236, [[-26, 0], [26, 0], [0, -46]].map((q) => rc(q[0]! - 24, q[1]! - 24, 48, 48, "#FFFAF2", 5) + p(`M${q[0]! + 12} ${q[1]! - 24}h7a5 5 0 0 1 5 5v38a5 5 0 0 1 -5 5h-7z`, C[1])).join("") + tx(0, 70, "SUGAR", M[1], 26))) + g("ch", at(150, 200, chainLinks(3, 46, TN, R[1]), 0.84)) + g("ht", at(334, 200, heart(56, R[0])) + ln("M334 168L320 193L346 208L330 235", K, 7)),
    play: (s) => (A(s, ".su", FROM(-30, 0), 420, 60), A(s, ".ht", FROM(30, 0), 420, 300), A(s, ".ch", [SC(0.2, 0.2, { opacity: 0 }), SC(1.06, 1.06, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 560, 850), A(s, ".ht", SHAKE(4), 420, 1450), 1900),
  },
  principle: {
    svg: () => g("fd", rc(24, 300, 352, 66, R[0], 5) + rc(24, 344, 352, 22, R[1], 5) + tx(212, 337, "HONESTY", "#FFFAF2", 38) + ci(66, 324, 19, "#FFFAF2") + tx(66, 334, "1", R[0], 28)) + g("co", [84, 162, 238, 316].map((x) => rc(x - 15, 172, 30, 128, C[0]) + rc(x + 3, 172, 12, 128, C[1]) + rc(x - 21, 166, 42, 10, C[1], 2) + rc(x - 21, 290, 42, 10, C[1], 2)).join("")) + g("rf", rc(48, 140, 304, 28, C[1], 2) + p("M36 142L200 56L364 142z", C[0]) + at(200, 112, shakeHands(B[1], G[1]), 0.36)),
    play: (s) => (A(s, ".fd", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 60), A(s, ".co", RISE, 520, 550), A(s, ".rf", DROP(70), 480, 1000), A(s, ".fd", [N, SC(1.03, 1.06), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 360, 1500), 1900),
  },
  characteristic: {
    svg: () => g("a", at(118, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: G[1], a: [-40, -20], c: [-14, 8] }), 1.0)) + g("b", at(222, 372, man({ f: true, k: "b", child: true, cut: "short", hair: 1, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.62)) + g("t1", ln("M136 154L230 66", M[1], 5) + at(222, 66, priceTag("PATIENT", R[0], 192), 0.84)) + g("t2", at(262, 150, priceTag("KIND", M[2], 128), 0.72)) + g("t3", at(262, 222, priceTag("FAIR", M[2], 128), 0.72)) + g("gl", at(382, 22, glint(14)) + at(240, 16, glint(11))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".b", SHOW, 340, 200), A(s, ".t2", FROM(-30, 0), 380, 450), A(s, ".t3", FROM(-30, 0), 380, 600), A(s, ".t1", [SC(0.3, 0.3, { opacity: 0 }), SC(1.06, 1.06, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "0% 60%" })), 520, 900), A(s, ".gl", POP, 380, 1400), 1800),
  },
  commitment: {
    svg: () => g("cl", rc(24, 60, 262, 304, C[0], 9) + rc(24, 60, 262, 46, R[0], 9) + rc(24, 90, 262, 16, R[0]) + tx(155, 96, "EVERY DAY", "#FFFAF2", 30)) + Array.from({ length: 5 }, (_, r) => g("r" + r, Array.from({ length: 6 }, (_, q) => rc(38 + q * 40, 118 + r * 48, 34, 40, "#FFFAF2", 4) + tick(55 + q * 40, 138 + r * 48, 9, G[0], 7)).join(""))).join("") + g("bb", at(320, 148, bubble(104, 76, ""), 0.9) + tx(341, 100, "Hello", R[0], 27)) + g("bk", at(344, 366, rc(-40, -26, 80, 26, B[1], 3) + rc(-34, -52, 74, 26, R[0], 3) + rc(-42, -78, 80, 26, G[1], 3) + rc(-32, -20, 8, 14, C[0]) + rc(-26, -46, 8, 14, C[0]) + rc(-34, -72, 8, 14, C[0]))),
    play: (s) => (A(s, ".cl", SHOW, 340, 60), A(s, ".bk", SHOW, 340, 200), [0, 1, 2, 3, 4].forEach((r) => A(s, ".r" + r, WIPE("l"), 260, 400 + r * 210, 0, "linear")), A(s, ".bb", POP, 420, 1450), 1900),
  },
  strength: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: R[0], bare: true, legs: K, legs2: K, shoe: C[0], a: [-128, -36], c: [-128, -36], l: [-14, 0], n: [-14, 0] }), 1.04)) + g("wt", at(200, 54, barbell(K, M[2]), 1.3)) + g("ln", ln("M58 130L40 146M342 130L360 146M76 168L64 188M324 168L336 188", TN, 9)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".wt", [T(0, 130, { opacity: 0 }), T(0, 130, { opacity: 1, offset: 0.2 }), T(0, 60, { offset: 0.5 }), T(0, 74, { offset: 0.65 }), T(0, -4, { offset: 0.92 }), N], 1300, 60, 0, IO), bend(s, ".aa", [-60, -60, -100, -92, -128], 1200, 160), bend(s, ".ac", [60, 60, 100, 92, 128], 1200, 160), A(s, ".ln", SHOW, 340, 1400), 1800),
  },
  weakness: {
    svg: () => g("sh", at(150, 200, shield(B[1], B[2]), 1.56)) + g("ck", p("M226 108L188 150L214 176L170 214L200 244L182 292L214 262L236 236L206 214L246 178L222 150L262 116z", "#111319")) + g("cb", at(306, 206, chocoBar(), 1.0, 1.0, 18)) + g("im", ln("M230 104L240 80M256 142L282 100M206 300L210 326", TN, 9)),
    play: (s) => (A(s, ".sh", POP, 460, 60), A(s, ".cb", [{ transform: "translate(120px,-40px)", opacity: 0 }, { transform: "translate(90px,-30px)", opacity: 1 }, { transform: "translate(-22px,6px)" }, N], 760, 600, 0, "ease-in"), A(s, ".ck", WIPE("t"), 300, 1150, 0, "linear"), A(s, ".im", SHOW, 280, 1200), A(s, ".sh", SHAKE(4), 360, 1200), 1650),
  },
  preference: {
    svg: () => g("t", at(108, 316, teaGlass(), 1.44)) + g("co", at(302, 314, cup(C[0], C[2]), 1.22) + p("M268 224C280 216 318 216 332 224L330 232H270z", W[3])) + g("s1", steam(98, 130, 2, 24)) + g("s2", steam(292, 190, 2, 24)) + g("ht", at(108, 46, heart(34, TN))) + g("n", tx(108, 362, "TEA", M[1], 32) + tx(302, 362, "COFFEE", M[1], 32)),
    play: (s) => (A(s, ".t", FROM(-30, 0), 420, 60), A(s, ".co", FROM(30, 0), 420, 200), A(s, ".n", SHOW, 340, 400), ["s1", "s2"].forEach((k) => A(s, "." + k, [T(0, 12, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 550)), A(s, ".ht", POP, 460, 1100), A(s, ".co", [{ opacity: 1 }, { opacity: 0.5 }], 380, 1250), A(s, ".s2", [{ opacity: 1 }, { opacity: 0.4 }], 380, 1250), 1720),
  },
  tendency: {
    svg: () => g("a", at(82, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [62, 40], c: [20, 60] }), 0.76)) + g("b", at(344, 372, man({ k: "b", cut: "short", hair: 1, top: B[1], a: [16, 100], c: [-6, 12], head: 22 }), 0.76, -0.76)) + [[128, 152, 96, 50], [44, 84, 112, 54], [172, 84, 116, 54], [96, 16, 118, 54], [230, 16, 126, 54]].map((q, i) => g("b" + i, rc(q[0]!, q[1]!, q[2]!, q[3]!, C[0], 20) + ln(`M${q[0]! + 20} ${q[1]! + q[3]! * 0.36}H${q[0]! + q[2]! - 20}M${q[0]! + 20} ${q[1]! + q[3]! * 0.66}H${q[0]! + q[2]! - 40}`, C[2], 7))).join("") + g("z", tx(286, 200, "z", M[1], 40)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", SHOW, 320, 60), [0, 1, 2, 3, 4].forEach((i) => A(s, ".b" + i, POP, 380, 350 + i * 230)), A(s, ".z", POP, 340, 1550), bend(s, ".aa", [62, 40, 66, 44, 62], 1200, 350), 1900),
  },
  satisfaction: {
    svg: () => g("wl", at(158, 366, bricks(5, 7, 44, 28), 1)) + g("a", at(82, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: B[1], a: [-46, 82], c: [-46, 82], gear: at(0, -8, helmet(), 0.3) }), 1.02)) + g("ok", ci(268, 96, 42, G[0]) + tick(268, 96, 20, "#FFFAF2", 14)) + g("gl", at(180, 118, glint(14)) + at(356, 122, glint(15)) + at(344, 56, glint(11)) + at(192, 60, glint(10))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".bk", DROP(40), 260, 250, 24), A(s, ".ok", POP, 440, 1350), A(s, ".gl", SHOW, 360, 1550), 1950),
  },
  confusion: {
    svg: () => g("a", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "calm", eyes: "side", brows: "sad", shirt: G[1] }), 0.84)) + g("c1", at(66, 176, clock(52, 3, 0, R[0])) + rc(24, 240, 84, 40, C[0], 7) + tx(66, 270, "3:00", K, 29)) + g("c2", at(334, 176, clock(52, 4, 30, B[1])) + rc(292, 240, 84, 40, C[0], 7) + tx(334, 270, "4:30", K, 29)) + g("tg", at(200, 66, tangle(TN), 0.74)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".c1", POP, 420, 350), A(s, ".c2", POP, 420, 650), A(s, ".tg", [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 620, 1000, 0, "linear"), A(s, ".tg", [RO(0), RO(10), RO(-8), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 480, 1620), 2100),
  },
  uncertainty: {
    svg: () => g("sg", at(262, 372, signpost("?", "?", B[1], R[0]), 1.0)) + g("a", at(100, 372, man({ k: "a", cut: "short", hair: 1, top: B[1], a: [30, 120], c: [-8, 10], head: -12 }), 1.0)) + g("bc", at(82, 256, briefcase(), 0.56)) + g("fo", at(300, 340, cloud(170, M[1]), 1) + at(190, 356, cloud(120, M[2]), 1)) + g("q", tx(150, 74, "?", TN, 62)),
    play: (s) => (A(s, ".sg", SHOW, 340, 60), ["a", "bc"].forEach((k) => A(s, "." + k, [T(-90, 0, { opacity: 0 }), T(-60, 0, { opacity: 1 }), N], 700, 250, 0, "ease-out")), A(s, ".fo", [T(90, 0, { opacity: 0 }), T(-10, 0, { opacity: 1 }), N], 1000, 800), A(s, ".q", POP, 400, 1250), 1850),
  },
  passion: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: R[0], a: [-60, -50], c: [-60, -50] }), 1.0)) + g("ht", at(200, 180, heart(20, "#FFFAF2"))) + g("f", at(52, 372, flower(150, R[0]), 1)) + g("f", at(104, 372, flower(110, P[0]), 1)) + g("f", at(296, 372, flower(110, C[0]), 1)) + g("f", at(348, 372, flower(150, P[1]), 1)) + g("bf", at(322, 108, butterfly(B[1], B[0]), 0.62)) + g("hs", at(88, 108, heart(24, TN)) + at(126, 62, heart(16, TN)) + at(58, 60, heart(13, TN))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".ht", POP, 400, 350), A(s, ".f", RISE, 460, 500, 160), A(s, ".hs", [T(30, 60, { opacity: 0 }), T(0, -8, { opacity: 1 }), N], 640, 1100), A(s, ".bf", [T(60, -30, { opacity: 0 }), T(-10, 10, { opacity: 1 }), N], 760, 1100, 0, IO), A(s, ".ht", [N, SC(1.25), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 380, 1500), 1950),
  },
};
