/* Stage 3, part 2: the town and getting around */
import { A, at, B, bend, C, ci, DROP, el, FROM, G, g, IO, K, ln, M, man, N, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, type Pic } from "../kit";
import { apple, arrow, bench, bird, bread, bus, bush, car, clock, coin, crossing, cup, fire, fork, globe, hill, house, knife, lampPost, milk, monitor, palm, parasol, pin, plane, rails, star, store, suitcase, tower, train, tree, truck, words } from "../props";

const wheelIn = (s: Element, q: string, dx: number, ms: number, w = 0) => A(s, q, [T(dx, 0), T(-Math.sign(dx) * 6, 0, { offset: 0.85 }), N], ms, w, 0, "cubic-bezier(.2,.6,.3,1)");
const roadUp = () => p("M150 372L192 178H208L250 372z", M[3]) + ln("M200 366V330M200 306V278M200 260V238M200 224V206", C[0], 6);

export const PICS: Record<string, Pic> = {
  city: {
    svg: () => [[44, 76, 190, B[0], B[1], 2], [360, 72, 214, B[0], B[1], 2], [110, 84, 270, B[1], B[2], 3], [294, 84, 246, R[1], R[2], 3], [202, 104, 334, B[2], B[3], 3]].map((q) => g("tw", at(q[0] as number, 372, tower(q[1] as number, q[2] as number, q[3] as string, q[4] as string, q[5] as number)))).join("") + g("an", ln("M202 38V8", M[1], 6)) + [[150, 60, 74], [252, 66, 60]].map((q) => g("tw", at(q[0]!, 372, tower(q[1]!, q[2]!, C[1], C[2], 2)))).join(""),
    play: (s) => (A(s, ".tw", RISE, 480, 80, 200), A(s, ".an", RISE, 260, 1500), 1950),
  },
  town: {
    svg: () => g("hs", at(78, 372, house(R[0], R[1], B[1]), 0.62)) + g("hs", at(322, 372, house(B[1], B[2], R[1]), 0.62)) + g("ch", at(200, 372, rc(-34, -176, 68, 176, C[0]) + rc(8, -176, 26, 176, C[1]) + p("M-44 -176L0 -240L44 -176z", R[0]) + p("M0 -240L44 -176H10z", R[1]) + at(0, -140, clock(20, 10, 10, W[2])) + p("M-14 0V-44A14 14 0 0 1 14 -44V0z", B[3]))) + g("tr", at(140, 372, tree(110))) + g("tr", at(262, 372, tree(96))) + g("tr", at(384, 372, tree(84))) + g("tr", at(18, 372, tree(84))),
    play: (s) => (A(s, ".ch", RISE, 500, 80), A(s, ".hs", RISE, 460, 450, 220), A(s, ".tr", RISE, 380, 950, 130), 1900),
  },
  street: {
    svg: () => [[62, R[0], R[1], B[1]], [200, B[1], B[2], R[1]], [338, G[1], G[2], W[2]]].map((q) => g("hs", at(q[0] as number, 300, house(q[1] as string, q[2] as string, q[3] as string), 0.62))).join("") + rc(0, 300, 400, 12, C[2]) + rc(0, 312, 400, 60, M[3]) + ln("M14 342H386", C[0], 5, 'stroke-dasharray="24 22"') + g("lp", at(131, 306, lampPost(140), 0.9) + at(269, 306, lampPost(140), 0.9)) + g("cr", at(290, 366, car(R[0], R[1]), 0.5)),
    play: (s) => (A(s, ".hs", RISE, 460, 80, 200), A(s, ".lp", RISE, 380, 800), wheelIn(s, ".cr", -330, 1200, 850), 2150),
  },
  road: {
    svg: () => g("h1", at(110, 190, hill(240, 130, G[0], G[1], false))) + g("h1", at(296, 190, hill(230, 104, G[0], G[1], false))) + p("M0 188H400V372H0z", G[1]) + g("rd", p("M66 372C150 320 330 300 262 252C222 226 160 226 188 188H204C196 218 262 214 322 246C404 296 300 330 262 372z", M[3]) + ln("M168 366C216 326 336 302 290 256C262 232 192 224 196 194", C[0], 5, 'stroke-dasharray="17 15"')),
    play: (s) => (A(s, ".h1", RISE, 480, 60, 160), A(s, ".rd", [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)" }], 1200, 600, 0, IO), 2000),
  },
  place: {
    svg: () => g("mp", p("M22 236L142 196L262 236L378 196V332L262 372L142 332L22 372z", C[0]) + p("M142 196L262 236V372L142 332z", C[1]) + p("M22 300L142 262L262 300L378 262V288L262 328L142 288L22 326z", B[0]) + at(82, 268, tree(56)) + at(328, 262, tree(50)) + ln("M160 356L236 246", C[2], 6, 'stroke-dasharray="12 11"')) + g("pn", at(208, 290, pin(1.7))),
    play: (s) => (A(s, ".mp", [SC(0.2, 1, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 80), A(s, ".pn", DROP(170), 640, 750), A(s, ".pn", [N, SC(1.06, 0.92), N], 320, 1400), 1900),
  },
  shop: {
    svg: () => g("st", at(200, 372, store("SHOP", R[0], at(-34, 0, milk(), 0.5) + at(4, 0, bread(), 0.36) + at(40, 0, apple(15))), 1.36)),
    play: (s) => (A(s, ".st", RISE, 560, 80), A(s, ".st", [N, SC(1.02, 0.98), N], 300, 660), 1200),
  },
  market: {
    svg: () => rc(38, 128, 11, 244, W[3], 3) + rc(351, 128, 11, 244, W[3], 3) + g("aw", [0, 1, 2, 3, 4, 5, 6].map((i) => p(`M${20 + i * 51.4} 130L${44 + i * 44.6} 48H${88.6 + i * 44.6}L${71.4 + i * 51.4} 130A25.700 22 0 0 1 ${20 + i * 51.4} 130z`, i % 2 ? "var(--pw,#FFFAF2)" : G[1])).join("")) + [0, 1, 2].map((i) => g("cr", p(`M${32 + i * 116} 268H${136 + i * 116}L${130 + i * 116} 336H${38 + i * 116}z`, W[1]) + rc(30 + i * 116, 284, 108, 7, W[2]) + rc(33 + i * 116, 308, 102, 7, W[2]))).join("") + [0, 1, 2].map((i) => g("ft", [[52, 262], [84, 260], [116, 262], [68, 240], [100, 240], [84, 220]].map((q) => ci(q[0]! + i * 116, q[1]!, 17, i === 1 ? "#D98055" : [R[0], "", G[0]][i]!) + ln(`M${q[0]! + i * 116} ${q[1]! - 15}l4 -7`, W[3], 3)).join(""))).join("") + rc(26, 336, 348, 10, W[3], 3) + rc(44, 346, 12, 26, W[3]) + rc(344, 346, 12, 26, W[3]),
    play: (s) => (A(s, ".aw", FROM(0, -40), 460, 60), A(s, ".cr", RISE, 380, 400, 160), A(s, ".ft", DROP(90), 520, 800, 220), 1950),
  },
  restaurant: {
    svg: () => g("st", at(150, 372, store("RESTAURANT", R[0], at(-22, -24, fork(56)) + at(18, -24, knife(56)), 260, 230, 25), 1.1)) + g("tb", at(338, 372, rc(-46, -74, 92, 9, C[0], 4) + rc(-4, -66, 8, 60, M[2]) + rc(-26, -8, 52, 8, M[2], 4) + p("M-24 -74V-92H-8V-74z", "var(--pw,#FFFAF2)") + ln("M20 -76V-92", M[1], 4) + p("M10 -110H30C30 -98 26 -92 20 -92S10 -98 10 -110z", R[0]))) + g("pr", at(338, 366, parasol(R[0]), 0.98)),
    play: (s) => (A(s, ".st", RISE, 520, 80), A(s, ".tb", FROM(40, 0), 420, 650), A(s, ".pr", RISE, 420, 1000), 1700),
  },
  hotel: {
    svg: () => g("tw", at(176, 372, tower(190, 306, C[0], C[1], 4, 44) + rc(-40, -46, 80, 46, B[3], 3) + rc(-54, -58, 108, 14, R[0], 4) + rc(-2, -46, 4, 46, C[2]))) + g("sg", rc(84, 26, 184, 48, R[0], 8) + tx(176, 62, "HOTEL", "#FFFAF2", 36)) + [140, 176, 212].map((x) => g("st", at(x, 94, star(12, TN)))).join("") + g("pm", at(320, 372, palm(270))) + g("cs", at(52, 372, suitcase(B[1], B[2]), 0.66)),
    play: (s) => (A(s, ".tw", RISE, 560, 60), A(s, ".sg", DROP(50), 440, 600), A(s, ".st", POP, 300, 950, 130), A(s, ".pm", RISE, 480, 900), A(s, ".cs", FROM(-50, 0), 420, 1350), 1950),
  },
  hospital: {
    svg: () => g("bd", rc(46, 118, 250, 254, C[0], 5) + rc(226, 118, 70, 254, C[1], 5) + [0, 1, 2].map((r) => [66, 116, 194, 246].map((x) => rc(x, 200 + r * 54, 32, 36, B[0], 3)).join("")).join("") + rc(136, 306, 64, 66, B[1], 3) + rc(166, 306, 4, 66, C[0])) + g("cr", rc(122, 46, 98, 98, R[0], 12) + rc(161, 62, 20, 66, "#FFFAF2", 3) + rc(138, 85, 66, 20, "#FFFAF2", 3)) + g("am", at(312, 372, `<g transform="scale(-1 1)">${truck("var(--pw,#FFFAF2)", C[2])}</g>` + rc(24, -112, 44, 14, R[0], 2) + rc(39, -127, 14, 44, R[0], 2) + rc(-60, -110, 18, 12, B[0], 4), 0.62)),
    play: (s) => (A(s, ".bd", RISE, 520, 60), A(s, ".cr", POP, 440, 550), A(s, ".am", [T(150, 0, { opacity: 0 }), T(120, 0, { opacity: 1, offset: 0.15 }), T(-6, 0, { opacity: 1, offset: 0.85 }), { transform: "none", opacity: 1 }], 900, 950, 0, "ease-out"), 2000),
  },
  office: {
    svg: () => g("wn", rc(222, 50, 148, 130, B[3], 5) + rc(230, 58, 132, 114, S[0], 3) + at(262, 172, tower(34, 82, B[0], B[1], 2, 20)) + at(306, 172, tower(38, 104, B[1], B[2], 2, 20)) + at(344, 172, tower(30, 64, B[0], B[1], 2, 20)) + rc(293, 58, 6, 114, B[3])) + rc(60, 266, 320, 14, W[1], 5) + rc(78, 280, 12, 92, W[2]) + rc(286, 280, 78, 92, W[2], 3) + rc(296, 292, 58, 30, W[1], 3) + rc(296, 332, 58, 30, W[1], 3) + ci(325, 307, 4, C[0]) + ci(325, 347, 4, C[0]) + g("mo", at(196, 266, monitor(words(4, 130, "#FFFAF2"), B[1]), 0.72)) + g("ch", at(140, 372, p("M-52 -170C-54 -184 14 -184 12 -170L8 -84H-46z", R[0]) + rc(-52, -86, 78, 16, R[1], 7) + rc(-16, -72, 8, 48, M[2]) + ln("M-46 -8L-12 -26L22 -8", M[2], 8) + ci(-46, -5, 6, M[3]) + ci(22, -5, 6, M[3]), 0.9)) + g("lp", at(328, 266, ln("M0 -4V-44L-28 -62", M[2], 6) + p("M-16 -74L-48 -60L-28 -38z", R[0]) + rc(-18, -7, 36, 7, M[2], 3))),
    play: (s) => (A(s, ".wn", SHOW, 380, 60), A(s, ".mo", DROP(60), 440, 400), A(s, ".lp", DROP(60), 440, 650), A(s, ".ch", FROM(-70, 0), 460, 950), 1650),
  },
  bank: {
    svg: () => g("bd", rc(56, 178, 288, 164, C[1]) + p("M34 150L200 52L366 150z", C[0]) + p("M200 52L366 150H200z", C[1]) + rc(34, 148, 332, 32, C[2], 3) + tx(200, 173, "BANK", K, 27)) + [78, 142, 236, 300].map((x) => g("co", rc(x, 184, 24, 152, "var(--pw,#FFFAF2)") + rc(x + 14, 184, 10, 152, C[1]) + rc(x - 5, 180, 34, 9, C[2], 2) + rc(x - 5, 330, 34, 9, C[2], 2))).join("") + rc(176, 236, 48, 106, B[3], 3) + rc(44, 338, 312, 17, C[0]) + rc(28, 355, 344, 17, C[2]) + g("cn", at(200, 112, coin(25))),
    play: (s) => (A(s, ".bd", RISE, 520, 60), A(s, ".co", RISE, 380, 500, 130), A(s, ".cn", [T(0, -110, { opacity: 0 }), { transform: "translate(0,0) scale(-1,1)", opacity: 1, offset: 0.5 }, { transform: "none", opacity: 1 }], 720, 1100), 1950),
  },
  park: {
    svg: () => g("tr", at(76, 372, tree(280))) + g("tr", at(344, 372, tree(240, G[0], G[1]))) + g("lp", at(276, 372, lampPost(210))) + g("bn", at(176, 372, bench(), 1.1)) + g("bh", at(300, 372, bush(66)) + at(28, 372, bush(56))) + g("bd", at(196, 126, bird(), 0.56)),
    play: (s) => (A(s, ".tr", RISE, 520, 60, 200), A(s, ".lp", RISE, 400, 600), A(s, ".bn", FROM(0, 40), 440, 800), A(s, ".bh", RISE, 340, 1050), A(s, ".bd", [T(-190, -30, { opacity: 0 }), T(-60, 20, { opacity: 1 }), N], 1000, 1000), A(s, ".wg", [N, SC(1, 0.2), N, SC(1, 0.2), N], 900, 1000), 2050),
  },
  station: {
    svg: () => rc(22, 78, 356, 20, R[1], 5) + p("M40 78L70 48H330L360 78z", R[0]) + rc(58, 98, 11, 238, M[2]) + rc(331, 98, 11, 238, M[2]) + g("sg", rc(120, 112, 160, 40, B[1], 6) + tx(200, 142, "STATION", "#FFFAF2", 29)) + g("tr", at(212, 338, train(), 1.02)) + rc(0, 336, 400, 36, C[2], 2) + rc(0, 336, 400, 9, C[0]) + g("ck", rc(94, 98, 4, 24, M[2]) + at(96, 142, clock(23, 9, 0))),
    play: (s) => (A(s, ".sg", FROM(0, -20), 380, 60), A(s, ".ck", FROM(0, -20), 380, 200), A(s, ".tr", [T(-420, 0), T(8, 0, { offset: 0.85 }), N], 1500, 350, 0, "cubic-bezier(.2,.6,.3,1)"), 2050),
  },
  airport: {
    svg: () => rc(20, 296, 250, 76, C[0], 6) + p("M12 296C60 250 220 250 278 296z", B[1]) + [0, 1, 2, 3, 4].map((i) => rc(36 + i * 46, 312, 34, 34, S[0], 3)).join("") + g("tw", rc(312, 214, 34, 158, C[1]) + p("M288 176H370L356 216H302z", B[3]) + p("M296 182H362L354 208H304z", S[0]) + rc(284, 164, 90, 13, R[0], 5) + ln("M329 164V134", M[1], 5) + ci(329, 132, 6, TN)) + g("pl", at(158, 128, `<g transform="rotate(-16)">${plane()}</g>`, 1.05)),
    play: (s) => (A(s, ".tw", RISE, 480, 60), A(s, ".pl", [T(-150, 200, { opacity: 0 }), T(-120, 168, { opacity: 1, offset: 0.18 }), N], 1500, 400, 0, "cubic-bezier(.3,.1,.3,1)"), 2050),
  },
  bus: {
    svg: () => g("bs", at(200, 372, bus(R[0], R[1]), 1.5)),
    play: (s) => (wheelIn(s, ".bs", -420, 1300, 60), A(s, ".bs .wh", [RO(-1080), N], 1200, 60), 1600),
  },
  train: {
    svg: () => g("tr", at(212, 352, train(B[1], B[2]), 1.08)) + at(200, 352, rails(400)),
    play: (s) => (A(s, ".tr", [T(-440, 0), T(8, 0, { offset: 0.85 }), N], 1500, 60, 0, "cubic-bezier(.2,.6,.3,1)"), 1750),
  },
  drive: {
    svg: () => g("rd", p("M76 210L180 60H220L324 210z", M[3]) + ln("M200 196V166M200 148V126M200 112V96M200 84V74", C[0], 6)) + p("M10 372V262C10 218 40 206 80 206H320C360 206 390 218 390 262V372z", M[2]) + p("M10 262C10 218 40 206 80 206H320C360 206 390 218 390 262V268H10z", M[3]) + g("wh", `<circle cx="200" cy="286" r="92" fill="none" stroke="${K}" stroke-width="21"/>` + p("M112 276H288V296H224L214 372H186L176 296H112z", K) + ci(200, 286, 27, M[3]) + ci(200, 286, 11, R[0]) + [[-1, 112], [1, 288]].map((q) => at(q[1]!, 264, p("M-20 -22C-10 -32 14 -30 20 -20V22C12 32 -14 32 -20 22z", SKIN[0][0]) + ln("M-16 -8H12M-16 4H12M-14 16H10", SKIN[0][1], 3), 1, q[0]!)).join(""), [200, 286]),
    play: (s) => (A(s, ".wh", [RO(0), RO(-26), RO(24), RO(-14), RO(8), N], 2000, 200), A(s, ".rd", [N, { transform: "skewX(8deg)" }, { transform: "skewX(-8deg)" }, { transform: "skewX(4deg)" }, N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 2000, 200), 2250),
  },
  walk: {
    svg: () => at(218, 372, man({ top: G[1], top2: G[2], a: [28, 20], c: [-26, 18], l: [26, 4], n: [-24, 22] }), 1.14) + [30, 78, 126].map((x, i) => g("ft", el(x, 362, 15, 6, C[2]) + el(x + 21, 361, 7, 5, C[2]), undefined, `opacity="${0.45 + i * 0.25}"`)).join(""),
    play: (s) => (walk(s, "m", -230, 1900, 60, 9), A(s, ".m", SHOW, 200, 60), A(s, ".ft", SHOW, 200, 500, 420), 2150),
  },
  travel: {
    svg: () => g("gl", at(184, 232, globe(124))) + ln("M34 262C20 120 190 16 330 96", TN, 7, 'stroke-dasharray="15 14"') + g("pl", at(322, 92, `<g transform="rotate(18)">${plane()}</g>`, 0.54)) + g("cs", at(332, 372, suitcase(R[0], R[1]), 0.94)),
    play: (s) => (A(s, ".gl", POP, 460, 60), A(s, ".ld", [T(26, 0), N], 2000, 100, 0, "ease-out"), A(s, ".pl", [{ transform: "translate(-290px,170px) rotate(-80deg)", opacity: 0 }, { transform: "translate(-270px,60px) rotate(-60deg)", opacity: 1, offset: 0.3 }, { transform: "translate(-150px,-32px) rotate(-22deg)", offset: 0.65 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1500, 400, 0, "linear"), A(s, ".cs", DROP(70), 480, 1500), 2150),
  },
  near: {
    svg: () => at(-58, 0, g("fr", at(290, 372, fire(1.3))) + at(172, 372, man({ top: B[1], a: [64, 12], c: [56, 14] }), 0.98) + g("gp", ln("M190 60H262M190 40V80M262 40V80", TN, 10))),
    play: (s) => (A(s, ".fm", [N, SC(1.05, 1.1), SC(0.96, 0.94), SC(1.04, 1.08), N], 2200, 60), walk(s, "m", -150, 1200, 100, 5), A(s, ".m", SHOW, 180, 60), A(s, ".gp", [SC(3, 1, { opacity: 0 }), SC(1.8, 1, { opacity: 1, offset: 0.4 }), { transform: "none", opacity: 1 }], 1100, 500), 2250),
  },
  far: {
    svg: () => at(62, 372, man({ k: "a", top: G[1], top2: G[2], a: [116, 106], c: [8, 14] }), 0.98) + p("M96 372C190 340 340 322 300 286C276 266 316 256 334 246H344C330 260 316 268 344 284C404 326 262 354 230 372z", M[3]) + ln("M164 366C232 342 356 318 322 286C304 270 326 258 338 250", C[0], 4, 'stroke-dasharray="13 12"') + g("hs", at(340, 248, house(R[0], R[1], B[1]), 0.24)) + g("gp", ln("M118 100H356M118 78V122M356 78V122", TN, 10)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), bend(s, ".aa", [10, 116], 460, 300), bend(s, ".ab", [16, 106], 460, 300), A(s, ".hs", [{ transform: "translate(-120px,60px) scale(3)", opacity: 0 }, { transform: "translate(-90px,40px) scale(2.4)", opacity: 1, offset: 0.2 }, { transform: "none", opacity: 1 }], 1300, 500, 0, IO), A(s, ".gp", [SC(0.05, 1, { opacity: 0 }), SC(0.3, 1, { opacity: 1, offset: 0.2 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "0 50%" })), 1300, 700, 0, IO), 2150),
  },
  left: {
    svg: () => rc(194, 150, 12, 222, M[1], 4) + g("l", p("M196 74H76L20 128L76 182H196z", R[0]) + ln("M164 128H70M100 98L70 128L100 158", "#FFFAF2", 14)) + g("r", `<g opacity=".5">${p("M204 200H318L366 244L318 288H204z", M[1]) + ln("M234 244H318M294 220L318 244L294 268", "#FFFAF2", 11)}</g>`),
    play: (s) => (A(s, ".r", [SC(0.1, 1), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 420, 60), A(s, ".l", [SC(0.1, 1), SC(1.05, 1), N].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 520, 500), A(s, ".l", [N, T(-14, 0), N, T(-14, 0), N], 1000, 1050), 2150),
  },
  corner: {
    svg: () => crossing() + g("bl", rc(0, 0, 146, 146, G[0], 8) + rc(254, 0, 146, 146, G[0], 8) + rc(254, 254, 146, 146, G[0], 8)) + [[44, 44], [102, 96], [310, 44], [362, 100], [306, 306], [356, 356]].map((q) => ci(q[0]!, q[1]!, 21, G[2]) + ci(q[0]! - 5, q[1]! - 5, 13, G[1])).join("") + g("cf", rc(0, 254, 146, 146, C[0], 8) + rc(10, 264, 126, 126, W[1], 6) + p("M10 264H136V390z", W[0]) + at(73, 346, cup(R[0], R[1]), 1)) + g("rg", ln("M146 178V254H70", TN, 13)) + g("pn", at(140, 262, pin(0.98))),
    play: (s) => (A(s, ".bl", SHOW, 360, 60), A(s, ".cf", POP, 440, 550), A(s, ".pn", DROP(110), 520, 1050), A(s, ".rg", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 700, 1450), 2200),
  },
  side: {
    svg: () => roadUp() + g("l", at(76, 372, store("SHOP", R[0], "", 200, 220, 26), 0.98) + at(156, 300, "")) + g("r", at(324, 372, store("SHOP", B[1], "", 200, 220, 26), 0.98)) + g("a1", arrow(176, 118, 60, 118, TN, 13)) + g("a2", arrow(224, 118, 340, 118, TN, 13)),
    play: (s) => (A(s, ".l", FROM(-70, 0), 520, 100), A(s, ".r", FROM(70, 0), 520, 350), A(s, ".a1", FROM(50, 0), 460, 950), A(s, ".a2", FROM(-50, 0), 460, 1200), 1800),
  },
};
