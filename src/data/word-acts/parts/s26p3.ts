/* Stage 26, part 3: what goes on inside people */
import { A, at, B, bend, C, ci, clip, G, g, HAIR, K, ln, M, man, N, p, POP, R, rc, RO, S, SC, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { battery, bird, box, bust, butterfly, cake, cash, clock, cross, drop, face, glass, glint, hand, heart, house, openHand, palm, profile, star, suitcase, sun, thumb, tick, train } from "../props";
import { bin, blast, bowl, brain, guess, lapel, lotus, mare, mask, megaphone, palace, podium, rifle, ruin, seated, soldier, tank, tie, torso } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const suit = { top: "#45434F", top2: "#33313C", legs: "#45434F", legs2: "#33313C" } as const;
/** The empty outline of a wreath of laurel, 200 wide, open at the top, by its middle. */
const laurel = (c: string = G[1]) => [-1, 1].map((d) => ln(`M${d * 10} 92C${d * 78} 82 ${d * 104} 20 ${d * 78} -56`, c, 6) + [[92, 60], [100, 24], [96, -12], [82, -46], [72, 84]].map((q, i) => at(d * (q[0]! - 6), q[1]!, `<g transform="rotate(${d * [40, 20, 6, -10, 62][i]!})">${p("M0 14C-12 2 -10 -18 0 -26C10 -18 12 2 0 14z", c)}</g>`)).join("")).join("");
/** A kidney by its middle; d says which way it curves. */
const kid = (x: number, y: number, d: number) => at(x, y, p("M0 -26C20 -30 26 -8 14 0C26 10 22 32 2 28C-22 24 -24 -22 0 -26z", R[0]) + p("M0 -26C-24 -22 -22 24 2 28C8 29 12 27 15 25C-8 18 -8 -14 6 -26z", R[1]), 1, -d);

export const PICS: Record<string, Pic> = {
  remorse: {
    svg: () => g("l", at(124, 300, `<g transform="rotate(8)">${openHand(B[2])}</g>`, 1.5) + p("M104 214C98 190 128 182 142 196C156 210 146 236 130 238C112 240 106 230 104 214zM96 176C92 164 106 158 112 168C114 178 100 184 96 176zM138 164C136 154 148 152 150 162C150 170 140 172 138 164z", R[0])) + g("r", at(276, 300, `<g transform="rotate(-8)">${openHand(B[2])}</g>`, 1.5, -1.5) + p("M296 214C302 190 272 182 258 196C244 210 254 236 270 238C288 240 294 230 296 214zM304 176C308 164 294 158 288 168C286 178 300 184 304 176z", R[0])) + g("t0", at(168, 64, drop(20, B[0]))) + g("t1", at(236, 100, drop(20, B[0]))),
    play: (s) => (A(s, ".l", [T(-20, 40), N ], 560, 60), A(s, ".r", [T(20, 40), N], 560, 60), A(s, ".t0", [T(0, -60, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 100, { opacity: 0 }), T(0, -60, { opacity: 0 }), N], 1500, 200), A(s, ".t1", [T(0, -80, { opacity: 0 }), T(0, -80, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 70, { opacity: 0 }), T(0, -80, { opacity: 0 }), N], 1600, 200), 1880),
  },
  bliss: {
    svg: () => at(84, 372, palm(206), 1) + at(316, 372, palm(206), 1, -1) + g("hm", ln("M94 212L116 246M306 212L284 246", C[1], 6) + at(306, 264, man({ k: "a", top: "#FFFDF8", top2: C[1], legs: B[1], legs2: B[2], hair: 0, a: [168, 70], c: [20, 10], l: [6, -14], n: [-6, 2] }), 0.7, 0.7, -90) + p("M104 240C140 292 260 292 296 240C288 318 112 318 104 240z", R[0]) + ln("M104 240C140 292 260 292 296 240", R[1], 6)) + g("sn", at(200, 96, sun(26))) + at(166, 372, glass(46, 0.7)) + at(238, 372, `<g transform="rotate(90)">${rc(-15, -34, 30, 68, K, 6)}</g>`) + rc(204, 356, 68, 16, K, 5),
    play: (s) => (A(s, ".hm", [RO(-6), RO(6), RO(-5), RO(4), N].map(O("50% -20%")), 1800, 60), A(s, ".sn", [{ transform: "rotate(0)" }, { transform: "rotate(60deg)" }].map(O("50% 50%")), 1800, 60, 0, "linear"), 1880),
  },
  dismay: {
    svg: () => at(6, 19, clip("M-6 0H406V400H-6z", g("tr", at(330, 300, train(), 0.62))) + rc(0, 318, 400, 54, M[2]) + rc(0, 318, 400, 9, M[1]) + g("me", at(108, 318, man({ f: true, k: "a", top: B[1], top2: B[2], hair: 0, a: [-128, -128], c: [-128, -128] }), 0.86)) + at(172, 318, suitcase(W[1], W[2]), 0.5) + at(286, 92, clock(44, 11, 58, "#FFFAF2")), 0.95),
    play: (s) => (A(s, ".tr", [T(-170, 0), T(-170, 0, { offset: 0.1 }), N], 1700, 60, 0, "ease-in"), bend(s, ".aa", [10, 10, 134], 1000, 300), bend(s, ".ac", [-10, -10, -134], 1000, 300), bend(s, ".ab", [0, 0, 134], 1000, 300), bend(s, ".ad", [0, 0, -134], 1000, 300), 1850),
  },
  disdain: {
    svg: () => rc(186, 200, 170, 172, C[1]) + rc(310, 200, 46, 172, C[2]) + rc(174, 186, 194, 18, C[0], 3) + g("rc", at(262, 186, man({ k: "a", ...suit, hair: 1, lean: -8, head: -24, a: [-34, 96], c: [30, 100], chest: lapel(R[0]) }), 0.62, -0.62)) + at(94, 372, lotus(W[2], W[3], "short", 0), 0.74) + g("bw", at(94, 372, bowl(W[0], W[1], C[1], ""), 0.34)),
    play: (s) => (A(s, ".ah", [RO(34), RO(34), RO(-4), N], 1300, 100), A(s, ".at", [RO(12), RO(12), RO(-2), N], 1300, 100), A(s, ".bw", [N, T(14, -4), T(14, -4), N], 1100, 500), 1700),
  },
  craving: {
    svg: () => at(-1, 22, at(104, 312, profile(SKIN[0]![0], SKIN[0]![1]), 1.1) + g("br", at(96, 170, cake(), 0.62)) + g("dr", at(196, 262, drop(12, B[0]))) + g("ck", at(312, 256, cake(), 1.06)) + g("gl", ln("M256 130L240 106M312 114V86M368 130L384 106", TN, 9)), 0.93),
    play: (s) => (A(s, ".ck", [SC(0.9), SC(1.08), SC(1), SC(1.08), SC(1), SC(1.06), N].map(O("50% 60%")), 1800, 60), A(s, ".gl", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1700, 60), A(s, ".br", [{ transform: "scale(0)" }, { transform: "scale(1.12)" }, N].map(O("50% 50%")), 500, 350), A(s, ".dr", [T(0, -14, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 60, { opacity: 0 }), T(0, -14, { opacity: 0 }), N], 1300, 500), 1880),
  },
  compulsion: {
    svg: () => [0, 1, 2, 3, 4].map((i) => rc(40 + i * 66, 330 - i * 42, 66, 42 + i * 42, i % 2 ? C[1] : C[0]) + g("n" + i, tx(73 + i * 66, 364 - i * 42, String(i + 1), R[0], 34))).join("") + g("me", at(270, 204, man({ k: "a", top: B[1], top2: B[2], hair: 0, head: 18, a: [60, 60], c: [20, 20], l: [30, -40], n: [-10, -10] }), 0.62)),
    play: (s) => (A(s, ".me", [T(-210, 126), T(-176, 74), T(-144, 84), T(-110, 32), T(-78, 42), T(-44, -10), T(-12, 0), N], 1800, 60, 0, "linear"), [0, 1, 2, 3, 4].forEach((i) => A(s, ".n" + i, POP, 260, 100 + i * 360)), 1900),
  },
  vitality: {
    svg: () => clip("M0 0H400V400H0z", g("me", at(190, 372, man({ k: "a", top: "#D98055", top2: "#B9683F", legs: B[2], legs2: B[3], cut: "bun", hair: 2, lean: 14, a: [60, 86], c: [-50, 80], l: [60, -60], n: [-38, -62], shoe: R[0] }), 0.98)) + g("wi", ln("M16 170H84M4 220H66M20 270H78", S[1], 9))) + g("ba", at(338, 196, `<g transform="rotate(-90)">${battery(1, G[0])}</g>`, 0.84) + p("M346 160L324 200H338L330 232L354 190H340z", "#FFFAF2")),
    play: (s) => (A(s, ".me", [T(-130, 0), N], 1700, 60, 0, "linear"), walk(s, "a", 0, 1700, 60, 5, 1), A(s, ".wi", [T(-60, 0, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(-20, 0, { opacity: 0.4 }), { opacity: 1 }], 1600, 200), A(s, ".ch", [SC(0.1, 1), SC(1, 1)].map(O("0% 50%")), 1300, 60), 1880),
  },
  tact: {
    svg: () => at(196, 372, man({ k: "b", ...suit, hair: 2, a: [-24, -10], c: [70, 30], chest: lapel(R[0]) }), 0.94) + at(286, 372, podium(W[1], W[2]), 1.12) + g("me", at(80, 372, man({ k: "a", top: G[1], dress: G[1], cut: "bun", hair: 0, lean: 6, a: [66, 20], c: [94, 108] }), 0.88)) + g("no", at(158, 250, rc(-24, -17, 48, 34, "#FFFDF8", 3) + ln("M-14 -6H14M-14 4H4", M[1], 4) + tick(12, 8, 6, G[1], 4))) + g("mu", at(330, 84, megaphone(), 0.56, -0.56) + cross(330, 82, 42, TN, 13)),
    play: (s) => (A(s, ".me", [T(-50, 0), N], 700, 60), A(s, ".no", [T(-60, 10), T(-60, 10), T(4, 0), N], 1000, 300), A(s, ".mu", [{ transform: "scale(0)" }, { transform: "scale(1.1)" }, N].map(O("50% 50%")), 440, 1250), A(s, ".bh", [N, N, RO(-10), N], 1200, 600), 1780),
  },
  resilience: {
    svg: () => g("ru", at(84, 372, ruin(C[1], C[2]), 0.96) + at(300, 372, ruin(M[1], M[2]), 0.96)) + g("b0", [[24, 180, 62, C[0], C[1]], [92, 250, 70, W[0], W[1]], [166, 210, 66, B[0], B[1]], [236, 280, 68, C[0], C[2]], [308, 190, 66, W[0], W[2]]].map((q) => { const [x, h, v, a, b] = q as [number, number, number, string, string]; return rc(x, 372 - h, v, h, a, 2) + rc(x + v * 0.66, 372 - h, v * 0.34, h, b) + Array.from({ length: Math.floor((h - 60) / 34) }, (_, i) => rc(x + 10, 372 - h + 18 + i * 34, 11, 16, B[2]) + rc(x + 28, 372 - h + 18 + i * 34, 11, 16, B[2])).join("") + rc(x + 14, 344, 18, 28, W[3]); }).join("")),
    play: (s) => (A(s, ".ru", [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 1500, 0), A(s, ".b0", WIPE("b"), 1200, 550), 1850),
  },
  temperament: {
    svg: () => g("ho", at(184, 372, mare(), 1.02)) + g("bf", at(346, 168, butterfly(B[1], B[0]), 0.34)) + g("wv", `<path d="M30 78C58 58 86 58 114 78S170 98 198 78S254 58 282 78S338 98 366 78" fill="none" stroke="${G[0]}" stroke-width="11" stroke-linecap="round"/>`),
    play: (s) => (A(s, ".wv", WIPE("l"), 1500, 60, 0, "linear"), A(s, ".bf", [T(60, -90, { opacity: 0 }), T(-10, -40, { opacity: 1 }), T(20, -20), N], 1400, 200), A(s, ".ho", [N, RO(-1), N, RO(-1), N].map(O("40% 100%")), 1800, 60), 1880),
  },
  mindset: {
    svg: () => at(138, 330, profile(SKIN[0]![0], SKIN[0]![1]), 1.34) + at(-20, 12, rc(100, 92, 104, 104, "#FFFDF8", 14) + ci(152, 144, 42, M[1]) + ci(152, 144, 30, C[1]) + g("kn", rc(144, 100, 16, 88, M[3], 7) + ci(152, 110, 5, R[0]), [152, 144])) + g("bz", at(336, 112, rc(-46, -4, 22, 44, B[0]) + rc(-14, -28, 22, 68, B[1]) + rc(18, -56, 22, 96, G[1]) + ln("M-44 -24L-6 -50L30 -84M10 -84H32V-62", TN, 8))),
    play: (s) => (A(s, ".kn", [RO(-120), RO(-120, { offset: 0.2 }), RO(14), N], 900, 60), A(s, ".bz", [T(-40, 20, { opacity: 0 }), T(-40, 20, { opacity: 0 }), { opacity: 1 }], 1300, 200), 1650),
  },
  hostility: {
    svg: () => at(-26, 0, at(320, 372, house(C[1], C[2], R[0]), 0.9) + g("nb", at(258, 372, man({ k: "b", top: R[0], top2: R[1], hair: 2, lean: 10, a: [84, 6], c: [-34, 96] }), 0.7, -0.7)) + g("fa", at(62, 372, man({ k: "a", top: B[1], dress: B[1], cut: "bun", hair: 0, head: 12, a: [40, 60], c: [36, 66] }), 0.7) + at(98, 262, box(W[0], W[1], 52, 38)) + at(136, 372, man({ k: "e", child: true, top: G[0], top2: G[1], hair: 0, head: -8, a: [10, 20], c: [10, 20] }), 0.44)) + g("bu", at(226, 128, p("M-30 -74L-8 -62L10 -84L26 -62L56 -76L58 -50L86 -44L66 -26L78 0L48 -4L42 24L20 -4L-2 8L0 -8L-20 -10L-44 -12L-30 -32L-52 -50L-28 -54z", R[0]) + ln("M-8 -48L36 -20M36 -48L-8 -20", "#FFFAF2", 9)))),
    play: (s) => (A(s, ".fa", [T(-50, 0), T(8, 0), T(8, 0), N], 1300, 60), A(s, ".nb", [T(50, 0), T(50, 0), T(-6, 0), N], 1000, 200), bend(s, ".ba", [20, 20, 92, 80, 88], 1300, 200), A(s, ".bu", [{ transform: "scale(0)" }, { transform: "scale(1.14)" }, N].map(O("60% 100%")), 420, 1000), 1700),
  },
  rapport: {
    svg: () => at(92, 372, seated({ k: "a", top: "#FFFDF8", top2: C[1], hair: 2, lean: 6, a: [70, 14], c: [40, 60] }, W[1], W[2]), 0.96) + at(308, 372, seated({ k: "b", top: R[0], top2: R[1], cut: "bun", hair: 0, lean: 6, a: [70, 14], c: [40, 60] }, W[1], W[2]), 0.96, -0.96) + g("b0", at(96, 116, rc(-52, -78, 146, 70, B[1], 16) + p("M10 -12L-4 14L34 -12z", B[1])) + ln("M64 66H116M64 84H98", "#FFFAF2", 7)) + g("b1", at(304, 116, rc(-94, -78, 146, 70, R[0], 16) + p("M-10 -12L4 14L-34 -12z", R[0])) + ln("M284 66H336M302 84H336", "#FFFAF2", 7)) + g("he", ci(200, 73, 35, "#FFFAF2") + at(200, 75, heart(22, R[0]))),
    play: (s) => (A(s, ".b0", [T(-60, 0, { opacity: 0 }), T(-30, 0, { opacity: 1 }), T(-30, 0), N], 1200, 60), A(s, ".b1", [T(60, 0, { opacity: 0 }), T(30, 0, { opacity: 1 }), T(30, 0), N], 1200, 60), A(s, ".he", [{ transform: "scale(0)" }, { transform: "scale(1.16)" }, N].map(O("50% 50%")), 460, 1150), A(s, ".ah", [N, RO(8), N, RO(8), N], 1600, 200), A(s, ".bh", [N, RO(8), N, RO(8), N], 1600, 400), 1850),
  },
  hypocrisy: {
    svg: () => at(196, 372, podium(W[1], W[2]), 1) + at(188, 372, man({ f: true, k: "a", ...suit, hair: 1, a: [-120, -30], c: [-40, 10], chest: tie(R[0]) }), 0.9) + at(188, 372, podium(W[1], W[2]), 1.04) + g("dv", at(296, 76, bird("#FFFDF8", C[1]), 0.92)) + g("gu", at(98, 248, rifle(), 0.92, -0.92)) + g("bu", at(56, 372, soldier({ k: "b", a: [70, 14], c: [50, 30] }), 0.72)),
    play: (s) => (A(s, ".dv", [T(-60, 60, { opacity: 0 }), T(6, -8, { opacity: 1 }), T(-4, 4), N], 900, 60), A(s, ".gu", [T(70, 20, { opacity: 0 }), T(70, 20, { opacity: 1, offset: 0.3 }), T(-6, 0), N], 1000, 750), A(s, ".bu", [T(-60, 0, { opacity: 0 }), { opacity: 1 }], 500, 500), 1800),
  },
  altruism: {
    svg: () => at(104, 372, torso(SKIN[0]![0], SKIN[0]![1]), 0.98) + at(296, 372, torso(SKIN[2]![0], SKIN[2]![1]), 0.98) + ci(104, 72, 34, SKIN[0]![0]) + p("M70 66C66 24 142 24 138 66C126 50 90 50 70 66z", HAIR[0]!) + ci(296, 72, 34, SKIN[2]![0]) + p("M262 66C258 24 334 24 330 66C318 50 282 50 262 66z", HAIR[1]!) + kid(74, 250, 1) + g("gh", guess("M150 226C164 226 166 246 158 250C166 256 164 278 150 278C132 276 130 230 150 226z", R[1], 5)) + g("ki", kid(326, 250, -1)) + g("ar", `<path d="M150 200C180 160 240 160 292 204" fill="none" stroke="${TN}" stroke-width="10" stroke-linecap="round"/>` + ln("M266 204L296 208L298 178", TN, 10)),
    play: (s) => (A(s, ".ki", [T(-176, 0), T(-176, 0, { offset: 0.2 }), T(-90, -80), N], 1400, 60), A(s, ".ar", WIPE("l"), 900, 350), A(s, ".gh", [{ opacity: 0 }, { opacity: 1 }], 300, 700), A(s, ".ki", [SC(1), SC(1.2), SC(1)].map(O("50% 50%")), 340, 1480), 1850),
  },
  individuality: {
    svg: () => [[52, "b", 0], [128, "e", 1], [290, "h", 2], [356, "i", 0]].map((q) => at(q[0] as number, 372, man({ f: true, k: q[1] as string, child: true, top: M[2], top2: M[3], legs: M[3], legs2: "#3D3B46", hair: q[2] as number, a: [12, 0], c: [-12, 0] }), 0.8)).join("") + g("me", at(208, 372, man({ f: true, k: "a", child: true, top: M[2], top2: M[3], legs: M[3], legs2: "#3D3B46", hair: 0, a: [-46, 100], c: [-46, 100], chest: g("sh", p("M-24 -94C-10 -80 10 -80 24 -94L20 2H-20z", R[0]) + star(15, "#FFFAF2").replace("<path", '<path transform="translate(0 -46)"')) }), 1.02)) + g("gl", ln("M208 30V8M160 46L146 28M256 46L270 28", TN, 9)),
    play: (s) => (A(s, ".sh", [SC(0, 1), SC(0, 1), SC(1.1, 1), N].map(O("50% 50%")), 1100, 200), A(s, ".me", [N, N, SC(1.05), N].map(O("50% 100%")), 1100, 300), A(s, ".gl", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 700, 1000), 1750),
  },
  conformity: {
    svg: () => at(10, 41, g("ln", ["a", "b", "e", "h", "i"].map((k, i) => at(56 + i * 74, 372, soldier({ k, a: [30, 10], c: [-30, 10], l: [26, 0], n: [-20, -6] }), 0.86)).join("")) + g("ar", ln("M40 66H352M326 42L354 66L326 90", TN, 11)), 0.89),
    play: (s) => (A(s, ".ln", [T(-40, 0), N], 1800, 60, 0, "linear"), ["a", "b", "e", "h", "i"].forEach((k) => walk(s, k, 0, 1800, 60, 4)), A(s, ".ar", WIPE("l"), 700, 200), 1880),
  },
  prestige: {
    svg: () => g("un", at(200, 330, palace(C[0], C[1], B[1], B[2]), 0.72)) + g("la", at(200, 236, laurel(G[1]), 1.42)) + [130, 200, 270].map((x, i) => g("s" + i, at(x, [76, 56, 76][i]!, star([24, 32, 24][i]!, R[0])))).join(""),
    play: (s) => (A(s, ".la", [{ opacity: 0 }, { opacity: 1 }], 500, 60), ["s0", "s1", "s2"].forEach((k, i) => A(s, "." + k, POP, 380, 450 + i * 180)), A(s, ".s2", [N, T(0, -8), { transform: "translate(40px,240px) rotate(120deg)", opacity: 1 }, { transform: "translate(40px,250px) rotate(120deg)", opacity: 0 }, { transform: "none", opacity: 0 }, { opacity: 1 }], 1000, 1000), 1980),
  },
  sentiment: {
    svg: () => g("tk", at(200, 134, tank(), 0.9)) + [0, 1, 2, 3, 4].map((i) => at(48 + i * 76, 340, bust({ top: [R[0], G[1], W[1], B[1], M[2]][i]!, hair: i % 3, skin: ([0, 1, 0, 2, 0] as const)[i]!, cut: i % 2 ? "bun" : "short" }), 0.6) + g("p" + i, at(48 + i * 76, 206, ci(0, 0, 28, "#FFFAF2") + heart(17, R[0]) + g("k" + i, ln("M2 -15L-5 -4L5 3L-2 15", "#FFFAF2", 5))))).join(""),
    play: (s) => (["k0", "k1", "k2", "k3", "k4"].forEach((k, i) => A(s, "." + k, [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], 400 + i * 240, 0)), ["p0", "p1", "p2", "p3", "p4"].forEach((k, i) => A(s, "." + k, [N, SC(1.24), N].map(O("50% 50%")), 300, 380 + i * 240)), A(s, ".tk", [T(-14, 0), N], 1700, 60), 1880),
  },
  anguish: {
    svg: () => g("fa", at(200, 206, face({ hair: 0, cut: "long", top: M[3], mouth: "cry", eyes: "shut", brows: "sad", tears: true }), 0.96)) + g("sp", ln("M46 90L70 108M28 150H58M354 90L330 108M372 150H342", TN, 10)),
    play: (s) => (A(s, ".fa", [N, T(0, -6), T(4, 2), T(-4, -4), T(4, 2), T(-3, 0), N], 1700, 60), A(s, ".mo", [SC(0.6), SC(1.2), SC(0.9), SC(1.2), SC(1), SC(1.12), N].map(O("50% 50%")), 1700, 60), A(s, ".te", [T(0, -10, { opacity: 0 }), T(0, 20, { opacity: 1 }), T(0, 46, { opacity: 0 }), T(0, -10, { opacity: 0 }), N], 1500, 100, 60), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1300, 200), 1850),
  },
  cynicism: {
    svg: () => g("pt", rc(196, 24, 184, 206, B[2], 6) + rc(206, 34, 164, 186, B[0], 3) + at(284, 178, bust({ top: "#45434F", hair: 1, cut: "short" }), 0.96) + rc(206, 196, 164, 24, R[0])) + g("mk", at(284, 118, mask("#FFFDF8"), 0.94)) + at(312, 372, bin(), 0.92) + at(98, 372, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [76, 10], c: [-34, 96] }), 0.94) + g("vo", at(236, 248, rc(-22, -26, 44, 52, "#FFFDF8", 2) + ln("M-12 -12H12M-12 0H12", M[1], 4) + tick(0, 14, 7, G[1], 4))),
    play: (s) => (A(s, ".mk", [T(0, -100, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 560, 200), A(s, ".vo", [T(-54, -60), T(-54, -60), T(0, 0), T(0, 40, { opacity: 0 }), T(0, -4, { opacity: 0 }), N], 1500, 400), A(s, ".ah", [N, N, RO(-8), RO(8), RO(-8), N], 1500, 200), 1950),
  },
  sarcasm: {
    svg: () => at(84, 372, man({ k: "a", top: R[0], dress: R[0], cut: "bun", hair: 0, head: -8, a: [30, 100], c: [20, 90] }), 0.8) + at(334, 372, man({ k: "b", top: B[1], top2: B[2], hair: 1, a: [70, 40], c: [50, 60] }), 0.8, -0.8) + g("tp", at(96, 104, rc(-76, -80, 160, 84, "#FFFAF2", 16) + p("M-20 0L-14 26L20 0z", "#FFFAF2") + at(-24, -8, thumb(G[1]), 0.46) + at(40, -38, star(22, G[1])))) + g("un", at(212, 278, p("M-52 46C-86 40 -84 -8 -52 -14C-46 -56 14 -62 32 -34C64 -44 86 -8 66 16C80 48 20 60 4 46C-14 60 -44 58 -52 46z", "#33313C") + `<g transform="rotate(180) translate(0 22)">${at(0, 24, thumb(R[0]), 0.44)}</g>`)),
    play: (s) => (A(s, ".tp", POP, 460, 60), A(s, ".un", [{ transform: "translate(-90px,-60px) scale(.2)", opacity: 0 }, { transform: "scale(1.06)", opacity: 1 }, N], 560, 850), A(s, ".bh", [N, RO(10), N, RO(10), N], 1300, 400), 1700),
  },
  trauma: {
    svg: () => at(154, 330, profile(SKIN[0]![0], SKIN[0]![1]), 1.4) + p("M20 160C14 60 90 24 158 26C226 28 280 74 282 150C236 128 90 132 20 160z", "#5C6E5A") + p("M158 26C226 28 280 74 282 150C262 140 236 136 210 134C222 90 200 50 158 26z", "#4C5C4B") + g("bl", at(150, 212, blast(58))) + g("yr", [0, 1, 2, 3].map((i) => at(346, 84 + i * 82, rc(-30, -34, 60, 60, "#FFFDF8", 5) + rc(-30, -34, 60, 17, R[0], 4) + ln("M-16 -4H16M-16 10H8", M[0], 5))).join("")),
    play: (s) => (A(s, ".bl", [SC(0.6), SC(1.12), SC(0.7), SC(1.12), SC(0.7), SC(1.1), N].map(O("50% 50%")), 1800, 60), A(s, ".yr", WIPE("t"), 1500, 200, 0, "linear"), 1880),
  },
  intellect: {
    svg: () => at(196, 326, profile(SKIN[0]![0], SKIN[0]![1]), 1.16) + g("br", at(186, 176, brain(), 1.0)) + g("tg", `<path d="M10 96C60 70 70 140 34 138S14 84 62 82S96 150 58 164S2 128 40 108S104 104 92 138S74 176 118 170" fill="none" stroke="${TN}" stroke-width="7" stroke-linecap="round"/>`) + g("ou", ln("M296 170H384M360 146L386 170L360 194", G[0], 13)) + g("gl", at(150, 60, glint(16)) + at(238, 44, glint(20))),
    play: (s) => (A(s, ".tg", WIPE("l"), 700, 60, 0, "linear"), A(s, ".br", [N, SC(1.1), SC(0.98), SC(1.1), N].map(O("50% 50%")), 1000, 600), A(s, ".ou", WIPE("l"), 460, 1150), A(s, ".gl", POP, 380, 1450), 1850),
  },
  integrity: {
    svg: () => at(-32, 0, at(96, 372, man({ k: "a", ...suit, hair: 0, a: [86, -4], c: [20, 20], chest: lapel(B[1]), hold: rc(-10, -4, 34, 11, SKIN[0]![0], 5) }), 1) + clip("M0 0H400V400H0z", g("ha", at(330, 256, hand(M[3]), 0.8, -0.8) + at(252, 254, cash(3, 70)))) + g("co", at(250, 84, ci(0, 0, 56, W[2]) + ci(0, 0, 46, "#FFFDF8") + ln("M0 -40V-34M40 0H34M0 40V34M-40 0H-34", K, 4))) + g("ne", p("M250 48L262 84H238z", R[0]) + p("M250 120L262 84H238z", M[1]), [250, 84])),
    play: (s) => (A(s, ".ha", [T(90, 0, { opacity: 0 }), T(-14, 0, { opacity: 1 }), T(-14, 0), T(20, 0), N], 1300, 60), bend(s, ".aa", [16, 16, 92], 700, 400), A(s, ".ne", [RO(60), RO(-40), RO(24), RO(-12), RO(5), N], 1700, 100), 1880),
  },
};
