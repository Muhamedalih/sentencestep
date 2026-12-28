/* Stage 18, part 3: money, buying and selling */
import { A, at, B, bend, C, ci, DRAW, DROP, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, ball, bed, box, bread, bubble, bust, car, cash, clock, coat, coin, coins, cross, drop, flag, flower, fork, gem, glint, hand, house, key, knife, note, page, phone, plane, priceTag, shoe, star, store, suitcase, sun, table, tick, tower, tree, truck } from "../props";
import { bankCard, lapel, payMachine, seated, ship, tie, wallet } from "../props-late";

const suit = { top: B[3], top2: "#26405F", legs: B[3], legs2: "#26405F", shoe: K };
const ticket = (c: string) => rc(-34, -18, 68, 36, c, 4) + ln("M12 -12V12", "#FFFAF2", 3, 'stroke-dasharray="4 6"') + at(-12, 1, star(9, "#FFFAF2"));
const shut = (x: number, c: string) => at(x, 372, rc(-52, -196, 104, 196, C[1], 3) + rc(18, -196, 34, 196, C[2], 3) + rc(-46, -186, 92, 26, c, 4) + rc(-44, -146, 88, 146, M[1], 2) + ln("M-44 -128H44M-44 -110H44M-44 -92H44M-44 -74H44M-44 -56H44M-44 -38H44M-44 -20H44", M[2], 3) + g("cl", `<g transform="rotate(-8 0 -84)">${rc(-42, -100, 84, 32, R[0], 4) + tx(0, -78, "CLOSED", "#FFFAF2", 17)}</g>`));

