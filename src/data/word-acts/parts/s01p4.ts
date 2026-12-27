/* Stage 1, part 4: things people do all day, and what they carry */
import { A, B, C, DRAW, DROP, FROM, G, IO, K, M, N, P, POP, R, RISE, RO, S, SC, SHOW, T, TN, W, WIPE, at, bend, ci, clip, el, g, ln, man, p, rc, tx, walk, type Pic } from "../kit";
import { ball, box, bubble, car, clock, cloud, drop, ear, flag, house, openBook, pen, phone, profile, sofa, sun, thought, tree, truck, waves, win, words } from "../props";

const note = (c: string = TN) => el(-10, 0, 12, 9, c, 'transform="rotate(-18 -10 0)"') + ln("M0 -3V-46C8 -38 20 -38 18 -22", c, 5);
/** Seen from above, driving up. */
const carTop = (c: string = R[0]) => rc(-24, -46, 48, 92, c, 15) + rc(-18, -24, 36, 20, S[0], 5) + rc(-17, 20, 34, 13, S[1], 4) + rc(-18, -46, 10, 7, C[0], 3) + rc(8, -46, 10, 7, C[0], 3);

export const PICS: Record<string, Pic> = {
  start: {
    svg: () => g("ps", rc(38, 40, 10, 332, M[1], 4) + rc(262, 40, 10, 332, M[1], 4) + rc(24, 44, 262, 62, R[0], 8) + tx(155, 90, "START", "#FFFAF2", 46)) + at(276, 372, man({ bare: true, top: G[1], top2: G[2], legs: B[3], legs2: B[3], a: [56, 84], c: [-40, 70], l: [52, 44], n: [-34, 54], lean: 14 }), 0.82) + [[196, 214], [182, 262], [198, 310]].map((q) => g("sp", ln(`M${q[0]} ${q[1]}h28`, TN, 7))).join(""),
    play: (s) => (A(s, ".ps", RISE, 460, 60), walk(s, "m", -150, 1200, 800, 5, 1), A(s, ".m", SHOW, 220, 420), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 800, 1150, 90), 2100),
  },
  stop: {
    svg: () => g("sg", rc(298, 150, 13, 222, M[1], 4) + p("M275 26H335L377 68V128L335 170H275L233 128V68z", "#FFFAF2") + p("M278 33H332L370 71V125L332 163H278L240 125V71z", R[0]) + tx(305, 114, "STOP", "#FFFAF2", 43)) + g("cr", at(134, 372, car(B[1], B[2]), 1.06)),
    play: (s) => (A(s, ".sg", RISE, 460, 60), A(s, ".cr", [T(-240, 0), T(10, 0, { offset: 0.8 }), N], 1300, 500, 0, "cubic-bezier(.2,.6,.3,1)"), A(s, ".cr .wh", [RO(-900), N], 1200, 500), A(s, ".sg", [N, SC(1.05), N], 380, 1750), 2200),
  },
  open: {
    svg: () => rc(92, 44, 216, 292, "var(--pw,#FFFAF2)", 5) + rc(106, 58, 188, 264, S[0]) + g("su", at(244, 118, sun(24))) + clip("M106 58H294V322H106z", p("M106 322V244C146 206 190 236 222 226S280 206 294 222V322z", G[0]) + p("M106 322V282C160 254 220 290 294 264V322z", G[1]) + at(148, 266, tree(74))) + rc(76, 332, 248, 18, W[0], 5) + g("l", p("M106 58L28 30V350L106 322z", "var(--pw,#FFFAF2)") + p("M96 74L40 54V188L96 184zM96 198L40 204V328L96 308z", S[1]), [106, 190]) + g("r", p("M294 58L372 30V350L294 322z", "var(--pw,#FFFAF2)") + p("M304 74L360 54V188L304 184zM304 198L360 204V328L304 308z", S[1]), [294, 190]),
    play: (s) => (A(s, ".l", [SC(-1.15, 0.92), SC(-1.15, 0.92, { offset: 0.2 }), SC(0.05, 1, { offset: 0.6 }), N], 1500, 100), A(s, ".r", [SC(-1.15, 0.92), SC(-1.15, 0.92, { offset: 0.2 }), SC(0.05, 1, { offset: 0.6 }), N], 1500, 100), A(s, ".su", [N, SC(1.15), N], 700, 1500), 2250),
  },
  close: {
    svg: () => rc(186, 44, 190, 328, W[2], 6) + rc(200, 58, 162, 314, "#FFDCC2") + g("dd", rc(200, 58, 162, 314, G[1]) + rc(200, 58, 14, 314, G[2]) + rc(230, 84, 106, 108, G[2], 5) + rc(230, 214, 106, 128, G[2], 5) + ci(218, 218, 9, W[0]), [362, 210]) + at(118, 372, man({ top: B[0], top2: B[1], a: [68, 22], c: [6, 14], l: [10, 4], n: [-8, 6] }), 0.98),
    play: (s) => (A(s, ".dd", [SC(0.18, 1), SC(0.18, 1, { offset: 0.25 }), SC(1.02, 1, { offset: 0.85 }), N], 1500, 200), bend(s, ".ma", [84, 84, 74, 68], 1500, 200), A(s, ".m", [T(28, 0), T(28, 0, { offset: 0.25 }), N], 1500, 200, 0, IO), A(s, ".dd", [N, T(-2, 0), T(2, 0), N], 160, 1700), 2050),
  },
  turn: {
    svg: () => ln("M262 372V252C262 184 226 152 160 152H20", M[2], 104).replace("round", "butt") + ln("M262 366V252C262 184 226 152 160 152H20", C[0], 5, 'stroke-dasharray="16 18"') + g("ar", ln("M344 268V180C344 104 296 62 220 62H176", TN, 11, 'pathLength="1" class="_dr"') + g("tp", ln("M198 38L172 62L198 86", TN, 11))) + g("cr", `<g transform="translate(96 152) rotate(-90)">${carTop()}</g>`, [96, 152]),
    play: (s) => (A(s, ".cr", [{ transform: "translate(166px,176px) rotate(90deg)" }, { transform: "translate(166px,176px) rotate(90deg)", offset: 0.12 }, { transform: "translate(166px,96px) rotate(88deg)", offset: 0.42 }, { transform: "translate(140px,30px) rotate(46deg)", offset: 0.62 }, { transform: "translate(70px,0) rotate(2deg)", offset: 0.8 }, N], 1900, 200, 0, "linear"), A(s, ".dr", DRAW, 1200, 500, 0, IO), A(s, ".tp", SHOW, 140, 1600), 2250),
  },
  help: {
    svg: () => at(72, 372, man({ top: G[1], top2: G[2], a: [58, 18], c: [50, 22], l: [14, 4], n: [-14, 10] }), 0.98) + at(328, 372, man({ k: "w", cut: "bun", hair: 1, top: R[0], top2: R[1], legs: B[2], legs2: B[3], a: [58, 18], c: [50, 22], l: [14, 4], n: [-14, 10] }), 0.96, -0.96) + g("bx", at(200, 236, box(W[0], W[1], 150, 96))),
    play: (s) => (A(s, ".bx", [T(-20, 44, { transform: "translate(-20px,44px) rotate(-9deg)" }), T(-20, 44, { transform: "translate(-20px,44px) rotate(-9deg)", offset: 0.45 }), N], 1900, 100), walk(s, "w", 110, 900, 200, 4), A(s, ".w", SHOW, 200, 200), bend(s, ".ma", [44, 44, 58], 1900, 100), A(s, ".mt", [RO(12), RO(12, { offset: 0.5 }), { transform: "rotate(0deg)" }], 1900, 100), bend(s, ".wa", [0, 0, 40, 58], 1900, 100), bend(s, ".wc", [0, 0, 34, 50], 1900, 100), 2200),
  },
  play: {
    svg: () => at(132, 372, `<g transform="scale(.98)">${man({ bare: true, top: R[0], top2: R[1], legs: B[2], legs2: B[3], hair: 1, a: [-34, 20], c: [58, 20], l: [58, -4], n: [-10, 12], lean: -8 })}</g>`) + g("bl", at(312, 238, g("bs", ball(36), [0, 0]))) + [[252, 304], [226, 286]].map((q) => g("sp", ln(`M${q[0]} ${q[1]}l24 -16`, TN, 7))).join(""),
    play: (s) => (A(s, ".bl", [T(-86, 98), T(-86, 98, { offset: 0.35 }), T(20, -20, { offset: 0.75 }), N], 1500, 200, 0, "ease-out"), A(s, ".bs", [RO(-420), RO(-420, { offset: 0.35 }), N], 1500, 200), bend(s, ".ml", [-46, -46, 66, 58], 1300, 200), bend(s, ".mm", [-60, -60, 0, 4], 1300, 200), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }], 240, 900, 80), 1900),
  },
  run: {
    svg: () => at(212, 372, man({ bare: true, top: B[0], top2: B[1], legs: B[3], legs2: "#253C5C", a: [58, 88], c: [-46, 74], l: [58, 48], n: [-32, 66], lean: 13 }), 1.12) + [[64, 172], [40, 222], [60, 272], [84, 322]].map((q) => g("sp", ln(`M${q[0]} ${q[1]}h${q[1]! % 100 > 50 ? 44 : 60}`, TN, 8))).join(""),
    play: (s) => (walk(s, "m", -190, 1900, 100, 8, 1), A(s, ".m", SHOW, 200, 100), A(s, ".sp", [T(40, 0, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(-20, 0, { opacity: 0 }), T(20, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 1200, 800, 110), 2250),
  },
  move: {
    svg: () => g("tr", at(196, 372, truck(C[0], R[0]), 1.34) + at(106, 278, `<g transform="scale(.62)">${sofa()}</g>`) + at(190, 278, `<g transform="scale(.6)">${box()}</g>`) + at(190, 222, `<g transform="scale(.42)">${box(W[1], W[2])}</g>`) + at(56, 222, `<g transform="scale(.6)">` + rc(-5, -72, 10, 72, W[2]) + p("M-34 -70L-22 -118H22L34 -70z", P[0]) + "</g>")) + [[0, 330], [-14, 296]].map((q) => g("sp", ln(`M${q[0]} ${q[1]}h-26`, TN, 7))).join(""),
    play: (s) => (A(s, ".tr", [T(-330, 0), T(8, 0, { offset: 0.8 }), N], 1500, 150, 0, "cubic-bezier(.2,.6,.3,1)"), A(s, ".tr .wh", [RO(-1100), N], 1500, 150), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }], 260, 1400, 90), 2000),
  },
  live: {
    svg: () => rc(212, 330, 188, 42, B[1], 4) + g("wv", ln("M216 336C230 326 244 346 258 336S286 326 300 336S328 346 342 336S370 326 396 336", S[0], 6)) + g("bo", at(328, 332, p("M-38 0H38L26 20H-26z", R[0]) + rc(-2, -62, 5, 62, W[3]) + p("M6 -62L42 -8H6z", C[0]) + p("M-6 -50L-32 -8H-6z", C[1]))) + p("M0 372V338C70 330 160 330 232 352V372z", W[0]) + at(100, 338, house().replace(/opacity="0"/g, 'opacity="1"'), 0.92) + at(216, 348, man({ f: true, top: G[1], legs: B[2], a: [-12, 8], c: [-12, 8] }), 0.42) + g("su", at(300, 96, sun(32))),
    play: (s) => (A(s, ".su", [T(0, 70, { opacity: 0 }), { transform: "none", opacity: 1 }], 800, 200), A(s, ".bo", [T(70, 0), N], 2000, 200, 0, "linear"), A(s, ".wv", [T(0, 0), T(-10, 0), T(6, 0), N], 2000, 200), A(s, ".lit", SHOW, 300, 900), A(s, ".m", FROM(-20, 0), 460, 900), bend(s, ".ma", [12, 130, 105, 130, 12], 1000, 1300), 2350),
  },
  talk: {
    svg: () => at(92, 372, man({ top: B[1], a: [36, 62], c: [4, 12] }), 0.88) + at(312, 372, man({ k: "w", cut: "long", hair: 1, top: R[0], a: [36, 62], c: [4, 12] }), 0.86, -0.86) + g("b1", at(150, 112, bubble(118, 66, words(2, 78, B[1])))) + g("b2", at(258, 186, bubble(104, 58, words(2, 68, R[0]), C[0], -1))),
    play: (s) => (A(s, ".b1", [SC(0, 0, { opacity: 1 }), SC(1.06, 1.06, { offset: 0.7 }), N], 420, 250), bend(s, ".mb", [20, 82, 50, 62], 900, 250), A(s, ".b2", [SC(0, 0, { opacity: 1 }), SC(1.06, 1.06, { offset: 0.7 }), N], 420, 1200), bend(s, ".wb", [20, 82, 50, 62], 900, 1200), A(s, ".mh", [N, RO(7), N, RO(7), N], 800, 1500), 2350),
  },
  speak: {
    svg: () => at(108, 372, man({ f: true, k: "w", dress: G[1], top: G[1], cut: "bun", hair: 0, a: [-58, -66], c: [-10, 8] }), 1.12) + g("bb", at(204, 116, bubble(196, 100, tx(0, 16, "Hello!", R[0], 47)))),
    play: (s) => (A(s, ".w", FROM(0, 40), 420), bend(s, ".wa", [12, 12, 50, 66, 58], 1500, 300), bend(s, ".wb", [0, 0, 80, 50, 66], 1500, 300), A(s, ".bb", [SC(0, 0, { opacity: 1 }), SC(1.06, 1.06, { offset: 0.7 }), N], 460, 700), A(s, ".bb text", WIPE("l"), 620, 1050, 0, "linear"), 2050),
  },
  hear: {
    svg: () => g("er", at(286, 212, ear(), 2.7, -2.7)) + g("cl", at(104, 96, cloud(156, S[1]))) + [[56, 168], [96, 196], [136, 166], [68, 230], [110, 262], [146, 224]].map((q) => g("dp", at(q[0]!, q[1]!, drop(10)))).join("") + at(160, 212, waves(2, 22, 18)),
    play: (s) => (A(s, ".cl", FROM(-40, 0), 460, 60), A(s, ".dp", [T(0, -50, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 50, { opacity: 0 }), T(0, -50, { opacity: 0 }), { transform: "none", opacity: 1 }], 1700, 350, 90), A(s, ".er", FROM(40, 0), 460, 300), A(s, ".wv", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 1300, 800, 140), 2500),
  },
  listen: {
    svg: () => g("hd", at(178, 372, profile(R[0], R[1]), 1.6) + ln("M100 178C88 74 236 40 262 150", K, 17) + ln("M100 178C88 74 236 40 262 150", M[2], 13) + rc(126, 158, 72, 96, M[3], 30) + rc(138, 170, 48, 72, M[1], 22)) + g("n1", at(330, 130, note(), 1.25)) + g("n2", at(352, 224, note(), 0.95)) + g("n3", at(46, 118, note(), 1)),
    play: (s) => (A(s, ".hd", FROM(0, 50), 460), A(s, ".hd", [N, RO(3), RO(-2), RO(3), RO(-2), N], 1800, 550), ["n1", "n2", "n3"].forEach((n, i) => A(s, "." + n, [T(-40 + i * 34, 40, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(6, -16), T(0, 0), N], 1500, 600 + i * 220)), 2550),
  },
  read: {
    svg: () => rc(56, 214, 34, 136, G[2], 12) + rc(60, 280, 150, 44, G[1], 12) + rc(70, 324, 12, 48, W[3]) + rc(186, 324, 12, 48, W[3]) + at(120, 424, man({ k: "m", top: R[0], top2: R[1], cut: "short", hair: 2, a: [50, 40], c: [58, 34], l: [84, -80], n: [78, -74], head: 8 }), 1) + g("np", `<g transform="translate(248 196) rotate(4)">` + rc(-62, -78, 124, 156, C[0], 4) + tx(0, -48, "NEWS", K, 34) + rc(-48, -36, 96, 4, K) + rc(-48, -22, 44, 40, S[1]) + [0, 1, 2].map((i) => rc(6, -22 + i * 15, 42, 7, C[2], 3)).join("") + g("li", [0, 1, 2, 3].map((i) => rc(-48, 30 + i * 12, i === 3 ? 56 : 96, 6, C[2], 3)).join("")) + "</g>"),
    play: (s) => (A(s, ".np", [T(60, 30, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 200), bend(s, ".ma", [20, 50], 520, 200), A(s, ".li rect", WIPE("l"), 320, 800, 240), A(s, ".mh", [RO(-4), RO(8), RO(-2), RO(8), N], 1500, 700), 2250),
  },
  write: {
    svg: () => g("nb", rc(52, 116, 268, 256, B[1], 10) + rc(66, 126, 246, 238, C[0], 5) + [0, 1, 2, 3, 4, 5, 6].map((i) => rc(44, 140 + i * 32, 26, 9, M[1], 4)).join("") + [0, 1, 2, 3].map((i) => rc(90, 188 + i * 46, 206, 4, C[2])).join("")) + g("nm", `<text x="96" y="226" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="56" fill="${B[2]}">Omar</text>`) + g("pn", at(262, 226, pen(R[0], R[2]), 1.3)),
    play: (s) => (A(s, ".nb", FROM(0, 50), 420), A(s, ".nm", WIPE("l"), 1400, 600, 0, "linear"), A(s, ".pn", [T(-170, 0, { opacity: 0 }), T(-160, 0, { opacity: 1, offset: 0.12 }), T(-124, -30, { offset: 0.24 }), T(-104, 2, { offset: 0.36 }), T(-84, -22, { offset: 0.48 }), T(-62, 2, { offset: 0.6 }), T(-42, -20, { offset: 0.72 }), T(-20, 0, { offset: 0.84 }), N], 1600, 460), 2200),
  },
  learn: {
    svg: () => g("bk", at(92, 372, openBook(R[0], 4), 0.82)) + g("hd", at(290, 372, profile(B[1], B[2]), 1.24, -1.24)) + [["A", 74, 226, R[0]], ["B", 122, 164, TN], ["C", 186, 118, G[1]], ["a", 276, 166, C[0]], ["b", 322, 196, C[0]]].map((q) => g("lt", tx(q[1] as number, q[2] as number, q[0] as string, q[3] as string, 48))).join(""),
    play: (s) => (A(s, ".bk", FROM(0, 40), 420), A(s, ".hd", FROM(0, 50), 460, 200), [[30, 60], [-20, 110], [-90, 170], [-160, 120], [-200, 90]].forEach((q, i) => A(s, `.lt:nth-of-type(${i + 3})`, [T(q[0]!, q[1]!, { opacity: 0 }), T(q[0]! / 2, q[1]! / 2 - 30, { opacity: 1, offset: 0.5 }), { transform: "none", opacity: 1 }], 800, 600 + (4 - i) * 180)), 2250),
  },
  understand: {
    svg: () => g("hd", at(200, 372, profile(G[1], G[2]), 1.74)) + g("tg", ln("M112 150C150 90 240 100 230 160S120 210 130 150S260 90 250 170S150 220 170 140S220 110 206 176", C[0], 8, 'opacity="0"')) + g("bu", at(190, 154, ci(0, -14, 44, "#F3C9A8") + p("M-22 20H22L18 46H-18z", M[1]) + rc(-15, 46, 30, 9, M[2], 4) + ln("M-14 18C-12 -4 -22 -10 -10 -18S4 -14 0 -6M14 18C12 -4 22 -10 10 -18S-4 -14 0 -6", R[0], 4.5))) + [-60, -30, 0, 30, 60].map((a) => g("ry", `<g transform="translate(190 140) rotate(${a})">${ln("M0 -58V-74", "#F3C9A8", 7)}</g>`)).join(""),
    play: (s) => (A(s, ".hd", FROM(0, 50), 460), A(s, ".tg path", [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], 1100, 420), A(s, ".tg", [RO(0), RO(14), RO(-12), RO(10), N], 1100, 420), A(s, ".bu", [SC(0, 0, { opacity: 1 }), SC(1.12, 1.12, { offset: 0.65 }), N], 420, 1450), A(s, ".ry", SHOW, 160, 1800, 40), 2250),
  },
  remember: {
    svg: () => at(100, 372, man({ f: true, top: B[1], cut: "short", a: [-10, 8], c: [-64, -112], head: 0 }), 1) + g("th", at(152, 200, thought(g("ph", at(0, -8, `<g transform="rotate(8) scale(.44)">${phone("", 84, 150)}</g>`)), C[0]), 1.12)),
    play: (s) => (A(s, ".m", FROM(0, 40), 420), bend(s, ".mc", [-10, -10, -64], 700, 300), bend(s, ".md", [8, 8, 112], 700, 300), A(s, ".th", [SC(0, 0, { opacity: 0 }), SC(1.06, 1.06, { opacity: 1, offset: 0.7 }), N], 520, 800), A(s, ".ph", [{ opacity: 0 }, { opacity: 0.25 }, { opacity: 0 }, { opacity: 0.5 }, { opacity: 1 }], 900, 1150), A(s, ".mh", [N, RO(-6), RO(-6), N], 900, 800), 2250),
  },
  forget: {
    svg: () => rc(28, 290, 190, 14, W[1], 4) + rc(28, 250, 190, 12, W[1], 4) + rc(28, 222, 190, 12, W[1], 4) + rc(44, 216, 10, 156, W[3]) + rc(192, 216, 10, 156, W[3]) + g("um", at(118, 290, ln("M-20 -92V-108H20V-92", W[3], 7) + rc(-56, -92, 112, 92, R[0], 9) + rc(20, -92, 36, 92, R[1], 9) + rc(-56, -58, 112, 9, R[2]) + rc(-9, -64, 18, 20, W[0], 3))) + at(338, 372, man({ top: B[1], a: [16, 14], c: [-18, 12], l: [20, 4], n: [-18, 14] }), 0.94) + g("qq", tx(118, 156, "!", TN, 74)),
    play: (s) => (A(s, ".um", FROM(0, -20), 380, 100), walk(s, "m", -120, 1700, 400, 6), A(s, ".m", SHOW, 200, 100), A(s, ".qq", POP, 420, 1900), A(s, ".qq", [N, SC(1.12), N], 420, 2350), 2800),
  },
  phone: {
    svg: () => g("ph", at(200, 208, phone(tx(0, -62, "9:41", K, 38) + [[-52, -30], [-16, -30], [20, -30], [-52, 6], [-16, 6], [20, 6], [-52, 42], [-16, 42], [20, 42]].map((q, i) => g("ic", rc(q[0]!, q[1]!, 30, 30, [R[0], G[0], B[1], W[0], P[0], M[1], B[0], G[2], R[1]][i]!, 8))).join("") + rc(-58, 88, 116, 38, C[0], 12) + [-42, -8, 26].map((x, i) => rc(x, 95, 24, 24, [G[1], B[1], R[0]][i]!, 7)).join(""), 158, 322))),
    play: (s) => (A(s, ".ph", FROM(0, 60), 460), A(s, ".ic", POP, 300, 500, 90), A(s, ".ph", [N, RO(4), RO(-4), RO(4), RO(-3), N], 560, 1600), 2250),
  },
  money: {
    svg: () => [[-9, 70, 268], [4, 84, 226], [-3, 76, 184]].map((q) => g("nt", `<g transform="translate(200 ${q[2]}) rotate(${q[0]})">` + rc(-126, -62, 252, 124, G[1], 9) + rc(-114, -50, 228, 100, G[0], 5) + ci(0, 0, 36, G[2]) + tx(0, 17, "$", C[0], 48) + tx(-90, -20, "50", C[0], 24) + tx(90, 38, "50", C[0], 24) + "</g>")).join("") + [0, 1, 2, 3].map((i) => g("cn", rc(262, 350 - i * 20, 104, 22, W[1], 10) + rc(262, 350 - i * 20, 104, 12, W[0], 6))).join("") + [0, 1].map((i) => g("cn", rc(38, 350 - i * 20, 104, 22, M[1], 10) + rc(38, 350 - i * 20, 104, 12, M[0], 6))).join(""),
    play: (s) => (A(s, ".nt", DROP(120), 460, 100, 260), A(s, ".cn", DROP(110), 360, 1000, 130), 2150),
  },
  car: {
    svg: () => g("cr", at(200, 330, car(), 1.72)),
    play: (s) => (A(s, ".cr", [T(-330, 0), T(12, 0, { offset: 0.78 }), N], 1500, 150, 0, "cubic-bezier(.2,.6,.3,1)"), A(s, ".wh", [RO(-1080), N], 1500, 150), 1800),
  },
  book: {
    svg: () => g("bk", at(200, 372, p("M-112 -296a14 14 0 0 1 14 -14H112V-24H-98C-108 -24 -112 -18 -112 -10z", R[0]) + p("M-112 -10C-112 -22 -104 -30 -94 -30H112V0H-98C-108 0 -112 -4 -112 -10z", C[0]) + ln("M-96 -20H112M-98 -11H112", C[2], 3) + p("M-112 -296a14 14 0 0 1 14 -14H-80V-30H-94C-104 -30 -112 -22 -112 -10z", R[2]) + rc(112, -310, 6, 310, R[1], 2) + rc(-52, -262, 136, 76, C[0], 5) + tx(16, -218, "HISTORY", K, 26) + rc(-26, -208, 84, 6, C[2], 3) + ci(16, -112, 34, C[1]) + p("M-8 -96V-114L16 -132L40 -114V-96z", R[1]) + p("M58 -30V24L70 12L82 24V-30z", B[1]))),
    play: (s) => (A(s, ".bk", [{ transform: "translateY(-150px) rotate(-10deg)", opacity: 0 }, { transform: "translateY(0) rotate(3deg)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 640, 100, 0, "ease-in"), A(s, ".bk", [N, SC(1.03), N], 420, 850), 1500),
  },
  school: {
    svg: () => g("wg", rc(20, 226, 360, 146, C[1]) + rc(14, 212, 372, 18, R[1], 3)) + g("md", rc(130, 142, 140, 230, C[0]) + p("M200 68L290 146H110z", R[0]) + p("M200 68L290 146H200z", R[1]) + rc(146, 196, 108, 30, B[1], 4) + tx(200, 219, "SCHOOL", "#FFFAF2", 23) + rc(168, 278, 64, 94, B[2], 3) + rc(198, 278, 4, 94, C[1]) + ci(190, 326, 3, C[0]) + ci(210, 326, 3, C[0])) + g("ck", at(200, 122, clock(23, 9, 0, C[0]))) + [52, 104, 296, 348].map((x) => g("wd", win(x, 270, 34, 46))).join("") + [[52], [348]].map((q) => g("wd", win(q[0]!, 334, 34, 38))).join("") + g("fg", at(200, 70, flag(B[1], 66).replace("H78L62", "H54L42").replace("L78", "L54").replace("V-38", "V-22"))),
    play: (s) => (A(s, ".wg", RISE, 460, 100), A(s, ".md", RISE, 520, 350), A(s, ".wd", POP, 320, 850, 80), A(s, ".ck", POP, 380, 1300), A(s, ".fg", RISE, 420, 1500), A(s, ".fl", [SC(1), SC(0.84, 1), SC(1.05, 1), N], 700, 1800), 2450),
  },
};
