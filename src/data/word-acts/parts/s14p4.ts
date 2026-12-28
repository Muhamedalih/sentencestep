/* Stage 14, part 4: places and getting around */
import { A, at, B, bend, C, ci, clip, DROP, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, S, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, balloon, bed, bench, box, briefcase, bus, bust, cake, camera, car, castle, clock, cloud, compass, crane, crate, cross, cutHouse, doubleBus, flag, floorLamp, flower, heart, house, iraq, land, laptop, lock, mountain, outboard, palm, parasol, pin, plane, plant, pupil, rails, rainFall, ship, snowFall, sofa, SPAIN, stamp, star5, store, suitcase, sun, tick, ticket, tower, train, tree, truck, wifi } from "../props";

export const PICS: Record<string, Pic> = {
  vehicle: {
    svg: () => g("b1", at(176, 210, bus(R[0], R[1]), 1.16)) + g("b2", at(100, 366, car(B[1], B[2]), 0.82)) + g("b3", at(300, 366, truck(C[0], G[1]), 0.72)) + g("ln", ln("M352 150H388M358 180H396M350 208H384", TN, 9)),
    play: (s) => (A(s, ".b1", FROM(-220, 0), 620, 60, 0, "cubic-bezier(.2,.7,.3,1)"), A(s, ".b2", FROM(-160, 0), 520, 550, 0, "cubic-bezier(.2,.7,.3,1)"), A(s, ".b3", FROM(160, 0), 520, 800, 0, "cubic-bezier(.2,.7,.3,1)"), A(s, ".ln", FROM(30, 0), 340, 1250), 1650),
  },
  transport: {
    svg: () => g("tr", at(176, 176, train(R[0], R[1]), 1.0)) + g("r1", at(200, 176, rails(400))) + g("bu", at(150, 364, bus(B[1], B[2]), 0.92)) + g("st", rc(306, 222, 9, 146, M[2]) + rc(282, 208, 58, 50, B[1], 7) + tx(311, 243, "BUS", "#FFFAF2", 22)) + g("tk", at(338, 34, ticket("$1", G[1], G[2], "#FFFAF2", 56), 0.52)),
    play: (s) => (A(s, ".r1", SHOW, 280, 60), A(s, ".st", SHOW, 280, 60), A(s, ".tr", FROM(-260, 0), 760, 200, 0, "cubic-bezier(.2,.7,.3,1)"), A(s, ".bu", FROM(-240, 0), 760, 550, 0, "cubic-bezier(.2,.7,.3,1)"), A(s, ".tk", POP, 420, 1300), 1750),
  },
  motor: {
    svg: () => g("bt", p("M118 170H400V286H164C142 286 126 270 122 246z", "#FFFAF2") + p("M118 170H400V196H120z", B[1]) + rc(126, 156, 274, 18, B[2], 5) + rc(250, 110, 84, 14, W[1], 4) + ln("M268 124V156M316 124V156", W[2], 7)) + g("wt", p("M0 262C40 246 70 276 110 262S180 248 220 262S290 276 330 262S380 252 400 260V372H0z", B[0]) + ln("M40 310H100M160 334H230M290 306H360", S[0], 6)) + g("mt", at(94, 190, outboard(R[0], R[1]), 1.14)) + g("fo", ci(28, 288, 12, "#FFFAF2") + ci(10, 272, 8, "#FFFAF2") + ci(40, 306, 8, "#FFFAF2") + ci(8, 304, 11, "#FFFAF2")) + g("ln", ln("M58 62L48 40M94 54V28M132 62L142 40", TN, 9)),
    play: (s) => (A(s, ".bt", SHOW, 320, 60), A(s, ".mt", DROP(90), 480, 250), A(s, ".sw", [SC(1, 1), SC(1, 0.2), SC(1, 1), SC(1, 0.2), SC(1, 1), SC(1, 0.2), N], 1100, 750, 0, "linear"), A(s, ".mt", [N, T(1, -2), T(-1, 1), T(1, -2), N], 1000, 750), A(s, ".fo", [T(34, -8, { opacity: 0 }), T(-6, 2, { opacity: 1 }), N], 760, 900), A(s, ".ln", SHOW, 280, 1100), 1900),
  },
  port: {
    svg: () => g("cr", at(312, 292, crane(R[0], R[1]), 0.86, -0.86)) + g("sh", at(150, 330, ship(), 0.8)) + rc(262, 288, 138, 84, M[1]) + rc(262, 288, 138, 12, M[2]) + g("bx", at(338, 288, crate(B[1], B[2]), 0.86) + at(346, 248, crate(G[1], G[2]), 0.86)) + g("wt", p("M0 322C24 312 44 330 68 322S112 312 136 322S180 330 204 322S246 314 262 320V372H0z", B[0]) + ln("M30 350H80M130 354H190", S[0], 5)),
    play: (s) => (A(s, ".cr", SHOW, 320, 60), A(s, ".bx", SHOW, 320, 60), A(s, ".sh", [T(-260, 0, { opacity: 0 }), T(-230, 0, { opacity: 1 }), N], 1100, 200, 0, "cubic-bezier(.2,.6,.3,1)"), A(s, ".wt", [N, T(0, 3), N, T(0, 3), N], 1600, 100), A(s, ".hk", [N, T(0, 24), N], 700, 1150, 0, IO), 1900),
  },
  coast: {
    svg: () => clip("M14 30H386a8 8 0 0 1 8 8V350a8 8 0 0 1 -8 8H14a8 8 0 0 1 -8 -8V38a8 8 0 0 1 8 -8z", rc(0, 0, 400, 372, G[0]) + p("M150 30C120 90 210 140 170 200S230 300 190 360H0V30z", C[1]) + g("w", p("M112 30C82 90 172 140 132 200S192 300 152 360H0V30z", "#FFFAF2")) + g("w2", p("M92 30C62 90 152 140 112 200S172 300 132 360H0V30z", B[0])) + p("M40 30C20 90 90 140 56 200S110 300 76 360H0V30z", B[1]) + `<path d="M262 20C232 90 322 140 282 200S342 300 302 370" fill="none" stroke="${M[2]}" stroke-width="44"/>` + `<path d="M262 20C232 90 322 140 282 200S342 300 302 370" fill="none" stroke="${C[0]}" stroke-width="5" stroke-dasharray="18 16"/>` + at(360, 110, tree(70), 1) + at(368, 250, tree(80), 1)) + g("cr", `<g transform="translate(298 232) rotate(14)">${rc(-15, -28, 30, 56, R[0], 9) + rc(-11, -14, 22, 12, S[0], 3) + rc(-11, 12, 22, 9, S[0], 3)}</g>`),
    play: (s) => (A(s, ".w", [T(-16, 0), T(14, 0), T(-8, 0), T(8, 0), N], 1900, 60, 0, IO), A(s, ".w2", [T(-12, 0), T(12, 0), T(-8, 0), T(8, 0), N], 1900, 60, 0, IO), A(s, ".cr", [{ transform: "translate(-6px,140px) rotate(-20deg)", opacity: 0 }, { transform: "translate(10px,90px) rotate(0deg)", opacity: 1 }, { transform: "translate(14px,40px) rotate(8deg)" }, N], 1500, 200, 0, IO), 1980),
  },
  neighborhood: {
    svg: () => g("h1", at(80, 230, house(R[0], R[1]), 0.72)) + g("h2", at(204, 230, house(B[1], B[2], R[0]), 0.72)) + g("h3", at(326, 230, house(G[1], G[2], W[1]), 0.72)) + rc(6, 230, 388, 142, G[0], 0) + rc(6, 238, 388, 26, C[1]) + g("t", at(142, 236, tree(90), 0.8) + at(266, 236, tree(90), 0.8)) + g("p", at(74, 366, man({ f: true, k: "a", cut: "short", hair: 1, top: B[1], a: [-14, 8], c: [-136, -14] }), 0.46) + at(170, 366, man({ f: true, k: "b", cut: "long", hair: 0, top: R[0], a: [-136, -14], c: [-14, 8] }), 0.46) + at(262, 366, man({ f: true, k: "e", cut: "short", hair: 2, top: C[2], a: [-14, 8], c: [-136, -14] }), 0.46) + at(346, 366, man({ f: true, k: "x", cut: "bun", hair: 1, skin: 1, top: P[1], a: [-136, -14], c: [-14, 8] }), 0.46)),
    play: (s) => (["h1", "h2", "h3"].forEach((k, i) => A(s, "." + k, RISE, 420, 60 + i * 150)), A(s, ".t", RISE, 380, 550), A(s, ".p", FROM(0, 30), 420, 800), ["ac", "ba", "ec", "xa"].forEach((k) => bend(s, "." + k, [-14, -136], 420, 1150)), 1700),
  },
  district: {
    svg: () => g("mp", p("M30 262L200 176L370 262L200 356z", G[0]) + ln("M116 219L286 312M286 219L116 312", "#FFFAF2", 9)) + g("t", at(200, 214, tower(54, 196, B[1], S[0], 2, 32))) + g("t", at(136, 264, tower(56, 174, M[2], C[0], 2, 32))) + g("t", at(264, 264, tower(56, 214, R[0], S[0], 2, 32))) + g("t", at(200, 312, tower(60, 150, B[2], S[0], 2, 32))) + g("bd", `<path d="M30 262L200 176L370 262L200 356z" fill="none" stroke="${TN}" stroke-width="8" stroke-dasharray="16 13"/>`) + g("bc", at(56, 110, briefcase(), 0.56)),
    play: (s) => (A(s, ".mp", SHOW, 340, 60), A(s, ".t", RISE, 460, 300, 180), A(s, ".bd", WIPE("l"), 640, 950, 0, "linear"), A(s, ".bc", POP, 420, 1400), 1850),
  },
  zone: {
    svg: () => rc(0, 290, 400, 82, M[2]) + ln("M10 306H390", R[0], 9) + ln("M10 322H390", R[0], 6) + rc(0, 280, 400, 12, C[1]) + g("sg", rc(84, 146, 11, 136, M[1]) + ci(90, 90, 66, B[1]) + ci(90, 90, 66, "none", `stroke="${R[0]}" stroke-width="14"`) + tx(90, 120, "P", "#FFFAF2", 82) + ln("M44 44L136 136", R[0], 14)) + g("cr", at(266, 356, car(C[0], C[2]), 0.98)) + g("xx", cross(268, 190, 36, R[0], 18)),
    play: (s) => (A(s, ".sg", DROP(80), 480, 60), A(s, ".cr", [T(220, 0, { opacity: 0 }), T(180, 0, { opacity: 1 }), N], 720, 450, 0, "cubic-bezier(.2,.6,.3,1)"), A(s, ".xx", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1200), A(s, ".sg", [N, SC(1.06), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 380, 1250), 1700),
  },
  hall: {
    svg: () => p("M10 20H390L330 100H70z", C[2]) + p("M10 20L70 100V230L10 372z", C[1]) + p("M390 20L330 100V230L390 372z", C[1]) + rc(70, 100, 260, 130, C[0]) + p("M70 230H330L390 372H10z", W[1]) + g("sg", rc(110, 116, 128, 60, B[1], 6) + tx(174, 162, "EXAM", "#FFFAF2", 37)) + g("ck", at(286, 146, clock(30, 9, 0, R[0]))) + g("r1", [118, 172, 228, 282].map((x, i) => at(x, 254, pupil([B[1], R[0], G[1], C[2]][i], HAIR[[0, 1, 0, 2][i]!]!), 0.36)).join("")) + g("r2", [92, 164, 236, 308].map((x, i) => at(x, 302, pupil([G[1], P[1], B[1], R[0]][i], HAIR[[1, 0, 2, 0][i]!]!), 0.48)).join("")) + g("r3", [60, 152, 246, 340].map((x, i) => at(x, 368, pupil([R[0], C[2], M[1], B[1]][i], HAIR[[0, 2, 1, 1][i]!]!), 0.62)).join("")),
    play: (s) => (A(s, ".sg", FROM(0, -20), 360, 150), A(s, ".ck", POP, 360, 350), A(s, ".r1", SHOW, 340, 550), A(s, ".r2", SHOW, 340, 800), A(s, ".r3", SHOW, 340, 1050), 1450),
  },
  castle: {
    svg: () => g("hi", p("M0 372C60 280 130 236 200 236S340 280 400 372z", G[1]) + p("M240 240C310 256 360 310 400 372H270C290 320 280 270 240 240z", G[2]) + `<path d="M120 372C190 340 250 330 210 290C196 274 200 262 200 252" fill="none" stroke="${C[2]}" stroke-width="16" stroke-linecap="round"/>`) + g("cs", at(200, 252, castle(), 0.84)) + g("fl", at(200, 60, flag(R[0], 60), 1)) + g("cl", at(62, 92, cloud(84, "#FFFAF2")) + at(346, 130, cloud(64, "#FFFAF2"))),
    play: (s) => (A(s, ".hi", RISE, 440, 60), A(s, ".cs", RISE, 620, 400), A(s, ".fl", RISE, 360, 950), A(s, ".cl", FROM(-40, 0), 900, 600, 100), 1700),
  },
  resort: {
    svg: () => g("ht", at(118, 250, tower(170, 200, C[0], B[1], 4, 38)) + rc(58, 22, 120, 36, R[0], 5) + tx(118, 50, "RESORT", "#FFFAF2", 24)) + p("M0 250H400V372H0z", C[2]) + p("M262 250C290 270 250 300 290 330S300 360 310 372H400V250z", B[0]) + g("po", rc(26, 300, 150, 50, S[0], 25) + rc(34, 308, 134, 36, B[0], 18) + ln("M60 326H90M110 332H142", S[0], 5)) + g("pm", at(236, 292, palm(200), 0.94)) + g("ps", at(214, 366, parasol(R[0]), 0.62)) + g("su", at(342, 78, sun(36))),
    play: (s) => (A(s, ".ht", RISE, 520, 60), A(s, ".su", POP, 420, 350), A(s, ".pm", RISE, 460, 600), A(s, ".po", SHOW, 380, 800), A(s, ".ps", POP, 420, 1100), 1600),
  },
  access: {
    svg: () => g("lp", at(200, 366, laptop(at(0, 34, wifi(38, B[1])), S[0]), 1.36)) + g("ky", rc(20, 60, 158, 84, C[0], 8) + tx(99, 92, "PASSWORD", M[2], 21) + [40, 62, 84, 106, 128, 150].map((x) => ci(x + 4, 118, 7, K)).join("")) + g("lk", at(332, 134, lock(G[1], G[2], true), 0.86)) + g("ok", tick(252, 100, 24, G[0], 13)),
    play: (s) => (A(s, ".lp", SHOW, 340, 60), A(s, ".ky", FROM(-40, 0), 420, 300), A(s, ".lk", POP, 400, 700), A(s, ".wi", [{ opacity: 0 }, { opacity: 1 }], 260, 900, 220), A(s, ".ok", POP, 380, 1500), 1900),
  },
  entrance: {
    svg: () => g("bl", rc(40, 40, 320, 326, C[0], 3) + rc(24, 26, 352, 26, C[2], 3) + rc(62, 150, 40, 60, S[0], 2) + rc(298, 150, 40, 60, S[0], 2) + rc(62, 250, 40, 60, S[0], 2) + rc(298, 250, 40, 60, S[0], 2)) + g("sg", rc(100, 66, 200, 50, B[1], 5) + tx(200, 103, "ENTRANCE", "#FFFAF2", 31)) + rc(122, 136, 156, 230, "#23262E", 3) + p("M122 366H278L300 372H100z", R[1]) + g("d1", rc(128, 142, 71, 224, B[2], 2) + rc(140, 158, 46, 90, S[0], 2) + ci(188, 270, 6, C[0]), [128, 250]) + g("d2", rc(201, 142, 71, 224, B[2], 2) + rc(214, 158, 46, 90, S[0], 2) + ci(212, 270, 6, C[0]), [272, 250]) + g("ar", arrow(200, 350, 200, 262, TN, 18)),
    play: (s) => (A(s, ".bl", SHOW, 320, 60), A(s, ".sg", FROM(0, -20), 380, 250), A(s, ".d1", [SC(1, 1), SC(0.28, 1)], 620, 650, 0, IO), A(s, ".d2", [SC(1, 1), SC(0.28, 1)], 620, 650, 0, IO), A(s, ".ar", [T(0, 40, { opacity: 0 }), T(0, -8, { opacity: 1 }), N], 520, 1150), 1750),
  },
  entry: {
    svg: () => g("dr", rc(74, 8, 252, 364, M[3], 4) + rc(88, 22, 224, 350, W[1], 3) + rc(110, 44, 180, 300, W[0], 3) + ci(294, 214, 11, C[0])) + g("sg", ci(200, 136, 70, R[0]) + rc(150, 120, 100, 32, "#FFFAF2", 5)) + g("tx", rc(116, 236, 168, 58, "#FFFAF2", 5) + tx(200, 276, "NO ENTRY", R[0], 26)),
    play: (s) => (A(s, ".dr", SHOW, 340, 60), A(s, ".sg", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 450), A(s, ".tx", FROM(0, 24), 400, 850), A(s, ".sg", SHAKE(4), 380, 1200), 1650),
  },
  location: {
    svg: () => g("cf", at(94, 330, store("CAFE", R[0], "", 250, 230, 46), 0.7)) + rc(186, 150, 60, 222, M[2]) + ln("M216 160V366", C[0], 5, 'stroke-dasharray="22 18"') + g("pk", rc(248, 150, 152, 222, G[0], 0) + at(292, 238, tree(110), 0.9) + at(362, 266, tree(120), 0.9) + at(322, 356, bench(), 0.56) + at(276, 340, flower(60, R[0]), 0.8) + at(382, 350, flower(60, P[0]), 0.8)) + g("pn", at(94, 162, pin(1), 1.15)) + g("st", at(300, 60, star5(0, 0), 1.2)),
    play: (s) => (A(s, ".pk", SHOW, 380, 60), A(s, ".cf", SHOW, 380, 250), A(s, ".pn", DROP(140), 560, 700), A(s, ".st", POP, 440, 1250), 1720),
  },
  site: {
    svg: () => g("cr", at(300, 330, crane(R[0], R[1], rc(-26, 12, 52, 14, W[1], 2)), 0.92, -0.92)) + p("M0 318H400V372H0z", W[1]) + p("M0 318H400V332H0z", W[2]) + g("bl", [0, 1].map((r) => rc(60, 250 - r * 58, 160, 11, M[1]) + [66, 134, 204].map((x) => rc(x, 261 - r * 58, 10, 57, M[2])).join("")).join("")) + g("sg", rc(16, 296, 8, 70, W[3]) + rc(118, 296, 8, 70, W[3]) + rc(6, 262, 130, 60, "#FFFAF2", 4) + tx(71, 288, "HOTEL", R[0], 27) + tx(71, 312, "2028", M[2], 21)) + g("cn", [180, 250, 370].map((x) => at(x, 364, p("M-16 0L-4 -40H4L16 0z", "#E08A5B") + rc(-10, -22, 20, 8, "#FFFAF2") + rc(-20, -5, 40, 6, "#C96F43", 2))).join("")),
    play: (s) => (A(s, ".cr", RISE, 560, 60), A(s, ".bl", RISE, 620, 500), A(s, ".hk", [N, T(0, 30), T(0, 30), N], 1200, 700, 0, IO), A(s, ".sg", FROM(-40, 0), 420, 900), A(s, ".cn", DROP(30), 380, 1200), 1950),
  },
  shelter: {
    svg: () => g("cl", at(110, 60, cloud(120, M[1])) + at(290, 54, cloud(130, M[1]))) + rainFall(14, 92, 372, 260, 5, B[0], 9) + g("tr", rc(186, 176, 34, 196, W[3], 4) + ci(200, 150, 82, G[1]) + ci(116, 176, 54, G[1]) + ci(286, 176, 54, G[1]) + p("M232 76C292 96 300 150 336 168C344 200 316 230 286 230H232C262 180 262 120 232 76z", G[2]) + rc(110, 176, 180, 54, G[1], 20)) + g("a", at(138, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: R[0], a: [-20, 70], c: [-20, 70] }), 0.46) + at(266, 372, man({ f: true, k: "b", cut: "long", hair: 0, top: B[1], a: [-20, 70], c: [-20, 70] }), 0.46)),
    play: (s) => (A(s, ".cl", FROM(-30, 0), 460, 60), A(s, ".tr", SHOW, 320, 60), A(s, ".rn", [T(0, -40, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 26, { opacity: 0.4 }), T(0, -10, { opacity: 1 }), N], 1500, 350, 60, "linear"), A(s, ".a", [T(-90, 0, { opacity: 0 }), T(-70, 0, { opacity: 1 }), N], 720, 800, 0, "ease-out"), 2050),
  },
  inner: {
    svg: () => g("hs", at(200, 368, cutHouse(at(-54, 0, bed(B[1], B[2]), 0.3) + at(64, 0, floorLamp(R[0]), 0.28), at(-50, 0, sofa(G[1], G[2]), 0.42) + at(70, 0, plant(), 0.4), M[1], M[1], R[0]), 1.18)) + g("w", rc(64, 137, 272, 104, "#FFFAF2") + rc(64, 255, 272, 104, "#FFFAF2") + `<g transform="translate(200 368) scale(1.18)">${at(-54, -108, bed(B[1], B[2]), 0.3) + at(64, -108, floorLamp(R[0]), 0.28) + at(-50, -8, sofa(G[1], G[2]), 0.42) + at(70, -8, plant(), 0.4)}</g>`) + g("a1", arrow(24, 190, 86, 190, TN, 13)) + g("a2", arrow(376, 306, 314, 306, TN, 13)),
    play: (s) => (A(s, ".hs", SHOW, 340, 60), A(s, ".w", WIPE("l"), 760, 500, 0, "linear"), A(s, ".a1", FROM(-30, 0), 380, 1200), A(s, ".a2", FROM(30, 0), 380, 1200), 1650),
  },
  upper: {
    svg: () => g("bs", at(192, 366, doubleBus(M[1], M[2], M[1]), 1.16)) + g("up", `<g transform="translate(192 366) scale(1.16)">${rc(-140, -228, 276, 104, R[0], 14) + [-124, -74, -24, 26, 76].map((x) => rc(x, -208, 42, 46, S[0], 4)).join("") + clip("M-124 -208H118V-162H-124z", at(-54, -158, bust({ cut: "long", hair: 0, top: B[1] }), 0.4) + at(-4, -158, bust({ cut: "short", hair: 1, top: G[1] }), 0.4))}</g>`) + g("ar", arrow(200, 14, 200, 76, TN, 15)),
    play: (s) => (A(s, ".bs", FROM(-240, 0), 700, 60, 0, "cubic-bezier(.2,.7,.3,1)"), A(s, ".up", SHOW, 420, 850), A(s, ".ar", [T(0, -40, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 520, 1200), 1750),
  },
  northern: {
    svg: () => g("mp", at(182, 214, iraq(310, M[1]))) + g("no", clip("M20 20H350V150H20z", at(182, 214, iraq(310, S[0])))) + g("mt", at(196, 142, mountain(96, 64), 1)) + g("cp", at(344, 306, compass(48))) + snowFall(116, 40, 140, 96, 9, 8) + g("ar", arrow(344, 230, 344, 168, TN, 14)),
    play: (s) => (A(s, ".mp", SHOW, 360, 60), A(s, ".cp", POP, 420, 300), A(s, ".ar", FROM(0, 40), 420, 650), A(s, ".no", SHOW, 420, 850), A(s, ".mt", RISE, 380, 1050), A(s, ".sn", [T(4, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 640, 1150), 1880),
  },
  southern: {
    svg: () => g("mp", `<g transform="translate(26 36)">${land(SPAIN, 320, M[1])}</g>`) + g("so", clip("M0 196H400V372H0z", `<g transform="translate(26 36)">${land(SPAIN, 320, G[0])}</g>`)) + g("t", [130, 206].map((x) => at(x, 296, tree(120, G[1], G[2]) + [[-20, -96], [14, -104], [-4, -76], [24, -78], [-28, -72]].map((q) => ci(q[0]!, q[1]!, 8, "#E08A5B")).join(""), 0.72)).join("")) + g("cp", at(344, 296, compass(46))) + g("ar", arrow(344, 172, 344, 234, TN, 14)),
    play: (s) => (A(s, ".mp", SHOW, 360, 60), A(s, ".cp", POP, 420, 300), A(s, ".ar", FROM(0, -40), 420, 650), A(s, ".so", SHOW, 420, 850), A(s, ".t", RISE, 440, 1150), 1680),
  },
  tourism: {
    svg: () => p("M0 250H400V372H0z", B[0]) + ln("M20 282H70M330 276H380M30 350H90M300 352H370", S[0], 5) + g("is", p("M44 334C80 272 320 272 356 334C300 352 100 352 44 334z", C[2])) + g("pm", at(294, 300, palm(210), 0.9)) + g("pl", at(104, 70, plane(), 0.86)) + g("a", at(134, 326, man({ f: true, k: "a", cut: "cap", hair: 1, top: R[0], bare: true, legs: C[0], legs2: C[1], a: [-34, 128], c: [-34, 128] }) + at(0, -206, camera(), 0.24), 0.62) + at(212, 326, man({ f: true, k: "b", cut: "long", hair: 0, top: P[0], bare: true, dress: P[0], a: [-14, 8], c: [-134, -14] }), 0.62)) + g("sc", at(82, 328, suitcase(B[1], B[2]), 0.5)),
    play: (s) => (A(s, ".is", SHOW, 320, 60), A(s, ".pm", RISE, 440, 150), A(s, ".pl", [T(-150, -30, { opacity: 0 }), T(-120, -24, { opacity: 1 }), N], 860, 300, 0, "ease-out"), A(s, ".a", FROM(0, 30), 440, 950), A(s, ".sc", FROM(-30, 0), 400, 1150), bend(s, ".bc", [-14, -134], 420, 1300), 1800),
  },
  invitation: {
    svg: () => g("cd", rc(84, 40, 232, 236, "#FFFAF2", 6) + rc(98, 54, 204, 208, "none", 4, `stroke="${P[0]}" stroke-width="5"`) + tx(200, 100, "YOU ARE", K, 27) + tx(200, 134, "INVITED!", R[0], 34) + at(200, 232, cake(), 0.44)) + g("ev", p("M44 214L200 318L356 214V366H44z", C[1]) + p("M44 214L170 298L44 366zM356 214L230 298L356 366z", C[0]) + p("M44 366L200 272L356 366z", C[2])) + g("ht", at(200, 330, heart(22, R[0]))) + g("bl", at(40, 122, balloon(R[0], R[1]), 0.62) + at(362, 122, balloon(B[1], B[2]), 0.62)),
    play: (s) => (A(s, ".ev", SHOW, 320, 60), A(s, ".cd", [T(0, 170, { opacity: 0 }), T(0, 150, { opacity: 1 }), T(0, -8), N], 860, 350, 0, IO), A(s, ".ht", POP, 380, 1050), A(s, ".bl", FROM(0, 80), 560, 1100), 1720),
  },
  registration: {
    svg: () => g("ls", rc(22, 40, 210, 324, W[2], 8) + rc(34, 58, 186, 296, "#FFFAF2", 3) + rc(92, 28, 70, 30, M[1], 6) + tx(127, 96, "COURSE LIST", B[1], 23)) + ["Sara", "Omar", "Ali", "Mona"].map((n, i) => g("n", rc(46, 118 + i * 56, 28, 28, G[1], 5) + tick(60, 132 + i * 56, 9, "#FFFAF2", 6) + `<text x="88" y="${143 + i * 56}" font-family="var(--font-inter),Inter,sans-serif" font-weight="800" font-size="29" fill="${K}">${n}</text>`)).join("") + g("fr", rc(252, 90, 138, 142, C[0], 8) + rc(252, 90, 138, 44, R[0], 8) + rc(252, 120, 138, 14, R[0]) + tx(321, 124, "FRIDAY", "#FFFAF2", 30) + at(321, 222, lock(W[0], W[1]), 0.62)) + g("tx", at(320, 290, stamp("CLOSES", R[0], 27, 132))),
    play: (s) => (A(s, ".ls", SHOW, 340, 60), A(s, ".n", FROM(-24, 0), 320, 300, 200), A(s, ".fr", POP, 420, 1100), A(s, ".tx", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 1480), 1880),
  },
  storage: {
    svg: () => g("rm", rc(24, 20, 352, 352, M[3], 4) + rc(38, 34, 324, 338, "#5C6A86", 2)) + g("sh", [120, 220, 320].map((y) => rc(52, y, 296, 12, W[1], 2)).join("") + rc(52, 60, 10, 312, W[2]) + rc(338, 60, 10, 312, W[2])) + [[108, 120, W[0], W[1], 70, 50], [196, 120, B[1], B[2], 66, 42], [286, 120, W[0], W[1], 72, 54], [112, 220, R[0], R[1], 76, 52], [206, 220, W[0], W[1], 82, 58], [294, 220, G[1], G[2], 64, 44], [116, 320, W[0], W[1], 86, 60], [286, 320, W[0], W[1], 86, 60]].map((q) => g("b", at(q[0] as number, q[1] as number, box(q[2] as string, q[3] as string, q[4] as number, q[5] as number)))).join("") + g("bk", at(202, 320, suitcase(P[0], P[1]), 0.5)),
    play: (s) => (A(s, ".rm", SHOW, 300, 60), A(s, ".sh", SHOW, 320, 200), A(s, ".b", [T(0, -30, { opacity: 0 }), { transform: "none", opacity: 1 }], 340, 450, 130), A(s, ".bk", POP, 380, 1500), 1900),
  },
};
