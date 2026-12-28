/* Stage 11, part 1: things you do with your hands and feet */
import { A, at, B, bend, C, ci, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { armchair, arrow, ball, bird, bone, book, box, briefcase, burntTree, bus, bust, cage, car, clock, cloud, coat, cup, dog, door, drop, face, fire, house, knife, note1, note2, pine, portrait, reach, salt, sofa, teapot, toast, tree, truck, zebra } from "../props";

const old = (r: number, t: string, c: string, c2: string) => ci(0, 0, r, c2) + ci(0, 0, r * 0.84, c) + ci(0, 0, r * 0.66, "none", `stroke="${c2}" stroke-width="3" stroke-dasharray="3 5"`) + tx(0, r * 0.32, t, c2, r * 0.86);

export const PICS: Record<string, Pic> = {
  collect: {
    svg: () => g("al", rc(34, 92, 332, 274, R[1], 8) + rc(46, 104, 308, 250, C[0], 4) + rc(196, 92, 8, 274, R[2]) + [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => ci(86 + c * 74 + (c > 1 ? 6 : 0), 148 + r * 80, 30, C[2])).join("")).join("")) + [["1", W[0], W[2]], ["5", M[0], M[2]], ["2", W[1], W[3]], ["10", M[1], M[3]], ["½", C[1], W[2]], ["3", W[0], W[2]], ["20", M[0], M[2]], ["1", W[1], W[3]], ["50", M[1], M[3]], ["4", M[0], M[2]], ["6", W[0], W[2]]].map((q, i) => g("c", at(86 + (i % 4) * 74 + (i % 4 > 1 ? 6 : 0), 148 + Math.floor(i / 4) * 80, old(27, q[0]!, q[1]!, q[2]!)))).join("") + g("la", at(320, 50, old(34, "8", W[0], W[2]))),
    play: (s) => (A(s, ".al", SHOW, 320, 60), A(s, ".c", (i) => [T(((i % 4) - 1.500) * -20, -120, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 300, 100), A(s, ".la", DROP(60), 440, 1400), 1900),
  },
  pass: {
    svg: () => g("h1", at(176, 214, reach(B[1], 0), 1.16, -1.16)) + g("h2", at(238, 250, reach(R[0], 1), 1.16)) + g("st", at(206, 214, salt("S"), 0.72)) + g("ar", arrow(150, 70, 256, 70, TN, 14)),
    play: (s) => (A(s, ".h2", FROM(70, 0), 440, 60), A(s, ".h1", [T(-120, 0, { opacity: 0 }), T(-110, 0, { opacity: 1, offset: 0.2 }), N], 900, 300, 0, IO), A(s, ".st", [T(-120, 0, { opacity: 0 }), T(-110, 0, { opacity: 1, offset: 0.2 }), N], 900, 300, 0, IO), A(s, ".ar", FROM(-50, 0), 420, 1050), 1600),
  },
  lie: {
    svg: () => g("so", at(200, 356, sofa(G[1], G[2]), 1.34)) + g("pi", `<g transform="rotate(-6 66 262)">${rc(20, 236, 92, 44, C[0], 16)}</g>`) + g("a", `<g transform="translate(330 268) rotate(-90)">${man({ k: "a", cut: "short", hair: 1, top: R[0], a: [12, 4], c: [-4, 6], l: [6, -8], n: [0, -2], head: -8 })}</g>`) + g("z", tx(96, 170, "z", TN, 52) + tx(134, 126, "z", TN, 66)),
    play: (s) => (A(s, ".so", SHOW, 320, 60), A(s, ".pi", SHOW, 280, 200), A(s, ".a", [{ transform: "rotate(74deg)", opacity: 0 }, { transform: "rotate(70deg)", opacity: 1, offset: 0.25 }, { transform: "rotate(-2deg)", offset: 0.85 }, N].map((k) => ({ ...k, transformOrigin: "80% 80%" })), 1100, 300, 0, IO), A(s, ".z", [T(-14, 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 1450), 1950),
  },
  gather: {
    svg: () => g("hs", at(200, 214, house(), 0.98)) + [[52, 306, "short", 1, B[1]], [348, 306, "long", 0, R[0]], [126, 318, "long", 3, G[1]], [274, 318, "beard", 1, W[0]], [200, 324, "bun", 2, P[0]]].map((q) => g("p", at(q[0] as number, q[1] as number, bust({ cut: q[2] as "long", hair: q[3] as number, top: q[4] as string }), 0.96))).join(""),
    play: (s) => (A(s, ".hs", RISE, 420, 60), A(s, ".p", (i) => [T([-120, 120, -160, 160, 0][i]!, [0, 0, 20, 20, 80][i]!, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 400, 170, "ease-out"), A(s, ".p", [N, T(0, -8), N], 360, 1650, 40), 2150),
  },
  pack: {
    svg: () => g("li", p("M56 232L84 96H316L344 232z", R[1]) + p("M74 226L98 112H302L326 226z", P[0]) + ln("M120 122L108 216M280 122L292 216", R[1], 5)) + g("cl", rc(84, 214, 104, 44, B[0], 6) + rc(84, 226, 104, 5, B[1]) + rc(212, 206, 100, 52, C[0], 6) + rc(212, 224, 100, 5, C[2])) + g("jk", at(200, 206, coat(G[1], G[2]), 1.16)) + g("bs", p("M40 238H360V340C360 350 352 356 344 356H56C48 356 40 350 40 340z", R[0]) + p("M300 238H360V340C360 350 352 356 344 356H300z", R[1]) + rc(164, 248, 72, 18, M[1], 6) + rc(86, 238, 16, 118, R[2]) + rc(298, 238, 16, 118, R[2])),
    play: (s) => (A(s, ".bs", SHOW, 320, 60), A(s, ".li", RISE, 420, 150), A(s, ".cl", (i) => [T(i ? 40 : -40, -110, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 500), A(s, ".jk", [T(0, -120, { opacity: 0 }), T(0, -100, { opacity: 1, offset: 0.35 }), N], 800, 900, 0, IO), 1800),
  },
  load: {
    svg: () => rc(0, 340, 400, 8, M[3]) + g("tk", at(252, 340, truck(C[0], B[1]), 0.86) + rc(110, 214, 14, 112, K)) + g("bx", at(78, 254, box(W[0], W[1], 86, 70), 1)) + g("b2", at(160, 320, box(W[0], W[1], 58, 48), 1) + at(222, 320, box(W[0], W[1], 58, 48), 1) + at(190, 272, box(W[0], W[1], 58, 48), 1)) + g("a", at(32, 340, man({ k: "a", cut: "cap", top: G[1], a: [70, 40], c: [70, 40], l: [10, 0], n: [-14, -6], lean: 4 }), 0.68)),
    play: (s) => (A(s, ".tk", FROM(60, 0), 440, 60), A(s, ".b2", SHOW, 260, 500), A(s, ".a", [T(-60, 0, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 0), N], 1100, 300), A(s, ".bx", [T(-60, 30, { opacity: 0 }), T(0, 30, { opacity: 1 }), T(10, -4), N], 1100, 300), 1600),
  },
  lock: {
    svg: () => g("ld", rc(92, 172, 216, 178, B[1], 18) + p("M224 172H290a18 18 0 0 1 18 18V332a18 18 0 0 1 -18 18H224z", B[2])) + g("sh", `<path d="M136 176V112a64 64 0 0 1 128 0V176" fill="none" stroke="${M[1]}" stroke-width="26"/>`) + g("ky", ci(200, 252, 34, B[3]) + rc(192, 220, 16, 64, K, 5) + g("kh", rc(188, 216, 24, 40, C[2], 6) + `<circle cx="200" cy="306" r="26" fill="none" stroke="${C[1]}" stroke-width="13"/>` + rc(194, 254, 12, 30, C[2])), [200, 252]) + g("cl", ln("M320 118L346 100M330 150H362M312 88L326 60", TN, 10)),
    play: (s) => (A(s, ".sh", [T(0, -44), T(0, -44, { offset: 0.5 }), T(0, 4, { offset: 0.8 }), N], 800, 60), A(s, ".ld", POP, 380, 60), A(s, ".ky", SHOW, 300, 400), A(s, ".kh", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 800), A(s, ".ky", [RO(-80), N], 460, 1180, 0, IO), A(s, ".cl", POP, 340, 1500), 1900),
  },
  shut: {
    svg: () => g("f", at(160, 172, face({ hair: 0, cut: "long", mouth: "smile", eyes: "shut" }), 1.3)) + g("op", at(160, 172, face({ hair: 0, cut: "long", mouth: "smile", eyes: "open" }), 1.3)) + [["1", 338, 92], ["2", 356, 168], ["3", 338, 244]].map((q) => g("n", tx(q[1] as number, q[2] as number, q[0] as string, TN, 64))).join(""),
    play: (s) => (A(s, ".f", SHOW, 200, 60), A(s, ".op", [{ opacity: 1 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], 900, 60, 0, "linear"), A(s, ".n", POP, 340, 1100, 220), 1950),
  },
  knock: {
    svg: () => g("dw", at(270, 372, door(B[1], B[2]), 1.2)) + g("hd", at(188, 176, `<g transform="rotate(-8)">${rc(-150, -30, 78, 62, R[0], 6) + rc(-76, -22, 26, 46, SKIN[0]![1]) + rc(-62, -38, 74, 78, SKIN[0]![0], 20) + ln("M-8 -20H12M-8 -1H12M-8 18H12", SKIN[0]![1], 4) + p("M-50 -36C-30 -52 -8 -46 -4 -34C-4 -26 -20 -24 -38 -22z", SKIN[0]![1])}</g>`)) + g("l", ln("M176 92L160 66M204 86L206 56M232 96L250 72", TN, 10)),
    play: (s) => (A(s, ".dw", SHOW, 340, 60), A(s, ".hd", [T(-90, 0, { opacity: 0 }), T(-40, 0, { opacity: 1 }), T(4, 0), T(-26, 0), T(4, 0), T(-26, 0), N], 1400, 300, 0, IO), A(s, ".l", [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 1400, 300), 1800),
  },
  kick: {
    svg: () => p("M0 344H400V360H0z", G[1]) + g("a", at(134, 346, man({ k: "a", cut: "short", hair: 1, top: B[1], bare: true, legs: C[0], legs2: C[2], a: [-50, 30], c: [60, 40], l: [70, -8], n: [-14, -14], lean: -10, shoe: K }), 0.98)) + g("bl", at(346, 128, ball(36))) + g("ln", ln("M288 206L310 180M306 216L326 192M274 190L294 166", TN, 9)),
    play: (s) => (A(s, ".a", FROM(-60, 0), 420, 60), A(s, ".al", [RO(-40), RO(-60), RO(74), N], 900, 300, 0, IO), A(s, ".bl", [T(-108, 182, { opacity: 0 }), T(-108, 182, { opacity: 1, offset: 0.1 }), T(-108, 182, { offset: 0.45 }), { transform: "translate(0,0) rotate(200deg)", offset: 0.98 }, N], 1300, 300), A(s, ".ln", SHOW, 260, 1150), 1700),
  },
  dig: {
    svg: () => p("M0 272H236C250 330 344 330 356 272H400V372H0z", W[2]) + p("M236 272C250 330 344 330 356 272z", W[3]) + p("M0 260H238V276H0zM354 260H400V276H354z", G[1]) + g("pl", p("M32 262C44 218 92 206 120 232C138 236 150 250 154 262z", W[1]) + ci(84, 238, 6, W[3]) + ci(116, 248, 5, W[3])) + g("d", `<g transform="translate(236 276) rotate(16)">${dog()}</g>`) + g("e", [[116, 160, 9], [146, 116, 7], [90, 128, 8], [172, 168, 7], [66, 186, 6]].map((q) => g("x", ci(q[0]!, q[1]!, q[2]!, W[1]))).join("")) + g("bn", at(306, 344, bone(), 0.5)),
    play: (s) => (A(s, ".d", SHOW, 300, 60), A(s, ".d", [N, RO(4), RO(-2), RO(4), RO(-2), RO(3), N].map((k) => ({ ...k, transformOrigin: "50% 80%" })), 1500, 350), A(s, ".pl", [SC(0.3, 0.1), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1300, 450, 0, IO), A(s, ".x", (i) => [T(150 - i * 10, 120, { opacity: 0 }), T(60, -20, { opacity: 1, offset: 0.4 }), { transform: "none", opacity: 1 }], 700, 550, 170), A(s, ".bn", POP, 360, 1550), 2000),
  },
  pour: {
    svg: () => g("cp", at(276, 352, cup(C[0], C[2]), 1.34)) + g("tp", at(120, 196, teapot(B[1], B[2]), 1.12, 1.12, 24)) + g("st", ln("M264 164C274 180 272 210 272 238", W[2], 11)) + g("sm", ln("M320 210C308 192 332 178 320 158M346 216C334 198 358 184 346 164", S[1], 6)),
    play: (s) => (A(s, ".cp", POP, 380, 60), A(s, ".tp", [{ transform: "translate(-30px,-10px) rotate(-24deg)", opacity: 0 }, { transform: "translate(-10px,0) rotate(-24deg)", opacity: 1, offset: 0.3 }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 250, 0, IO), A(s, ".st", WIPE("t"), 340, 1050), A(s, ".sm", [T(0, 24, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 1400), 1950),
  },
  bend: {
    svg: () => g("a", at(150, 412, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [62, 0], c: [56, 4], l: [76, -88], n: [66, -82], lean: 16, head: -8 }), 1.0)) + g("bx", at(322, 372, box(W[0], W[1], 100, 84), 1)) + g("kn", arrow(66, 150, 66, 250, TN, 14)),
    play: (s) => (A(s, ".bx", SHOW, 300, 60), A(s, ".a", SHOW, 300, 60), bend(s, ".al", [0, 0, 76], 900, 400), bend(s, ".am", [0, 0, -88], 900, 400), bend(s, ".an", [0, 0, 66], 900, 400), bend(s, ".ao", [0, 0, -82], 900, 400), A(s, ".a", [T(0, -40), T(0, -40, { offset: 0.5 }), N], 900, 400, 0, IO), A(s, ".kn", WIPE("t"), 420, 1300), 1800),
  },
  burn: {
    svg: () => g("pn", rc(40, 262, 190, 18, K, 4) + p("M54 280H216L200 330H70z", M[3]) + rc(226, 262, 130, 15, W[2], 6)) + g("fr", at(136, 378, fire(1), 0.5)) + g("hd", at(156, 236, `<g transform="rotate(-24)">${reach(B[1], 0)}</g>`, 1.1)) + g("rd", ci(158, 240, 20, R[0], 'opacity=".85"') + ci(158, 240, 11, "#F0625A")) + g("l", ln("M104 210L82 190M128 188L120 158M166 180L176 150", TN, 10)),
    play: (s) => (A(s, ".pn", SHOW, 320, 60), A(s, ".fr", RISE, 420, 200), A(s, ".fr", [N, SC(1, 1.12), SC(1, 0.94), SC(1, 1.08), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1200, 650), A(s, ".hd", [T(120, -60, { opacity: 0 }), T(80, -40, { opacity: 1, offset: 0.25 }), T(0, 6, { offset: 0.6 }), T(26, -22, { offset: 0.75 }), N], 1100, 450), A(s, ".rd", POP, 320, 1300), A(s, ".l", POP, 340, 1350), 1800),
  },
  shake: {
    svg: () => g("bt", `<g transform="rotate(18 200 200)">${rc(156, 120, 88, 220, "#C58A5C", 14) + p("M206 120H230a14 14 0 0 1 14 14V326a14 14 0 0 1 -14 14H206z", W[2]) + rc(156, 182, 88, 86, C[0]) + tx(200, 236, "JUICE", R[1], 27) + rc(174, 74, 52, 48, W[2], 4) + rc(166, 56, 68, 32, R[0], 6)}</g>`) + g("hn", `<g transform="rotate(18 200 200)">${rc(142, 282, 116, 22, SKIN[0]![0], 11) + rc(142, 306, 116, 22, SKIN[0]![0], 11) + rc(146, 330, 108, 20, SKIN[0]![0], 10)}</g>`) + g("w1", ln("M92 74C64 110 60 154 74 194M56 92C34 126 32 158 42 186", TN, 10)) + g("w2", ln("M318 136C334 176 330 222 306 258M354 150C366 186 362 220 344 250", TN, 10)),
    play: (s) => (A(s, ".bt", SHOW, 260, 60), A(s, ".hn", SHOW, 260, 60), [".bt", ".hn"].forEach((q) => A(s, q, [N, { transform: "translate(-22px,16px) rotate(-22deg)" }, { transform: "translate(20px,-14px) rotate(10deg)" }, { transform: "translate(-20px,14px) rotate(-20deg)" }, { transform: "translate(18px,-12px) rotate(8deg)" }, { transform: "translate(-10px,8px) rotate(-10deg)" }, N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1500, 300)), A(s, ".w1", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1100, 500), A(s, ".w2", [{ opacity: 0 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1200, 550), 1900),
  },
  spread: {
    svg: () => g("ts", at(152, 238, toast(), 1.6)) + g("bu", p("M88 176C112 160 128 180 154 168S208 158 220 180C228 204 212 214 222 240S208 286 184 280S140 292 116 284S78 262 88 236S74 192 88 176z", "#F3DDBB")) + g("kn", `<g transform="translate(236 250) rotate(-58)">${at(0, 0, knife(190), 1.36)}</g>`) + g("bt", rc(276, 48, 100, 40, "#F3DDBB", 5) + rc(276, 48, 24, 40, "#E6C79C", 5) + rc(262, 86, 128, 11, M[1], 5)),
    play: (s) => (A(s, ".ts", POP, 380, 60), A(s, ".bt", SHOW, 300, 300), A(s, ".kn", [T(40, -110, { opacity: 0 }), T(-90, -60, { opacity: 1, offset: 0.25 }), T(20, -40, { offset: 0.45 }), T(-90, 10, { offset: 0.65 }), T(10, 20, { offset: 0.82 }), N], 1500, 400, 0, IO), A(s, ".bu", WIPE("t"), 950, 750, 0, "linear"), 2000),
  },
  rush: {
    svg: () => g("a", at(214, 366, man({ k: "a", cut: "short", hair: 1, top: B[2], legs: M[2], a: [60, 92], c: [-56, 60], l: [62, -50], n: [-42, -64], lean: 16 }), 0.98)) + g("bc", at(130, 268, briefcase(), 0.5, 0.5, 18)) + g("ck", at(330, 84, clock(48, 8, 58, R[0]))) + [[86, 96, -20], [44, 162, 14], [136, 56, 28]].map((q) => g("pp", at(q[0]!, q[1]!, rc(-19, -25, 38, 50, "#FFFAF2", 2) + ln("M-10 -12H10M-10 0H10M-10 12H4", C[2], 3), 1, 1, q[2]!))).join("") + g("ln", ln("M20 232H74M10 276H58M26 320H70", TN, 9)),
    play: (s) => (A(s, ".a", FROM(-200, 0), 620, 60), A(s, ".bc", FROM(-200, 0), 620, 60), A(s, ".al", [N, RO(-70), N, RO(-70), N], 1200, 60, 0, IO), A(s, ".an", [N, RO(70), N, RO(70), N], 1200, 60, 0, IO), A(s, ".ln", FROM(-60, 0), 340, 450), A(s, ".pp", (i) => [T(80, 90 - i * 10, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 550, 160), A(s, ".ck", POP, 380, 500), A(s, ".ck", SHAKE(4), 440, 1100), 1750),
  },
  hurry: {
    svg: () => rc(0, 346, 400, 12, M[3]) + g("bs", at(278, 346, bus(B[1], B[2]), 0.72)) + g("sm", ci(136, 330, 11, M[1]) + ci(118, 318, 8, M[1]) + ci(108, 332, 6, M[1])) + g("a", at(62, 348, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [100, 20], c: [-50, 70], l: [58, -46], n: [-40, -60], lean: 14 }), 0.72)) + g("ex", tx(120, 116, "!", TN, 92)) + g("ar", arrow(230, 164, 330, 164, M[1], 11)),
    play: (s) => (A(s, ".bs", [T(-60, 0, { opacity: 0 }), T(-60, 0, { opacity: 1, offset: 0.15 }), T(-60, 0, { offset: 0.45 }), N], 1500, 60, 0, IO), A(s, ".sm", POP, 340, 900), A(s, ".a", [T(-120, 0, { opacity: 0 }), T(-90, 0, { opacity: 1, offset: 0.2 }), N], 1100, 400, 0, "linear"), A(s, ".al", [N, RO(-60), N, RO(-60), N], 1300, 400, 0, IO), A(s, ".an", [N, RO(60), N, RO(60), N], 1300, 400, 0, IO), A(s, ".ar", FROM(-40, 0), 400, 1000), A(s, ".ex", POP, 360, 1200), 1850),
  },
  escape: {
    svg: () => g("wn", rc(28, 60, 196, 232, C[0], 5) + rc(42, 74, 168, 204, S[0]) + at(120, 278, tree(140), 0.5) + at(172, 278, tree(120), 0.5) + rc(16, 290, 220, 16, C[2], 3)) + g("sh", p("M224 60L286 28V328L224 292z", C[1]) + p("M234 76L276 54V302L234 278z", S[1])) + g("cg", at(326, 372, cage(), 0.62)) + g("bd", at(108, 142, bird(R[0], R[1]), 0.56, -0.56)) + g("wy", dr("M312 300C290 220 220 210 168 176", TN, 6)),
    play: (s) => (A(s, ".wn", SHOW, 320, 60), A(s, ".cg", SHOW, 320, 60), A(s, ".sh", [SC(0.1, 1), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 460, 350, 0, IO), A(s, ".wy .dr", DRAW, 800, 900, 0, IO), A(s, ".bd", [{ transform: "translate(212px,172px) scale(1)", opacity: 1 }, { transform: "translate(200px,150px)", offset: 0.15 }, { transform: "translate(90px,70px)", offset: 0.6 }, N], 1100, 750, 0, IO), 1950),
  },
  relax: {
    svg: () => g("ch", at(130, 366, armchair(R[0], R[1]), 1.5)) + g("st", rc(240, 290, 92, 34, R[0], 10) + rc(250, 322, 9, 44, W[3]) + rc(314, 322, 9, 44, W[3])) + g("a", at(142, 420, man({ k: "a", cut: "long", hair: 0, top: B[1], a: [52, 62], c: [44, 60], l: [96, 0], n: [92, 0], lean: -14, head: 8 }), 0.98)) + g("bk", at(222, 234, `<g transform="rotate(-14)">${book(G[1], G[2], 50, 66)}</g>`)) + g("nt", at(318, 96, note2(TN), 0.8) + at(262, 66, note1(TN), 0.7)),
    play: (s) => (A(s, ".ch", SHOW, 320, 60), A(s, ".st", SHOW, 320, 60), A(s, ".a", [T(0, -40, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 560, 350), A(s, ".bk", SHOW, 320, 850), A(s, ".nt", [T(0, 30, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 1150), 1750),
  },
  handle: {
    svg: () => g("a", at(98, 316, portrait({ hair: 1, cut: "short", mouth: "cry", eyes: "wide", brows: "angry", shirt: R[0] }), 0.76)) + g("an", ln("M34 128L14 110M54 98L42 72M100 84V54M146 98L160 74", TN, 10)) + g("b", at(304, 316, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "open", shirt: B[1] }), 0.76)) + g("bb", rc(214, 16, 172, 58, G[1], 12) + p("M290 72L302 94L316 72z", G[1]) + tx(300, 56, "I can help", "#FFFAF2", 30)) + g("ct", rc(12, 312, 376, 20, W[1], 5) + rc(26, 332, 348, 40, W[2])),
    play: (s) => (A(s, ".ct", SHOW, 300, 60), A(s, ".b", SHOW, 340, 60), A(s, ".a", FROM(-60, 0), 420, 350), A(s, ".a", SHAKE(4), 460, 850), A(s, ".an", POP, 340, 850), A(s, ".bb", POP, 440, 1300), 1800),
  },
  pretend: {
    svg: () => g("bd", rc(30, 180, 16, 192, W[3], 4) + rc(44, 226, 190, 70, "#FFFAF2", 26)) + g("a", `<g transform="translate(140 214) rotate(-12)">${at(0, 0, face({ hair: 0, cut: "short", mouth: "smile", eyes: "shut" }), 0.86)}</g>` + g("ey", `<g transform="translate(140 214) rotate(-12)">${el(29, -6, 15, 12, SKIN[0]![0]) + el(29, -4, 14, 9, "#FFFAF2") + ci(33, -4, 7, B[2]) + ci(33, -4, 3.500, K)}</g>`)) + g("bl", p("M44 290H372V352H44z", B[1]) + p("M44 290C120 262 300 270 372 290V306H44z", B[0]) + rc(368, 262, 16, 110, W[3], 4) + rc(36, 350, 340, 12, W[2])) + g("mm", at(330, 188, bust({ cut: "long", hair: 1, top: R[0] }), 0.96)) + g("z", tx(196, 92, "z z", TN, 58)),
    play: (s) => (A(s, ".bd", SHOW, 280, 60), A(s, ".a", SHOW, 300, 60), A(s, ".bl", SHOW, 280, 60), A(s, ".z", POP, 380, 500), A(s, ".mm", FROM(60, 0), 460, 700), A(s, ".ey", [{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1, offset: 0.45 }, { opacity: 1, offset: 0.65 }, { opacity: 0, offset: 0.7 }, { opacity: 0, offset: 0.85 }, { opacity: 1 }], 1700, 200, 0, "linear"), 2000),
  },
  destroy: {
    svg: () => p("M0 344H400V360H0z", M[3]) + g("gr", [[60, 190], [150, 230], [250, 210], [340, 240]].map((q, i) => at(q[0]!, 346, i % 2 ? pine() : tree(q[1]! - 40), i % 2 ? 1.1 : 1)).join("")) + g("bk", at(60, 346, burntTree(), 0.96) + at(150, 346, burntTree(), 1.1, -1.1) + at(250, 346, burntTree(), 1.0) + at(340, 346, burntTree(), 1.14, -1.14)) + [[104, 0.72], [204, 0.94], [300, 0.76]].map((q) => g("fr", at(q[0]!, 350, fire(1), q[1]!))).join("") + g("sm", at(130, 70, cloud(150, M[2]), 1) + at(274, 52, cloud(170, M[3]), 1)),
    play: (s) => (A(s, ".gr", [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], 1500, 60, 0, "linear"), A(s, ".bk", [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }], 1500, 60, 0, "linear"), A(s, ".fr", (i) => [SC(0.2, 0.1, { opacity: 0 }), SC(1.5, 1.8, { opacity: 1, offset: 0.4 }), SC(1.2, 1.4, { offset: 0.7 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1500, 250, 130, IO), A(s, ".sm", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 900), 1950),
  },
  cross: {
    svg: () => p("M0 232H400V352H0z", M[3]) + g("zb", zebra(128, 238, 5, 18, 108, 31)) + g("c1", at(346, 336, car(R[0], R[1]), 0.56, -0.56)) + g("a", at(196, 322, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [-24, 30], c: [26, 20], l: [26, -6], n: [-22, -18] }), 0.86)) + g("lt", rc(52, 84, 10, 150, M[2], 3) + rc(30, 20, 54, 96, K, 9) + ci(57, 46, 17, "#4B2A2C") + ci(57, 90, 17, G[0])) + g("ar", arrow(250, 60, 330, 60, TN, 12)),
    play: (s) => (A(s, ".zb", WIPE("l"), 420, 60), A(s, ".c1", [T(120, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 60), A(s, ".lt", SHOW, 280, 60), walk(s, "a", -190, 1300, 400, 5), A(s, ".ar", FROM(-40, 0), 400, 1300), 1850),
  },
  drag: {
    svg: () => rc(0, 346, 400, 8, M[3]) + g("bx", at(86, 346, box(W[0], W[1], 142, 118), 1)) + g("rp", ln("M156 256L262 166", C[2], 8)) + g("a", at(312, 348, man({ k: "a", cut: "short", hair: 1, top: G[1], a: [-34, -14], c: [-40, -10], l: [44, -20], n: [-26, -30], lean: 26, head: -14 }), 0.98)) + g("tr", ln("M4 372H52M74 372H112", M[2], 6)) + g("sw", at(262, 74, drop(10)) + at(238, 104, drop(8))),
    play: (s) => (["bx", "rp", "a"].forEach((k) => A(s, "." + k, [T(-90, 0, { opacity: 0 }), T(-86, 0, { opacity: 1, offset: 0.12 }), T(-56, 0, { offset: 0.35 }), T(-54, 0, { offset: 0.5 }), T(-24, 0, { offset: 0.72 }), T(-20, 0, { offset: 0.82 }), N], 1600, 60)), A(s, ".al", [N, RO(10), N, RO(10), N], 1600, 60, 0, IO), A(s, ".tr", WIPE("l"), 1200, 300, 0, "linear"), A(s, ".sw", [T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 1300), 1800),
  },
};
