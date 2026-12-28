/* Stage 3, part 1: questions, stories and what we think */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, HAIR, HIDE, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, bubble, bulb, butterfly, car, clock, cloud, cross, drop, flag, gem, glint, globe, heart, newspaper, openBook, paper, pen, phone, profile, rays, shirt, star, sun, thought, tick, words } from "../props";

const tangle = (c: string = C[2], w = 6) => ln("M-50 10C-60 -30 0 -50 30 -26C60 0 10 40 -20 24C-54 6 -20 -36 14 -14C44 6 30 44 -6 36C-40 28 -40 -20 -4 -28C36 -34 58 20 30 34", c, w);
const shirtOn = (c: string, c2: string) => ln("M0 -152C0 -166 14 -166 14 -156C14 -146 0 -146 0 -138", M[1], 5) + ln("M-34 -118L0 -138L34 -118", M[1], 6) + shirt(c, c2);

export const PICS: Record<string, Pic> = {
  question: {
    svg: () => at(134, 372, man({ f: true, k: "a", top: B[1], a: [-160, -10], c: [-8, 6] }), 1.06) + g("bb", at(262, 156, bubble(136, 124, tx(0, 36, "?", R[0], 100)))),
    play: (s) => (A(s, ".a", FROM(0, 40), 420, 60), bend(s, ".aa", [-7, 160], 460, 450), bend(s, ".ab", [-5, 40, 10], 460, 450), A(s, ".bb", POP, 460, 1000), A(s, ".bb", [N, RO(-6), RO(6), N], 600, 1500), 2150),
  },
  answer: {
    svg: () => g("b1", at(110, 186, bubble(170, 116, tx(0, 34, "?", M[1], 92), C[1]))) + g("b2", at(290, 356, bubble(196, 130, tick(0, 2, 38, G[1], 18), C[0], -1))),
    play: (s) => (A(s, ".b1", POP, 440, 100), A(s, ".b1", [N, RO(-4), RO(4), N], 500, 600), A(s, ".b2", POP, 480, 1050), A(s, ".b2 .dr", DRAW, 420, 1450), 2050),
  },
  idea: {
    svg: () => at(150, 372, profile(B[1], B[2]), 1.5) + g("bl", at(148, 176, bulb(48))) + g("rr", at(148, 172, rays(66, 18, 7, "#F3C9A8", 7, -100, 100))) + g("up", at(330, 90, glint(24, TN)) + at(362, 140, glint(13, TN))),
    play: (s) => (A(s, ".bl", RISE, 420, 200), A(s, ".on", [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1, offset: 0.6 }, { opacity: 0.3, offset: 0.75 }, { opacity: 1 }], 900, 400), A(s, ".ry", SHOW, 160, 1200, 40), A(s, ".up", POP, 380, 1450), 2000),
  },
  problem: {
    svg: () => g("cr", at(158, 372, car(R[0], R[1]), 1.32)) + [[258, 262, 26], [296, 214, 34], [262, 158, 44]].map((q) => g("sm", ci(q[0]!, q[1]!, q[2]!, M[1]) + ci(q[0]! + q[2]! * 0.7, q[1]! + 6, q[2]! * 0.66, M[1]) + ci(q[0]! - q[2]! * 0.7, q[1]! + 8, q[2]! * 0.6, M[1]))).join("") + g("wn", at(338, 372, p("M0 -92C5 -92 9 -90 12 -84L52 -12C56 -4 52 0 44 0H-44C-52 0 -56 -4 -52 -12L-12 -84C-9 -90 -5 -92 0 -92z", TN) + rc(-5, -64, 10, 34, "var(--pi,#101217)", 5) + ci(0, -16, 6.5, "var(--pi,#101217)"))),
    play: (s) => (A(s, ".cr", [T(-160, 0), T(-20, 0), T(8, 0), N], 800, 60), A(s, ".cr", SHAKE(5), 500, 900), A(s, ".sm", [SC(0.2, 0.2, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 950, 220), A(s, ".wn", POP, 460, 1650), 2200),
  },
  reason: {
    svg: () => g("ck", at(98, 262, ln("M-46 78L-62 104M46 78L62 104", M[2], 12) + ci(-54, -78, 26, M[2]) + ci(54, -78, 26, M[2]) + clock(88, 7, 0, M[1]) + g("cr", cross(60, 62, 25, R[0], 15)))) + g("ar", arrow(204, 262, 256, 262, TN, 12)) + at(320, 372, man({ k: "a", top: G[1], top2: G[2], a: [54, 80], c: [-44, 66], l: [50, 44], n: [-34, 54], lean: 14 }), 0.72) + g("ck2", at(340, 88, clock(40, 9, 30))),
    play: (s) => (A(s, ".ck", POP, 420, 80), A(s, ".cr", SHOW, 60, 700), A(s, ".cr .dr", DRAW, 320, 700), A(s, ".ar", FROM(-40, 0), 420, 1050), walk(s, "a", -60, 900, 1250, 5, 1), A(s, ".a", SHOW, 200, 1200), A(s, ".ck2", SHOW, 300, 1450), 2250),
  },
  word: {
    svg: () => g("pg", rc(30, 60, 340, 280, C[0], 8) + [104, 148, 254, 298].map((y, i) => [[60, 96], [170, 60], [244, 90]].map((q, j) => (i === 3 && j === 2 ? "" : rc(q[0]! + (i % 2) * 8, y - 7, q[1]! - (i % 2) * 14, 14, C[2], 6))).join("")).join("") + rc(60, 194, 50, 14, C[2], 6) + rc(300, 194, 42, 14, C[2], 6)) + g("bx", rc(122, 172, 166, 58, R[0], 10)) + ["w", "o", "r", "d"].map((c, i) => g("lt", tx([149, 190, 226, 258][i]!, 216, c, "#FFFAF2", 48))).join(""),
    play: (s) => (A(s, ".pg", FROM(0, 40), 420, 60), A(s, ".bx", [SC(0, 1), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 420, 550), A(s, ".lt", DROP(60), 420, 850, 140), 1800),
  },
  story: {
    svg: () => g("up", at(200, 262, [-62, 62].map((x) => rc(x - 24, -126, 48, 126, C[1]) + p(`M${x - 30} -126L${x} -176L${x + 30} -126z`, R[0]) + rc(x - 7, -96, 14, 26, B[3], 7)).join("") + rc(-44, -92, 88, 92, C[0]) + [-44, -14, 16].map((x) => rc(x, -106, 28 - 6, 16, C[0])).join("") + p("M-18 0V-40A18 18 0 0 1 18 -40V0z", W[3]) + ln("M62 -176V-206", W[3], 4) + p("M64 -206L92 -196L64 -186z", TN) + ln("M-62 -176V-206", W[3], 4) + p("M-60 -206L-32 -196L-60 -186z", TN))) + g("bk", at(200, 372, openBook(B[1], 3), 1.5)) + [[60, 110, 15], [340, 100, 18], [372, 160, 11], [24, 166, 11], [200, 60, 13]].map((q) => g("st", at(q[0]!, q[1]!, star(q[2]!, "#E38C74")))).join(""),
    play: (s) => (A(s, ".bk", FROM(0, 30), 420, 60), A(s, ".up", RISE, 760, 560), A(s, ".st", POP, 340, 1150, 120), 2050),
  },
  news: {
    svg: () => g("np", at(200, 206, newspaper(), 1.24)),
    play: (s) => (A(s, ".np", [{ transform: "rotate(-540deg) scale(.1)", opacity: 0 }, { transform: "rotate(-90deg) scale(.7)", opacity: 1, offset: 0.6 }, { transform: "rotate(6deg) scale(1.04)", opacity: 1, offset: 0.85 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1200, 80, 0, "ease-out"), 1550),
  },
  message: {
    svg: () => g("ph", at(200, 206, phone("", 84, 160), 2.05)) + g("m1", rc(138, 122, 88, 36, C[2], 14) + rc(150, 136, 60, 8, C[0], 4)) + g("m2", rc(160, 176, 106, 54, B[1], 16) + rc(176, 191, 74, 8, C[0], 4) + rc(176, 207, 50, 8, C[0], 4)) + g("m3", p("M250 254H318A22 22 0 0 1 340 276V300A22 22 0 0 1 318 322H214L196 340V276A22 22 0 0 1 218 254z", R[0]) + rc(214, 274, 104, 9, "#FFFAF2", 4) + rc(214, 294, 70, 9, "#FFFAF2", 4)),
    play: (s) => (A(s, ".ph", FROM(0, 60), 440, 60), A(s, ".m1", POP, 360, 550), A(s, ".m2", POP, 360, 950), A(s, ".m3", [T(0, 60, { opacity: 0 }), T(0, -6, { opacity: 1, offset: 0.7 }), { transform: "none", opacity: 1 }], 480, 1400), 2000),
  },
  letter: {
    svg: () => rc(56, 196, 288, 176, C[2], 8) + p("M58 200L200 92L342 200z", C[2]) + clip("M0 -20H400V360H0z", g("pp", rc(82, 76, 236, 220, "var(--pw,#FFFAF2)", 4) + tx(132, 124, "Dear", K, 30) + [146, 168, 190].map((y, i) => rc(104, y, [190, 170, 184][i]!, 7, C[2], 3)).join(""))) + p("M56 208L200 306L344 208V364A8 8 0 0 1 336 372H64A8 8 0 0 1 56 364z", C[0]) + p("M60 370L188 298L200 306L212 298L340 370z", C[1]) + g("sp", rc(280, 40, 66, 78, R[0], 4) + rc(287, 47, 52, 64, C[0], 2) + at(313, 82, heart(17, R[0]))),
    play: (s) => (A(s, ".pp", [T(0, 150), T(0, -8, { offset: 0.8 }), N], 900, 200, 0, "ease-out"), A(s, ".sp", [{ transform: "scale(2) rotate(14deg)", opacity: 0 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 380, 1250), 1800),
  },
  show: {
    svg: () => at(82, 372, man({ k: "a", top: G[1], top2: G[2], a: [104, 6], c: [10, 16] }), 0.98) + at(164, 372, man({ k: "b", top: B[1], cut: "long", hair: 1, a: [6, 12], c: [6, 14] }), 0.86) + g("sg", rc(306, 128, 11, 244, M[1], 4) + p("M232 128H352L384 162L352 196H232z", B[1]) + tx(302, 174, "Station", "#FFFAF2", 32)) + g("ar", arrow(238, 252, 372, 252, TN, 13)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".b", FROM(-30, 0), 380, 160), bend(s, ".aa", [-6, 110, 104], 620, 550), A(s, ".sg", RISE, 460, 900), A(s, ".ar", FROM(-50, 0), 460, 1350), A(s, ".bh", [N, RO(-6), RO(-6), N], 900, 1300), 2250),
  },
  explain: {
    svg: () => at(74, 372, man({ k: "a", top: R[0], top2: R[1], a: [96, 14], c: [20, 80] }), 1) + g("bd", rc(152, 58, 236, 206, W[2], 8) + rc(163, 69, 214, 184, G[2], 4)) + g("tg", at(222, 128, tangle(C[2], 6), 0.78)) + g("ar", arrow(282, 128, 336, 128, TN, 9)) + ["1", "2", "3"].map((n, i) => g("n", ci(200 + i * 70, 212, 23, [R[0], B[0], W[0]][i]!) + tx(200 + i * 70, 222, n, "#FFFAF2", 28) + (i < 2 ? ln(`M${228 + i * 70} 212h14`, C[0], 5) : ""))).join("") + at(300, 372, p("M-52 0C-52 -46 -18 -44 -11 -49H11C18 -44 52 -46 52 0z", B[1]) + rc(-9, -60, 18, 18, SKIN[0][1]) + el(0, -78, 23, 27, HAIR[0]), 0.9),
    play: (s) => (A(s, ".bd", FROM(0, -20), 380, 60), A(s, ".tg", SHOW, 300, 400), A(s, ".tg", SHAKE(4), 500, 700), bend(s, ".aa", [10, 100, 96], 520, 700), A(s, ".ar", FROM(-20, 0), 340, 1050), A(s, ".n", POP, 360, 1300, 220), 2250),
  },
  agree: {
    svg: () => at(104, 372, man({ k: "a", top: B[1], a: [50, 34], c: [-6, 14], l: [10, 4], n: [-10, 8] }), 0.9) + at(296, 372, man({ k: "b", cut: "long", hair: 1, top: R[0], a: [50, 34], c: [-6, 14], l: [10, 4], n: [-10, 8] }), 0.9, -0.9) + g("b1", at(122, 100, bubble(104, 66, tick(0, 0, 20, G[1], 11)))) + g("b2", at(278, 100, bubble(104, 66, tick(0, 0, 20, G[1], 11), C[0], -1))),
    play: (s) => (A(s, ".a", FROM(-40, 0), 420, 60), A(s, ".b", [T(-44, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 60), A(s, ".b1", POP, 400, 500), A(s, ".b1 .dr", DRAW, 300, 800), A(s, ".b2", POP, 400, 950), A(s, ".b2 .dr", DRAW, 300, 1250), bend(s, ".ab", [34, 46, 26, 46], 700, 1400), bend(s, ".bb", [34, 46, 26, 46], 700, 1400), 2250),
  },
  decide: {
    svg: () => g("s1", at(80, 300, shirtOn(R[0], R[1]), 0.94)) + g("s2", at(320, 300, shirtOn(B[1], B[2]), 0.94)) + at(200, 372, man({ f: true, top: G[1], a: [-72, -14], c: [-10, 128] }), 0.94) + g("ok", at(320, 342, tick(0, 0, 24, G[1], 13))),
    play: (s) => (A(s, ".s1", DROP(50), 420, 60), A(s, ".s2", DROP(50), 420, 200), A(s, ".mh", [N, RO(-16), RO(-16), RO(16), RO(16), RO(-10), RO(6)], 1300, 400), bend(s, ".ma", [7, 7, 7, 72], 1700, 200), bend(s, ".mb", [-5, -5, -5, 14], 1700, 200), A(s, ".s2", [N, SC(1.12), N], 460, 1700), A(s, ".ok .dr", DRAW, 340, 1850), 2300),
  },
  believe: {
    svg: () => at(20, 372, profile(R[0], R[1]), 0.82) + at(392, 372, profile(B[1], B[2]), 1.4, -1.4) + g("bb", at(136, 236, bubble(96, 62, words(2, 56, B[1])))) + g("in", ci(306, 178, 47, "var(--pw,#FFFAF2)") + tick(306, 180, 24, G[1], 13)),
    play: (s) => (A(s, ".bb", POP, 420, 200), A(s, ".in", [{ transform: "translate(-150px,20px) scale(.5)", opacity: 0 }, { transform: "translate(-100px,10px) scale(.6)", opacity: 1, offset: 0.25 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 800, 0, IO), A(s, ".in .dr", DRAW, 420, 1550), 2100),
  },
  hope: {
    svg: () => g("su", at(312, 100, sun(52))) + g("cl", at(96, 84, cloud(160, M[1]))) + [[54, 150], [94, 166], [134, 150]].map((q) => g("dp", at(q[0]!, q[1]!, drop(8)))).join("") + at(196, 372, man({ f: true, top: G[1], a: [-34, -96], c: [-34, -96], head: 0 }), 0.86),
    play: (s) => (A(s, ".cl", [T(150, 14), T(150, 14, { offset: 0.35 }), N], 1500, 60, 0, IO), A(s, ".dp", [T(130, -30, { opacity: 0 }), T(130, 10, { opacity: 1, offset: 0.3 }), T(60, -6, { opacity: 1, offset: 0.6 }), { transform: "none", opacity: 1 }], 1500, 60, 60), A(s, ".su", [SC(0.7, 0.7, { opacity: 0.4 }), { transform: "none", opacity: 1 }], 900, 900), bend(s, ".ma", [7, 34], 560, 1250), bend(s, ".mb", [-5, 96], 560, 1250), bend(s, ".mc", [-7, -34], 560, 1250), bend(s, ".md", [5, -96], 560, 1250), 2100),
  },
  wish: {
    svg: () => at(96, 372, man({ k: "a", top: B[1], a: [24, 60], c: [8, 14], head: -16 }), 0.98) + g("th", at(152, 176, thought(g("fly", at(0, 2, `<g transform="rotate(68)">${man({ k: "z", top: R[0], top2: R[1], a: [168, 4], c: [150, 10], l: [-6, 8], n: [-18, 10] })}</g>`, 0.3, 0.3) + p("M-66 -8C-60 -36 -34 -46 -16 -44L-22 -10z", "var(--pw,#FFFDF8)") + ln("M-66 -8C-60 -36 -34 -46 -16 -44", S[1], 4))), 1.2)) + g("ss", at(330, 296, star(26, TN)) + ln("M306 278L262 246M300 298L244 274M318 268L286 236", TN, 6)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".th", [SC(0, 0), SC(1.06), N].map((k) => ({ ...k, transformOrigin: "0 100%" })), 620, 450), A(s, ".fly", [T(-16, 10), T(10, -8), T(-6, 4), N], 1300, 1000, 0, IO), A(s, ".ss", FROM(-90, -70), 760, 1250, 0, "ease-out"), 2300),
  },
  plan: {
    svg: () => g("pp", rc(44, 46, 312, 300, C[0], 8) + p("M148 46V346M252 46V346", "none", `stroke="${C[1]}" stroke-width="5"`)) + g("a", ci(92, 292, 17, B[1]) + tx(92, 301, "1", "#FFFAF2", 24)) + dr("M112 282C150 262 128 206 164 190", C[2], 8) + g("b", ci(182, 180, 17, B[1]) + tx(182, 189, "2", "#FFFAF2", 24)) + dr("M200 188C236 210 260 206 270 170", C[2], 8) + g("c", ci(276, 152, 17, B[1]) + tx(276, 161, "3", "#FFFAF2", 24)) + dr("M284 134C292 118 302 112 312 108", C[2], 8) + g("fg", at(314, 106, flag(R[0], 78), 0.94)) + g("pn", at(116, 278, pen(R[0], R[2]), 1)),
    play: (s) => (A(s, ".pp", FROM(0, 30), 380, 60), A(s, ".a", POP, 300, 400), A(s, ".b", POP, 300, 950), A(s, ".c", POP, 300, 1450), A(s, ".dr", DRAW, 380, 620, 500), A(s, ".pn", [T(0, 0), T(0, 0, { offset: 0.1 }), T(66, -98, { offset: 0.4 }), T(160, -126, { offset: 0.7 }), T(200, -172, { offset: 0.88 }), T(60, 40)], 1700, 500, 0, "linear"), A(s, ".pn", HIDE, 200, 2000), A(s, ".fg", RISE, 380, 1950), 2350),
  },
  change: {
    svg: () => g("ct", p("M18 266C60 246 140 246 172 266C140 290 60 288 18 266z", G[0]) + p("M18 266C60 258 140 258 172 266C140 290 60 288 18 266z", G[1]) + [0, 1, 2, 3, 4].map((i) => ci(48 + i * 23, 240 - [0, 7, 9, 6, 0][i]!, 17, i === 4 ? R[0] : i % 2 ? G[1] : W[0])).join("") + ci(145, 236, 3, K) + ln("M136 224L132 208M146 224L152 208", W[3], 4)) + g("ar", arrow(188, 200, 226, 200, TN, 11)) + g("bf", at(316, 186, butterfly(R[0], P[0]), 0.96)),
    play: (s) => (A(s, ".ct", FROM(-30, 0), 420, 60), A(s, ".ct", [N, SC(1.06, 0.92), N, SC(1.06, 0.92), N], 700, 450), A(s, ".ar", SHOW, 260, 1050), A(s, ".bf", [SC(0, 0), SC(1.08), N], 460, 1200), A(s, ".wl", [N, SC(0.4, 1), N, SC(0.4, 1), N].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 800, 1500), A(s, ".wr", [N, SC(0.4, 1), N, SC(0.4, 1), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 800, 1500), 2350),
  },
  happen: {
    svg: () => g("bs", rc(94, 316, 212, 56, M[2], 10) + rc(94, 316, 212, 14, M[1], 7)) + g("bt", p("M132 316V292C132 260 268 260 268 292V316z", R[1]) + el(200, 286, 68, 24, R[0])) + g("hn", at(200, 276, `<g transform="rotate(180)">${p("M-26 128V60C-34 50 -36 34 -28 30C-22 28 -16 34 -14 42V8C-14 -8 10 -8 10 8V44C14 36 28 38 28 50V128z", SKIN[0][0]) + rc(-32, 104, 66, 28, B[1], 5) + rc(-30, 92, 62, 14, C[0], 3)}</g>`, 0.9)) + Array.from({ length: 12 }, (_, i) => { const a = -Math.PI * (0.06 + (i * 0.88) / 11), q = i % 2 ? 190 : 150; return g("bu", at(200 + Math.cos(a) * q, 268 + Math.sin(a) * q, i % 3 === 0 ? star(15, TN) : i % 3 === 1 ? ci(0, 0, 9, B[0]) : rc(-7, -7, 14, 14, G[0], 3), 1, 1, i * 20)); }).join(""),
    play: (s) => (A(s, ".hn", [T(0, -90, { opacity: 0 }), T(0, -40, { opacity: 1, offset: 0.4 }), T(0, 14, { offset: 0.7 }), N], 900, 100, 0, IO), A(s, ".bt", [N, N, SC(1, 0.7), N].map((k, i) => ({ ...k, offset: [0, 0.55, 0.7, 1][i] })), 900, 100), A(s, ".bu", (i) => { const a = Math.PI * (0.06 + (i * 0.88) / 11); return [{ transform: `translate(${-Math.cos(a) * 150}px,${Math.sin(a) * 150}px) scale(.1)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: "none", opacity: 1 }]; }, 720, 820, 12), 1950),
  },
  fact: {
    svg: () => `<ellipse cx="200" cy="200" rx="164" ry="96" fill="none" stroke="${C[2]}" stroke-width="4" stroke-dasharray="4 13" stroke-linecap="round"/>` + g("su", at(200, 200, sun(50))) + g("er", at(332, 257, globe(33))) + g("ok", ci(330, 82, 40, G[1]) + tick(330, 84, 19, "#FFFAF2", 10)),
    play: (s) => (A(s, ".su", POP, 420, 60), A(s, ".er", Array.from({ length: 13 }, (_, i) => { const a = ((36 + i * 30) * Math.PI) / 180, b = (36 * Math.PI) / 180; return T(164 * (Math.cos(a) - Math.cos(b)), 96 * (Math.sin(a) - Math.sin(b)), { easing: "linear" }); }), 1700, 100, 0, "linear"), A(s, ".ok", POP, 420, 1600), A(s, ".ok .dr", DRAW, 320, 1850), 2350),
  },
  true: {
    svg: () => g("a", rc(20, 98, 172, 172, G[1], 24) + tick(106, 186, 44, "#FFFAF2", 22)) + g("b", rc(224, 112, 146, 146, C[1], 22) + cross(297, 185, 30, M[1], 17)) + g("hn", at(140, 300, `<g transform="rotate(-24)">${p("M-24 84V26C-32 16 -34 0 -26 -4C-20 -6 -14 0 -12 8V-46C-12 -62 12 -62 12 -46V10C16 2 30 4 30 16V84z", SKIN[0][0])}</g>`, 0.96)),
    play: (s) => (A(s, ".b", POP, 380, 60), A(s, ".a", POP, 380, 200), A(s, ".hn", [T(120, 40, { opacity: 0 }), T(110, 10, { opacity: 1, offset: 0.3 }), T(6, 6, { offset: 0.75 }), N], 1100, 500, 0, IO), A(s, ".a", [N, SC(0.94), N], 360, 1350), A(s, ".a .dr", DRAW, 420, 1450), 2050),
  },
  real: {
    svg: () => g("a", at(142, 196, gem(112))) + g("fk", at(322, 268, `<g opacity=".8">${p("M-50 -14L-28 -44H28L50 -14L0 46z", M[1]) + ln("M-50 -14H50M-20 -14L0 -44L20 -14L0 46M-20 -14L0 46", M[2], 3)}</g>` + g("ck", ln("M-16 -44L-4 -22L-18 -4L2 14L-6 34", K, 4)), 1.02)) + [[52, 86, 24], [238, 96, 18], [218, 292, 15]].map((q) => g("gl", at(q[0]!, q[1]!, glint(q[2]!, TN)))).join("") + g("ok", tick(142, 338, 26, G[1], 14)) + g("no", cross(322, 344, 18, R[0], 12)),
    play: (s) => (A(s, ".a", POP, 460, 60), A(s, ".fk", POP, 400, 350), A(s, ".gl", POP, 340, 750, 130), A(s, ".gl", [N, SC(0.4), N], 600, 1300, 80), A(s, ".ck", SHOW, 160, 1100), A(s, ".ok .dr", DRAW, 340, 1450), A(s, ".no .dr", DRAW, 340, 1700), 2300),
  },
  easy: {
    svg: () => g("pp", at(178, 372, paper(284, 308, 0)) + tx(148, 184, "1 + 1 =", K, 47)) + g("an", tx(270, 184, "2", R[0], 54)) + g("ok", tick(172, 280, 40, G[1], 19)) + g("ck", at(330, 96, clock(48, 12, 5))),
    play: (s) => (A(s, ".pp", FROM(0, 40), 380, 60), A(s, ".an", WIPE("l"), 340, 600), A(s, ".ok .dr", DRAW, 380, 950), A(s, ".ck", POP, 380, 1250), A(s, ".ck .mh", [RO(0), RO(30)], 400, 1400), 1950),
  },
  hard: {
    svg: () => rc(118, 280, 268, 14, W[1], 5) + rc(136, 294, 12, 78, W[2]) + rc(356, 294, 12, 78, W[2]) + g("pp", at(268, 280, `<g transform="rotate(-4)">${rc(-60, -8, 120, 8, C[0], 2)}</g>`)) + rc(60, 288, 84, 13, B[3], 5) + rc(54, 190, 13, 182, B[3], 5) + rc(130, 300, 12, 72, B[3]) + at(100, 436, man({ k: "a", top: R[0], top2: R[1], a: [92, 118], c: [80, 112], l: [88, -84], n: [82, -80], lean: 20, head: 20 }), 1) + g("fx", tx(300, 60, "√x² + 3y", TN, 34) + tx(316, 110, "∫ 7z ÷ ?", TN, 34) + tx(312, 160, "x = ? ? ?", TN, 34)) + [[214, 128], [222, 168]].map((q) => g("dp", at(q[0]!, q[1]!, drop(7)))).join(""),
    play: (s) => (A(s, ".fx text", DROP(40), 420, 200, 330), A(s, ".ah", [RO(-14), RO(-14), RO(8), RO(8), N], 1400, 300), bend(s, ".aa", [40, 40, 92], 900, 700), bend(s, ".ab", [30, 30, 118], 900, 700), A(s, ".dp", [T(0, -16, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1550, 160), 2250),
  },
};
