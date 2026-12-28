/* Stage 7, part 4: places and ways to travel */
import { A, at, B, C, ci, DROP, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, backOf, ball, bank, barbell, barn, bike, bust, car, cloud, compass, cow, dumbbell, factory, fence, flag, frame, mapSheet, moon, mountain, palm, pin, pine, plane, popcorn, sheep, ship, signpost, tower, tree, truck, waterTop } from "../props";

const hut = (c: string, c2: string, d: string = W[2]) => rc(-30, -40, 60, 40, C[0]) + rc(8, -40, 22, 40, C[1]) + p("M-40 -38L0 -76L40 -38z", c) + p("M0 -76L40 -38H8z", c2) + rc(-10, -26, 18, 26, d, 2) + rc(14, -30, 11, 11, "#F3C9A8", 1);

export const PICS: Record<string, Pic> = {
  museum: {
    svg: () => g("a", at(86, 372, rc(-46, -92, 92, 92, M[2], 3) + rc(-54, -100, 108, 13, M[1], 2)) + at(86, 214, bust({ cut: "beard", grey: true }), 1.0)) + g("b", at(210, 372, rc(-40, -70, 80, 70, M[2], 3) + rc(-48, -78, 96, 13, M[1], 2) + p("M-14 -80H14C44 -110 44 -150 16 -172V-190H24V-200H-24V-190H-16V-172C-44 -150 -44 -110 -14 -80z", W[1]) + p("M-37 -134C-36 -124 -34 -116 -30 -108H30C34 -116 36 -124 37 -134z", R[0]) + ln("M-30 -146H30", C[0], 5))) + g("c", at(328, 118, frame(p("M-60 46L-20 -6L6 24L24 4L60 46z", G[1]) + ci(30, -18, 11, "#E38C74"), 124, 104, W[0], S[0]))) + g("rp", rc(262, 262, 9, 110, W[1]) + rc(376, 262, 9, 110, W[1]) + ci(266, 258, 9, W[0]) + ci(380, 258, 9, W[0]) + ln("M266 274C290 326 356 326 380 274", R[0], 9)),
    play: (s) => (A(s, ".a", RISE, 480, 60), A(s, ".b", RISE, 480, 380), A(s, ".c", DROP(60), 440, 750), A(s, ".rp", FROM(40, 0), 420, 1100), 1650),
  },
  theater: {
    svg: () => rc(16, 308, 368, 64, W[1], 3) + rc(16, 308, 368, 12, W[2], 3) + g("m1", at(112, 308, man({ k: "a", cut: "short", hair: 1, top: B[1], legs: B[2], a: [70, 60], c: [-30, -10], lean: 40, head: 20 }), 0.68)) + g("m2", at(216, 308, man({ k: "b", cut: "bun", hair: 0, top: P[0], dress: P[0], a: [70, 60], c: [-30, -10], lean: 40, head: 20 }), 0.68)) + g("cl", p("M16 34H112C112 120 84 200 60 222C66 260 62 290 58 308H16z", R[0]) + ln("M40 40V300M68 40C68 130 56 190 44 222", R[1], 7)) + g("cr", p("M384 34H288C288 120 316 200 340 222C334 260 338 290 342 308H384z", R[0]) + ln("M360 40V300M332 40C332 130 344 190 356 222", R[1], 7)) + p("M8 20H392V62C360 84 330 84 304 62C276 84 226 84 200 62C174 84 124 84 96 62C70 84 40 84 8 62z", R[1]) + rc(8, 14, 384, 14, W[0], 4),
    play: (s) => (A(s, ".cl", [SC(1.9, 1), SC(1.9, 1, { offset: 0.2 }), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 1100, 60, 0, IO), A(s, ".cr", [SC(1.9, 1), SC(1.9, 1, { offset: 0.2 }), N].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 1100, 60, 0, IO), A(s, ".at", [RO(0), RO(0, { offset: 0.4 }), N], 900, 900, 0, IO), A(s, ".bt", [RO(0), RO(0, { offset: 0.4 }), N], 900, 900, 0, IO), 2000),
  },
  cinema: {
    svg: () => g("bm", p("M200 372L56 46H344z", "#F3C9A8", 'opacity=".14"')) + g("sc", rc(46, 34, 308, 176, C[0], 4) + rc(54, 42, 292, 160, B[3], 2) + at(150, 190, car(R[0], R[1]), 0.62) + at(278, 194, mountain(150, 110, M[1], M[2])) + at(100, 82, moon(17))) + [[60, 336, B[0], 1], [146, 336, P[0], 0], [232, 336, G[0], 3], [318, 336, C[1], 0]].map((q) => g("p", at(q[0] as number, q[1] as number, backOf(q[2] as string, HAIR[q[3] as number]!), 0.76) + rc((q[0] as number) - 40, 330, 80, 42, R[1], 10))).join("") + g("pc", at(366, 364, popcorn(), 0.86)),
    play: (s) => (A(s, ".p", FROM(0, 40), 360, 60, 90), A(s, ".pc", FROM(30, 0), 380, 450), A(s, ".sc", [{ opacity: 0 }, { opacity: 0.6 }, { opacity: 0.2 }, { opacity: 1 }], 700, 700), A(s, ".bm", SHOW, 260, 700), 1650),
  },
  gym: {
    svg: () => g("a", at(168, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: R[0], legs: K, bare: true, a: [-150, -28], c: [-150, -28], l: [-16, 0], n: [-16, 0] }), 1.0)) + g("bb", at(168, 58, barbell(), 1.12)) + g("rk", rc(306, 226, 80, 9, M[1], 3) + rc(306, 296, 80, 9, M[1], 3) + rc(306, 200, 9, 172, M[2]) + rc(378, 200, 9, 172, M[2]) + at(346, 212, dumbbell(), 0.33) + at(346, 282, dumbbell(R[0], R[1]), 0.33) + at(346, 354, dumbbell(B[1], B[2]), 0.38)),
    play: (s) => (A(s, ".rk", SHOW, 280, 60), A(s, ".a", SHOW, 280, 60), A(s, ".bb", [T(0, 90, { opacity: 0 }), T(0, 90, { opacity: 1, offset: 0.12 }), T(0, 0, { offset: 0.4 }), T(0, 90, { offset: 0.62 }), T(0, -6, { offset: 0.9 }), { transform: "none", opacity: 1 }], 1700, 150, 0, IO), A(s, ".aa", [RO(62), RO(62, { offset: 0.12 }), RO(150, { offset: 0.4 }), RO(62, { offset: 0.62 }), N], 1700, 150, 0, IO), A(s, ".ac", [RO(-62), RO(-62, { offset: 0.12 }), RO(-150, { offset: 0.4 }), RO(-62, { offset: 0.62 }), N], 1700, 150, 0, IO), A(s, ".ab", [RO(110), RO(110, { offset: 0.12 }), RO(28, { offset: 0.4 }), RO(110, { offset: 0.62 }), N], 1700, 150, 0, IO), A(s, ".ad", [RO(-110), RO(-110, { offset: 0.12 }), RO(-28, { offset: 0.4 }), RO(-110, { offset: 0.62 }), N], 1700, 150, 0, IO), 2050),
  },
  club: {
    svg: () => g("sh", p("M200 26L330 62C334 190 296 268 200 316C104 268 66 190 70 62z", C[0]) + p("M200 44L314 76C316 184 284 252 200 296C116 252 84 184 86 76z", B[1]) + p("M200 44L314 76C316 184 284 252 200 296z", B[2])) + g("bl", at(200, 176, ball(54))) + g("tx", tx(200, 108, "F.C.", "#FFFAF2", 42)) + g("rb", p("M44 282H356V334H44z", R[0]) + p("M44 282L18 296L38 308L18 322L44 334z", R[1]) + p("M356 282L382 296L362 308L382 322L356 334z", R[1]) + tx(200, 322, "MEMBER", "#FFFAF2", 38)),
    play: (s) => (A(s, ".sh", DROP(80), 480, 60), A(s, ".bl", [{ transform: "translate(-120px,60px) rotate(-220deg)", opacity: 0 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 700, 450), A(s, ".tx", SHOW, 280, 950), A(s, ".rb", [SC(0, 1, { opacity: 0 }), SC(1.04, 1, { opacity: 1 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 480, 1150), 1750),
  },
  factory: {
    svg: () => g("fc", at(150, 296, factory(), 0.98)) + rc(16, 344, 368, 26, M[3], 12) + [40, 88, 136, 184, 232, 280, 328].map((x) => ci(x + 16, 357, 8, M[1])).join("") + g("cr", at(86, 344, car(M[0], M[1]), 0.5) + at(206, 344, car(R[0], R[1]), 0.5) + at(326, 344, car(R[0], R[1]), 0.5)),
    play: (s) => (A(s, ".fc", RISE, 540, 60), A(s, ".pf", [T(-16, 40, { opacity: 0 }), { transform: "none", opacity: 1 }, T(8, -8, { opacity: 0.7 }), { transform: "none", opacity: 1 }], 1300, 500), A(s, ".cr", [T(-190, 0, { opacity: 0 }), T(-170, 0, { opacity: 1, offset: 0.1 }), { transform: "none", opacity: 1 }], 1400, 500, 0, "linear"), 2000),
  },
  farm: {
    svg: () => g("tr", at(354, 300, tree(200), 1)) + g("br", at(128, 300, barn(), 1.3)) + g("fn", at(300, 300, fence(5), 1)) + p("M8 300C120 286 280 286 392 300V372H8z", G[1]) + p("M8 340C120 326 280 326 392 340V372H8z", G[2]) + g("cw", at(110, 364, cow(), 0.66)) + g("sp", at(248, 362, sheep(), 0.78) + at(338, 350, sheep(), 0.66)),
    play: (s) => (A(s, ".br", RISE, 520, 60), A(s, ".tr", RISE, 420, 300), A(s, ".fn", RISE, 380, 480), A(s, ".cw", FROM(-80, 0), 560, 750, 0, "ease-out"), A(s, ".sp", FROM(80, 0), 560, 950, 0, "ease-out"), 1650),
  },
  village: {
    svg: () => g("mt", at(120, 300, mountain(270, 230, M[1], M[2])) + at(290, 300, mountain(250, 180, M[2], M[3]))) + p("M4 300C100 262 300 262 396 300V372H4z", G[1]) + p("M4 340C120 316 280 320 396 344V372H4z", G[2]) + [[70, 322, R[0], R[1], 0.8], [154, 306, W[1], W[2], 0.7], [234, 308, R[0], R[1], 0.72], [122, 362, B[1], B[2], 0.94], [284, 356, W[1], W[2], 0.92]].map((q) => g("h", at(q[0] as number, q[1] as number, hut(q[2] as string, q[3] as string), q[4] as number))).join("") + g("t", at(204, 366, pine(80)) + at(350, 334, pine(76)) + at(28, 362, pine(70))),
    play: (s) => (A(s, ".mt", RISE, 560, 60), A(s, ".h", RISE, 380, 480, 150), A(s, ".t", RISE, 380, 1250), 1750),
  },
  bridge: {
    svg: () => p("M0 372V216H64V372z", G[2]) + p("M336 372V216H400V372z", G[2]) + g("wt", at(6, 320, waterTop(388, 52))) + g("bg", p("M30 216C130 150 270 150 370 216V246H346C346 296 340 330 336 344H298C298 266 262 236 200 236C138 236 102 266 102 344H64C60 330 54 296 54 246H30z", M[1]) + p("M30 216C130 150 270 150 370 216V230C270 166 130 166 30 230z", M[2]) + ln("M78 262H98M66 292H88M316 262H336M312 292H336M136 210H160M240 210H264M184 198H214", M[2], 5)) + g("a", at(206, 176, man({ k: "a", top: R[0], a: [16, 20], c: [-14, 20], l: [16, 4], n: [-14, 14], back: rc(-46, -92, 32, 58, G[1], 10) }), 0.42)),
    play: (s) => (A(s, ".bg", RISE, 620, 60), A(s, ".w1", [T(-14, 0), T(10, 0), N], 1700, 60, 0, IO), A(s, ".w2", [T(14, 0), T(-10, 0), N], 1700, 60, 0, IO), walk(s, "a", -150, 1200, 650, 6), A(s, ".a", [T(-160, 36, { opacity: 0 }), T(-120, 20, { opacity: 1, offset: 0.2 }), T(-60, 4, { offset: 0.6 }), { transform: "none", opacity: 1 }], 1200, 650, 0, "linear"), 1950),
  },
  tower: {
    svg: () => [[44, 70], [92, 104], [300, 92], [350, 62]].map((q, i) => g("ct", at(q[0]!, 372, tower(44, q[1]!, [M[1], M[2], M[2], M[1]][i]!, M[3], 2, 26)))).join("") + g("tw", p("M182 372L190 150H210L218 372z", M[0]) + p("M203 150H210L218 372H206z", M[1]) + p("M146 118H254L238 152H162z", B[1]) + p("M212 118H254L238 152H208z", B[2]) + rc(156, 96, 88, 24, S[0], 3) + ln("M178 96V120M200 96V120M222 96V120", B[1], 4) + p("M150 98C158 74 242 74 250 98z", R[0]) + rc(197, 26, 6, 52, M[1]) + ci(200, 24, 7, R[0])) + g("vw", ln("M136 132L60 236M264 132L340 244", TN, 8, 'stroke-dasharray="2 17"')),
    play: (s) => (A(s, ".ct", RISE, 380, 60, 80), A(s, ".tw", RISE, 760, 350), A(s, ".vw", WIPE("t"), 520, 1250), 1850),
  },
  border: {
    svg: () => p("M0 300H196V372H0z", G[1]) + p("M204 300H400V372H204z", W[1]) + g("ds", ln("M200 40V372", TN, 9, 'stroke-dasharray="20 16"')) + g("f1", at(74, 300, flag(B[1], 200), 0.98)) + g("f2", at(280, 300, flag(R[0], 200), 0.98)) + g("bt", rc(136, 238, 18, 62, M[2]) + rc(130, 292, 30, 10, M[3])) + g("br", rc(140, 244, 128, 15, C[0], 7) + [0, 1, 2].map((i) => rc(164 + i * 38, 244, 19, 15, R[0])).join(""), [145, 251], 'style="transform-box:view-box;transform-origin:145px 251px;transform:rotate(-46deg)"') + g("cr", at(128, 356, car(C[0], C[1]), 0.62)) + g("ar", arrow(222, 336, 290, 336, TN, 12)),
    play: (s) => (A(s, ".f1", RISE, 420, 60), A(s, ".f2", RISE, 420, 200), A(s, ".ds", WIPE("t"), 520, 350), A(s, ".br", [RO(0), RO(0, { offset: 0.45 }), RO(-46)], 1200, 350, 0, IO), A(s, ".cr", [T(-120, 0, { opacity: 0 }), T(-30, 0, { opacity: 1 }), { transform: "none", opacity: 1 }], 1100, 350, 0, "ease-out"), A(s, ".ar", FROM(-40, 0), 400, 1500), 1950),
  },
  area: {
    svg: () => { const bl = (x: number, y: number, w: number, h: number, c: string) => rc(x, y, w, h, c, 5); return g("mp", rc(20, 40, 360, 320, C[1], 10) + [bl(34, 54, 78, 66, C[2]), bl(126, 54, 84, 66, C[2]), bl(290, 54, 76, 66, C[2]), bl(34, 136, 78, 84, C[2]), bl(34, 236, 78, 110, C[2]), bl(290, 292, 76, 54, C[2]), bl(126, 292, 84, 54, C[2])].join("") + bl(224, 54, 52, 66, C[2]) + bl(224, 292, 52, 54, C[2])) + g("pk", bl(126, 136, 150, 140, G[0]) + bl(290, 136, 76, 140, G[0]) + at(162, 212, tree(60)) + at(204, 200, tree(54)) + at(246, 214, tree(62)) + at(184, 266, tree(54)) + at(236, 268, tree(56)) + at(312, 206, tree(56)) + at(346, 218, tree(58)) + at(330, 268, tree(56))) + g("rg", `<rect x="118" y="128" width="256" height="156" rx="16" fill="none" stroke="${TN}" stroke-width="9"/>`); },
    play: (s) => (A(s, ".mp", SHOW, 380, 60), A(s, ".pk", SHOW, 380, 450), A(s, ".rg", [SC(1.3, 1.3, { opacity: 0 }), SC(0.97, 0.97, { opacity: 1 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 560, 900), A(s, ".rg", [{ opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 500, 1450), 2000),
  },
  region: {
    svg: () => g("mp", p("M52 96L150 62L196 104L178 190L112 214L40 178z", M[1]) + p("M112 222L182 198L238 236L222 334L126 352L78 292z", M[2]) + p("M246 232L330 200L372 268L336 344L232 336z", M[1])) + g("rg", p("M204 104L300 60L368 112L330 192L244 224L186 190z", R[0])) + g("cl", at(276, 116, cloud(124, S[0])) + ln("M240 150l-9 30M270 152l-9 30M300 152l-9 30M330 148l-9 30", B[0], 8)),
    play: (s) => (A(s, ".mp", SHOW, 380, 60), A(s, ".rg", SHOW, 380, 60), A(s, ".rg", [N, T(0, -14), T(0, -14), N], 900, 500), A(s, ".cl", FROM(70, 0), 520, 950), A(s, ".cl", [N, T(0, 6), N], 500, 1500), 2100),
  },
  center: {
    svg: () => ci(200, 214, 158, C[1]) + ci(200, 214, 112, C[2]) + ci(200, 214, 62, C[0]) + ln("M200 56V152M200 276V372M42 214H138M262 214H358M88 102L156 170M244 258L312 326M312 102L244 170M156 258L88 326", "var(--pw,#FFFAF2)", 8) + [[118, 142], [282, 142], [118, 286], [282, 286], [96, 200], [304, 228], [186, 90], [214, 338]].map((q) => rc(q[0]! - 9, q[1]! - 9, 18, 18, M[1], 3)).join("") + g("ms", at(200, 254, rc(-38, -8, 76, 8, W[2], 2) + [-27, -9, 9, 27].map((x) => rc(x - 5, -34, 10, 27, W[0])).join("") + p("M-42 -33L0 -56L42 -33z", W[1]))) + g("pn", at(200, 194, pin(0.95))) + g("rg", `<circle cx="200" cy="214" r="62" fill="none" stroke="${TN}" stroke-width="9"/>`),
    play: (s) => (A(s, ".rg", [SC(2.55, 2.55, { opacity: 0 }), SC(2.55, 2.55, { opacity: 1, offset: 0.2 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1100, 60, 0, IO), A(s, ".ms", POP, 380, 1000), A(s, ".pn", DROP(110), 480, 1200), 1800),
  },
  edge: {
    svg: () => p("M0 208H236L222 236L244 262L216 300L236 336L222 372H0z", M[2]) + p("M0 208H236L228 224H0z", G[1]) + p("M196 224H228L222 236L244 262L216 300L236 336L222 372H176C190 330 170 290 192 262z", M[3]) + g("a", at(150, 208, man({ k: "a", top: R[0], a: [84, 10], c: [-70, -10], l: [10, -30], n: [26, -34], lean: -18, head: 6 }), 0.62)) + g("st", [[262, 270, 9], [276, 312, 7], [258, 346, 8]].map((q) => p(`M${q[0]! - q[2]!} ${q[1]!}L${q[0]!} ${q[1]! - q[2]!}L${q[0]! + q[2]!} ${q[1]! - 2}L${q[0]! + 3} ${q[1]! + q[2]!}z`, M[1])).join("")) + g("sg", at(334, 176, p("M-46 40L0 -44L46 40z", R[0]) + rc(-6, -14, 12, 30, "#FFFAF2", 4) + ci(0, 26, 6, "#FFFAF2"))),
    play: (s) => (walk(s, "a", -130, 900, 60, 4), A(s, ".at", [RO(0), RO(0, { offset: 0.5 }), RO(18, { offset: 0.65 }), RO(-26, { offset: 0.85 }), N], 1500, 60, 0, IO), A(s, ".aa", [RO(-10), RO(-10, { offset: 0.5 }), RO(-120, { offset: 0.7 }), N], 1500, 60), A(s, ".st", [T(-24, -70, { opacity: 0 }), T(-16, -40, { opacity: 1 }), { transform: "none", opacity: 1 }], 640, 950, 0, "ease-in"), A(s, ".sg", POP, 440, 1300), 1900),
  },
  ship: {
    svg: () => g("sm", ci(150, 112, 14, M[1]) + ci(128, 92, 19, M[1]) + ci(96, 82, 15, M[2])) + g("sh", at(200, 304, ship(), 1.06)) + g("wt", at(8, 290, waterTop(384, 82))),
    play: (s) => (A(s, ".sh", [T(-150, 6, { opacity: 0 }), T(-110, 0, { opacity: 1 }), T(-60, 6), T(-20, 0), { transform: "none", opacity: 1 }], 1700, 60, 0, "ease-out"), A(s, ".sm", [T(-150, 20, { opacity: 0 }), T(-100, 10, { opacity: 1 }), { transform: "none", opacity: 1 }], 1700, 60, 0, "ease-out"), A(s, ".w1", [T(18, 0), T(-10, 4), T(10, 0), N], 1700, 60, 0, IO), A(s, ".w2", [T(-18, 0), T(10, 4), T(-10, 0), N], 1700, 60, 0, IO), 1900),
  },
  boat: {
    svg: () => g("bt", at(214, 320, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [66, 20], c: [60, 24], l: [84, -60], n: [78, -56], lean: -12 }), 0.82) + p("M70 262H346C336 306 300 324 270 324H140C108 322 80 300 70 262z", W[1]) + p("M70 262H346L342 276H75z", W[0]) + g("or", ln("M250 226L120 344", W[2], 10) + p("M128 326L140 340L104 372L86 366L92 348z", W[2]), [236, 238])) + g("wt", at(8, 304, waterTop(384, 68))),
    play: (s) => (A(s, ".bt", [T(-90, 0, { opacity: 0 }), T(-64, 3, { opacity: 1 }), T(-36, 0), T(-12, 3), { transform: "none", opacity: 1 }], 1700, 60, 0, IO), A(s, ".or", [RO(0), RO(-24), RO(10), RO(-24), RO(10), N], 1700, 60, 0, IO), A(s, ".at", [RO(12), RO(-20), RO(12), RO(-20), N], 1700, 60, 0, IO), A(s, ".w1", [T(18, 0), T(-10, 3), T(10, 0), N], 1700, 60, 0, IO), A(s, ".w2", [T(-18, 0), T(10, 3), T(-10, 0), N], 1700, 60, 0, IO), 1900),
  },
  plane: {
    svg: () => g("pl", at(196, 178, plane(), 1.42)) + p("M10 338H390V360H10z", M[3]) + [30, 100, 170, 240, 310].map((x) => rc(x, 346, 44, 5, C[0])).join("") + g("ln", ln("M30 96H84M14 128H58", M[1], 8)),
    play: (s) => (A(s, ".pl", [{ transform: "translate(-190px,-90px) rotate(8deg)", opacity: 0 }, { transform: "translate(-120px,-50px) rotate(6deg)", opacity: 1, offset: 0.25 }, { transform: "translate(-30px,-8px) rotate(-3deg)", offset: 0.75 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1600, 60, 0, "ease-out"), A(s, ".ln", FROM(-40, 0), 420, 1250), 1850),
  },
  truck: {
    svg: () => g("tr", at(200, 340, truck(R[0], B[1]), 1.5)) + rc(8, 340, 384, 8, M[3], 3),
    play: (s) => (A(s, ".tr", [T(-260, 0, { opacity: 0 }), T(-200, 0, { opacity: 1, offset: 0.15 }), T(8, 0, { offset: 0.85 }), { transform: "none", opacity: 1 }], 1400, 60, 0, "ease-out"), A(s, ".wh", [RO(-540), N], 1300, 60, 0, "ease-out"), 1650),
  },
  bike: {
    svg: () => g("bk", at(200, 354, bike(R[0]), 1.62)),
    play: (s) => (A(s, ".bk", [T(-200, 0, { opacity: 0 }), T(-150, 0, { opacity: 1, offset: 0.15 }), { transform: "none", opacity: 1 }], 1300, 60, 0, "ease-out"), A(s, ".wh", [RO(-540), N], 1300, 60, 0, "ease-out"), 1500),
  },
  map: {
    svg: () => g("mp", at(200, 214, mapSheet("M-104 58C-60 20 -40 60 -8 22S40 -10 60 -34"), 1.28)) + g("x", ln("M262 156L292 186M292 156L262 186", R[0], 13)) + g("cm", at(66, 330, compass(36), 1)),
    play: (s) => (A(s, ".mp", [SC(0.2, 1, { opacity: 0 }), SC(0.6, 1, { opacity: 1 }), SC(1.03, 1), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 60, 0, IO), A(s, ".rt", WIPE("l"), 700, 850, 0, "linear"), A(s, ".x", POP, 400, 1450), A(s, ".cm", POP, 400, 700), 1950),
  },
  sign: {
    svg: () => rc(191, 230, 18, 142, M[1]) + g("sg", ci(200, 146, 116, R[0]) + ci(200, 146, 96, "#FFFAF2") + tx(204, 200, "P", B[1], 150)) + g("br", ln("M130 76L270 216", R[0], 21)),
    play: (s) => (A(s, ".sg", DROP(120), 520, 60), A(s, ".br", WIPE("l"), 420, 800), A(s, ".sg", [N, SC(1.04), N], 340, 1250), A(s, ".br", [N, SC(1.04), N], 340, 1250), 1700),
  },
  flag: {
    svg: () => rc(56, 34, 13, 338, W[2], 4) + ci(62, 32, 12, W[1]) + g("fl", p("M69 58C130 34 190 86 260 60C310 42 344 48 372 58V256C344 246 310 240 260 258C190 284 130 232 69 256z", "var(--pw,#FFFAF2)") + ci(220, 158, 56, R[0]) + p("M176 66C200 68 230 70 260 60V258C230 268 200 268 176 260z", "#00000010")),
    play: (s) => (A(s, ".fl", [T(0, 110, { opacity: 0 }), { transform: "none", opacity: 1 }], 600, 60), A(s, ".fl", [N, { transform: "skewY(4deg) scaleX(.96)" }, { transform: "skewY(-3deg)" }, { transform: "skewY(3deg) scaleX(.97)" }, N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 1400, 650), 2150),
  },
  address: {
    svg: () => g("ev", rc(28, 96, 344, 232, C[0], 9) + rc(28, 96, 344, 232, "none") + tx(196, 200, "12 Nile St.", K, 44) + tx(196, 252, "Cairo, Egypt", K, 38) + ln("M72 284H238", C[2], 7)) + g("st", at(328, 138, rc(-28, -32, 56, 64, R[0], 3) + at(0, 4, palm(), 0.2) + ln("M-28 -32H28V32H-28z", "#FFFAF2", 4))) + g("pn", at(200, 84, pin(0.9))),
    play: (s) => (A(s, ".ev", FROM(0, 40), 460, 60), A(s, ".st", POP, 380, 500), A(s, ".pn", DROP(90), 480, 900), 1500),
  },
  direction: {
    svg: () => g("sp", at(132, 372, signpost("CITY", "SEA"), 1.0)) + g("cp", at(304, 272, compass(74))) ,
    play: (s) => (A(s, ".sp", RISE, 480, 60), A(s, ".sp .br", [SC(0, 1), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 380, 480), A(s, ".sp .bl", [SC(0, 1), N].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 380, 700), A(s, ".cp", POP, 420, 650), A(s, ".nd", [RO(-200), RO(60), RO(-34), RO(16), N], 1200, 1000, 0, IO), 2300),
  },
};