export const PICS: Record<string, Pic> = {
  purchase: {
    svg: () => rc(52, 30, 296, 256, B[1], 8) + rc(284, 30, 64, 256, B[2], 8) + rc(70, 44, 260, 50, C[0], 6) + tx(200, 82, "TICKETS", R[0], 36) + rc(92, 110, 216, 120, S[0], 5) + g("cl", at(200, 182, bust({ top: R[0], cut: "long", hair: 1 }), 0.9)) + rc(36, 230, 328, 18, W[1], 5) + rc(52, 248, 296, 124, W[2]) + g("hn", at(132, 308, hand(G[1]), 0.86) + at(172, 306, note(94))) + g("tk", at(266, 268, `<g transform="rotate(-6)">${ticket(R[0])}</g>`, 1.2) + at(300, 292, `<g transform="rotate(8)">${ticket(TN)}</g>`, 1.2)),
    play: (s) => (A(s, ".cl", FROM(0, 24), 380, 60), A(s, ".hn", FROM(-120, 0), 620, 400), A(s, ".hn", [N, T(0, -8), N ], 320, 1050), A(s, ".tk", [T(0, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 1350), 2050),
  },
  payment: {
    svg: () => g("pg", at(108, 232, page(tx(0, -48, "10", K, 88), 176, 180))) + g("mc", at(286, 372, payMachine(tick(0, 0, 15, G[1], 8)), 1.36)) + g("cd", at(150, 316, bankCard(), 1.08)),
    play: (s) => (A(s, ".pg", POP, 420, 60), A(s, ".mc", FROM(0, 40), 420, 300), A(s, ".cd", [T(-160, 0, { opacity: 0 }), T(-60, 0, { opacity: 1, offset: 0.4 }), T(56, 0, { offset: 0.75 }), T(56, 0, { offset: 0.85 }), { transform: "none", opacity: 1 }], 1200, 550), A(s, ".mc .dr", DRAW, 340, 1600), 2100),
  },
  bankrupt: {
    svg: () => at(200, 372, man({ f: true, k: "a", ...suit, hair: 0, a: [-36, 26], c: [-36, 26], head: 8, chest: tie() }), 1.16) + g("pk", p("M172 208L132 214L138 258L176 238z", C[0]) + ln("M150 216L152 246", C[2], 3)) + g("pk", p("M228 208L268 214L262 258L224 238z", C[0]) + ln("M250 216L248 246", C[2], 3)) + g("cn", at(120, 352, coin(18))) + g("ch", ln("M282 60L312 92L332 76L384 150", R[0], 11) + ln("M384 118V150H352", R[0], 11)) + g("zr", tx(66, 116, "$0", TN, 56)),
    play: (s) => (A(s, ".a", FROM(0, 30), 380, 60), bend(s, ".aa", [6, 6, 36], 800, 300), bend(s, ".ac", [-6, -6, -36], 800, 300), A(s, ".pk", [SC(0.1, 0.1, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 0" })), 420, 750), A(s, ".cn", DROP(130), 560, 950), A(s, ".ch", WIPE("l"), 560, 1100), A(s, ".zr", POP, 400, 1650), 2150),
  },
  recession: {
    svg: () => shut(66, M[2]) + shut(184, M[2]) + shut(302, M[2]) + g("ar", ln("M34 40L116 78L176 60L262 118L352 146", TN, 13) + ln("M322 160L356 148L340 116", TN, 13)),
    play: (s) => (A(s, ".ar", WIPE("l"), 1100, 250, 0, IO), A(s, ".cl", DROP(60), 420, 500, 420), 1900),
  },
  import: {
    svg: () => g("sp", at(150, 322, ship([-40, 26, 88].map((x, i) => at(x, -56, car([R[0], C[2], G[1]][i]!, [R[1], "#B3A08A", G[2]][i]!), 0.29)).join("")), 0.92)) + p("M0 316C20 306 40 306 60 316S100 326 120 316S160 306 180 316S220 326 240 316S270 308 286 314V372H0z", B[0]) + p("M286 300H400V372H286z", W[2]) + p("M286 300H400V314H286z", G[1]) + g("hs", at(352, 300, house(C[2], M[1], B[1]), 0.42)) + g("ar", arrow(110, 116, 244, 116, TN, 15)) + g("fl", at(300, 300, flag(R[0], 152), 1)),
    play: (s) => (A(s, ".sp", [T(-250, 0), T(6, 0, { offset: 0.88 }), N], 1500, 60, 0, "cubic-bezier(.2,.5,.3,1)"), A(s, ".ar", FROM(-70, 0), 520, 1350), 2050),
  },
  export: {
    svg: () => p("M0 372V304C50 262 190 258 238 372z", G[1]) + p("M0 372V338C70 312 170 316 222 344C230 352 234 362 238 372z", G[2]) + [[32, 326, R[0]], [78, 308, P[0]], [124, 308, R[0]], [52, 364, P[0]], [100, 356, R[0]], [148, 354, P[0]]].map((q) => at(q[0] as number, q[1] as number, flower(64, q[2] as string))).join("") + g("bx", at(302, 372, [-34, -11, 12, 35].map((x, i) => at(x, -44, flower(62, i % 2 ? P[0] : R[0]))).join("") + box(W[0], W[1], 112, 52))) + g("ar", arrow(248, 256, 322, 196, TN, 13)) + g("pl", at(216, 104, `<g transform="rotate(-16)">${plane()}</g>`, 1.2)),
    play: (s) => (A(s, ".bx", FROM(-110, -20), 620, 60, 0, IO), A(s, ".ar", FROM(-30, 24), 380, 650), A(s, ".pl", [T(-190, 120, { opacity: 0 }), T(-120, 74, { opacity: 1, offset: 0.3 }), N], 1200, 850, 0, IO), 2100),
  },
  compensation: {
    svg: () => g("gh", at(100, 330, `<g fill="none">${ln("M-24 -110V-130H24V-110", M[1], 7, 'stroke-dasharray="12 11"') + `<rect x="-74" y="-110" width="148" height="106" rx="12" fill="none" stroke="${M[1]}" stroke-width="7" stroke-dasharray="15 13" stroke-linecap="round"/>`}</g>` + tx(0, -34, "?", M[1], 68))) + g("st", at(100, 330, suitcase(R[0], R[1]), 1.18), undefined, 'opacity="0"') + g("ar", arrow(188, 268, 232, 268, TN, 13)) + g("hn", at(310, 214, hand(B[3]), 0.62, -0.62)) + g("cs", at(314, 330, cash(6, 120))) + g("pl", at(200, 84, plane(), 0.9)),
    play: (s) => (A(s, ".pl", FROM(-160, 20), 620, 60), A(s, ".st", [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], 1000, 60), A(s, ".gh", SHOW, 380, 720), A(s, ".ar", FROM(-30, 0), 340, 1100), A(s, ".hn", FROM(110, 0), 460, 1150), A(s, ".nt", DROP(60), 280, 1450, 80), 2200),
  },
  allowance: {
    svg: () => g("nt", at(200, 208, note(196))) + g("en", p("M64 214H336V364a8 8 0 0 1 -8 8H72a8 8 0 0 1 -8 -8z", C[1]) + p("M64 214L200 306L336 214V240L200 332L64 240z", C[2]) + p("M64 222L200 314L336 222V364a8 8 0 0 1 -8 8H72a8 8 0 0 1 -8 -8z", C[0]) + tx(200, 356, "$50", G[1], 40)) + g("ic", at(80, 72, plane(), 0.46)) + g("ic", at(214, 98, bed(B[1], B[2]), 0.34)) + g("ic", at(322, 72, fork(92)) + at(350, 72, knife(92))),
    play: (s) => (A(s, ".en", FROM(0, 40), 420, 60), A(s, ".nt", [T(0, 90, { opacity: 0 }), T(0, 80, { opacity: 1, offset: 0.1 }), T(0, -8, { offset: 0.8 }), N], 620, 450, 0, "ease-out"), A(s, ".ic", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1000, 220), 2050),
  },
  affordable: {
    svg: () => g("a", at(104, 372, rc(-86, -196, 172, 196, M[0]) + rc(40, -196, 46, 196, M[1]) + p("M-98 -196L0 -262L98 -196z", M[2]) + [-60, -20, 20, 60].map((x) => rc(x - 6, -186, 12, 186, C[0])).join("") + rc(-16, -58, 32, 58, M[3])) + at(28, 74, priceTag("$900,000", M[2], 226), 0.66) + cross(212, 74, 16, R[0], 11)) + g("b", at(286, 372, house(G[1], G[2], R[0]), 0.84) + at(228, 176, priceTag("$90,000", G[1], 204), 0.72)) + g("p1", at(212, 372, man({ f: true, k: "x", top: R[0], a: [-8, 4], c: [-8, 4] }), 0.44) + at(362, 372, man({ f: true, k: "z", top: B[1], cut: "long", hair: 1, a: [-8, 4], c: [-8, 4] }), 0.42)) + g("tk", tick(300, 118, 26, G[0], 14)),
    play: (s) => (A(s, ".a", RISE, 440, 60), A(s, ".b", RISE, 480, 700), A(s, ".p1", FROM(0, 20), 380, 1200), A(s, ".tk .dr", DRAW, 380, 1500), 2000),
  },
  costly: {
    svg: () => rc(24, 96, 236, 276, W[2], 6) + rc(40, 112, 204, 244, S[0], 3) + g("br", p("M136 178L166 200L198 190L190 224L214 248L178 254L170 288L142 262L106 272L116 238L88 214L124 210z", K) + ln("M136 178L124 112M198 190L244 152M214 248L244 270M170 288L176 356M106 272L66 330M88 214L40 200", "#FFFAF2", 5)) + g("bl", at(232, 344, ball(28))) + g("cs", at(332, 372, cash(6, 108))) + g("ls", tx(236, 70, "-$2,000", TN, 62)),
    play: (s) => (A(s, ".bl", [T(170, -120, { opacity: 0 }), T(-80, -114, { opacity: 1, offset: 0.3 }), T(-30, -40, { offset: 0.55 }), T(0, 0, { offset: 0.8 }), N], 1100, 60, 0, "linear"), A(s, ".br", [SC(0.1, 0.1, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 200, 380), A(s, ".nt", DROP(70), 280, 950, 110), A(s, ".ls", POP, 440, 1500), 2050),
  },
  wealthy: {
    svg: () => g("pl", at(218, 330, rc(-160, -150, 320, 150, C[0]) + rc(100, -150, 60, 150, C[1]) + p("M-60 -172L0 -224L60 -172z", C[1]) + rc(-66, -174, 132, 174, "var(--pw,#FFFAF2)") + rc(-170, -160, 340, 14, C[2], 3) + rc(-72, -180, 144, 12, C[2], 3) + [-54, -22, 14, 46].map((x) => rc(x, -166, 9, 166, C[2])).join("") + rc(-15, -64, 32, 64, B[3], 3) + [-138, -98, 84, 126].map((x) => rc(x - 11, -128, 24, 40, B[0], 3) + rc(x - 11, -66, 24, 40, B[0], 3)).join("") + ln("M0 -224V-262", W[3], 5) + p("M2 -262L34 -252L2 -242z", R[0]))) + g("cr", at(292, 372, car(K, "#1E1D25"), 0.74)) + at(82, 372, man({ f: true, k: "a", ...suit, a: [-10, 6], c: [-10, 6], chest: tie() }), 0.7) + at(148, 372, man({ f: true, k: "z", top: R[0], dress: R[0], cut: "long", hair: 1, a: [-10, 6], c: [-10, 6] }), 0.66) + [[40, 90, 20], [374, 60, 17]].map((q) => g("gl", at(q[0]!, q[1]!, glint(q[2]!, TN)))).join(""),
    play: (s) => (A(s, ".pl", RISE, 620, 60), A(s, ".cr", [T(190, 0), T(-5, 0, { offset: 0.85 }), N], 800, 500, 0, "ease-out"), A(s, ".a", FROM(-40, 0), 420, 900), A(s, ".z", FROM(-40, 0), 420, 1050), A(s, ".gl", POP, 380, 1450, 160), 2050),
  },
  prosperity: {
    svg: () => [[70, 60, 120, B[0], B[1]], [136, 62, 190, B[1], B[2]], [206, 66, 250, R[1], R[2]], [278, 66, 306, B[1], B[2]]].map((q) => g("tw", at(q[0] as number, 372, tower(q[1] as number, q[2] as number, q[3] as string, q[4] as string, 2, 32)))).join("") + g("up", ln("M34 214L108 146L166 96L236 40", TN, 13) + ln("M196 38L240 36L238 80", TN, 13)) + g("sn", at(356, 60, sun(24))) + g("cs", at(354, 372, cash(6, 74)) + at(354, 280, coins(4, 22))) + [36, 104, 172, 242].map((x) => g("tr", at(x, 372, tree(62)))).join(""),
    play: (s) => (A(s, ".tw", RISE, 460, 80, 260), A(s, ".up", WIPE("l"), 1100, 300, 0, IO), A(s, ".tr", RISE, 340, 900, 110), A(s, ".cs", RISE, 480, 1250), A(s, ".sn", POP, 420, 1450), 2050),
  },
  economical: {
    svg: () => { const can = (c: string) => rc(-20, -56, 40, 56, c, 5) + rc(-14, -68, 22, 14, M[3], 2) + at(0, -24, drop(10, "#FFFAF2")); return g("a", at(96, 158, truck(M[1], M[2]), 0.66)) + [0, 1, 2, 3].map((i) => g("c1", at(222 + i * 47, 158, can(R[0])))).join("") + ln("M18 196H382", C[2], 4, 'stroke-dasharray="4 14"') + g("b", at(96, 344, car(G[0], G[1]), 0.92)) + g("c2", at(228, 344, can(G[1]), 1.24)) + g("tk", tick(326, 296, 38, G[0], 18)); },
    play: (s) => (A(s, ".a", FROM(-60, 0), 420, 60), A(s, ".c1", DROP(40), 320, 350, 130), A(s, ".b", FROM(-120, 0), 520, 950), A(s, ".c2", DROP(40), 380, 1350), A(s, ".tk .dr", DRAW, 380, 1600), 2100),
  },
  bargain: {
    svg: () => at(14, 14, g("ct", at(140, 356, ln("M0 -146C0 -162 14 -162 14 -152C14 -142 0 -142 0 -132", M[1], 5) + coat(B[1], B[2]), 1.86)) + g("t1", at(248, 96, priceTag("$80", M[2], 104), 1.2) + ln("M284 124L384 70", R[0], 10, 'pathLength="1" class="_dr"')) + g("t2", at(228, 236, priceTag("$20", R[0], 104), 1.5)), 0.96),
    play: (s) => (A(s, ".ct", DROP(60), 460, 60), A(s, ".t1", POP, 400, 500), A(s, ".dr", DRAW, 320, 1000), A(s, ".t2", DROP(90), 520, 1350), A(s, ".t2", [N, SC(1.07), N], 320, 1850), 2200),
  },
  capital: {
    svg: () => [0, 1, 2].map((i) => g("cs", at(92 + i * 108, 372, cash(5, 104)))).join("") + g("sh", at(200, 292, store("SHOP", G[1], at(0, 0, bread(), 0.6), 260, 230, 34), 1.12, 1.12)),
    play: (s) => (A(s, ".cs .nt", DROP(60), 260, 60, 60), A(s, ".sh", RISE, 620, 1150), 1850),
  },
  profitable: {
    svg: () => g("st", at(104, 372, store("SHOP", R[0], at(0, 0, shoe(B[1], B[2]), 0.6), 230, 230, 34), 0.76)) + ln("M212 292H390", M[1], 6) + g("dn", rc(224, 295, 40, 62, R[0], 4)) + g("b1", rc(276, 232, 40, 57, G[0], 4)) + g("b2", rc(328, 130, 40, 159, G[1], 4)) + g("cn", at(348, 90, coin(26))) + g("ar", ln("M232 250L280 194L314 120", TN, 11)) + tx(244, 282, "1", C[2], 26) + tx(296, 320, "2", C[2], 26) + tx(348, 320, "3", C[2], 26),
    play: (s) => (A(s, ".st", RISE, 440, 60), A(s, ".dn", [SC(1, 0), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 380, 450), A(s, ".b1", RISE, 380, 850), A(s, ".b2", RISE, 460, 1150), A(s, ".ar", WIPE("l"), 600, 1150), A(s, ".cn", DROP(50), 420, 1550), 2050),
  },
  resource: {
    svg: () => rc(24, 168, 352, 204, W[2], 6) + rc(24, 168, 352, 18, G[1], 4) + p("M24 250C100 236 170 262 240 248S330 238 376 250V372H24z", W[3]) + g("tr", at(66, 170, tree(130)))  + g("tr", at(350, 170, tree(104))) + g("wa", p("M44 292C44 262 176 262 176 292C176 334 44 336 44 292z", B[0]) + p("M50 284C70 272 150 272 170 284C150 290 70 290 50 284z", S[1])) + g("ol", p("M206 330C206 304 288 304 288 330C288 358 206 360 206 330z", K)) + g("gm", at(330, 296, gem(20)) + at(352, 334, gem(14)) + at(318, 340, gem(13))) + g("wl", ln("M110 280V112", M[1], 9) + ln("M110 112H146M96 112H124", M[1], 9)) + g("dr", at(150, 108, drop(24))) + g("dk", ln("M246 316V170M222 170L246 78L270 170M230 140H262M236 114H256", M[2], 7)),
    play: (s) => (A(s, ".tr", RISE, 420, 60, 130), A(s, ".wa", [{ opacity: 0 }, { opacity: 1 }], 380, 500), A(s, ".wl", RISE, 380, 700), A(s, ".dr", [T(0, -10, { opacity: 0 }), T(0, 40, { opacity: 1 }), N], 480, 900), A(s, ".ol", [{ opacity: 0 }, { opacity: 1 }], 380, 1000), A(s, ".dk", RISE, 400, 1200), A(s, ".gm", POP, 420, 1550), 2050),
  },
  estate: {
    svg: () => at(18, 22, p("M0 252H400V372H0z", G[1]) + p("M0 300C120 280 270 324 400 296V372H0z", G[2]) + g("hs", at(150, 262, house(R[0], R[1], B[1]), 1.06)) + g("tr", at(24, 262, tree(130))) + g("tr", at(284, 262, tree(150))) + ln("M10 330H214M10 350H214M20 316V366M66 316V366M112 316V366M158 316V366M204 316V366", C[0], 7) + g("wl", at(312, 366, rc(-62, -168, 124, 168, C[2], 6) + rc(-56, -162, 112, 156, C[0], 4) + tx(0, -124, "WILL", K, 32) + [-104, -88, -72, -56].map((y, i) => rc(-42, y, i === 3 ? 48 : 84, 7, C[2], 3)).join("") + ci(28, -28, 17, R[0]) + ci(28, -28, 10, R[1]))), 0.94),
    play: (s) => (A(s, ".hs", RISE, 520, 60), A(s, ".tr", RISE, 420, 450, 140), A(s, ".wl", DROP(120), 560, 1000), 1700),
  },
  earnings: {
    svg: () => g("wl", at(200, 372, wallet(3), 1.7)) + [[70, 62], [330, 54], [200, 28]].map((q, i) => g("cn", at(q[0]!, q[1]! + 20, coin(26 + (i % 2) * 3)))).join("") + [[134, 96], [268, 88]].map((q) => g("ar", arrow(q[0]!, q[1]! - 26, q[0]!, q[1]! + 14, TN, 10))).join(""),
    play: (s) => (A(s, ".wl", FROM(0, 40), 420, 60), A(s, ".nw", [T(0, -120, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 450, 260), A(s, ".cn", [T(0, -50, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1250, 130), A(s, ".ar", FROM(0, -26), 360, 1500), 2050),
  },
  margin: {
    svg: () => ln("M40 372H290", M[2], 7) + g("a", rc(64, 112, 84, 256, R[0], 5) + rc(120, 112, 28, 256, R[1], 5) + tx(106, 230, "51", "#FFFAF2", 50)) + g("b", rc(176, 146, 84, 222, B[0], 5) + rc(232, 146, 28, 222, B[1], 5) + tx(218, 250, "49", "#FFFAF2", 50)) + g("gp", ln("M160 112H340M272 146H340", TN, 6, 'stroke-dasharray="10 11"') + ln("M322 60V100M308 86L322 102L336 86M322 198V158M308 172L322 156L336 172", TN, 9)) + g("bx", at(106, 100, ci(0, -36, 28, G[1]) + tick(0, -34, 13, "#FFFAF2", 8))),
    play: (s) => (A(s, ".a", RISE, 700, 60), A(s, ".b", RISE, 700, 200), A(s, ".gp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], 800, 950), A(s, ".bx", POP, 420, 1500), 2000),
  },
  stock: {
    svg: () => [30, 194, 358].map((x) => rc(x, 30, 12, 342, B[2], 2)).join("") + [136, 246, 356].map((y) => rc(24, y, 352, 12, B[1], 2)).join("") + [0, 1, 2].map((r) => [70, 128 + 30, 234, 322].map((x) => g("bx", at(x, 136 + r * 110, box(W[0], W[1], 68, 62)))).join("")).join(""),
    play: (s) => (A(s, ".bx", DROP(40), 320, 80, 130), 2000),
  },
  transfer: {
    svg: () => g("p1", at(74, 224, phone(rc(-26, -34, 52, 22, C[0], 5) + tx(0, 40, "-$50", R[0], 19), 84, 160), 1.6)) + g("p2", at(326, 224, phone(rc(-26, -34, 52, 22, C[0], 5) + tx(0, 40, "+$50", G[2], 19), 84, 160), 1.6)) + g("ln", ln("M96 76C150 14 250 14 304 76", TN, 8, 'stroke-dasharray="15 14"')) + g("cn", at(200, 30, coin(30))) + g("ar", arrow(162, 224, 238, 224, TN, 13)),
    play: (s) => (A(s, ".p1", FROM(0, 40), 380, 60), A(s, ".p2", FROM(0, 40), 380, 200), A(s, ".ln", WIPE("l"), 900, 600, 0, IO), A(s, ".cn", [T(-104, 70, { opacity: 0 }), T(-90, 36, { opacity: 1 }), T(-40, 2), T(40, 2), T(100, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 1300, 550), A(s, ".ar", FROM(-40, 0), 360, 1650), 2100),
  },
  negotiate: {
    svg: () => at(70, 372, man({ k: "a", top: G[1], top2: G[2], a: [62, 40], c: [6, 14] }), 0.84) + at(330, 372, man({ k: "z", ...suit, hair: 1, a: [62, 40], c: [6, 14], chest: lapel() }), 0.84, -0.84) + g("cr", at(200, 372, car(R[0], R[1]), 0.66)) + g("b1", at(96, 108, bubble(118, 68, tx(0, 13, "$700", G[1], 36)))) + g("b2", at(304, 108, bubble(118, 68, tx(0, 13, "$900", R[0], 36), C[0], -1))) + g("ml", tx(200, 278, "$800", TN, 46)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".z", FROM(-30, 0), 380, 60), A(s, ".cr", SHOW, 300, 200), A(s, ".b2", POP, 420, 450), A(s, ".b1", POP, 420, 950), bend(s, ".ab", [30, 56, 40], 500, 950), bend(s, ".zb", [30, 56, 40], 500, 450), A(s, ".ml", POP, 440, 1550), 2100),
  },
  negotiation: {
    svg: () => g("ck", at(200, 52, clock(42, 5, 0))) + at(56, 372, seated({ k: "a", ...suit, a: [46, 44], c: [52, 36], chest: lapel() }, W[1], W[2]), 0.92) + at(344, 372, seated({ k: "z", top: R[1], top2: R[2], legs: R[2], legs2: R[2], cut: "bun", hair: 1, a: [46, 44], c: [52, 36] }, W[1], W[2]), 0.92, -0.92) + at(200, 372, table(196, 96, W[1], W[2])) + g("pp", at(200, 270, rc(-38, -96, 76, 96, "var(--pw,#FFFAF2)", 4) + [-82, -68, -54].map((y) => rc(-26, y, 52, 6, C[2], 3)).join("") + ln("M-28 -18C-22 -34 -18 -10 -12 -22S-4 -14 -2 -20", B[1], 4, 'pathLength="1" class="_dr"') + ln("M6 -18C12 -34 14 -10 20 -22S26 -14 30 -20", R[0], 4, 'pathLength="1" class="_dr"'))),
    play: (s) => (A(s, ".ck .mh", [RO(-1080), RO(0)], 1500, 100, 0, IO), A(s, ".ck .hh", [RO(60), RO(150)], 1500, 100, 0, IO), bend(s, ".ab", [44, 70, 44, 66, 44], 1100, 100), bend(s, ".zb", [44, 44, 70, 44, 66, 44], 1300, 200), A(s, ".pp", FROM(0, -30), 380, 1200), A(s, ".pp .dr", DRAW, 340, 1550, 250), 2300),
  },
  rental: {
    svg: () => g("hl", at(148, 330, rc(-130, -150, 260, 150, C[0]) + rc(80, -150, 50, 150, C[1]) + p("M-146 -150L0 -232L146 -150z", R[0]) + p("M0 -232L146 -150H30z", R[1]) + [-108, -62, 62, 108].map((x) => rc(x - 12, -120, 24, 78, B[0], 12)).join("") + rc(-32, -92, 64, 92, B[3], 4) + rc(-2, -92, 4, 92, C[2]) + rc(-140, 0, 280, 14, C[2], 2))) + g("ky", at(284, 96, key(W[0], W[2]), 1.24, 1.24, 50)) + g("tg", at(226, 302, priceTag("$200", G[1], 134), 1.08) + tx(312, 376, "a day", TN, 34)),
    play: (s) => (A(s, ".hl", RISE, 560, 60), A(s, ".ky", DROP(90), 520, 600), A(s, ".ky", [N, RO(12), RO(-10), RO(5), N].map((k) => ({ ...k, transformOrigin: "20% 0" })), 700, 1120), A(s, ".tg", POP, 420, 1250), 2000),
  },
};
