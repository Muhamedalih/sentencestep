/* Stage 12, part 2: feelings */
import { A, at, B, bend, C, ci, clip, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrowSign, baby, bed, bolt, bouquet, bust, carFront, cash, cloud, cross, cup, door, drop, glint, gradCap, heart, house, laptop, medal, megaphone, openBook, openHand, palm, phone, portrait, rainFall, reach, snowFall, star, suitcase, sun, thermo, thought, tick, train, tree, waves3 } from "../props";

export const PICS: Record<string, Pic> = {
  dream: {
    svg: () => g("bd", at(200, 372, bed(B[1], B[2]), 1.12)) + g("hd", `<g transform="translate(94 284) rotate(-78)">${bust({ cut: "short", hair: 0, top: G[1] })}</g>`) + g("bl", p("M132 330C150 282 330 288 362 312V344H132z", B[0])) + g("th", at(142, 238, thought("", C[0], 1), 1.5)) + g("fl", `<g transform="translate(234 118) rotate(78)">${at(0, 74, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [168, 4], c: [172, 2], l: [4, -6], n: [-10, -8] }), 0.46)}</g>`) + g("cd", at(186, 156, cloud(50, "#FFFAF2")) + at(300, 92, cloud(42, "#FFFAF2"))),
    play: (s) => (A(s, ".bd", SHOW, 300, 60), A(s, ".hd", SHOW, 300, 60), A(s, ".bl", SHOW, 300, 60), A(s, ".bl", [N, SC(1, 1.08), N, SC(1, 1.08), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1700, 300, 0, IO), A(s, ".th", POP, 520, 450), A(s, ".fl", [T(-90, 26, { opacity: 0 }), T(-10, -14, { opacity: 1 }), T(6, 6), N], 1100, 900), A(s, ".cd", [T(40, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 1000), 2050),
  },
  pleasure: {
    svg: () => g("a", at(186, 372, portrait({ hair: 1, cut: "long", mouth: "smile", eyes: "shut", brows: "up", shirt: G[1] }), 1.0)) + g("bk", at(200, 384, `<g transform="scale(1.3 1)">${openBook(R[0], 3)}</g>`)) + g("cp", at(338, 372, cup(B[0], B[1]), 0.76)) + g("sm", ln("M322 290C312 276 334 262 322 246M346 290C336 276 358 262 346 246", S[1], 7)) + g("ht", at(312, 92, heart(24)) + at(352, 140, heart(15)) + at(64, 110, heart(17))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".bk", FROM(0, 50), 420, 250), A(s, ".cp", FROM(40, 0), 400, 500), A(s, ".sm", [T(0, 24, { opacity: 0 }), T(0, -4, { opacity: 1 }), N], 800, 800), A(s, ".a", [N, RO(-2), RO(2), RO(-2), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1100, 800, 0, IO), A(s, ".ht", POP, 420, 1350), 1950),
  },
  joy: {
    svg: () => g("a", at(200, 372, portrait({ hair: 0, cut: "long", mouth: "laugh", eyes: "joy", brows: "up", shirt: R[0] }), 1.14)) + g("dr", at(146, 236, drop(9)) + at(256, 236, drop(9)) + at(136, 268, drop(7)) + at(268, 266, drop(7))) + g("ry", [[60, 90, -40], [34, 160, -66], [340, 90, 40], [366, 160, 66], [104, 44, -20], [296, 44, 20]].map((q) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">${rc(-5, -22, 10, 40, TN, 5)}</g>`).join("")),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".a", [N, T(0, -20), N, T(0, -14), N], 1100, 450), A(s, ".ry", [SC(0.7, 0.7, { opacity: 0 }), SC(1.08, 1.08, { opacity: 1 }), { transform: "none", opacity: 1 }], 520, 700), A(s, ".dr", [T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 1350), 1950),
  },
  happiness: {
    svg: () => g("fa", at(94, 226, bust({ cut: "short", hair: 1, top: B[1] }), 1.14) + at(214, 226, bust({ cut: "long", hair: 0, top: R[0] }), 1.14) + at(154, 262, bust({ cut: "short", hair: 0, top: G[1] }), 0.8)) + g("ht", at(154, 86, heart(36))) + g("mn", at(330, 330, cash(3, 104))) + g("pr", p("M154 334L170 372H138z", W[2]) + p("M20 312H288V330H20z", W[1])) + g("ne", cross(330, 316, 42, R[0], 13)) + g("sn", at(330, 84, sun(34))),
    play: (s) => (A(s, ".fa", FROM(0, 40), 460, 60), A(s, ".pr", SHOW, 300, 60), A(s, ".sn", POP, 440, 400), A(s, ".ht", POP, 460, 700), A(s, ".ht", [N, SC(1.14), N, SC(1.14), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 1160), A(s, ".mn", FROM(40, 0), 400, 900), A(s, ".ne", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 1350), 1980),
  },
  pride: {
    svg: () => g("a", at(110, 372, man({ k: "a", cut: "short", hair: 2, top: B[1], legs: B[2], a: [40, 96], c: [-10, 16], head: -4 }), 1.08)) + g("b", at(280, 372, man({ f: true, k: "b", cut: "long", hair: 0, top: K, top2: "#0003", dress: K, a: [-148, -10], c: [-14, 8], hold: `<g transform="rotate(20)">${rc(-26, -12, 52, 20, C[0], 5) + rc(-6, -13, 12, 22, R[0], 2)}</g>` }) + at(0, -296, gradCap(), 0.46), 0.98)) + g("ht", at(176, 92, heart(24))) + g("cf", [[214, 40, R[0]], [350, 60, B[0]], [366, 130, G[0]], [226, 100, P[0]]].map((q, i) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${i * 40})">${rc(-7, -4, 14, 9, q[2] as string, 1)}</g>`).join("")),
    play: (s) => (A(s, ".b", FROM(0, 40), 460, 60), A(s, ".a", SHOW, 340, 200), bend(s, ".ba", [-10, -148], 480, 500), A(s, ".cf", [T(0, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 760, 800), bend(s, ".aa", [-10, 40], 460, 850), bend(s, ".ab", [14, 96], 460, 850), A(s, ".ht", POP, 440, 1350), 1850),
  },
  shock: {
    svg: () => g("a", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "oh", eyes: "wide", brows: "up", shirt: B[1] }), 1.12)) + g("h1", `<g transform="translate(104 336) rotate(12)">${at(0, 0, openHand(B[2]), 0.5)}</g>`) + g("h2", `<g transform="translate(296 336) rotate(-12)">${at(0, 0, openHand(B[2]), 0.5, -0.5)}</g>`) + g("bt", at(48, 90, bolt(TN), 1.0) + at(352, 90, bolt(TN), 1.0, -1.0)),
    play: (s) => (A(s, ".a", SHOW, 280, 60), A(s, ".bt", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 460, 450), A(s, ".a", [N, T(0, -16), N], 320, 480), A(s, ".h1", FROM(-20, 70), 340, 650), A(s, ".h2", FROM(20, 70), 340, 650), ["a", "h1", "h2"].forEach((k) => A(s, "." + k, SHAKE(4), 520, 1050)), 1650),
  },
  doubt: {
    svg: () => g("a", at(168, 372, portrait({ hair: 1, cut: "short", mouth: "firm", eyes: "side", brows: "sad", shirt: G[1] }), 1.08)) + g("hd", p("M150 372L168 326C172 314 184 306 196 310L226 318C234 322 232 332 224 332L200 330L206 340L200 372z", SKIN[0]![0])) + g("q", tx(334, 122, "?", TN, 120)) + g("tf", rc(286, 170, 98, 46, G[1], 8) + tx(335, 203, "TRUE", "#FFFAF2", 28)) + g("ff", rc(286, 226, 98, 46, R[0], 8) + tx(335, 259, "FALSE", "#FFFAF2", 28)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".hd", FROM(0, 40), 380, 300), A(s, ".q", POP, 440, 550), A(s, ".tf", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], 1200, 750), A(s, ".ff", [{ opacity: 0 }, { opacity: 0.25 }, { opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }, { opacity: 1 }], 1200, 750), 2000),
  },
  regret: {
    svg: () => rc(0, 352, 400, 10, M[3]) + g("bs", clip("M150 60H400V360H150z", at(330, 352, train(G[1], G[2]), 0.8))) + g("sm", ln("M160 300H214M172 324H226", M[1], 8)) + g("a", at(76, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [118, 118], c: [-4, 8], head: 26, lean: 8 }), 1.0)) + g("bb", rc(150, 34, 196, 62, C[0], 16) + ci(140, 104, 9, C[0]) + ci(124, 118, 6, C[0]) + tx(248, 78, "If only...", K, 38)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), bend(s, ".aa", [-10, 118], 460, 1000), bend(s, ".ab", [14, 118], 460, 1000), A(s, ".ah", [RO(-26), N], 460, 950), A(s, ".bs", [T(-120, 0), N], 900, 100, 0, "ease-in"), A(s, ".sm", FROM(40, 0), 340, 850), A(s, ".bb", POP, 440, 1400), 1900),
  },
  appreciate: {
    svg: () => g("cd", `<g transform="translate(136 206) rotate(-7)">${rc(-104, -130, 208, 260, "#FFFAF2", 6) + `<rect x="-92" y="-118" width="184" height="236" rx="4" fill="none" stroke="${P[0]}" stroke-width="4"/>` + tx(0, -22, "THANK", R[0], 47) + tx(0, 26, "YOU", R[0], 47) + at(0, -84, heart(20, R[0])) + ln("M-54 64H54M-40 84H40", C[2], 6)}</g>`) + g("fl", at(312, 368, bouquet(), 0.9)) + g("ht", at(258, 74, heart(20)) + at(362, 86, heart(15))),
    play: (s) => (A(s, ".cd", FROM(-60, 20), 480, 60), A(s, ".fl", FROM(40, 60), 520, 550), A(s, ".fl", [N, RO(4), RO(-3), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 600, 1100), A(s, ".ht", POP, 400, 1200), 1750),
  },
  upset: {
    svg: () => g("a", at(148, 372, portrait({ hair: 0, cut: "long", mouth: "sad", eyes: "side", brows: "angry", shirt: P[1] }), 1.1) + p("M66 372C70 338 106 326 148 338C190 326 226 338 230 372z", P[0]) + ln("M84 356C120 344 170 362 210 348", P[1], 7)) + g("ph", at(326, 232, phone(tx(0, 6, "0", M[1], 62) + tx(0, 40, "calls", M[1], 20), 112, 200))) + g("sq", ln("M250 82C262 64 276 98 288 78S310 92 322 74", TN, 8)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".ph", FROM(40, 0), 420, 350), A(s, ".sq", WIPE("l"), 460, 850), A(s, ".a", [N, RO(-3), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 500, 900), A(s, ".sq", SHAKE(5), 520, 1320), 1850),
  },
  crazy: {
    svg: () => rc(0, 262, 400, 108, B[1]) + ln("M16 304H70M110 336H176M250 300H310M320 340H380M190 300H226", B[0], 6) + g("ic", p("M0 262V232L64 224L118 246L100 262z", S[0]) + p("M300 262L286 238L350 222L400 230V262z", S[0]) + p("M40 262L64 224L118 246L100 262zM340 262L350 222L400 230V262z", S[1]) + p("M226 296L240 278H292L304 296z", S[0])) + snowFall(14, 14, 372, 180, 11, 7) + g("a", `<g transform="translate(196 178) rotate(138)">${at(0, 74, man({ k: "a", cut: "short", hair: 1, top: SKIN[0]![0], top2: SKIN[0]![1], bare: true, legs: SKIN[0]![0], legs2: SKIN[0]![1], shoe: SKIN[0]![0], a: [172, 2], c: [176, 2], l: [6, -8], n: [-6, -10] }) + rc(-20, -172, 42, 38, R[0], 6), 0.62)}</g>`) + g("sp", at(330, 118, thermo(0.08, B[0], 150), 0.9)),
    play: (s) => (A(s, ".sn", [T(10, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 60), A(s, ".ic", SHOW, 300, 60), A(s, ".sp", SHOW, 340, 300), A(s, ".a", [T(-160, -60, { opacity: 0 }), T(-120, -70, { opacity: 1, offset: 0.2 }), T(-40, -50, { offset: 0.65 }), N], 1000, 700, 0, "ease-in"), 1850),
  },
  frighten: {
    svg: () => g("mg", `<g transform="rotate(-6 110 150)">${at(108, 214, megaphone(), 1.0)}</g>`) + g("w", waves3(222, 150)) + g("bb", at(300, 318, baby(B[0], B[1]), 1.24)) + g("tr", at(230, 330, drop(9)) + at(284, 336, drop(9))) + g("cr", tx(330, 244, "WAAH!", TN, 34)),
    play: (s) => (A(s, ".bb", SHOW, 340, 60), A(s, ".mg", FROM(-60, 0), 420, 350), A(s, ".w", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 700, 750), A(s, ".bb", SHAKE(8), 800, 900), A(s, ".tr", [T(6, -12, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1250), A(s, ".cr", POP, 380, 1300), 1850),
  },
  scare: {
    svg: () => g("dr", at(92, 372, door(B[1], B[2], B[3]), 1.14)) + g("a", at(150, 372, man({ k: "a", cut: "short", hair: 0, top: G[1], a: [104, 40], c: [96, 44], l: [22, -10], n: [-24, -16] }), 0.98)) + g("b", at(316, 372, man({ k: "b", cut: "long", hair: 0, top: R[0], dress: R[0], a: [-128, -30], c: [-120, -40], l: [24, -14], n: [-10, -20], lean: -14 }), 0.9, -0.9)) + g("ow", tx(236, 62, "BOO!", TN, 62)),
    play: (s) => (A(s, ".dr", SHOW, 280, 60), A(s, ".b", SHOW, 280, 60), A(s, ".a", [T(-70, 0, { opacity: 0 }), T(10, -10, { opacity: 1 }), N], 400, 600), A(s, ".ow", [SC(0.4, 0.4, { opacity: 0 }), SC(1.2, 1.2, { opacity: 1 }), { transform: "none", opacity: 1 }], 380, 850), A(s, ".b", [N, T(14, -34), T(18, 0), T(8, -8), N], 640, 850), bend(s, ".ba", [-10, -128], 300, 850), bend(s, ".bc", [10, -120], 300, 850), 1600),
  },
  scream: {
    svg: () => g("a", at(146, 372, portrait({ hair: 1, cut: "long", mouth: "oh", eyes: "shut", brows: "sad", shirt: B[1] }), 1.1) + el(146, 268, 22, 29, "#7E2F2C") + p("M132 250C140 244 152 244 160 250L158 256H134z", "#FFFAF2")) + g("s", ln("M226 262L274 250L262 236L322 220L308 204L384 180", R[0], 12)) + g("s", ln("M228 288L280 288L272 270L334 268L324 250L390 240", TN, 10)) + g("s", ln("M222 312L272 322L268 306L328 316L322 300L386 308", R[0], 12)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".s", WIPE("l"), 360, 450, 120), A(s, ".a", SHAKE(5), 900, 500), A(s, ".s", [N, T(10, 0), N, T(10, 0), N], 700, 1050), 1800),
  },
  bother: {
    svg: () => g("a", at(256, 230, bust({ cut: "short", hair: 1, top: B[1] }), 1.3)) + rc(150, 300, 240, 14, W[1], 4) + rc(168, 314, 13, 56, W[2]) + rc(358, 314, 13, 56, W[2]) + g("lp", at(288, 300, laptop("", S[0]), 0.62)) + g("b", at(80, 372, man({ k: "b", cut: "short", hair: 0, top: R[0], a: [72, 18], c: [-6, 14] }), 0.94)) + g("tp", ln("M166 188L156 172M182 180L184 160M196 188L212 176", TN, 7)) + g("uu", rc(24, 2, 160, 50, C[0], 12) + p("M92 50L88 72L112 50z", C[0]) + tx(104, 37, "Sorry...", K, 31)) + g("sq", ln("M296 98C306 84 316 110 326 96S342 106 352 92", TN, 7)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".lp", SHOW, 300, 60), walk(s, "b", -110, 700, 60, 3), bend(s, ".ba", [-10, 66], 380, 780), bend(s, ".uu", [14, 18], 380, 780), A(s, ".tp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 600, 1100), A(s, ".uu", POP, 420, 1200), A(s, ".sq", WIPE("l"), 380, 1450), 1880),
  },
  disturb: {
    svg: () => rc(70, 14, 260, 358, B[1], 4) + rc(104, 48, 192, 120, B[2], 5) + rc(104, 232, 192, 140, B[2], 5) + g("kn", ln("M296 196H246", M[1], 14) + ci(298, 196, 15, M[2])) + g("sg", `<path d="M236 252L250 196L264 252" fill="none" stroke="${C[2]}" stroke-width="5"/>` + rc(176, 250, 150, 112, R[0], 8) + tx(251, 284, "DO NOT", "#FFFAF2", 27) + tx(251, 318, "DISTURB", "#FFFAF2", 27) + ln("M200 338H302", "#FFFAF2", 5), [250, 200]) + g("hd", at(206, 122, reach(R[0], 0), 1, -1)) + g("xx", cross(268, 100, 24, R[0], 12)),
    play: (s) => (A(s, ".kn", SHOW, 280, 60), A(s, ".sg", DROP(60), 440, 200), A(s, ".sg", [RO(0), RO(9), RO(-7), RO(4), N], 900, 640, 0, IO), A(s, ".hd", FROM(-50, 0), 340, 850), A(s, ".hd", [N, T(-14, 0), N, T(-14, 0), N], 460, 1190), A(s, ".xx", POP, 340, 1550), 1700),
  },
  impress: {
    svg: () => g("a", at(110, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: K, legs: K, legs2: K, a: [-14, 6], c: [-40, 84] }) + p("M-11 -224L0 -160L11 -224z", "#FFFAF2") + p("M-4 -220H4L6 -178L0 -168L-6 -178z", R[0]), 1.08)) + g("gl", at(52, 100, glint(17)) + at(168, 78, glint(21)) + at(176, 190, glint(14))) + g("bs", at(302, 372, portrait({ hair: 2, cut: "short", mouth: "oh", eyes: "wide", brows: "up", shirt: B[1] }), 0.74)) + g("st", [250, 300, 350].map((x) => at(x, 92, star(21, TN))).join("")),
    play: (s) => (A(s, ".bs", SHOW, 320, 60), A(s, ".a", [T(-120, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 640, 200, 0, "ease-out"), A(s, ".gl", [SC(0, 0, { opacity: 0 }), SC(1.2, 1.2, { opacity: 1 }), SC(0.9), N], 700, 850), A(s, ".bs", [N, T(0, -14), N], 360, 950), A(s, ".st", POP, 360, 1150, 150), 1850),
  },
  confuse: {
    svg: () => rc(196, 100, 9, 268, M[1]) + g("s1", at(140, 64, arrowSign("l", B[1], 104))) + g("s2", at(262, 64, arrowSign("r", R[0], 104))) + g("cr", at(200, 372, carFront(B[1], B[2]), 1.0)) + g("q", tx(66, 210, "?", TN, 76)) + g("q", tx(338, 210, "?", TN, 76)),
    play: (s) => (A(s, ".s1", POP, 380, 60), A(s, ".s2", POP, 380, 250), A(s, ".cr", FROM(0, 60), 420, 350), A(s, ".cr", [N, T(-22, 0), T(22, 0), T(-12, 0), N], 1000, 800, 0, IO), A(s, ".q", POP, 380, 1000, 200), 1850),
  },
  silly: {
    svg: () => g("pp", `<g transform="translate(288 200) rotate(4)">${rc(-84, -112, 168, 224, C[0], 6) + rc(-62, -88, 90, 10, K, 4) + ln("M-62 22H62M-62 46H62M-62 70H30", C[2], 6)}</g>`) + g("yr", `<g transform="translate(288 200) rotate(4)">${tx(-4, -28, "1926", B[1], 50)}</g>`) + g("rg", `<g transform="translate(286 154) rotate(4)">${`<ellipse cx="0" cy="0" rx="78" ry="38" fill="none" stroke="${R[0]}" stroke-width="8"/>`}</g>`) + g("a", at(108, 372, portrait({ hair: 0, cut: "short", mouth: "firm", eyes: "shut", brows: "up", shirt: B[1] }), 0.92)) + g("hd", p("M10 372L46 236C50 210 70 176 92 166C108 160 142 160 150 170C156 180 144 186 128 186L138 194C142 204 128 208 116 206C120 216 106 222 96 220C88 230 80 240 76 254L62 372z", SKIN[0]![0]) + p("M6 372L26 300L74 308L66 372z", B[2])),
    play: (s) => (A(s, ".pp", SHOW, 300, 60), A(s, ".yr", WIPE("l"), 420, 300, 0, "linear"), A(s, ".a", SHOW, 300, 60), A(s, ".rg", [SC(1.6, 1.6, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 900), A(s, ".hd", [T(-60, 100, { opacity: 0 }), T(4, -4, { opacity: 1 }), N], 360, 1250), A(s, ".a", [N, T(8, 6), N], 260, 1450), 1800),
  },
  awful: {
    svg: () => g("a", at(158, 372, portrait({ hair: 0, cut: "short", mouth: "sad", eyes: "shut", brows: "angry", shirt: B[1] }), 1.08) + p("M140 270C146 262 170 262 176 270C180 296 172 312 158 312C144 312 136 296 140 270z", P[0]) + ln("M158 272V298", P[1], 4)) + g("cp", at(322, 366, cup(R[0], R[1]), 1.2)) + g("st", ln("M296 226C284 208 310 190 296 170M326 226C314 208 340 190 326 170M354 226C342 208 368 190 354 170", G[0], 8)) + g("xx", cross(322, 98, 27, R[0], 13)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".cp", [T(-120, -30, { opacity: 0 }), T(-120, -30, { opacity: 1 }), N], 800, 200, 0, IO), A(s, ".a", SHAKE(7), 760, 850), A(s, ".st", [T(0, 24, { opacity: 0 }), T(0, -4, { opacity: 1 }), N], 700, 900), A(s, ".xx", POP, 380, 1350), 1800),
  },
  terrible: {
    svg: () => rc(0, 352, 400, 14, G[2]) + g("cl", at(110, 100, cloud(170, M[2])) + at(286, 92, cloud(180, M[3]))) + g("bt", at(196, 180, bolt(TN), 1.5)) + g("tr", at(64, 354, `<g transform="rotate(-16)">${tree(200)}</g>`)) + g("hs", at(308, 354, `<g transform="rotate(13 60 0)">${house(C[0], B[1])}</g>`, 0.92)) + g("rf", `<g transform="translate(196 316) rotate(-24)">${p("M-56 0L0 -34L56 0z", R[0])}</g>` + ln("M150 346L180 340M206 348L236 344", W[2], 8)) + rainFall(20, 130, 360, 200, 4, B[0], 9),
    play: (s) => (A(s, ".cl", FROM(0, -40), 400, 60), A(s, ".rn", [T(20, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 300, 60), A(s, ".bt", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 700, 650), A(s, ".tr", [RO(16), RO(4), RO(12), RO(-4), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1200, 400), A(s, ".hs", [RO(-13), RO(-10), RO(3), N].map((k) => ({ ...k, transformOrigin: "80% 100%" })), 700, 1000), A(s, ".rf", FROM(60, -80), 460, 1250), 1850),
  },
  fantastic: {
    svg: () => g("su", at(78, 74, sun(38))) + rc(0, 236, 400, 70, B[0]) + ln("M20 262H70M120 282H180M230 258H290M320 284H376", "#FFFAF2", 5) + p("M0 298C80 282 320 288 400 304V370H0z", C[1]) + g("pm", at(352, 330, palm(230), 0.92)) + ["a", "b", "c"].map((k, i) => g(k + "g", at([108, 196, 282][i]!, [322, 312, 324][i]!, man({ f: true, k, cut: (["short", "long", "short"] as const)[i], hair: [1, 0, 0][i], skin: ([0, 1, 0] as const)[i], top: [R[0], P[0], G[1]][i], bare: true, legs: SKIN[0]![0], legs2: SKIN[0]![1], shoe: SKIN[0]![1], a: [-142, -14], c: [-142, -14], l: [24, -34], n: [24, -34] }) + rc(-26, -172, 52, 38, [B[1], R[0], B[2]][i]!, 5), 0.62))).join("") + g("sh", [[108, 340], [196, 334], [282, 342]].map((q) => el(q[0]!, q[1]!, 30, 6, C[2])).join("")),
    play: (s) => (A(s, ".su", POP, 420, 60), A(s, ".pm", RISE, 460, 150), A(s, ".sh", SHOW, 300, 300), ["a", "b", "c"].forEach((k, i) => (A(s, `.${k}g`, [T(0, 24, { opacity: 0 }), T(0, -34, { opacity: 1 }), T(0, 12), T(0, -30), N], 1300, 400 + i * 110))), 2050),
  },
  lovely: {
    svg: () => g("fl", at(200, 376, bouquet(), 1.28)) + g("ht", at(62, 108, heart(24)) + at(342, 96, heart(28)) + at(46, 214, heart(15)) + at(362, 200, heart(16))),
    play: (s) => (A(s, ".fl", FROM(0, 90), 560, 60), A(s, ".fl", [N, RO(-4), RO(4), RO(-2), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1100, 650, 0, IO), A(s, ".ht", POP, 460, 900), 1800),
  },
  wonderful: {
    svg: () => g("a", at(150, 372, man({ k: "a", cut: "short", hair: 1, top: B[1], legs: B[2], a: [70, 26], c: [84, 30], lean: 8 }), 0.96)) + g("b", at(252, 372, man({ k: "b", cut: "long", hair: 0, top: R[0], legs: K, legs2: "#2A313C", a: [62, 40], c: [88, 24], lean: 8 }), 0.93, -0.93)) + g("yr", rc(126, 10, 150, 50, G[1], 10) + tx(201, 47, "20 years", "#FFFAF2", 30)) + g("ry", [[70, 60, -50], [46, 120, -72], [330, 60, 50], [354, 120, 72]].map((q) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">${rc(-5, -20, 10, 38, TN, 5)}</g>`).join("")) + g("sc", at(48, 372, suitcase(W[0], W[1]), 0.8)),
    play: (s) => (A(s, ".sc", SHOW, 300, 60), A(s, ".a", [T(-120, 0, { opacity: 0 }), T(-110, 0, { opacity: 1, offset: 0.1 }), N], 900, 60, 0, IO), A(s, ".b", [T(120, 0, { opacity: 0 }), T(110, 0, { opacity: 1, offset: 0.1 }), N], 900, 60, 0, IO), A(s, ".yr", POP, 420, 1000), A(s, ".ry", [SC(0.7, 0.7, { opacity: 0 }), SC(1.08, 1.08, { opacity: 1 }), { transform: "none", opacity: 1 }], 480, 1250), 1800),
  },
  excellent: {
    svg: () => g("pp", `<g transform="translate(176 200) rotate(-4)">${rc(-118, -158, 236, 316, C[0], 6) + tx(-26, -112, "English", K, 38) + [0, 1, 2, 3].map((i) => rc(-92, -76 + i * 34, 138, 10, C[2], 4) + tick(78, -71 + i * 34, 10, G[1], 7)).join("")}</g>`) + g("gr", `<g transform="translate(168 312) rotate(-8)">${tx(0, 0, "A+", R[0], 92)}</g>`) + g("md", at(326, 196, medal(52, "1", R[0]), 1.0)),
    play: (s) => (A(s, ".pp", FROM(-40, 20), 440, 60), A(s, ".gr", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 700), A(s, ".md", DROP(90), 540, 1100), 1750),
  },
};
