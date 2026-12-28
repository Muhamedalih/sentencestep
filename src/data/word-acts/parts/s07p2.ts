/* Stage 7, part 2: verbs of change, money and care */
import { A, at, B, bend, C, ci, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, bag, barn, bed, bottle, bubble, bust, car, cloche, cloud, croissant, cup, dog, face, factory, fence, hand, heart, key, leaf, palm, pot, priceTag, rainbow, salt, sun, tap, tick, wallet } from "../props";

const bill = (c = G[1], c2 = G[2], t = "$10") => rc(-46, -24, 92, 48, c, 4) + `<rect x="-40" y="-18" width="80" height="36" rx="3" fill="none" stroke="${c2}" stroke-width="3"/>` + tx(0, 10, t, "#FFFAF2", 27);
/** An arm that reaches in from the left, palm up; the hand ends near x = 0. */
const reach = (c: string, s: string = SKIN[0][0], s2: string = SKIN[0][1]) => rc(-150, -20, 96, 42, c, 8) + rc(-66, -17, 12, 36, C[0], 3) + p("M-56 -12C-34 -16 -12 -14 6 -6C22 0 34 0 44 -2C52 -2 52 8 44 10C26 18 0 22 -18 18C-32 16 -46 14 -56 14z", s) + p("M-20 -13C-12 -26 6 -28 16 -22C20 -18 14 -12 6 -12C0 -8 -8 -8 -20 -13z", s2);

