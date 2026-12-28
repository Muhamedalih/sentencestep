/* Stage 23, part 1: ways to move */
import { A, at, B, bend, C, ci, clip, el, G, g, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { ball, bed, box, bus, clock, cloud, cup, fire, flag, flake, glint, house, key, leaf, pine, plane, table } from "../props";
import { catRun, dogRun, horse, monkey, rabbit, seated, smoke, swan, topHat } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const speed = (x: number, y: number, w = 34) => ln(`M${x} ${y}h${w}M${x - 12} ${y + 26}h${w}M${x} ${y + 52}h${w}`, TN, 7);

export const PICS: Record<string, Pic> = {
  crawl: {
    svg: () => g("me", at(148, 400, man({ k: "a", child: true, top: "#FFFAF2", top2: "#EADCC8", legs: B[0], legs2: B[1], shoe: SKIN[0][0], hair: 0, lean: 78, head: -58, a: [96, 0], c: [62, 4], l: [16, -92], n: [-18, -84] }), 1.24)) + g("bk", at(346, 372, rc(-24, -48, 48, 48, R[0], 4) + rc(8, -48, 16, 48, R[1], 4) + tx(-4, -12, "A", "#FFFAF2", 32))),
    play: (s) => (A(s, ".me", [T(-60, 0), T(-40, -3), T(-26, 0), T(-10, -3), N ], 1800, 60), bend(s, ".aa", [66, 96, 66], 1800, 60), bend(s, ".ac", [96, 62, 96], 1800, 60), bend(s, ".al", [-14, 16, -14], 1800, 60), bend(s, ".an", [16, -18, 16], 1800, 60), A(s, ".ah", [RO(0), RO(-6), RO(4), N], 1800, 60), 1950),
  },
  leap: {
    svg: () => at(10, 22, rc(0, 210, 92, 162, W[1]) + [0, 1, 2, 3].map((r) => ln(`M0 ${246 + r * 36}H92M${r % 2 ? 30 : 60} ${210 + r * 36}V${246 + r * 36}`, W[2], 4)).join("") + rc(0, 198, 100, 16, W[2], 3) + rc(330, 150, 34, 222, W[2]) + ln("M346 220C320 210 300 214 272 208", W[2], 16) + ci(350, 110, 58, G[1]) + ci(310, 146, 34, G[1]) + ci(372, 150, 28, G[2]) + g("ar", ln("M66 178C100 70 220 50 288 186", TN, 7, 'stroke-dasharray="4 16"')) + g("ca", at(186, 108, `<g transform="rotate(-6)">${catRun("#D98055", "#B9683F")}</g>`, 1.06)), 0.94),
    play: (s) => (A(s, ".ca", [{ transform: "translate(-120px,70px) rotate(-26deg)" }, { transform: "translate(-126px,76px) rotate(-26deg)", offset: 0.25 }, { transform: "translate(-60px,6px) rotate(-22deg)", offset: 0.6 }, N], 1100, 60, 0, "ease-out"), A(s, ".ar", WIPE("l"), 900, 700), 1750),
  },
  stumble: {
    svg: () => g("bx", at(168, 372, `<g transform="rotate(12)">${box(undefined, undefined, 84, 60)}</g>`)) + g("me", at(196, 366, man({ k: "a", top: B[1], top2: B[2], hair: 1, lean: 46, head: -20, a: [120, 20], c: [60, 40], l: [30, -20], n: [-44, -34] }), 0.98)) + g("mk", ln("M108 296L88 278M126 280L118 254M96 320L70 318", TN, 8)),
    play: (s) => (walk(s, "a", -110, 600, 60, 3), A(s, ".me", [N, N, { transform: "rotate(10deg)" }, { transform: "rotate(-4deg)" }, N].map(O("50% 100%")), 1300, 400), A(s, ".at", [RO(4), RO(4), RO(56), RO(40), N], 1200, 400), A(s, ".bx", [T(0, 0), T(0, 0), { transform: "translate(10px,-4px) rotate(8deg)" }, N], 700, 500), A(s, ".mk", POP, 360, 760), 1800),
  },
  slip: {
    svg: () => el(188, 358, 176, 15, B[0]) + el(150, 354, 70, 6, S[0]) + g("me", at(232, 346, man({ k: "a", top: R[0], top2: R[1], hair: 0, lean: -58, head: 20, a: [100, -10], c: [-60, 20], l: [96, -8], n: [50, -14] }), 0.98)) + g("sk", ln("M306 330C330 322 344 306 350 288M318 344C346 338 362 320 368 298", TN, 7)) + at(52, 356, p("M-34 0L0 -96L34 0z", R[0]) + p("M-24 -8L0 -78L24 -8z", "#FFFAF2") + ln("M-10 -18C0 -30 -8 -36 2 -46M2 -16C10 -26 4 -32 10 -40", B[1], 5)),
    play: (s) => (A(s, ".me", [{ transform: "translate(-80px,-10px) rotate(40deg)" }, { transform: "translate(-40px,-10px) rotate(30deg)" }, { transform: "translate(0,-40px) rotate(-6deg)" }, { transform: "translate(0,8px)" }, N].map(O("40% 60%")), 1000, 60), bend(s, ".al", [10, 40, 110], 900, 60), bend(s, ".an", [-10, 10, 70], 900, 60), A(s, ".at", [RO(0), RO(-10), RO(-70), N], 900, 60), A(s, ".sk", POP, 360, 900), 1500),
  },
  slide: {
    svg: () => p("M0 130C120 150 220 330 400 344V372H0z", "#FFFDF8") + p("M0 210C100 230 190 340 300 372H0z", S[0]) + at(334, 340, pine(120), 1) + at(376, 348, pine(84), 1) + g("fk", [[60, 60], [130, 40], [240, 60], [300, 110], [370, 60], [360, 170], [200, 100]].map((q) => at(q[0]!, q[1]!, flake(10))).join("")) + g("me", at(184, 258, `<g transform="rotate(40)">${ln("M-58 6H54C66 6 72 -2 70 -12M-40 6V-10M28 6V-10", W[2], 7) + rc(-52, -18, 92, 9, R[0], 4) + at(-16, 56, man({ k: "a", child: true, top: B[1], top2: B[2], cut: "cap", l: [86, -30], n: [80, -20], a: [70, 10], c: [60, 20], lean: -10 }), 0.62)}</g>`)) + g("sn", ln("M120 230L96 208M112 252L84 240", S[1], 7)),
    play: (s) => (A(s, ".me", [T(-128, -104), T(-60, -56), N], 1100, 60, 0, "ease-in"), A(s, ".sn", [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], 1000, 200), A(s, ".fk", [T(0, -30), T(0, 14), N], 1800, 60, 0, "linear"), A(s, ".me", [N, T(6, 4), N], 400, 1200), 1900),
  },
  glide: {
    svg: () => p("M0 236C80 224 140 246 200 236S330 226 400 238V372H0z", B[1]) + p("M0 190C60 170 120 186 190 178S330 160 400 178V238C330 226 260 246 200 236S80 224 0 236z", G[2]) + ln("M40 330H110M250 346H330M300 262H350M20 270H60", B[0], 5) + clip("M0 0H400V372H0z", g("s0", at(120, 304, swan(), 1.2) + ln("M20 314C50 306 60 318 84 312M34 330C60 324 80 332 104 326", S[0], 5))) + g("s1", at(288, 272, swan(), 0.78) + ln("M218 280C238 274 250 282 262 278", S[0], 4)),
    play: (s) => (A(s, ".s0", [T(-110, 0), N], 1900, 60, 0, "ease-out"), A(s, ".s1", [T(-80, 0), N], 1900, 60, 0, "ease-out"), 1980),
  },
  wander: {
    svg: () => at(18, 34, [[56, 108, C[0], R[0]], [178, 96, "#F0C9A6", W[2]], [320, 112, C[0], B[1]], [104, 236, "#F0C9A6", R[1]], [346, 250, C[0], W[2]]].map((q) => at(q[0] as number, q[1] as number, house(q[2] as string, q[3] as string, B[2]), 0.62)).join("") + g("pa", ln("M20 150C90 130 120 170 170 150S260 90 262 150S170 190 190 230S290 230 268 280S170 300 190 330", TN, 7, 'stroke-dasharray="3 15"')) + g("me", at(200, 372, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [-26, 40], c: [-20, 40], head: -10 }), 0.42)), 0.91),
    play: (s) => (A(s, ".pa", WIPE("t"), 1500, 60, 0, "linear"), A(s, ".me", [T(-170, -210), T(-40, -214), T(62, -210), T(-6, -140), T(76, -90), N], 1700, 60, 0, "linear"), A(s, ".al", [RO(20), RO(-20), RO(20), RO(-20), RO(20), N], 1700, 60), A(s, ".an", [RO(-20), RO(20), RO(-20), RO(20), RO(-20), N], 1700, 60), 1900),
  },
  roam: {
    svg: () => clip("M0 60H400V372H0z", p("M0 190L70 130L140 180L230 110L330 176L400 140V260H0z", B[0]) + rc(0, 214, 400, 158, G[1]) + p("M0 214C100 200 260 232 400 208V250H0z", G[0]) + ln("M20 300L26 284L32 300M330 340L336 322L342 340M140 356L146 340L152 356", G[2], 5)) + g("h0", at(270, 270, horse(M[1], M[2], M[3]), 0.6)) + g("h1", at(110, 290, horse(W[0], W[1], W[3]), 0.7)) + g("h2", at(238, 356, horse(W[2], W[3], K), 0.92)) + g("du", at(120, 356, cloud(80), 0.4) + at(28, 292, cloud(80), 0.3)),
    play: (s) => (["h0", "h1", "h2"].forEach((k, i) => A(s, "." + k, [T(-70, 0), T(-52, -10), T(-36, 0), T(-20, -10), N], 1700 - i * 150, 60 + i * 60)), A(s, ".du", [{ opacity: 0 }, { opacity: 0.8 }, { opacity: 0.3 }, { opacity: 1 }], 1500, 200), 1850),
  },
  dash: {
    svg: () => at(14, 14, g("bu", at(290, 360, bus(), 0.74)) + g("me", at(106, 372, man({ k: "a", top: R[0], dress: R[0], cut: "long", hair: 1, lean: 20, head: -8, a: [60, 86], c: [-54, 80], l: [58, -60], n: [-40, -62] }), 0.84)) + g("sp", speed(8, 180, 30)), 0.96),
    play: (s) => (walk(s, "a", -90, 760, 60, 5, 1), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 900, 300), A(s, ".bu", [N, T(0, -4), N, T(0, -4), N], 900, 60), 1500),
  },
  flee: {
    svg: () => at(16, 32, rc(6, 150, 62, 180, M[2]) + rc(76, 110, 56, 220, M[3]) + p("M6 150L24 130L38 150L52 126L68 150z", M[2]) + p("M76 110L96 84L108 108L132 92V120H76z", M[3]) + [[16, 170], [42, 170], [16, 210], [42, 210], [86, 140], [110, 140], [86, 180], [110, 180]].map((q) => rc(q[0]!, q[1]!, 14, 22, "#D98055")).join("") + g("fi", at(40, 146, fire(0.8)) + at(108, 104, fire(0.7))) + g("sm", at(74, 90, smoke(80, M[2]), 1)) + g("me", at(330, 372, man({ k: "a", top: B[1], top2: B[2], hair: 1, lean: 16, a: [56, 80], c: [-44, 70], l: [50, -50], n: [-36, -60] }), 0.8)) + g("wo", at(236, 372, man({ k: "b", top: R[0], dress: R[0], cut: "scarf", lean: 14, a: [50, 60], c: [20, 20], l: [44, -46], n: [-34, -60] }), 0.76)) + g("ki", at(166, 372, man({ k: "e", child: true, top: G[1], top2: G[2], hair: 0, lean: 14, a: [70, 20], c: [-40, 70], l: [48, -50], n: [-36, -60] }), 0.52)), 0.91),
    play: (s) => (walk(s, "a", -90, 1500, 60, 6, 1), walk(s, "b", -80, 1500, 60, 6, 1), walk(s, "e", -70, 1500, 60, 7, 1), A(s, ".fi", [SC(1, 0.9), SC(1, 1.12), SC(1, 0.9), SC(1, 1.1), N].map(O("50% 100%")), 1700, 60), A(s, ".sm", [T(0, 14), T(4, 0), N], 1700, 60), 1850),
  },
  chase: {
    svg: () => g("do", at(112, 300, dogRun(), 0.98)) + g("ca", at(308, 306, catRun("#D98055", "#B9683F"), 0.86)) + g("sp", ln("M10 236H52M2 262H30", TN, 7)) + g("lf", ln("M40 364H110M180 368H230M300 364H350", M[2], 5)),
    play: (s) => (A(s, ".do", [T(-90, 0), T(-60, -18), T(-34, 0), T(-14, -16), N], 1500, 60), A(s, ".ca", [T(-100, 0), T(-66, -20), T(-40, 0), T(-14, -20), N], 1400, 60), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }], 500, 700), 1700),
  },
  sneak: {
    svg: () => rc(150, 60, 250, 40, R[1], 4) + tx(275, 91, "CINEMA", "#FFFAF2", 32) + rc(166, 100, 218, 272, W[3]) + rc(276, 132, 92, 240, "#1F2B45") + ln("M322 132V372", W[2], 4) + g("gu", at(222, 372, man({ k: "g", top: R[0], top2: R[1], legs: B[3], legs2: K, cut: "cap", hair: 1, a: [52, 40], c: [20, 20] }), 0.86, 0.86)) + g("pa", at(278, 236, rc(-9, -16, 18, 26, "#FFFDF8", 1) + ln("M-5 -8H5M-5 0H5", M[1], 2))) + g("me", at(92, 372, man({ k: "a", top: M[3], top2: "#3D4755", legs: "#4B5163", legs2: "#3D4252", hair: 0, lean: 30, head: -16, a: [70, 70], c: [50, 90], l: [54, -70], n: [-10, -20] }), 0.8)) + g("q", ln("M40 148C44 140 52 138 58 142M28 126C36 114 52 108 66 114", TN, 6)),
    play: (s) => (A(s, ".me", [T(-60, 0), T(-60, -8), T(-30, 0), T(-30, -8), N], 1700, 60), bend(s, ".al", [10, 60, 0, 50], 1700, 60), bend(s, ".an", [0, -30, 20, -20], 1700, 60), A(s, ".ah", [RO(0), RO(12), RO(-6), RO(10), N], 1700, 60), A(s, ".gh", [RO(0), RO(6), N], 1500, 200), A(s, ".q", SHOW, 300, 1200), 1850),
  },
  descend: {
    svg: () => g("c1", at(320, 96, cloud(150), 1) + at(70, 210, cloud(130), 1)) + g("pl", at(200, 170, `<g transform="rotate(20)">${plane()}</g>`, 1.06)) + g("c0", at(150, 126, cloud(120, S[0]), 0.9) + at(300, 246, cloud(120, S[0]), 0.8)) + g("ar", ln("M30 150C90 190 200 300 330 322", TN, 7, 'stroke-dasharray="3 16"') + ln("M298 322L334 324L326 290", TN, 8)) + rc(220, 356, 180, 14, M[3], 3) + ln("M236 363H390", "#FFFAF2", 3, 'stroke-dasharray="16 12"'),
    play: (s) => (A(s, ".pl", [T(-120, -70), N], 1700, 60, 0, "ease-out"), A(s, ".c0", [T(40, 0), N], 1700, 60), A(s, ".c1", [T(20, 0), N], 1700, 60), A(s, ".ar", WIPE("l"), 1300, 400), 1850),
  },
  swing: {
    svg: () => at(17, 32, ln("M0 66C80 40 160 74 240 52S360 40 400 58", W[2], 20) + ln("M60 56C64 40 58 24 70 10M300 48C310 34 304 20 320 6", W[2], 11) + [[30, 40], [92, 36], [180, 40], [262, 34], [352, 28], [388, 40]].map((q, i) => at(q[0]!, q[1]!, leaf(), 0.5, 0.5, i % 2 ? 120 : -130)).join("") + g("a1", ln("M74 236C130 300 210 306 278 244", TN, 7, 'stroke-dasharray="3 15"') + ln("M250 244L282 240L282 272", TN, 8)) + g("mo", at(200, 62, `<g transform="rotate(-30)">${monkey()}</g>`, 1.3), [200, 62]), 0.89),
    play: (s) => (A(s, ".mo", [RO(56), RO(0), RO(60), RO(6), RO(40), N], 1900, 60), A(s, ".a1", WIPE("l"), 600, 600), 1980),
  },
  spin: {
    svg: () => g("me", at(200, 356, man({ f: true, k: "a", top: R[0], dress: R[0], cut: "bun", hair: 0, a: [-84, -4], c: [-84, -4], l: [2, 0], n: [2, 0] }), 0.96)) + g("r0", `<path d="M92 300C110 340 290 340 308 300" fill="none" stroke="${TN}" stroke-width="9" stroke-linecap="round"/>` + ln("M288 296L311 292L318 316", TN, 9)) + g("r1", ln("M134 44C160 24 240 24 266 44", TN, 9) + ln("M136 20L132 47L160 46", TN, 9)),
    play: (s) => (A(s, ".me", [SC(1), SC(0.12, 1), SC(-1, 1), SC(-0.12, 1), SC(1), SC(0.12, 1), SC(-1, 1), SC(-0.12, 1), N].map(O("50% 50%")), 1800, 60, 0, "linear"), A(s, ".r0", WIPE("l"), 700, 300), A(s, ".r1", WIPE("r"), 700, 500), 1950),
  },
  bounce: {
    svg: () => g("tr", ln("M20 366C40 200 100 200 116 366C134 240 196 240 210 366C224 280 270 280 282 366", TN, 7, 'stroke-dasharray="3 15"')) + rc(10, 366, 380, 6, M[2], 3) + g("ba", at(330, 260, ball(46))),
    play: (s) => (A(s, ".tr", WIPE("l"), 1500, 100, 0, "linear"), A(s, ".ba", [T(-310, 60), T(-262, -92, { easing: "ease-in" }), T(-214, 60, { easing: "ease-out" }), T(-166, -50, { easing: "ease-in" }), T(-120, 60, { easing: "ease-out" }), T(-84, -16, { easing: "ease-in" }), T(-48, 60, { easing: "ease-out" }), N], 1750, 60, 0, "linear"), 1900),
  },
  roll: {
    svg: () => p("M0 190H250L230 214H0z", W[0]) + rc(0, 212, 232, 24, W[1]) + rc(170, 236, 24, 136, W[2]) + rc(20, 236, 24, 136, W[2]) + g("nb", at(70, 190, rc(-46, -14, 92, 14, B[1], 3) + rc(-42, -11, 84, 8, "#FFFAF2"))) + g("pe", `<g transform="translate(312 250) rotate(38)">${rc(-70, -13, 116, 26, R[0]) + rc(-70, 3, 116, 10, R[1]) + rc(-84, -13, 16, 26, P[0], 5) + p("M46 -13L82 0L46 13z", "#F0D3B5") + p("M68 -5L82 0L68 5z", K)}</g>`) + g("ar", ln("M170 158C230 130 290 140 306 190", TN, 8, 'stroke-dasharray="3 15"') + ln("M286 172L308 196L326 170", TN, 8)),
    play: (s) => (A(s, ".pe", [{ transform: "translate(-180px,-82px) rotate(-38deg)" }, { transform: "translate(-120px,-82px) rotate(-38deg)", offset: 0.35 }, { transform: "translate(-60px,-80px) rotate(-30deg)", offset: 0.6 }, { transform: "translate(0,0)" }].map(O("50% 50%")), 1300, 60, 0, "ease-in"), A(s, ".ar", WIPE("l"), 600, 900), 1650),
  },
  toss: {
    svg: () => at(74, 372, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [100, 20], c: [20, 20] }), 0.94) + at(330, 372, man({ k: "b", top: R[0], dress: R[0], cut: "bun", hair: 1, a: [104, 24], c: [84, 40] }), 0.9, -0.9) + g("ar", ln("M146 150C176 60 240 60 268 140", TN, 7, 'stroke-dasharray="3 15"')) + g("ky", at(204, 72, `<g transform="rotate(24)">${`<circle r="14" fill="none" stroke="${M[1]}" stroke-width="5"/>`}<g transform="translate(4 22) scale(.34)">${key()}</g></g>`, 1.2)),
    play: (s) => (bend(s, ".aa", [20, 10, 120], 700, 60), A(s, ".ky", [{ transform: "translate(-64px,94px) rotate(0deg)" }, { transform: "translate(-64px,94px) rotate(0deg)", offset: 0.2 }, { transform: "translate(0,0) rotate(200deg)", offset: 0.55 }, { transform: "translate(60px,74px) rotate(360deg)", offset: 0.85 }, { transform: "translate(60px,74px) rotate(360deg)" }], 1500, 100, 0, "linear"), A(s, ".ky", [{ transform: "translate(60px,74px)", opacity: 1 }, { transform: "translate(60px,74px)", opacity: 0, offset: 0.5 }, { transform: "none", opacity: 0, offset: 0.51 }, { transform: "none", opacity: 1 }], 400, 1600), A(s, ".ar", WIPE("l"), 700, 450), 2000),
  },
  lean: {
    svg: () => at(-84, -4, rc(286, 40, 114, 332, G[0]) + rc(286, 40, 16, 332, G[1]) + g("dr", ln("M320 40V96M352 40V130M378 40V80", G[2], 9)) + g("me", at(196, 372, man({ k: "a", top: C[0], top2: C[1], legs: B[2], legs2: B[3], hair: 1, a: [22, 100], c: [26, 90], l: [-4, 0], n: [22, -40] }), 1, -1, 17)) + g("pt", at(276, 176, p("M-12 -30C4 -40 14 -10 8 10C14 30 -2 40 -10 26C-18 10 -20 -16 -12 -30z", G[0])))),
    play: (s) => (A(s, ".me", [RO(-17), RO(-17), RO(3), N].map(O("50% 100%")), 900, 60), A(s, ".pt", POP, 420, 1050), 1600),
  },
  kneel: {
    svg: () => g("bd", at(262, 340, bed(W[1], B[1]), 0.84)) + g("me", at(98, 408, man({ k: "a", top: R[0], top2: R[1], hair: 0, lean: 62, head: 6, a: [70, 10], c: [100, 30], l: [30, -110], n: [4, -96] }), 0.98)) + g("li", p("M196 344L330 318V372H330z", "#F3C9A8", 'opacity=".45"') + at(176, 346, rc(-24, -8, 34, 16, K, 4) + p("M8 -12H22V12H8z", M[1]))) + g("ba", at(318, 350, ball(20))),
    play: (s) => (A(s, ".at", [RO(0), RO(6), RO(70), N], 1000, 60), A(s, ".me", [T(0, -30), N], 700, 60), A(s, ".li", SHOW, 300, 1000), A(s, ".ba", SHOW, 300, 1250), 1650),
  },
  march: {
    svg: () => [[56, 0], [134, 1], [212, 2]].map((q, i) => at(q[0]!, 372, man({ k: "abe"[i]!, top: G[1], top2: G[2], legs: G[2], legs2: "#2F5B4B", shoe: K, cut: "cap", a: [-34, 10], c: [44, 14], l: [46, -4], n: [-14, 0] }), 0.86)).join("") + g("fl", at(290, 372, man({ k: "x", top: G[1], top2: G[2], legs: G[2], legs2: "#2F5B4B", shoe: K, cut: "cap", a: [60, 60], c: [50, 70], l: [46, -4], n: [-14, 0] }), 0.86) + ln("M332 330V34", W[2], 7) + g("cl", p("M328 40C298 30 278 52 248 40V104C278 116 298 94 328 104z", R[0]))),
    play: (s) => (["a", "b", "e", "x"].forEach((k) => (A(s, "." + k, [T(-40, 0), T(-30, -4), T(-20, 0), T(-10, -4), N], 1700, 60, 0, "linear"), bend(s, `.${k}l`, [-14, 46, -14, 46, -14], 1700, 60), bend(s, `.${k}n`, [46, -14, 46, -14, 46], 1700, 60))), ["a", "b", "e"].forEach((k) => (bend(s, `.${k}a`, [44, -34, 44, -34, 44], 1700, 60), bend(s, `.${k}c`, [-34, 44, -34, 44, -34], 1700, 60))), A(s, ".cl", [{ transform: "skewY(4deg)" }, { transform: "skewY(-4deg)" }, { transform: "skewY(3deg)" }, N].map(O("100% 50%")), 1700, 60), 1850),
  },
  trek: {
    svg: () => p("M60 372L250 40L400 250V372z", M[2]) + p("M250 40L400 250V372H300L270 180z", M[3]) + p("M250 40L204 122L232 112L250 132L272 108L292 98z", "#FFFDF8") + g("pa", ln("M150 356C220 340 330 330 300 296S190 270 220 232S290 200 256 170S240 130 250 80", TN, 7, 'stroke-dasharray="4 14"')) + g("fl", at(250, 42, flag(R[0], 40), 0.8)) + g("me", at(92, 372, man({ k: "a", top: R[0], top2: R[1], legs: W[2], legs2: W[3], hair: 0, cut: "cap", lean: 10, a: [46, 40], c: [30, 40], l: [40, -30], n: [-22, -10], back: rc(-54, -92, 42, 76, G[1], 10) + rc(-54, -48, 42, 10, G[2]) + rc(-56, -104, 46, 16, B[1], 8) }), 0.96) + ln("M144 210L158 372", W[2], 6)),
    play: (s) => (A(s, ".me", [T(-36, 0), T(-24, -4), T(-14, 0), T(-6, -4), N], 1600, 60), bend(s, ".al", [-10, 40, -10], 1600, 60), bend(s, ".an", [30, -22, 30], 1600, 60), A(s, ".pa", WIPE("b"), 1300, 300, 0, "linear"), A(s, ".fl", RISE.map(O("50% 100%")), 360, 1500), 1900),
  },
  linger: {
    svg: () => at(200, 372, table(150, 96), 1) + at(82, 372, seated({ k: "a", top: B[1], top2: B[2], hair: 2, a: [46, 70], c: [30, 60] }, W[1], W[2]), 0.86) + at(318, 372, seated({ k: "b", top: R[0], top2: R[1], cut: "long", hair: 0, a: [50, 60], c: [30, 60] }, W[1], W[2]), 0.86, -0.86) + at(172, 276, cup(C[0], C[1]), 0.5) + at(232, 276, cup(C[0], C[1]), 0.5, -0.5) + g("ck", at(200, 84, clock(56, 330, 180, "#FFFAF2"))) + g("ar", `<path d="M200 6A78 78 0 1 1 132 45" fill="none" stroke="${TN}" stroke-width="7" stroke-linecap="round"/>` + ln("M130 20L129 48L156 44", TN, 7)),
    play: (s) => (A(s, ".mh", [RO(-1080), N], 1700, 60, 0, "linear"), A(s, ".hh", [RO(-90), N], 1700, 60, 0, "linear"), A(s, ".ah", [RO(0), RO(6), RO(0), RO(6), N], 1700, 60), A(s, ".bh", [RO(4), RO(0), RO(6), RO(0), N], 1700, 60), A(s, ".ar", SHOW, 400, 800), 1900),
  },
  vanish: {
    svg: () => at(200, 372, table(230, 80), 1) + at(200, 292, topHat(), 1) + clip("M0 0H400V214H0z", g("ra", at(200, 214, rabbit(), 1))) + g("gh", `<g transform="translate(200 214)" fill="none" stroke="${M[1]}" stroke-width="4" stroke-dasharray="8 8" stroke-linejoin="round"><path d="M-24 -74C-34 -110 -26 -132 -16 -130C-4 -126 -4 -98 -6 -84C-2 -86 2 -86 6 -84C4 -98 4 -126 16 -130C26 -132 34 -110 24 -74C36 -60 34 -42 24 -38C38 -28 38 -12 34 0H-34C-38 -12 -38 -28 -24 -38C-34 -42 -36 -60 -24 -74z"/></g>`) + g("pf", [[126, 84], [274, 84], [104, 150], [296, 150], [200, 48]].map((q) => at(q[0]!, q[1]!, glint(17))).join("")),
    play: (s) => (A(s, ".ra", [T(0, 90, { opacity: 1 }), T(0, 0, { opacity: 1, offset: 0.35 }), T(0, 0, { opacity: 1, offset: 0.6 }), { opacity: 0 }], 1400, 60), A(s, ".gh", SHOW, 300, 1150), A(s, ".pf", POP, 460, 1050), 1700),
  },
  accompany: {
    svg: () => rc(236, 120, 150, 252, "#FFFDF8", 4) + rc(340, 120, 46, 252, "#EADCC8", 4) + rc(228, 108, 166, 16, M[1], 3) + rc(302, 60, 18, 50, R[0], 2) + rc(286, 76, 50, 18, R[0], 2) + [0, 1].map((r) => [0, 1, 2].map((i) => rc(252 + i * 44, 142 + r * 50, 28, 32, S[0], 2)).join("")).join("") + rc(284, 284, 54, 88, B[1], 2) + ln("M311 284V372", "#FFFAF2", 3) + g("tw", at(74, 372, man({ k: "a", top: B[0], dress: B[0], cut: "bun", hair: 0, a: [30, 60], c: [30, 40], l: [18, -6], n: [-16, -8] }), 0.82) + at(146, 372, man({ k: "b", top: R[0], dress: R[0], cut: "long", hair: 1, a: [-16, 60], c: [-40, 70], l: [18, -6], n: [-16, -8] }), 0.86)),
    play: (s) => (A(s, ".tw", [T(-70, 0), T(-52, -3), T(-34, 0), T(-16, -3), N], 1700, 60, 0, "linear"), ["a", "b"].forEach((k) => (bend(s, `.${k}l`, [-16, 18, -16, 18, -16], 1700, 60), bend(s, `.${k}n`, [18, -16, 18, -16, 18], 1700, 60))), A(s, ".bh", [RO(0), RO(8), RO(0), N], 1200, 400), 1850),
  },
};
