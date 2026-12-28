/* Stage 21, part 2: doctors, illness and the body */
import { A, at, B, bend, C, ci, clip, DRAW, DROP, el, FROM, G, g, HAIR, HIDE, IO, K, ln, M, man, N, NO, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { armchair, bed, bubble, chickenLeg, clock, drop, face, glass, glint, hand, leaf, lens, moon, openHand, paper, pen, profile, sofa, star, sun, thought, tick, words } from "../props";
import { brain, capsule, faceMask, forearm, germ, lungs, pillJar, seated, syringe, tap, tooth, torso } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const lab = { top: "#FFFAF2", top2: "#EADCC8", dress: "#FFFAF2" };
const steth = ln("M-12 -100C-14 -70 14 -64 18 -92M6 -72V-50", M[3], 5) + ci(6, -46, 6, M[1]);
const sick = (h: string) => h.replaceAll(SKIN[0][0], "#DE7F70").replaceAll(SKIN[0][1], "#C95B52");
const board = rc(-30, -40, 60, 80, W[2], 4) + rc(-24, -32, 48, 66, "#FFFAF2") + rc(-12, -46, 24, 12, M[1], 3) + ln("M-16 -16H16M-16 -4H16M-16 8H8", M[1], 4);

export const PICS: Record<string, Pic> = {
  physician: {
    svg: () => at(82, 372, seated({ k: "z", top: G[1], top2: G[2], hair: 1, a: [60, 60], c: [20, 60], head: 4 }, W[1], W[2]), 0.98) + at(306, 372, man({ k: "a", ...lab, hair: 2, a: [48, 56], c: [40, 50], head: 12, chest: steth }), 1, -1) + g("bd", at(202, 168, board, 1, 1, 12)) + g("wr", at(202, 168, `<g transform="rotate(12)">${ln("M-16 -16H16M-16 -4H16M-16 8H8M-16 20H12", B[1], 5)}</g>`)) + g("pn", at(214, 178, pen(), 0.42)) + g("bb", at(116, 110, bubble(86, 50, words(2, 50, M[1]).replace(/^/, '<g transform="translate(0 -8)">') + "</g>"), 0.9)),
    play: (s) => (A(s, ".z", SHOW, 200, 60), A(s, ".a", SHOW, 200, 60), A(s, ".bb", POP, 400, 200), A(s, ".wr", WIPE("l"), 1100, 550, 0, "linear"), A(s, ".pn", [T(-26, -34), T(6, -26), T(-28, -18), T(4, -10), T(-28, -4), N ], 1100, 550), 1850),
  },
  surgeon: {
    svg: () => g("lp", ln("M356 0V40L262 62", M[2], 8) + p("M150 62C160 30 244 30 254 62z", M[1]) + rc(150, 60, 104, 10, S[0], 4)) + p("M154 72H250L318 262H86z", "#FFFAF2", 'opacity=".14" class="_lt"') + at(204, 372, man({ f: true, k: "a", top: G[1], cut: "cap", hair: 5, a: [-14, 66], c: [-14, 66], head: 0 }).replaceAll(HAIR[0], G[2]), 1.06) + at(204, 233, p("M-18 0C-8 -5 8 -5 18 0C18 16 10 26 0 26S-18 16 -18 0z", S[0]), 1.06) + rc(30, 262, 340, 26, S[1], 8) + p("M30 270V230C90 220 130 236 160 262H240C270 240 320 226 370 236V270z", B[0]) + p("M152 262C168 224 232 224 248 262z", SKIN[0][0]) + ln("M182 244H218M190 238V250M200 238V250M210 238V250", R[0], 4) + rc(60, 288, 12, 84, M[2]) + rc(328, 288, 12, 84, M[2]) + g("sc", at(214, 236, ln("M0 0L22 -34", M[0], 5) + ln("M22 -34L46 -72", M[2], 7))),
    play: (s) => (A(s, ".lp", FROM(0, -50), 420, 60), A(s, ".lt", SHOW, 300, 420), A(s, ".sc", [T(20, -40), T(-24, 6, { offset: 0.35 }), T(-14, 4, { offset: 0.55 }), T(-4, 2, { offset: 0.8 }), N], 1300, 400), bend(s, ".ab", [30, 70, 60, 70, 66], 1300, 400), 1850),
  },
  psychologist: {
    svg: () => at(74, 372, seated({ k: "z", child: true, top: R[0], top2: R[1], hair: 0, a: [20, 60], c: [16, 60], head: 12 }, W[1], W[2]), 0.74) + at(320, 372, seated({ k: "a", top: B[2], top2: B[3], cut: "bun", hair: 1, a: [44, 40], c: [36, 60], head: 8 }, W[1], W[2]), 0.98, -0.98) + g("bd", at(232, 226, board, 0.72, 0.72, 12)) + g("th", at(88, 186, thought(at(0, 26, rc(-42, -44, 84, 44, W[0], 1) + p("M-48 -42L0 -70L48 -42z", R[1]) + rc(-8, -24, 16, 24, W[3]) + [-30, 22].map((x) => rc(x, -30, 12, 14, B[0])).join("") + ln("M0 -70V-92", M[2], 3) + p("M0 -92H20V-80H0z", R[0]), 0.86)), 1.06)) + g("sr", at(158, 78, ln("M-56 22C-70 -34 50 -44 56 -4S-60 42 -44 -6S62 -36 48 24S-30 40 -52 8", K, 6))),
    play: (s) => (A(s, ".z", SHOW, 200, 60), A(s, ".a", SHOW, 200, 60), A(s, ".bd", SHOW, 200, 60), A(s, ".th", POP, 480, 250), A(s, ".sr", WIPE("l"), 500, 750), A(s, ".zh", SHAKE(3), 500, 800), bend(s, ".aa", [20, 20, 60, 44], 800, 1100), 1950),
  },
  therapist: {
    svg: () => at(118, 372, sofa(R[0], R[1]), 1.12, 1.0) + rc(8, 284, 52, 26, C[0], 10) + at(222, 286, man({ k: "z", top: B[0], top2: B[1], legs: M[3], legs2: "#3D4755", cut: "long", hair: 1, a: [20, 70], c: [10, 40], head: 0 }), 0.68, 0.68, -90) + at(332, 372, armchair(G[1], G[2]), 0.92, -0.92) + at(322, 402, man({ k: "a", top: C[1], top2: C[2], hair: 2, l: [84, -80], n: [78, -84], a: [30, 74], c: [24, 80], head: 10 }), 0.88, -0.88) + g("bd", at(246, 246, board, 0.6, 0.6, 8)) + g("th", at(44, 206, thought(at(-14, 2, moon(24)) + tx(30, 16, "Zz", B[1], 30)), 0.96)),
    play: (s) => (A(s, ".z", SHOW, 200, 60), A(s, ".a", SHOW, 200, 60), A(s, ".bd", SHOW, 200, 60), bend(s, ".zb", [70, 110, 60, 110, 70], 1200, 150), A(s, ".ah", [RO(0), RO(12), RO(0), RO(12), RO(10)], 1200, 250), A(s, ".th", POP, 480, 1250), 1900),
  },
  medication: {
    svg: () => at(130, 372, pillJar(), 1.7) + `<g transform="translate(300 236) rotate(10)">${rc(-56, -88, 112, 176, M[1], 9) + rc(-50, -82, 100, 164, M[0], 7) + [0, 1, 2, 3].map((r) => [0, 1].map((c) => g("pl", ci(-24 + c * 48, -58 + r * 39, 16, R[0]) + ci(-29 + c * 48, -63 + r * 39, 5, "#FFFFFF77"))).join("")).join("")}</g>` + g("c1", at(236, 356, capsule(), 1.1)) + g("c1", at(320, 358, capsule(B[1]), 1.1)),
    play: (s) => (A(s, ".pl", POP, 260, 60, 80), A(s, ".lid", [T(0, 0), T(0, -22), T(0, -22), N], 1100, 500), A(s, ".c1", (i) => [T(-90 - i * 80, -220, { opacity: 0 }), T(-40 - i * 60, -250, { opacity: 1, offset: 0.35 }), T(0, 0, { offset: 0.8 }), T(0, -8, { offset: 0.9 }), N], 800, 850, 160), 1900),
  },
  dose: {
    svg: () => g("su", at(104, 96, sun(44))) + g("mo", at(300, 96, moon(48))) + g("p0", at(104, 226, capsule(), 1.6)) + g("p1", at(300, 226, capsule(), 1.6)) + at(104, 372, glass(92), 1) + at(300, 372, glass(92), 1) + ln("M202 60V360", M[3], 5),
    play: (s) => (A(s, ".su", FROM(0, 60), 480, 60), A(s, ".p0", DROP(70), 420, 420), A(s, ".mo", FROM(0, 60), 480, 850), A(s, ".p1", DROP(70), 420, 1200), 1700),
  },
  bandage: {
    svg: () => '<g transform="translate(24.500 0.600) scale(.864)">' + at(180, 372, openHand(B[1]), 1.62) + clip("M60 120H300V372H60z", [0, 1, 2, 3].map((i) => g("w" + i, `<path d="M92 ${206 + i * 24}C140 ${190 + i * 24} 210 ${200 + i * 24} 262 ${222 + i * 20}V${252 + i * 20}C210 ${230 + i * 24} 140 ${220 + i * 24} 92 ${238 + i * 24}z" fill="${i % 2 ? "#EADCC8" : "#FFFDF8"}"/>`)).join("")) + g("rl", at(338, 330, ci(0, 0, 38, "#FFFDF8") + ci(0, 0, 26, "#EADCC8") + ci(0, 0, 17, "#FFFDF8") + ci(0, 0, 7, "#CDB8A0"))) + g("cr", at(182, 254, rc(-5, -16, 10, 32, R[0]) + rc(-16, -5, 32, 10, R[0]))) + "</g>",
    play: (s) => ([0, 1, 2, 3].forEach((i) => A(s, ".w" + i, WIPE(i % 2 ? "r" : "l"), 380, 150 + i * 300)), A(s, ".rl", [T(-250, -120), T(-20, -90), T(-240, -70), T(-20, -40), N], 1350, 100), A(s, ".cr", POP, 360, 1500), 1900),
  },
  wound: {
    svg: () => at(226, 268, forearm(), 1.1) + g("cu", p("M46 252C76 236 128 240 156 258C124 270 80 272 46 252z", R[1]) + p("M62 253C86 246 120 248 142 258C116 263 86 264 62 253z", R[0])) + at(112, 116, tap()) + g("dr", [0, 1, 2, 3].map((i) => g("dp", at(108 + (i % 2) * 8, 136 + i * 28, drop(10, B[0])))).join("")) + g("sp", ln("M56 226L38 204M150 226L170 206M168 246L194 240", B[0], 7)),
    play: (s) => (A(s, ".cu", SHOW, 260, 60), A(s, ".dp", [T(0, -30, { opacity: 0 }), T(0, -10, { opacity: 1, offset: 0.2 }), T(0, 60, { opacity: 1, offset: 0.9 }), T(0, 70, { opacity: 0 }), ], 500, 350, 90), A(s, ".dp", [T(0, -24, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1250, 80), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1000, 750), 1950),
  },
  bruise: {
    svg: () => at(112, 372, man({ f: true, k: "a", top: "#FFFAF2", bare: true, hair: 0, a: [-20, 10], c: [-30, 100], head: 4 }), 1.06) + g("sp", at(161, 170, el(0, 0, 8, 13, B[2])) + ln("M170 172L214 172", M[1], 5)) + g("zm", at(292, 176, ci(0, 0, 84, M[2]) + clip("M-74 0A74 74 0 1 1 74 0A74 74 0 1 1 -74 0z", rc(-80, -80, 160, 160, SKIN[0][0]) + rc(30, -80, 50, 160, SKIN[0][1]) + g("br", el(-4, 4, 46, 36, B[0], 'opacity=".55"') + p("M-36 0C-34 -26 10 -34 28 -10C40 12 16 32 -8 30C-28 30 -38 18 -36 0z", B[1]) + p("M-18 2C-14 -14 12 -16 16 0C16 16 -14 20 -18 2z", B[3]))))),
    play: (s) => (A(s, ".a", [RO(-12), RO(9, { offset: 0.4 }), RO(-4, { offset: 0.7 }), N], 600, 60), A(s, ".sp", SHOW, 200, 620), A(s, ".zm", POP, 460, 700), A(s, ".br", [SC(0.2, 0.2, { opacity: 0 }), SC(0.2, 0.2, { opacity: 0, offset: 0.2 }), { transform: "none", opacity: 1 }].map(O("50% 50%")), 900, 950), 1850),
  },
  bleed: {
    svg: () => at(170, 152, `<g>${rc(-150, -34, 74, 68, B[1], 4) + rc(-80, -38, 14, 76, "#FFFAF2", 3) + p("M-66 -30H-8C12 -30 20 -20 18 -12H104C122 -12 122 12 104 12H26C26 34 4 44 -18 44H-66z", SKIN[0][0]) + p("M18 -12H30C34 0 34 6 30 12H12z", SKIN[0][1])}</g>`, 1.02) + g("cu", p("M236 152C250 145 268 146 282 155C268 164 248 163 236 152z", R[0])) + g("d", at(258, 200, drop(15, R[0]))) + g("d", at(258, 254, drop(15, R[0]))) + g("d", at(258, 306, drop(15, R[0]))) + g("pu", p("M190 362C190 344 330 344 334 362C330 376 194 376 190 362z", R[1])) + g("ck", at(88, 292, clock(52, 12, 10))),
    play: (s) => (A(s, ".cu", SHOW, 200, 60), A(s, ".d", [T(0, -40, { opacity: 0 }), T(0, -20, { opacity: 1, offset: 0.2 }), T(0, 50, { opacity: 1, offset: 0.9 }), T(0, 56, { opacity: 0 })], 520, 200, 130), A(s, ".d", [T(0, -30, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1200, 110), A(s, ".pu", [SC(0.1, 0.4), N].map(O("50% 50%")), 1300, 500), A(s, ".mh", [RO(-60), N], 1500, 100, 0, "linear"), 1950),
  },
  infect: {
    svg: () => at(78, 372, sick(man({ k: "a", child: true, top: B[1], top2: B[2], hair: 1, a: [50, 90], c: [10, 14], lean: 10, head: 8 })), 0.92) + [[230, 0, R[0], 0], [300, 0, G[1], 1], [364, 0, W[1], 2]].map((q, i) => g("h" + i, at(q[0] as number, 372, man({ k: "y" + i, child: true, top: q[2] as string, hair: q[3] as number, cut: (["long", "short", "short"] as const)[i], a: [6, 14], c: [-10, 14] }), 0.78, -0.78)) + g("i" + i, at(q[0] as number, 372, sick(man({ k: "x" + i, child: true, top: q[2] as string, hair: q[3] as number, cut: (["long", "short", "short"] as const)[i], a: [6, 14], c: [-10, 14] })), 0.78, -0.78))).join("") + [[150, 150, 15], [186, 108, 12], [250, 74, 15], [322, 92, 12], [178, 190, 10]].map((q) => g("ge", at(q[0]!, q[1]!, germ(q[2]!)))).join(""),
    play: (s) => (A(s, ".a", [RO(-6), RO(6), N], 420, 60), A(s, ".ge", (i) => [{ transform: `translate(${[-50, -84, -150, -220, -80][i]}px,${[20, 60, 100, 80, -20][i]}px) scale(.2)`, opacity: 0 }, { transform: "none", opacity: 1 }], 700, 260, 80), [0, 1, 2].forEach((i) => (A(s, ".h" + i, HIDE, 260, 900 + i * 280), A(s, ".i" + i, SHOW, 260, 900 + i * 280))), 1850),
  },
  infectious: {
    svg: () => at(200, 204, face({ hair: 0, cut: "long", top: G[1], mouth: "calm" }), 1) + g("mk", at(200, 204, faceMask())) + [[48, 96, 30, R[0], R[1]], [350, 84, 32, G[1], G[2]], [40, 238, 24, G[1], G[2]], [362, 232, 26, R[0], R[1]]].map((q, i) => g("v" + i, at(q[0] as number, q[1] as number, germ(q[2] as number, q[3] as string, q[4] as string)))).join(""),
    play: (s) => (A(s, ".mk", FROM(0, 60), 460, 60), [0, 1, 2, 3].forEach((i) => A(s, ".v" + i, [T([-60, 60, -60, 60][i]!, [-60, -60, 30, 30][i]!, { opacity: 0 }), T([44, -44, 46, -46][i]!, [36, 40, -6, -6][i]!, { opacity: 1, offset: 0.45 }), T([-10, 10, -10, 10][i]!, 0, { opacity: 1, offset: 0.75 }), { transform: "none", opacity: 1 }], 1250, 450 + i * 90)), 1950),
  },
  disorder: {
    svg: () => rc(0, 20, 400, 352, "#1F2B45", 4) + rc(248, 46, 124, 116, W[2], 3) + rc(256, 54, 108, 100, B[3]) + g("mo", at(312, 104, moon(28))) + g("ck", at(148, 92, clock(48, 3, 30))) + at(200, 372, bed(), 1.24) + at(92, 246, face({ hair: 1, top: M[1], eyes: "wide", mouth: "firm", brows: "sad" }), 0.42) + p("M48 300C130 272 260 272 384 284V324H48z", B[1]) + p("M48 300C130 286 260 286 384 298V324H48z", B[2]) + g("sh", ln("M60 256H78M106 256H124", M[3], 3)),
    play: (s) => (A(s, ".hh", [RO(-150), N], 1800, 60, 0, IO), A(s, ".mh", [RO(-1800), N], 1800, 60, 0, IO), A(s, ".mo", [T(-40, 30), T(-10, -6), N], 1800, 60), 1950),
  },
  tumor: {
    svg: () => at(178, 372, profile(B[1], B[2]), 1.62) + at(176, 156, brain(), 1.5) + g("tm", at(206, 142, p("M-20 0C-24 -16 -8 -26 6 -22C22 -20 26 -4 20 8C14 22 -14 22 -20 0z", K) + ci(-4, -6, 6, "#4A4854"))) + g("ln", at(216, 146, lens(46), 1.16)),
    play: (s) => (A(s, ".tm", [SC(0), SC(1.15), N].map(O("50% 50%")), 700, 200), A(s, ".ln", [T(90, 90, { opacity: 0 }), T(-90, -20, { opacity: 1, offset: 0.4 }), T(-40, 20, { offset: 0.65 }), N], 1300, 500), 1850),
  },
  cure: {
    svg: () => g("vi", g("v0", clip("M-90 -90H4L-12 -40L10 -10L-10 30L6 90H-90z", germ(56, G[1], G[2])), [0, 0]) + g("v1", clip("M90 -90H4L-12 -40L10 -10L-10 30L6 90H90z", germ(56, G[1], G[2])), [0, 0])).replace("<g ", '<g transform="translate(118 158)" ') + g("sy", at(158, 184, syringe(B[0]), 1.2, 1.2, 36)) + g("ok", at(112, 322, tick(0, 0, 44, G[0], 17))),
    play: (s) => (A(s, ".sy", [T(90, 66), T(-22, -16, { offset: 0.35 }), T(-22, -16, { offset: 0.7 }), N], 1300, 60), A(s, ".pg", [T(0, 0), T(0, 0, { offset: 0.4 }), T(-46, 0, { offset: 0.7 }), T(-46, 0)], 1300, 60), A(s, ".v0", [N, NO(0.55), { transform: "translate(-20px,6px) rotate(-14deg)" }], 1300, 200), A(s, ".v1", [N, NO(0.55), { transform: "translate(18px,-8px) rotate(12deg)" }], 1300, 200), A(s, ".ok .dr", DRAW, 420, 1450), 1900),
  },
  digest: {
    svg: () => at(200, 372, torso(), 1.28) + g("st", at(208, 196, p("M-10 -76H10V-34C22 -46 58 -40 60 0C62 44 14 64 -26 50C-46 44 -52 56 -52 70H-70C-72 40 -52 26 -30 30C-14 30 -8 4 -10 -34z", P[1]) + p("M-2 -34C16 -36 48 -36 50 0C50 34 14 52 -22 42C-10 36 0 0 -2 -34z", P[0]), 1.24)) + [[206, 206, 10], [236, 200, 9], [222, 230, 11], [244, 224, 8], [196, 236, 8]].map((q) => g("bt", ci(q[0]!, q[1]!, q[2]!, W[2]))).join("") + g("ml", at(206, 60, chickenLeg(), 0.66)),
    play: (s) => (A(s, ".ml", [T(0, -70, { opacity: 0 }), T(0, -20, { opacity: 1, offset: 0.25 }), { transform: "translate(6px,120px) scale(.7)", opacity: 1, offset: 0.55 }, { transform: "translate(8px,150px) scale(.4)", opacity: 0, offset: 0.65 }, { transform: "translate(8px,150px) scale(.4)", opacity: 0 }], 1700, 60), A(s, ".st", [SC(1), SC(1, 1, { offset: 0.5 }), SC(1.06, 0.95, { offset: 0.65 }), SC(0.96, 1.05, { offset: 0.8 }), N].map(O("50% 50%")), 1900, 60), A(s, ".bt", [T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1020, 130), 1950),
  },
  vitamin: {
    svg: () => { const seg = Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36})">${p("M0 -8L20 -84C10 -96 -10 -96 -20 -84z", "#E39A6E")}</g>`).join(""); return g("or", at(142, 210, ci(0, 0, 122, "#D98055") + ci(0, 0, 108, "#FFFAF2") + seg)) + g("lf", at(214, 100, leaf(), 0.62, 0.62, 50)) + g("ca", at(284, 296, capsule("#D98055", "#FFFDF8", "C"), 2.5, 2.5, -24)) + g("gl", at(330, 196, glint(20)) + at(224, 356, glint(14))); },
    play: (s) => (A(s, ".or", [RO(-90, { opacity: 0 }), { transform: "none", opacity: 1 }].map(O("50% 50%")), 700, 60), A(s, ".lf", POP, 320, 550), A(s, ".ca", [{ transform: "translate(-130px,-80px) scale(.2)", opacity: 0 }, { transform: "translate(-60px,-90px) scale(.8)", opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }].map(O("50% 50%")), 760, 750), A(s, ".gl", POP, 360, 1450), 1850),
  },
  addict: {
    svg: () => at(296, 372, pillJar(), 1.72) + at(84, 440, man({ k: "a", top: M[1], top2: M[2], legs: M[3], legs2: "#3D4755", hair: 0, cut: "curly", l: [112, -134], n: [108, -128], a: [50, 90], c: [44, 96], lean: 16, head: 30 }), 0.94) + g("ch", [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${164 + i * 15}" cy="${358 + (i % 2) * 5}" rx="11" ry="6.500" fill="none" stroke="${M[1]}" stroke-width="5" transform="rotate(${i % 2 ? 22 : -22} ${164 + i * 15} ${358})"/>`).join("")) + [[186, 226], [182, 266]].map((q, i) => g("p", at(q[0]!, q[1]!, capsule(i ? B[1] : R[0]), 0.7, 0.7, i * 50))).join(""),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".ch", WIPE("l"), 600, 250), A(s, ".p", [T(50, -80, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 800, 180), A(s, ".ah", [RO(-16), RO(-16, { offset: 0.4 }), N], 1400, 100), 1700),
  },
  addiction: {
    svg: () => at(29, 4, g("pd", at(230, 232, p("M-116 -34C-108 -78 -60 -70 -40 -58H40C60 -70 108 -78 116 -34C130 30 134 72 106 78C80 80 66 40 44 30H-44C-66 40 -80 80 -106 78C-134 72 -130 30 -116 -34z", M[3]) + p("M40 -58C60 -70 108 -78 116 -34C130 30 134 72 106 78C96 78 88 70 80 62C104 30 90 -40 40 -58z", "#3D4755") + rc(-86, -36, 14, 46, "#FFFAF2", 3) + rc(-102, -20, 46, 14, "#FFFAF2", 3) + ci(78, -34, 9, R[0]) + ci(78, 4, 9, G[0]) + ci(58, -15, 9, B[0]) + ci(98, -15, 9, "#D98055") + ci(-34, 10, 14, K) + ci(34, 10, 14, K), 1.16)) + g("hd", at(100, 328, hand(R[0]), 0.84, 0.84, -20)) + g("cu", `<circle cx="74" cy="336" r="26" fill="none" stroke="${M[0]}" stroke-width="10"/>` + [0, 1, 2].map((i) => `<ellipse cx="${88 + i * 14}" cy="${304 - i * 15}" rx="13" ry="7" fill="none" stroke="${M[0]}" stroke-width="5" transform="rotate(${i % 2 ? -10 : -70} ${88 + i * 14} ${304 - i * 15})"/>`).join("")) + g("pf", at(322, 122, paper(84, 104, 0) + tx(0, -28, "F", R[0], 66))) + g("mo", at(72, 76, moon(34))), 0.96),
    play: (s) => (A(s, ".pd", POP, 420, 60), A(s, ".hd", FROM(-90, 30), 460, 300), A(s, ".cu", POP, 380, 720), A(s, ".pd", SHAKE(5), 500, 700), A(s, ".mo", FROM(0, 40), 460, 950), A(s, ".pf", DROP(80), 480, 1300), 1900),
  },
  lung: {
    svg: () => at(186, 190, lungs(P[0], P[1], M[2], M[3]), 1.78) + g("cg", at(330, 86, `<g transform="rotate(-24)">${rc(-56, -9, 84, 18, "#FFFAF2", 2) + rc(28, -9, 34, 18, "#D98055", 2) + rc(-62, -9, 10, 18, R[0], 2)}</g>`)) + g("sm", ln("M272 108C262 90 282 80 270 62S280 38 268 22", M[1], 8)),
    play: (s) => (A(s, ".lg", [SC(1), SC(1.05), SC(0.96), SC(1.03), N].map(O("50% 0%")), 1800, 60), A(s, ".cg", FROM(60, -20), 460, 60), A(s, ".sm", WIPE("b"), 900, 500), 1950),
  },
  liver: {
    svg: () => at(150, 372, torso(), 1.24) + g("lv", at(140, 206, p("M-84 -18C-76 -54 -20 -58 30 -46C64 -40 90 -34 92 -22C84 0 40 2 14 14C-16 36 -56 54 -74 34C-86 20 -88 0 -84 -18z", R[2]) + p("M-84 -18C-76 -54 -20 -58 30 -46C10 -30 -20 -20 -30 16C-40 40 -66 44 -74 34C-86 20 -88 0 -84 -18z", R[1]))) + g("bo", at(338, 372, rc(-30, -124, 60, 124, G[2], 8) + p("M-30 -116C-30 -150 -13 -146 -13 -176V-206H13V-176C13 -146 30 -150 30 -116z", G[2]) + rc(8, -120, 22, 120, "#0002", 6) + rc(-30, -92, 60, 52, "#FFFAF2") + rc(-16, -216, 32, 20, R[0], 3) + rc(-18, -74, 36, 5, R[0]) + rc(-12, -62, 24, 5, M[1]))) + g("pn", ln("M36 128L18 110M30 158L6 152M66 108L58 84", TN, 9)),
    play: (s) => (A(s, ".lv", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }].map(O("50% 50%")), 460, 200), A(s, ".bo", FROM(50, 0), 460, 650), A(s, ".pn", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 640, 1150), A(s, ".lv", SHAKE(3), 500, 1150), 1850),
  },
  nerve: {
    svg: () => at(2, 17, at(176, 206, tooth(), 2.24) + g("nv", ln("M176 146C160 160 156 180 152 212S142 270 130 306M176 146C192 160 196 180 200 212S210 270 222 306", R[0], 13) + p("M146 150C146 116 206 116 206 150C206 170 188 176 176 170C164 176 146 170 146 150z", R[0])) + g("pr", ln("M194 116L300 34", M[1], 9) + ln("M194 116L180 130", M[0], 6) + ln("M300 34L352 -4", M[3], 16)) + g("bz", p("M300 142L262 196H288L270 246L326 180H298L322 142z", TN)), 0.95),
    play: (s) => (A(s, ".nv", SHOW, 300, 60), A(s, ".pr", [T(80, -70), T(80, -70, { offset: 0.25 }), N], 900, 60), A(s, ".bz", [SC(0), SC(1.25), SC(0.9), SC(1.1), N].map(O("50% 50%")), 700, 900), A(s, ".nv", [N, T(-3, 0), T(3, 0), T(-3, 0), N], 400, 950), 1750),
  },
  throat: {
    svg: () => at(178, 372, profile(SKIN[0][0], SKIN[0][1]), 1.7) + g("th", ln("M262 238C214 226 190 250 188 290V356", R[1], 32) + ln("M262 238C214 226 190 250 188 290V356", R[0], 18)) + g("pn", ln("M330 292L362 286M322 320L350 336M322 266L346 246", TN, 9)) + p("M208 230C226 222 254 224 270 236C252 246 226 246 208 230z", P[1]),
    play: (s) => (A(s, ".th", WIPE("t"), 700, 60), A(s, ".th", [{ opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], 1000, 800), A(s, ".pn", POP, 400, 850), 1850),
  },
  unconscious: {
    svg: () => at(342, 344, man({ k: "a", top: B[1], top2: B[2], hair: 1, a: [-8, 4], c: [-4, 2], l: [2, 0], n: [-4, 0], head: -4 }), 0.96, 0.96, -90) + g("st", at(28, 262, star(13, R[0])) + at(66, 246, star(15, R[0])) + at(104, 262, star(13, R[0]))) + g("hp", at(236, 400, man({ k: "z", top: R[0], top2: R[1], hair: 0, l: [96, -96], n: [10, -100], a: [40, 20], c: [30, 30], lean: 24, head: 18 }), 0.8, -0.8)),
    play: (s) => (A(s, ".a", [RO(80), RO(80, { offset: 0.1 }), RO(0, { offset: 0.75 }), RO(4, { offset: 0.85 }), N], 700, 60), A(s, ".st", [{ opacity: 0, transform: "rotate(-20deg)" }, { opacity: 1, transform: "rotate(16deg)" }, { opacity: 1, transform: "rotate(-10deg)" }, { opacity: 1, transform: "none" }].map(O("50% 100%")), 900, 800), A(s, ".hp", FROM(120, 0), 560, 1150), 1900),
  },
  hygiene: {
    svg: () => at(196, 118, tap(), 1.16) + p("M184 122H208V250H184z", B[0], 'class="_wa" opacity=".9"') + g("h1", at(142, 268, hand(B[1]), 0.9, 0.9, 10)) + g("h2", at(258, 290, hand(B[1]), 0.9, -0.9, -10)) + [[150, 220, 17], [186, 238, 22], [226, 228, 19], [252, 250, 15], [168, 256, 13], [212, 262, 16], [120, 176, 9], [282, 184, 11], [298, 214, 7]].map((q) => g("fo", ci(q[0]!, q[1]!, q[2]!, "#FFFDF8", `stroke="${S[1]}" stroke-width="2.500"`) + ci(q[0]! - q[2]! * 0.3, q[1]! - q[2]! * 0.3, q[2]! * 0.24, S[0]))).join("") + g("so", at(82, 104, rc(-46, -22, 92, 44, P[0], 16) + rc(-30, -10, 60, 20, P[1], 8))),
    play: (s) => (A(s, ".wa", RISE.map(O("50% 0%")), 320, 60), A(s, ".h1", [T(-6, 0), T(14, 4), T(-8, 0), T(14, 4), N], 1500, 200), A(s, ".h2", [T(6, 0), T(-14, -4), T(8, 0), T(-14, -4), N], 1500, 200), A(s, ".fo", POP, 360, 500, 110), 1900),
  },
};