export const PICS: Record<string, Pic> = {
  appear: {
    svg: () => p("M0 372C60 316 130 306 200 340C270 306 340 316 400 372z", G[1]) + p("M200 340C270 306 340 316 400 372H150z", G[2]) + g("bw", at(200, 336, rainbow(180, 17))) + p("M0 372C60 322 130 316 200 346C270 316 340 322 400 372z", G[1]) + g("cl", at(88, 78, cloud(130, M[1]))) + g("rn", ln("M52 116l-10 34M88 118l-10 34M124 116l-10 34", B[0], 8)) + g("su", at(338, 66, sun(28))),
    play: (s) => (A(s, ".cl", FROM(-40, 0), 380, 60), A(s, ".rn", [T(8, -26, { opacity: 0 }), T(-8, 26, { opacity: 1 }), T(8, -26, { opacity: 0 }), { transform: "none", opacity: 1 }], 1000, 200), A(s, ".su", FROM(0, 40), 440, 800), A(s, ".bw", WIPE("l"), 1100, 1000, 0, IO), 2200),
  },
  disappear: {
    svg: () => g("su", at(218, 176, sun(62)), undefined, 'opacity=".28"') + `<circle cx="218" cy="176" r="66" fill="none" stroke="${TN}" stroke-width="6" stroke-dasharray="4 15" stroke-linecap="round"/>` + g("c1", at(196, 232, cloud(300, M[1]))) + g("c2", at(288, 296, cloud(170, M[2]))) + g("c3", at(96, 300, cloud(150, M[2]))),
    play: (s) => (A(s, ".su", [{ transform: "translateY(-90px)", opacity: 1 }, { transform: "translateY(-90px)", opacity: 1, offset: 0.25 }, { transform: "none", opacity: 1, offset: 0.8 }, { transform: "none", opacity: 0.28 }], 1700, 60, 0, IO), A(s, ".c1", FROM(-120, 0), 900, 350), A(s, ".c2", FROM(120, 0), 900, 500), A(s, ".c3", FROM(-120, 0), 900, 600), 1900),
  },
  seem: {
    svg: () => g("a", at(302, 230, face({ hair: 0, eyes: "shut", mouth: "firm", brows: "sad", top: M[2] }), 0.8)) + g("bg", el(272, 236, 15, 4.500, "#B98A72", 'opacity=".7"') + el(332, 236, 15, 4.500, "#B98A72", 'opacity=".7"')) + g("ob", at(82, 314, bust({ cut: "long", hair: 1, top: R[0] }), 1.06)) + g("bb", at(96, 226, bubble(150, 86, `<g transform="translate(-16 0) scale(.62)">${rc(-62, -34, 118, 68, M[1], 12) + rc(56, -14, 12, 28, M[1], 4) + rc(-52, -24, 98, 48, "#2B2F38", 6) + rc(-48, -20, 22, 40, R[0], 4)}</g>` + tx(50, 20, "?", R[0], 56)), 1)) + g("zz", tx(356, 104, "z", TN, 34) + tx(376, 74, "z", TN, 25)),
    play: (s) => (A(s, ".a", FROM(24, 0), 400, 60), A(s, ".bg", SHOW, 300, 300), A(s, ".zz", [T(-14, 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 500), A(s, ".ob", FROM(-30, 0), 400, 700), A(s, ".bb", [SC(0, 0), SC(1.06), N].map((k) => ({ ...k, transformOrigin: "16% 100%" })), 500, 1150), 1850),
  },
  become: {
    svg: () => g("g", at(82, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: P[0], dress: P[0], child: true, a: [-10, -6], c: [-10, -6] }), 0.72)) + g("ar", arrow(146, 238, 206, 238, TN, 13)) + g("d", at(300, 372, man({ f: true, k: "b", cut: "long", hair: 0, top: "#FFF7EA", top2: "#E2D7C4", legs: B[1], legs2: B[2], a: [-12, 118], c: [-10, -6] }), 1.08) + p("M273 218H327L334 306H266z", "#FFF7EA") + p("M306 218H327L334 306H310z", "#E2D7C4") + ln("M300 218V304", C[2], 3) + ln("M282 174C280 222 314 222 312 174M297 208V236", M[2], 5) + ci(297, 240, 7, M[1])),
    play: (s) => (A(s, ".g", FROM(-20, 0), 400, 60), A(s, ".ar", FROM(-40, 0), 420, 550), A(s, ".d", [{ transform: "translateX(-120px) scale(.6)", opacity: 0 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 760, 850), 1750),
  },
  remain: {
    svg: () => [0, 1, 2].map((i) => at(70 + i * 126, 372, rc(-42, -178, 84, 112, [B[1], R[0], B[1]][i]!, 12) + rc(-48, -74, 96, 26, [B[2], R[1], B[2]][i]!, 8) + rc(-38, -48, 9, 48, M[2]) + rc(29, -48, 9, 48, M[2]))).join("") + g("me", at(196, 268, bust({ cut: "short", hair: 0, top: G[1] }), 0.96) + p("M160 296H232V352H212L206 318H186L180 352H160z", "#56607A") + rc(158, 350, 26, 12, W[3], 5) + rc(208, 350, 26, 12, W[3], 5) + ln("M148 262L226 312", M[0], 9)) + g("o1", at(70, 268, bust({ grey: true, cut: "long" }), 0.96), undefined, 'opacity="0"') + g("o2", at(322, 268, bust({ grey: true }), 0.96), undefined, 'opacity="0"') + g("pn", p("M172 96H220L196 128z", TN)) + g("a1", arrow(66, 132, 26, 132, M[1], 9)) + g("a2", arrow(326, 132, 366, 132, M[1], 9)),
    play: (s) => (A(s, ".me", SHOW, 280, 60), A(s, ".o1", [{ opacity: 1, transform: "none" }, { opacity: 1, transform: "none", offset: 0.35 }, { opacity: 0, transform: "translate(-80px,-20px)" }], 1300, 60, 0, IO), A(s, ".o2", [{ opacity: 1, transform: "none" }, { opacity: 1, transform: "none", offset: 0.5 }, { opacity: 0, transform: "translate(80px,-20px)" }], 1500, 60, 0, IO), A(s, ".a1", FROM(24, 0), 320, 700), A(s, ".a2", FROM(-24, 0), 320, 950), A(s, ".pn", DROP(30), 420, 1450), 1950),
  },
  grow: {
    svg: () => { const pt = (h: number, n: number) => rc(-34, -56, 68, 12, W[2], 3) + p("M-29 -46H29L22 0H-22z", W[1]) + p("M8 -46H29L22 0H6z", W[2]) + ln(`M0 -56C-3 ${-56 - h * 0.4} 3 ${-56 - h * 0.7} 0 ${-56 - h}`, G[2], 8) + Array.from({ length: n }, (_, i) => at(0, -56 - h * ((i + 1) / (n + 0.2)), leaf(), 0.62, 0.62, i % 2 ? -56 : 56)).join(""); return g("a", at(66, 372, pt(44, 2))) + g("b", at(180, 372, pt(130, 4))) + g("c", at(308, 372, pt(232, 6), 1.1)) + dr("M40 250C100 212 150 150 236 44", TN, 11) + g("hd", p("M258 24L252 66L222 44z", TN)); },
    play: (s) => (A(s, ".a", RISE, 460, 60), A(s, ".b", RISE, 560, 450), A(s, ".c", RISE, 700, 900), A(s, ".dr", DRAW, 700, 1050, 0, IO), A(s, ".hd", POP, 280, 1650), 2050),
  },
  rise: {
    svg: () => ln("M40 60V350H380", M[1], 8) + [[100, 70, "2024"], [194, 132, "2025"], [288, 200, "2026"]].map((q, i) => g("b", rc((q[0] as number) - 32, 346 - (q[1] as number), 64, q[1] as number, [B[0], B[1], B[2]][i]!, 4)) + tx(q[0] as number, 376, q[2] as string, C[2], 22)).join("") + [[100, 250, "$5"], [194, 188, "$7"], [288, 118, "$9"]].map((q) => g("t", at(q[0] as number, q[1] as number, rc(-32, -26, 64, 40, R[0], 8) + tx(0, 5, q[2] as string, "#FFFAF2", 29)))).join("") + dr("M70 196L160 138L250 72L340 34", TN, 11) + g("hd", p("M366 24L342 54L326 22z", TN)),
    play: (s) => (A(s, ".b", RISE, 420, 60, 320), A(s, ".t", [T(0, 70, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 120, 320), A(s, ".dr", DRAW, 640, 1100, 0, IO), A(s, ".hd", POP, 280, 1650), 2050),
  },
  fill: {
    svg: () => g("tp", at(147, 112, tap(0.1), 1.15)) + g("st", rc(193, 48, 14, 206, S[1], 5)) + g("bt", at(201, 372, bottle(0.72, B[1], false), 1.22)) + g("up", arrow(300, 330, 300, 230, TN, 13)),
    play: (s) => (A(s, ".bt", FROM(0, 24), 360, 60), A(s, ".tp", DROP(40), 360, 60), A(s, ".st", [SC(1, 0, { opacity: 1 }), SC(1, 1, { opacity: 1 })].map((k) => ({ ...k, transformOrigin: "50% 0" })), 300, 450), A(s, ".wa", [T(0, 116), N], 1200, 600, 0, "linear"), A(s, ".up", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 1100, 700), 1950),
  },
  raise: {
    svg: () => at(-47, 0, g("a", at(200, 372, man({ f: true, k: "m", cut: "short", hair: 0, top: B[1], child: true, a: [-172, -4], c: [-10, -8] }), 0.9)) + g("q", tx(330, 134, "?", TN, 88)) + g("ln", ln("M222 44L212 24M242 36V12M262 46L276 28", TN, 8))),
    play: (s) => (A(s, ".a", FROM(0, 24), 380, 60), A(s, ".ma", [RO(6), RO(6, { offset: 0.2 }), RO(182, { offset: 0.8 }), N], 1000, 350, 0, IO), A(s, ".ln", SHOW, 260, 1300), A(s, ".q", POP, 460, 1400), 1950),
  },
  add: {
    svg: () => g("pt", at(166, 372, pot(R[0], R[1], false), 1.5)) + g("sl", at(258, 90, salt(), 1.3, 1.3, -132)) + g("gr", [[206, 146], [218, 166], [194, 170], [208, 190], [188, 196], [222, 200]].map((q) => ci(q[0]!, q[1]!, 5, "var(--pw,#FFFAF2)")).join("")) + g("pl", ln("M344 148V212M312 180H376", TN, 17)),
    play: (s) => (A(s, ".pt", FROM(0, 24), 380, 60), A(s, ".sl", [T(60, -40, { opacity: 0 }), T(0, 0, { opacity: 1, offset: 0.4 }), T(10, -14), T(0, 0), T(10, -14), { transform: "none", opacity: 1 }], 1300, 350), A(s, ".gr", [T(6, -30, { opacity: 0 }), T(-4, 30, { opacity: 1 }), T(6, -30, { opacity: 0 }), { transform: "none", opacity: 1 }], 1100, 850), A(s, ".pl", POP, 420, 1450), 1950),
  },
  spend: {
    svg: () => g("wl", at(108, 352, wallet(), 1.02)) + [[176, 196, -24], [116, 130, 10], [206, 92, -14]].map((q) => g("nt", at(q[0]!, q[1]!, bill(), 0.92, 0.92, q[2]!))).join("") + g("bg", at(318, 372, bag(R[0], R[1]), 1.12) + at(252, 372, bag(B[1], B[2]), 0.8)) + g("ar", arrow(242, 176, 292, 210, TN, 11)),
    play: (s) => (A(s, ".wl", FROM(0, 24), 380, 60), A(s, ".nt", (i) => [T([-60, 0, -90][i]!, [110, 170, 210][i]!, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 400, 220), A(s, ".ar", FROM(-24, -20), 320, 1150), A(s, ".bg", POP, 440, 1350), 1950),
  },
  waste: {
    svg: () => g("fc", at(142, 372, factory(), 0.96)) + g("gb", [[262, 372, 0.8, M[3]], [330, 372, 1, K], [296, 318, 0.78, M[2]], [370, 372, 0.7, M[2]]].map((q) => g("sk", at(q[0] as number, q[1] as number, p("M-44 0C-56 -34 -36 -62 -12 -68L-18 -86H18L12 -68C36 -62 56 -34 44 0C20 8 -20 8 -44 0z", q[3] as string) + ln("M-13 -68H13", R[0], 7) + ln("M16 -48C26 -38 30 -26 28 -14", "#ffffff44", 5), q[2] as number))).join("")),
    play: (s) => (A(s, ".fc", RISE, 520, 60), A(s, ".pf", [T(-20, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 500), A(s, ".sk", (i) => [T([-110, -170, -140, -200][i]!, -40, { opacity: 0 }), T([-40, -60, -40, -70][i]!, -110, { opacity: 1 }), { transform: "none", opacity: 1 }], 560, 700, 260, "linear"), 2050),
  },
  borrow: {
    svg: () => g("cr", at(200, 372, car(R[0], R[1]), 0.86)) + g("a", at(68, 262, bust({ cut: "short", hair: 1, top: B[1] }), 1.0)) + g("b", at(332, 262, bust({ cut: "long", hair: 0, top: G[1] }), 1.0)) + g("ky", at(200, 162, key(), 0.72)) + g("t1", arrow(262, 124, 138, 124, TN, 12)) + g("t2", ln("M138 214H244", M[1], 9, 'stroke-dasharray="2 17"') + p("M244 200L268 214L244 228z", M[1])) + g("dy", at(200, 60, rc(-62, -26, 124, 44, C[0], 7) + tx(0, 6, "1 day", K, 29))),
    play: (s) => (A(s, ".cr", SHOW, 300, 60), A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".b", FROM(30, 0), 380, 180), A(s, ".ky", [T(110, 60, { opacity: 0 }), T(70, 10, { opacity: 1 }), { transform: "none", opacity: 1 }], 700, 600), A(s, ".t1", WIPE("r"), 520, 750), A(s, ".dy", POP, 380, 1250), A(s, ".t2", WIPE("l"), 520, 1500), 2150),
  },
  lend: {
    svg: () => g("a", at(140, 178, reach(R[0]), 1.05)) + g("b", at(262, 268, reach(B[1], SKIN[1][0], SKIN[1][1]), 1.05, -1.05)) + g("nt", at(200, 160, bill(), 1.18, 1.18, -8)) + g("t2", `<path d="M286 326C250 372 130 372 92 262" fill="none" stroke="${TN}" stroke-width="10" stroke-dasharray="2 18" stroke-linecap="round"/>` + p("M74 272L92 236L112 268z", TN)) + g("t1", arrow(238, 96, 300, 150, TN, 11)),
    play: (s) => (A(s, ".a", FROM(-90, 0), 520, 60), A(s, ".b", FROM(90, 0), 520, 200), A(s, ".nt", [T(-90, 0, { opacity: 0 }), T(-10, 0, { opacity: 1, offset: 0.5 }), T(26, 34, { offset: 0.8 }), { transform: "none", opacity: 1 }], 900, 100, 0, IO), A(s, ".t1", FROM(-30, -24), 360, 950), A(s, ".t2", WIPE("b"), 640, 1300), 2050),
  },
  own: {
    svg: () => g("br", at(256, 330, barn(), 1.18)) + at(292, 372, fence(6), 1) + g("a", at(82, 372, man({ k: "a", cut: "cap", hair: 5, top: G[1], legs: B[2], a: [64, 24], c: [12, 10] }), 0.94) + "") + g("ky", at(146, 214, key(), 0.62)) + g("ht", at(256, 80, heart(24))),
    play: (s) => (A(s, ".br", RISE, 520, 60), A(s, ".a", FROM(-30, 0), 400, 400), A(s, ".ky", DROP(50), 440, 850), A(s, ".ky", [RO(0), RO(-14), RO(12), RO(-6), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 700, 1200), A(s, ".ht", POP, 420, 1350), 1950),
  },
  protect: {
    svg: () => g("fc", at(262, 226, face({ hair: 0, mouth: "smile" }), 1.02)) + g("gl", at(262, 206, rc(-66, -20, 56, 42, K, 15) + rc(10, -20, 56, 42, K, 15) + ln("M-12 -8C-4 -14 4 -14 12 -8M-66 -10L-82 -16M66 -10L82 -16", K, 7) + ln("M-54 -8L-40 -14M22 -8L36 -14", M[1], 5))) + g("su", at(66, 72, sun(36))) + g("r1", arrow(112, 114, 164, 162, "#E38C74", 10) + arrow(82, 136, 140, 190, "#E38C74", 10)) + g("r2", ln("M178 216L142 266", TN, 10) + p("M124 292L132 252L160 272z", TN)),
    play: (s) => (A(s, ".fc", FROM(20, 0), 380, 60), A(s, ".su", POP, 420, 250), A(s, ".gl", DROP(70), 480, 550), A(s, ".r1", FROM(-40, -40), 420, 1000), A(s, ".r2", [T(24, -30, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1400), 1900),
  },
  attack: {
    svg: () => g("dg", at(128, 330, dog(M[3], K), 1.28, 1.28, -16)) + g("a", at(306, 372, man({ k: "a", top: G[1], a: [118, 50], c: [96, 60], l: [-6, 0], n: [34, -30], lean: -22, head: 6 }), 0.98, -0.98)) + g("ln", tx(150, 170, "Grrr!", TN, 48)),
    play: (s) => (A(s, ".a", SHOW, 260, 60), A(s, ".dg", [{ transform: "translate(-170px,30px) rotate(16deg)", opacity: 0 }, { transform: "translate(-150px,30px) rotate(16deg)", opacity: 1, offset: 0.2 }, { transform: "translate(-130px,34px) rotate(20deg)", offset: 0.5 }, { transform: "translate(-40px,-20px) rotate(-6deg)", offset: 0.8 }, { transform: "none", opacity: 1 }], 1300, 100, 0, IO), A(s, ".at", [RO(0), RO(0, { offset: 0.5 }), N], 1300, 100), bend(s, ".aa", [10, 10, 60, 118], 1200, 200), bend(s, ".ac", [10, 10, 50, 96], 1200, 200), A(s, ".ln", POP, 340, 1400), 1900),
  },
  fight: {
    svg: () => g("a", at(118, 372, man({ k: "a", top: R[0], hair: 0, child: true, a: [92, 2], c: [60, 70], l: [26, -8], n: [-26, -6], lean: 14 }), 0.94)) + g("b", at(286, 372, man({ k: "b", top: B[1], hair: 1, child: true, a: [70, 70], c: [84, 12], l: [26, -8], n: [-26, -6], lean: 8 }), 0.94, -0.94)) + g("im", at(204, 152, p("M0 -44L11 -16L38 -28L22 -4L46 12L16 14L14 42L-4 20L-28 36L-20 10L-46 2L-20 -8L-32 -34L-8 -18z", TN))),
    play: (s) => (A(s, ".a", FROM(-60, 0), 420, 60), A(s, ".b", FROM(60, 0), 420, 60), bend(s, ".aa", [40, 92, 40, 92, 40, 92], 1200, 550), bend(s, ".ab", [80, 2, 80, 2, 80, 2], 1200, 550), bend(s, ".bc", [84, 40, 84, 40, 84], 1200, 550), bend(s, ".bd", [12, 80, 12, 80, 12], 1200, 550), A(s, ".im", [SC(0, 0), SC(1.2), SC(0.2, 0.2), SC(1.2), SC(0.2, 0.2), SC(1.1), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1250, 600), 2000),
  },
  kill: {
    svg: () => g("su", at(318, 82, sun(48))) + g("pt", rc(86, 268, 128, 20, W[2], 4) + p("M96 288H204L190 372H110z", W[1]) + p("M164 288H204L190 372H158z", W[2])) + g("ok", ln("M150 268C146 210 154 160 150 116", G[2], 10) + [[238, 58], [226, -58], [186, 58], [172, -58], [132, 40], [128, -40]].map((q) => at(150, q[0]!, leaf(), 0.9, 0.9, q[1]!)).join(""), undefined, 'opacity="0"') + g("dd", ln("M150 268C146 214 146 182 168 164C190 150 208 172 206 196", W[2], 10) + [[148, 236, 130], [149, 222, -132], [160, 172, 160], [206, 196, 176]].map((q) => at(q[0]!, q[1]!, leaf(W[1], W[2]), 0.72, 0.72, q[2]!)).join("") + at(236, 372, leaf(W[1], W[2]), 0.5, 0.5, 88) + at(66, 372, leaf(W[1], W[2]), 0.5, 0.5, -88)) + g("ry", ln("M270 122L240 146M254 90L218 100M300 148L284 178", "#E38C74", 10)),
    play: (s) => (A(s, ".ok", [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 1300, 60, 0, "linear"), A(s, ".ok", [N, N, { transform: "skewX(6deg) scaleY(.86)" }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1300, 60), A(s, ".su", [T(40, -60, { opacity: 0 }), SC(1.16, 1.16, { opacity: 1 }), { transform: "none", opacity: 1 }], 900, 150), A(s, ".ry", [T(30, -20, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 700), A(s, ".dd", [{ opacity: 0, transform: "scaleY(1.1)" }, { opacity: 1, transform: "none" }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 480, 1150), 1750),
  },
  hide: {
    svg: () => g("kd", at(246, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], child: true, a: [76, 40], c: [10, 10], lean: 16 }), 0.84, -0.84)) + rc(48, 36, 14, 336, W[2]) + p("M62 40L198 40V372H62z", B[1]) + p("M182 40H198V372H182z", B[2]) + `<g fill="none" stroke="${B[2]}" stroke-width="6"><rect x="84" y="66" width="80" height="118"/><rect x="84" y="214" width="80" height="126"/></g>` + ci(178, 212, 8, C[1]) + g("fg", at(212, 252, p("M0 -6C-16 -8 -24 -8 -24 -2C-24 4 -8 6 0 6z", SKIN[0][0]))) + g("sh", tx(312, 118, "Shh", TN, 46)),
    play: (s) => (A(s, ".kd", [T(130, 0, { opacity: 0 }), T(100, 0, { opacity: 1, offset: 0.12 }), T(-64, 0, { offset: 0.55 }), T(-64, 0, { offset: 0.75 }), { transform: "none", opacity: 1 }], 1700, 60, 0, IO), A(s, ".fg", SHOW, 200, 1600), A(s, ".sh", POP, 420, 1650), 2150),
  },
  support: {
    svg: () => rc(28, 262, 252, 20, M[0], 5) + rc(20, 200, 14, 172, M[1], 4) + rc(276, 246, 14, 126, M[1], 4) + rc(34, 282, 242, 16, M[1]) + rc(38, 236, 74, 30, "var(--pw,#FFFAF2)", 13) + g("pt", at(78, 236, `<g transform="rotate(-8)">${bust({ cut: "short", hair: 0, top: S[1] })}</g>`, 0.72)) + p("M92 268C96 232 124 226 150 230L276 244V268z", B[0]) + p("M180 234L276 244V268H180z", B[1]) + g("a", at(224, 372, man({ k: "a", cut: "long", hair: 1, top: B[1], a: [66, 10], c: [20, 10] }), 0.94, -0.94)) + g("b", at(334, 372, man({ k: "b", cut: "short", hair: 3, top: G[1], a: [40, 60], c: [10, 10] }), 0.98, -0.98)) + g("fl", [[-16, -34, P[0]], [2, -44, R[0]], [18, -32, P[1]]].map((q) => ln(`M294 226L${294 + (q[0] as number)} ${226 + (q[1] as number)}`, G[1], 5) + ci(294 + (q[0] as number), 226 + (q[1] as number), 11, q[2] as string)).join("")) + g("ht", at(130, 122, heart(30))),
    play: (s) => (A(s, ".pt", SHOW, 260, 60), walk(s, "a", 130, 900, 150, 4), A(s, ".a", FROM(130, 0), 900, 150, 0, "ease-out"), A(s, ".b", FROM(110, 0), 900, 400, 0, "ease-out"), A(s, ".fl", FROM(110, 0), 900, 400, 0, "ease-out"), A(s, ".ht", [T(0, 50, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 1350), 1900),
  },
  provide: {
    svg: () => g("hd", rc(40, 334, 320, 20, W[1], 6) + rc(60, 354, 14, 18, W[2]) + rc(326, 354, 14, 18, W[2])) + g("tw", [[B[0], B[1]], [C[0], C[1]], [B[0], B[1]], [C[0], C[1]]].map((q, i) => g("t", rc(72, 296 - i * 40, 168, 38, q[0]!, 16) + rc(196, 296 - i * 40, 44, 38, q[1]!, 14) + rc(92, 312 - i * 40, 84, 5, q[1]!, 2))).join("")) + g("bl", at(306, 334, p("M-38 -10C-38 -58 38 -58 38 -10z", M[0]) + p("M14 -42C30 -36 38 -24 38 -10H20C22 -24 20 -34 14 -42z", M[1]) + rc(-46, -11, 92, 11, M[2], 4) + rc(-4, -58, 8, 14, M[2], 3))) + g("ht", at(156, 96, rc(-74, -34, 148, 58, R[0], 8) + tx(0, 9, "HOTEL", "#FFFAF2", 36))) + g("wv", ln("M278 254L266 236M306 246V224M334 254L346 236", TN, 9)),
    play: (s) => (A(s, ".hd", SHOW, 260, 60), A(s, ".ht", DROP(40), 400, 100), A(s, ".bl", FROM(0, 20), 360, 350), A(s, ".t", [T(-150, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 550, 200), A(s, ".wv", POP, 340, 1500), 1950),
  },
  offer: {
    svg: () => g("a", at(98, 372, man({ k: "a", cut: "scarf", hair: 4, top: P[1], legs: P[1], legs2: "#A9635F", a: [74, 14], c: [66, 18], lean: 5 }), 1.02)) + g("b", at(318, 372, man({ k: "b", cut: "short", hair: 1, top: G[1], a: [12, 60], c: [14, 10] }), 1.02, -1.02)) + g("cp", rc(156, 214, 76, 8, M[1], 4) + at(190, 214, cup(R[0], R[1]), 0.62)) + g("st", ln("M180 154C172 140 188 132 180 118M202 154C194 140 210 132 202 118", C[2], 6)) + g("q", tx(248, 100, "?", TN, 58)),
    play: (s) => (A(s, ".b", SHOW, 280, 60), A(s, ".a", FROM(-60, 0), 560, 60), bend(s, ".aa", [20, 20, 74], 900, 150), bend(s, ".ac", [20, 20, 66], 900, 150), A(s, ".cp", [T(-90, 50, { opacity: 0 }), T(-60, 50, { opacity: 1, offset: 0.35 }), { transform: "none", opacity: 1 }], 1050, 60), A(s, ".st", SHOW, 300, 1150), A(s, ".q", POP, 400, 1350), 1850),
  },
  serve: {
    svg: () => g("a", at(110, 372, man({ k: "a", cut: "short", hair: 1, top: "#FFF7EA", top2: "#E2D7C4", legs: K, legs2: "#15181D", a: [70, 40], c: [-14, 20], chest: p("M-19 -88H20V-44H-19z", K) }), 1.08)) + g("tr", at(196, 208, cloche(croissant()), 0.82)) + g("tb", rc(258, 262, 132, 14, W[1], 5) + rc(318, 276, 13, 96, W[2]) + rc(288, 362, 72, 10, W[2], 4)) + g("cp", at(330, 262, cup(B[1], B[2]), 0.6)),
    play: (s) => (A(s, ".tb", SHOW, 260, 60), A(s, ".cp", SHOW, 260, 200), walk(s, "a", -120, 1200, 60, 5), A(s, ".tr", FROM(-120, 0), 1200, 60, 0, "cubic-bezier(.3,.1,.5,1)"), A(s, ".cv", [N, T(0, -52), T(0, -52)], 700, 1300, 0, IO), 2100),
  },
  include: {
    svg: () => `<rect x="24" y="126" width="352" height="246" rx="18" fill="none" stroke="${TN}" stroke-width="8" stroke-dasharray="18 15"/>` + g("tg", at(110, 82, priceTag("$90", R[0], 168), 1.12)) + g("bd", at(112, 336, bed(), 0.58)) + g("pl", ln("M226 282V314M210 298H242", TN, 10)) + g("bf", at(300, 330, el(0, 0, 58, 12, "var(--pw,#FFFAF2)") + el(0, -2, 42, 7, C[1]) + at(-12, -6, croissant(), 0.62)) + at(322, 262, cup(B[1], B[2]), 0.68)) + g("ok", ci(118, 236, 20, G[1]) + tick(118, 236, 9, "#FFFAF2", 7)) + g("ok", ci(258, 208, 20, G[1]) + tick(258, 208, 9, "#FFFAF2", 7)),
    play: (s) => (A(s, ".tg", DROP(50), 440, 60), A(s, ".bd", FROM(0, 24), 400, 420), A(s, ".pl", POP, 340, 750), A(s, ".bf", [T(70, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 950), A(s, ".ok", POP, 380, 1350, 180), 1950),
  },
};
