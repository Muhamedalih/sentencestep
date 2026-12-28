/* Stage 12, part 1: people */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, atom, bag, ball, bike, book, brush, bust, car, coatOn, cow, crown, easel, fire, flag, flask, gear, glasses, heart, helmet, house, laptop, lectern, mic, microscope, note1, note2, oldHall, openBook, palette, pen, piano, policeCap, portrait, quill, scales, spanner, stage, star } from "../props";

export const PICS: Record<string, Pic> = {
  guy: {
    svg: () => g("o", [[62, "long", 1, C[2]], [338, "short", 1, M[1]]].map((q) => at(q[0] as number, 300, bust({ cut: q[1] as "long", hair: q[2] as number, top: q[3] as string, grey: true }), 1.15)).join("")) + g("a", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "smile", eyes: "open", shirt: B[1] }), 1.02)) + g("ar", arrow(200, 4, 200, 48, TN, 14)),
    play: (s) => (A(s, ".o", SHOW, 340, 60), A(s, ".a", FROM(0, 60), 480, 400), A(s, ".ar", FROM(0, -30), 380, 950), A(s, ".ar", [N, T(0, -10), N, T(0, -10), N], 700, 1330), 2050),
  },
  lady: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "bun", hair: 2, top: P[1], dress: P[1], a: [-16, 6], c: [-16, 6], shoe: K }), 1.1)) + g("hh", at(200, 108, Array.from({ length: 7 }, (_, i) => ci(-15 + i * 5, 5 - Math.pow((i - 3) / 3, 2) * 6, 3.4, "#FFFAF2")).join(""))) + g("b1", at(136, 330, bag(G[1], G[2]), 0.86)) + g("b2", at(264, 330, bag(B[0], B[1]), 0.86)),
    play: (s) => (A(s, ".a", FROM(-50, 0), 480, 60), A(s, ".hh", SHOW, 300, 520), A(s, ".b1", DROP(50), 420, 600), A(s, ".b2", DROP(50), 420, 780), A(s, ".b1", [N, RO(5), RO(-4), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 600, 1250), A(s, ".b2", [N, RO(-5), RO(4), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 600, 1250), 1850),
  },
  dad: {
    svg: () => g("bk", at(268, 366, bike(R[0]), 0.72)) + g("kid", at(262, 344, man({ k: "z", child: true, cut: "short", hair: 0, top: C[1], a: [66, 22], c: [60, 22], l: [62, -56], n: [30, -40], lean: 12 }), 0.6)) + g("a", at(108, 368, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [64, 26], c: [58, 20], l: [22, -14], n: [-20, -8], lean: 14 }), 1.0)) + g("ln", ln("M18 250H54M8 286H48M18 322H52", TN, 8)),
    play: (s) => (A(s, ".a", FROM(-40, 0), 420, 60), A(s, ".bk", SHOW, 340, 300), A(s, ".kid", SHOW, 340, 400), ["a", "bk", "kid"].forEach((k) => A(s, "." + k, [T(0, 0), T(-26, 0), T(-8, 0), T(-18, 0), N], 1100, 760, 0, IO)), A(s, ".ln", FROM(40, 0), 380, 1300), 1950),
  },
  mom: {
    svg: () => g("a", at(214, 372, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "joy", shirt: R[0] }), 1.16)) + g("kid", at(104, 372, portrait({ hair: 0, cut: "short", mouth: "smile", eyes: "joy", shirt: G[1] }), 0.66)) + g("rm", p("M300 372C300 330 250 322 200 330L92 336C66 338 58 352 62 366C64 376 80 380 98 378H300z", R[1]) + p("M94 336C72 332 52 340 50 354C50 368 66 376 84 374C96 372 98 340 94 336z", SKIN[0]![0])) + g("ht", at(344, 70, heart(30))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".kid", FROM(-60, 0), 520, 300), A(s, ".rm", FROM(60, 20), 460, 750), ["a", "kid", "rm"].forEach((k) => A(s, "." + k, [N, RO(-1.6), RO(1.6), N].map((q) => ({ ...q, transformOrigin: "50% 100%" })), 900, 1210, 0, IO)), A(s, ".ht", POP, 420, 1350), 2150),
  },
  king: {
    svg: () => g("th", rc(94, 36, 212, 330, W[2], 16) + rc(110, 52, 180, 254, B[2], 10) + ci(94, 38, 16, C[1]) + ci(306, 38, 16, C[1]) + rc(70, 268, 40, 98, W[2], 6) + rc(290, 268, 40, 98, W[2], 6)) + g("a", at(200, 256, bust({ hair: 2, cut: "beard", top: R[0] }), 2.0) + p("M106 318C112 272 150 262 200 280C250 262 288 272 294 318C270 304 240 310 200 316C160 310 130 304 106 318z", "#FFFAF2") + [[128, 294], [158, 284], [242, 284], [272, 294], [200, 292]].map((q) => ln(`M${q[0]} ${q[1]}V${q[1]! + 11}`, K, 6)).join("")) + g("cr", at(200, 124, crown(R[0], R[1]), 1.04)) + g("sc", ln("M338 372V150", C[2], 11) + ci(338, 140, 20, R[0]) + ci(338, 112, 7, C[1])),
    play: (s) => (A(s, ".th", RISE, 480, 60), A(s, ".a", FROM(0, 60), 460, 400), A(s, ".sc", FROM(0, 60), 420, 750), A(s, ".cr", DROP(110), 560, 1000), 1650),
  },
  farmer: {
    svg: () => g("a", at(116, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: R[0], legs: B[1], legs2: B[2], a: [-30, 6], c: [-12, 6], shoe: G[2] }) + p("M-18 -218H18V-140H-18z", B[1]) + ln("M-18 -216L-24 -240M18 -216L24 -240", B[2], 7) + rc(-9, -196, 18, 18, B[2], 2), 1.06) + at(116, 62, el(0, 2, 52, 9, W[0]) + p("M-28 0C-28 -34 28 -34 28 0z", W[0]) + rc(-28, -8, 56, 8, R[1]), 0.96)) + g("cw", at(288, 368, cow(), 0.9)) + g("hy", p("M170 372C168 344 190 330 206 338C222 330 240 348 238 372z", W[0]) + ln("M184 366L196 344M204 368V340M224 368L212 346", W[1], 4)),
    play: (s) => (A(s, ".a", FROM(-40, 0), 460, 60), A(s, ".cw", FROM(70, 0), 620, 350), A(s, ".hy", DROP(80), 440, 850), A(s, ".cw", [N, T(-5, 3), N, T(-5, 3), N], 700, 1200), 1900),
  },
  actor: {
    svg: () => g("st", at(200, 344, stage(380))) + g("lt", p("M170 20H230L296 352H104z", C[0], 'opacity=".22"')) + g("a", at(200, 344, man({ f: true, k: "a", cut: "short", hair: 1, top: B[2], legs: K, legs2: K, a: [-62, -34], c: [-20, -104] }), 0.78)),
    play: (s) => (A(s, ".cl", [T(94, 0), N], 700, 250, 0, IO), A(s, ".cu", [T(-94, 0), N], 700, 250, 0, IO), A(s, ".st", SHOW, 240, 40), A(s, ".lt", SHOW, 360, 750), A(s, ".a", SHOW, 360, 700), bend(s, ".aa", [-7, -40, -62], 620, 1050), bend(s, ".ac", [-7, -10, -20], 620, 1050), bend(s, ".ad", [5, -40, -104], 620, 1050), 1850),
  },
  writer: {
    svg: () => g("a", at(156, 224, bust({ cut: "short", hair: 1, top: G[1] }), 1.42) + at(156, 182, glasses(K, "#ffffff22"), 0.46)) + rc(20, 300, 360, 16, W[1], 5) + rc(40, 316, 14, 54, W[2]) + rc(346, 316, 14, 54, W[2]) + g("sh", p("M116 300L138 262H232L222 300z", "#FFFAF2") + g("li", ln("M148 272H214M142 282H210M136 292H190", C[2], 4))) + g("qu", at(222, 292, `<g transform="rotate(18)">${quill()}</g>`, 0.66)) + g("bk", at(318, 300, book(R[0], R[1], 78, 108))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".sh", SHOW, 320, 250), A(s, ".qu", SHOW, 300, 400), A(s, ".qu", [T(-70, -16), T(-10, -22), T(-76, -8), T(-14, -10), T(-80, 0), N], 1100, 650), A(s, ".li", WIPE("t"), 900, 750, 0, "linear"), A(s, ".bk", POP, 440, 1500), 1950),
  },
  scientist: {
    svg: () => g("a", at(128, 372, man({ f: true, k: "x", cut: "bun", hair: 1, top: S[0], legs: B[2], a: [-44, -96], c: [-12, 8] }) + coatOn(), 1.12)) + g("fl", at(212, 178, flask(B[0]), 0.72)) + g("bb", [[212, 92, 8], [226, 66, 6], [204, 46, 9], [220, 26, 5]].map((q) => ci(q[0]!, q[1]!, q[2]!, "none", `stroke="${B[0]}" stroke-width="5"`)).join("")) + g("mi", at(318, 372, microscope(), 0.98)) + g("am", at(328, 82, atom(), 0.52)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".mi", FROM(40, 0), 420, 300), A(s, ".fl", SHOW, 320, 500), A(s, ".fl", [RO(0), RO(-14), RO(12), RO(-8), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 900, 750), A(s, ".bb", [T(0, 50, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 950), A(s, ".am", POP, 440, 1350), 1950),
  },
  engineer: {
    svg: () => g("pl", rc(150, 36, 238, 168, B[2], 5) + rc(160, 46, 218, 148, "none", 2, `stroke="${B[0]}" stroke-width="3"`) + ln("M174 146H364M210 146V84M328 146V84M174 126C190 100 200 88 210 84C236 128 302 128 328 84C338 88 348 100 364 126", "#FFFAF2", 5) + ln("M232 106V146M252 116V146M270 118V146M288 116V146M308 106V146M210 146V176M328 146V176", "#FFFAF2", 3.500)) + g("a", at(104, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: C[1], legs: B[1], legs2: B[2], a: [-70, -40], c: [-10, 6] }) + p("M-32 -234L-14 -242L-6 -150H-28z", "#D98055") + p("M32 -234L14 -242L6 -150H28z", "#D98055") + ln("M-28 -186H-9M28 -186H9", C[0], 6), 1.08) + at(104, 70, helmet(), 0.46)) + g("br", at(286, 372, rc(-100, -46, 200, 12, M[1], 2) + ln("M-52 0V-104M52 0V-104", R[0], 11) + `<path d="M-100 -52C-84 -76 -68 -94 -52 -102C-24 -44 24 -44 52 -102C68 -94 84 -76 100 -52" fill="none" stroke="${R[0]}" stroke-width="5"/>` + ln("M-30 -72V-46M-12 -62V-46M12 -62V-46M30 -72V-46", R[1], 4))),
    play: (s) => (A(s, ".a", FROM(-30, 0), 420, 60), A(s, ".pl", WIPE("l"), 620, 350, 0, IO), bend(s, ".aa", [-7, -70], 420, 700), bend(s, ".ab", [5, -40], 420, 700), A(s, ".br", RISE, 560, 1150), 1800),
  },
  officer: {
    svg: () => g("a", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "firm", eyes: "open", shirt: B[2] }), 1.08) + at(200, 122, policeCap(), 1.5) + at(262, 344, star(17, C[1])) + p("M186 296L200 310L214 296L208 372H192z", K)) + g("rd", rc(12, 330, 80, 42, M[3], 6) + rc(66, 278, 9, 56, K, 3) + ln("M26 344H60M26 356H60", M[1], 4)),
    play: (s) => (A(s, ".a", FROM(0, 60), 480, 60), A(s, ".rd", FROM(-40, 0), 380, 600), A(s, ".a", [N, T(0, 6), N], 420, 1100), 1550),
  },
  soldier: {
    svg: () => g("a", at(140, 208, bust({ cut: "short", hair: 0, top: G[2] }), 1.36) + p("M96 160C94 92 186 92 184 160C156 148 124 148 96 160z", "#2F5A4B") + rc(90, 154, 100, 9, "#27493D", 4)) + rc(14, 290, 280, 14, W[2], 4) + rc(32, 304, 12, 66, W[3]) + rc(264, 304, 12, 66, W[3]) + g("lt", p("M108 290L130 250H226L214 290z", "#FFFAF2") + g("li", ln("M140 262H208M134 272H204M128 282H182", C[2], 4))) + g("pn", at(214, 272, pen(B[1], B[2]), 0.5)) + g("ph", `<g transform="translate(330 128) rotate(5)">${rc(-46, -56, 92, 112, "#FFFAF2", 3) + rc(-38, -48, 76, 78, S[0], 2) + clip("M-38 -48H38V30H-38z", at(-18, 32, bust({ cut: "long", hair: 0, top: R[0] }), 0.56) + at(20, 38, bust({ cut: "short", hair: 0, top: B[0] }), 0.42))}</g>`) + g("ht", at(330, 236, heart(22))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".lt", SHOW, 320, 250), A(s, ".pn", SHOW, 280, 400), A(s, ".pn", [T(-70, -10), T(-6, -10), T(-76, 0), T(-10, 0), T(-80, 10), N], 1000, 650), A(s, ".li", WIPE("t"), 850, 700, 0, "linear"), A(s, ".ph", FROM(40, -10), 440, 1200), A(s, ".ht", POP, 380, 1550), 1980),
  },
  visitor: {
    svg: () => rc(170, 262, 214, 106, W[1], 4) + rc(158, 250, 226, 15, W[2], 4) + g("sg", rc(210, 288, 134, 44, B[1], 6) + tx(277, 318, "GUESTS", "#FFFAF2", 25)) + g("bk", at(228, 250, openBook(B[1], 3), 0.62)) + g("cl", at(340, 220, bust({ cut: "bun", hair: 1, top: G[1] }), 1.0)) + g("a", at(92, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [58, 26], c: [-6, 14], hold: `<g transform="rotate(74)">${at(0, 6, pen(K, M[2]), 0.38)}</g>` }), 1.02)),
    play: (s) => (A(s, ".sg", SHOW, 300, 60), A(s, ".cl", SHOW, 300, 60), A(s, ".bk", POP, 380, 250), walk(s, "a", -120, 900, 150, 4), bend(s, ".aa", [-10, 58], 440, 1050), bend(s, ".ab", [14, 26], 440, 1050), bend(s, ".ab", [26, 34, 22, 32], 500, 1500), 2000),
  },
  reporter: {
    svg: () => g("a", at(110, 372, man({ k: "a", cut: "long", hair: 0, top: B[1], legs: B[2], a: [74, 30], c: [44, 70], hold: `<g transform="rotate(168)">${at(0, 34, mic(), 0.34)}</g>` }), 1.08)) + g("b", at(312, 372, man({ k: "b", cut: "short", hair: 2, top: M[2], legs: K, legs2: K }), 1.08, -1.08)) + g("cm", at(210, 56, rc(-46, -26, 92, 52, R[0], 8) + tx(0, 11, "NEWS", "#FFFAF2", 29))),
    play: (s) => (A(s, ".b", SHOW, 320, 60), walk(s, "a", -90, 760, 60, 4), bend(s, ".aa", [-10, 74], 440, 800), bend(s, ".ab", [14, 30], 440, 800), bend(s, ".ab", [30, 38, 26, 34], 600, 1250), A(s, ".cm", DROP(40), 420, 900), 1850),
  },
  secretary: {
    svg: () => g("a", at(180, 230, bust({ cut: "bun", hair: 1, top: P[1] }), 1.42) + p("M126 178C118 178 112 190 118 200L150 226C158 230 166 222 162 214z", K)) + rc(16, 304, 368, 16, W[1], 5) + rc(36, 320, 14, 50, W[2]) + rc(350, 320, 14, 50, W[2]) + g("lp", at(286, 304, laptop("", S[0]), 0.64)) + g("ph", rc(40, 268, 84, 36, K, 7) + rc(54, 260, 56, 12, M[2], 4) + ci(82, 288, 9, M[1])) + g("rg", ln("M22 240C14 228 14 214 22 202M46 236C40 228 40 218 46 210", TN, 7)) + g("pp", rc(146, 286, 84, 18, "#FFFAF2", 2) + ln("M146 292H230M146 298H230", C[2], 2)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".lp", FROM(40, 0), 400, 250), A(s, ".ph", SHOW, 300, 350), A(s, ".pp", DROP(40), 380, 500), A(s, ".ph", SHAKE(4), 500, 800), A(s, ".rg", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 900, 800), 1700),
  },
  teenager: {
    svg: () => g("a", at(200, 372, portrait({ hair: 1, cut: "short", mouth: "smile", eyes: "shut", shirt: G[1] }), 1.1) + p("M132 306C150 340 250 340 268 306L282 316C262 366 138 366 118 316z", G[2]) + ln("M180 340V366M220 340V366", "#FFFAF2", 5)) + g("hp", `<path d="M126 206C118 76 282 76 274 206" fill="none" stroke="${R[0]}" stroke-width="16" stroke-linecap="round"/>` + rc(106, 182, 32, 66, R[1], 14) + rc(262, 182, 32, 66, R[1], 14)) + g("n", at(66, 130, note1(TN), 0.9)) + g("n", at(344, 100, note2(TN), 0.86)) + g("n", at(48, 256, note2(M[1]), 0.6)) + g("n", at(356, 232, note1(M[1]), 0.62)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".hp", DROP(70), 460, 400), ["a", "hp"].forEach((k) => A(s, "." + k, [N, RO(4), RO(-4), RO(4), RO(-3), N].map((q) => ({ ...q, transformOrigin: "50% 100%" })), 1200, 900, 0, IO)), A(s, ".n", POP, 380, 900, 150), 2100),
  },
  winner: {
    svg: () => g("a", at(200, 296, man({ f: true, k: "a", cut: "short", hair: 1, top: R[0], bare: true, legs: B[2], legs2: B[2], shoe: C[0], a: [-138, -16], c: [-138, -16] }) + ln("M-14 -242L0 -196L14 -242", B[1], 6) + ci(0, -186, 15, C[2]) + ci(0, -186, 10, C[1]), 0.86)) + g("pd", rc(140, 296, 120, 76, B[1], 3) + tx(200, 352, "1", "#FFFAF2", 58) + rc(40, 326, 100, 46, B[2], 3) + tx(90, 362, "2", M[0], 34) + rc(260, 338, 100, 34, B[2], 3) + tx(310, 366, "3", M[0], 28)) + g("cf", [[60, 70, R[0]], [96, 34, G[1]], [130, 92, P[0]], [290, 40, B[0]], [330, 86, R[0]], [350, 30, C[1]], [272, 104, G[0]], [50, 150, B[0]], [356, 156, G[1]]].map((q, i) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${i * 37})">${rc(-7, -4, 14, 9, q[2] as string, 1)}</g>`).join("")),
    play: (s) => (A(s, ".pd", RISE, 420, 60), A(s, ".a", [T(0, 60, { opacity: 0 }), T(0, -30, { opacity: 1 }), N], 560, 400), bend(s, ".aa", [-7, -138], 440, 850), bend(s, ".ac", [-7, -138], 440, 850), A(s, ".cf", [T(0, -80, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 950), A(s, ".a", [N, T(0, -16), N], 420, 1400), 1900),
  },
  musician: {
    svg: () => g("pi", at(246, 370, piano(), 1.02)) + g("a", at(72, 418, man({ k: "a", cut: "long", hair: 1, top: K, top2: "#1F242C", legs: K, legs2: "#1F242C", a: [62, 14], c: [52, 22], l: [88, -88], n: [84, -84] }), 0.86)) + rc(30, 290, 82, 14, R[1], 4) + rc(38, 304, 8, 66, K) + rc(96, 304, 8, 66, K) + g("n", at(150, 100, note1(TN), 0.8)) + g("n", at(204, 58, note2(TN), 0.78)) + g("n", at(270, 74, note1(TN), 0.7)),
    play: (s) => (A(s, ".pi", SHOW, 340, 60), A(s, ".a", SHOW, 340, 200), bend(s, ".ab", [30, 4, 28, 6, 26], 1200, 550), bend(s, ".ad", [6, 34, 10, 34, 12], 1200, 550), A(s, ".n", [T(-20, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 750, 260), 1950),
  },
  fan: {
    svg: () => g("a", at(180, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: R[0], legs: B[2], a: [-146, -10], c: [-146, -10] }) + rc(-26, -240, 52, 16, "#FFFAF2", 6) + rc(-26, -240, 13, 16, R[1], 4) + rc(0, -240, 13, 16, R[1]) + tx(0, -178, "10", "#FFFAF2", 32), 1.1)) + g("sf", `<g transform="translate(0 -52)">` + rc(92, 62, 180, 30, R[0], 3) + [0, 1, 2].map((i) => rc(116 + i * 56, 62, 24, 30, "#FFFAF2")).join("") + ln("M92 66H84M92 76H82M92 86H84M272 66H280M272 76H282M272 86H280", R[0], 4) + "</g>") + g("fg", at(338, 372, flag(R[0], 210))) + g("bl", at(56, 344, ball(28))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".fg", RISE, 440, 250), A(s, ".bl", DROP(120), 520, 400), A(s, ".sf", SHOW, 300, 500), ["a", "sf"].forEach((k) => A(s, "." + k, [N, T(0, -22), N, T(0, -22), N], 900, 850, 0, IO)), A(s, ".fg", [N, RO(-7), RO(5), RO(-7), N].map((q) => ({ ...q, transformOrigin: "0 100%" })), 1000, 850), 1900),
  },
  expert: {
    svg: () => g("cr", at(262, 366, car(G[1], G[2]), 1.02) + p("M330 306L372 262L380 268L342 312z", G[2])) + g("a", at(82, 372, man({ k: "a", cut: "short", hair: 2, top: B[1], legs: B[2], legs2: B[2], a: [58, 34], c: [16, 26], lean: 6, hold: `<g transform="rotate(150)">${at(0, 0, spanner(), 0.42)}</g>` }), 1.06)) + g("st", [168, 218, 268, 318, 368].map((x) => at(x, 50, star(20, TN))).join("")) + g("gr", at(248, 160, gear(34, M[1], M[2])) + at(300, 132, gear(22, M[2], M[3]))),
    play: (s) => (A(s, ".cr", FROM(50, 0), 460, 60), A(s, ".a", FROM(-50, 0), 440, 250), bend(s, ".ab", [34, 60, 20, 56], 900, 700), A(s, ".gr", POP, 420, 900), A(s, ".st", SHOW, 300, 1250), A(s, ".st", WIPE("l"), 560, 1250, 0, "linear"), 1900),
  },
  lawyer: {
    svg: () => g("a", at(118, 372, portrait({ hair: 1, cut: "short", mouth: "calm", eyes: "open", shirt: K }), 0.96) + p("M96 304L118 330L140 304L132 372H104z", "#FFFAF2") + p("M112 322H124L128 372H108z", R[0])) + g("sc", at(300, 210, scales(), 0.86)) + g("ct", `<g transform="translate(300 300) rotate(-3)">${rc(-72, -62, 144, 124, C[0], 5) + tx(0, -34, "CONTRACT", K, 22) + ln("M-52 -14H52M-52 2H52M-52 18H20", C[2], 6) + ln("M4 44H54", K, 3) + ci(-40, 42, 11, R[0])}</g>`),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".sc", DROP(50), 460, 350), A(s, ".sc", [RO(0), RO(-4), RO(4), RO(-2), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 800, 800), A(s, ".ct", FROM(0, 50), 440, 900), 1700),
  },
  artist: {
    svg: () => g("es", at(284, 372, easel(rc(-75, -58, 150, 116, S[0]) + [B[0], B[1], G[0], B[2]].map((c, i) => g("sw", `<path d="M-90 ${-22 + i * 25}C-60 ${-42 + i * 25} -30 ${-6 + i * 25} 0 ${-24 + i * 25}S50 ${-42 + i * 25} 90 ${-22 + i * 25}V80H-90z" fill="${c}"/>`)).join("") + ci(38, -34, 14, "#E38C74")), 1.06)) + g("a", at(88, 372, man({ k: "a", cut: "bun", hair: 0, top: C[1], legs: B[2], a: [78, 26], c: [22, 58], hold: `<g transform="rotate(20)">${at(0, 34, brush(B[1]), 0.42)}</g>`, hold2: `<g transform="rotate(-100)">${at(6, -6, palette(), 0.32)}</g>` }), 1.04)),
    play: (s) => (A(s, ".es", SHOW, 320, 60), A(s, ".a", FROM(-30, 0), 420, 200), A(s, ".sw", WIPE("l"), 460, 600, 260, "linear"), bend(s, ".aa", [70, 88, 72, 86, 74, 84], 1300, 600), 1950),
  },
  hero: {
    svg: () => g("hs", at(96, 372, house(C[0], B[1]), 1.2) + at(60, 372, fire(1), 0.7) + at(140, 372, fire(1), 0.6) + at(98, 238, fire(1), 0.62)) + g("a", at(284, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: B[2], legs: B[2], legs2: "#24405F", a: [-34, 78], c: [-34, 78] }), 1.08)) + g("ch", at(236, 206, bust({ cut: "short", hair: 0, top: G[1] }), 0.62) + at(332, 206, bust({ cut: "long", hair: 0, top: R[0] }), 0.62)) + g("st", at(362, 74, star(28, TN))),
    play: (s) => (A(s, ".hs", SHOW, 320, 60), A(s, ".fm", [SC(1, 1), SC(1.08, 0.88), SC(0.94, 1.12), SC(1.05, 0.92), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1500, 150), A(s, ".a", FROM(-150, 0), 800, 500, 0, "ease-out"), A(s, ".ch", FROM(-150, 0), 800, 500, 0, "ease-out"), A(s, ".st", POP, 420, 1400), 1900),
  },
  politician: {
    svg: () => g("fl", at(38, 372, flag(R[0], 260)) + at(330, 372, flag(B[1], 260), 1, 1)) + g("a", at(180, 196, bust({ cut: "short", hair: 2, top: K }), 1.44) + p("M162 196L180 216L198 196L192 250H168z", "#FFFAF2") + p("M175 210H185L188 254H172z", R[0])) + g("lc", at(180, 372, lectern(B[1], B[2]), 0.86)) + g("rm", ln("M238 250L282 204", K, 20) + ci(287, 198, 11, SKIN[0]![0]) + ln("M289 192L295 170", SKIN[0]![0], 9)) + g("bb", rc(206, 24, 176, 92, C[0], 14) + p("M232 112L222 146L268 114z", C[0]) + at(294, 106, oldHall(), 0.42)),
    play: (s) => (A(s, ".fl", RISE, 460, 60), A(s, ".a", FROM(0, 50), 420, 300), A(s, ".lc", SHOW, 320, 200), A(s, ".rm", [RO(40, { opacity: 0 }), RO(0, { opacity: 1 }), RO(-12), RO(6), N].map((k) => ({ ...k, transformOrigin: "0 100%" })), 1000, 700), A(s, ".bb", POP, 440, 1100), 1750),
  },
  specialist: {
    svg: () => g("a", at(116, 372, man({ f: true, k: "x", cut: "short", hair: 2, top: S[0], legs: B[2], a: [-66, -30], c: [-10, 8] }) + coatOn(), 1.12)) + g("ht", at(294, 176, heart(86, R[0])) + p("M294 112C300 84 324 72 344 84", "none", `stroke="${R[1]}" stroke-width="17" stroke-linecap="round"`) + p("M276 112C270 84 250 74 236 86", "none", `stroke="${B[1]}" stroke-width="15" stroke-linecap="round"`)) + g("ec", dr("M206 186H258L272 154L292 220L308 170L318 186H384", "#FFFAF2", 8)) + g("ln", rc(216, 316, 160, 44, B[1], 7) + tx(296, 347, "HEART", "#FFFAF2", 29)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), bend(s, ".xa", [-7, -66], 460, 400), bend(s, ".xb", [5, -30], 460, 400), A(s, ".ht", POP, 460, 600), A(s, ".ec .dr", DRAW, 700, 1050, 0, "linear"), A(s, ".ht", [N, SC(1.07), N, SC(1.07), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 1100), A(s, ".ln", FROM(0, 30), 380, 1350), 1950),
  },
};
