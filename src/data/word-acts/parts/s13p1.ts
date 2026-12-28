/* Stage 13, part 1: words of every day */
import { A, at, B, C, ci, clip, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { apple, arrow, backOf, bag, ball, banana, box, bust, cake, cotton, envelope, grapes, keypad, mailbox, monitor, pear, phone, pixels, portrait, radio, seatFront, shades, shirt, stage, star, tick, train, truck, vase } from "../props";

export const PICS: Record<string, Pic> = {
  standard: {
    svg: () => g("cl", el(150, 340, 132, 17, "#FFFAF2") + el(150, 336, 96, 10, C[1]) + at(150, 338, cake(), 0.98)) + g("st", [66, 108, 150, 192, 234].map((x, i) => at(x, 196 - (2 - Math.abs(i - 2)) * 12, star(19, TN))).join("")) + g("sc", rc(330, 60, 16, 296, M[2], 8) + ln("M346 86H366M346 146H360M346 206H366M346 266H360M346 326H366", M[1], 6)) + g("lv", p("M322 86L290 66V106z", G[0]) + rc(206, 66, 86, 40, G[0], 6) + tx(249, 95, "HIGH", "#FFFAF2", 27)),
    play: (s) => (A(s, ".cl", FROM(0, 40), 420, 60), A(s, ".sc", RISE, 420, 250), A(s, ".st", WIPE("l"), 560, 600, 0, "linear"), A(s, ".lv", [T(0, 240, { opacity: 0 }), T(0, 230, { opacity: 1, offset: 0.15 }), T(0, -8, { offset: 0.85 }), N], 1000, 750, 0, IO), 1850),
  },
  performance: {
    svg: () => g("st", at(200, 330, stage(384))) + g("a", at(114, 330, man({ f: true, k: "a", child: true, cut: "long", hair: 0, top: P[0], dress: P[0], a: [-124, -20], c: [-124, -20] }), 0.56)) + g("b", at(200, 330, man({ f: true, k: "b", child: true, cut: "short", hair: 1, top: B[1], a: [-70, -30], c: [-70, -30] }), 0.6)) + g("d", at(286, 330, man({ f: true, k: "d", child: true, cut: "curly", hair: 1, skin: 1, top: G[1], a: [-124, -20], c: [-124, -20] }), 0.56)) + g("cp", [60, 130, 200, 270, 340].map((x, i) => at(x, 378, backOf([B[1], R[0], C[2], G[1], P[1]][i], HAIR[[1, 0, 2, 0, 1][i]!]!), 0.5)).join("")),
    play: (s) => (A(s, ".st", SHOW, 240, 40), A(s, ".cl", [T(94, 0), N], 640, 200, 0, IO), A(s, ".cu", [T(-94, 0), N], 640, 200, 0, IO), ["a", "b", "d"].forEach((k, i) => (A(s, "." + k, SHOW, 260, 550), A(s, "." + k, [N, T(0, -16), N, T(0, -16), N], 900, 850 + i * 90))), A(s, ".cp", FROM(0, 40), 340, 1150), 1950),
  },
  image: {
    svg: () => g("mo", at(200, 366, monitor(), 1.4)) + g("px", pixels(200, 214)),
    play: (s) => (A(s, ".mo", SHOW, 320, 60), A(s, ".px", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], 1100, 350), A(s, ".px", [N, T(8, 0), T(-8, 0), T(5, 0), N], 700, 700), 1750),
  },
  target: {
    svg: () => g("tg", ln("M110 330L84 372M250 330L276 372", W[2], 12) + ci(180, 206, 146, R[0]) + ci(180, 206, 116, "#FFFAF2") + ci(180, 206, 86, R[0]) + ci(180, 206, 56, "#FFFAF2") + ci(180, 206, 26, R[0])) + g("dt", ln("M186 200L306 92", W[2], 9) + p("M290 90L300 50L340 34L334 66z", B[1]) + p("M306 108L346 98L362 58L334 66z", B[0]) + p("M180 206L196 184L204 192z", M[2])) + g("pr", rc(292, 296, 96, 54, G[1], 8) + tx(340, 334, "$50", "#FFFAF2", 38)),
    play: (s) => (A(s, ".tg", POP, 460, 60), A(s, ".pr", POP, 400, 450), A(s, ".dt", [T(170, -150, { opacity: 0 }), T(120, -110, { opacity: 1, offset: 0.3 }), N], 480, 850, 0, "ease-in"), A(s, ".dt", [N, RO(5), RO(-4), RO(2), N].map((k) => ({ ...k, transformOrigin: "0 100%" })), 440, 1340), A(s, ".tg", [N, RO(1.6), N], 260, 1330), 1850),
  },
  unit: {
    svg: () => g("bk", rc(40, 40, 236, 316, B[2], 7) + rc(52, 32, 236, 316, "#FFFAF2", 5) + rc(40, 28, 236, 316, B[1], 7) + rc(40, 28, 24, 316, B[2], 5) + tx(170, 96, "ENGLISH", "#FFFAF2", 40) + rc(96, 116, 150, 8, B[0], 4)) + [0, 1, 2, 3, 4].map((i) => g(i === 2 ? "on" : "tb", rc(270, 48 + i * 58, i === 2 ? 118 : 54, 48, [G[1], W[1], R[0], P[1], M[2]][i]!, 6) + tx(i === 2 ? 330 : 298, 82 + i * 58, i === 2 ? "Unit 3" : String(i + 1), "#FFFAF2", i === 2 ? 30 : 27))).join("") + g("ts", `<g transform="translate(164 236) rotate(-5)">${rc(-62, -80, 124, 160, C[0], 4) + tx(0, -46, "TEST", K, 30) + [0, 1, 2].map((i) => rc(-44, -26 + i * 30, 58, 8, C[2], 4) + tick(34, -22 + i * 30, 9, G[1], 6)).join("")}</g>`),
    play: (s) => (A(s, ".bk", SHOW, 320, 60), A(s, ".tb", FROM(-44, 0), 300, 300, 90), A(s, ".on", FROM(-44, 0), 380, 800), A(s, ".ts", FROM(0, 60), 440, 1200), 1750),
  },
  style: {
    svg: () => g("hs", rc(46, 120, 308, 246, "#E3C7A4") + rc(262, 120, 92, 246, "#D0AF89") + p("M26 122L60 70H340L374 122z", R[1]) + rc(26, 118, 348, 12, W[2], 3) + ln("M90 72V120M130 72V120M170 72V120M210 72V120M250 72V120M290 72V120M330 72V120", "#8E3B38", 4)) + g("wn", [96, 304].map((x) => p(`M${x - 28} 232V172C${x - 28} 136 ${x + 28} 136 ${x + 28} 172V232z`, W[3]) + p(`M${x - 21} 226V174C${x - 21} 144 ${x + 21} 144 ${x + 21} 174V226z`, B[0]) + ln(`M${x} 150V226M${x - 21} 190H${x + 21}`, W[3], 5) + rc(x - 34, 232, 68, 9, W[2], 2)).join("")) + g("bc", rc(146, 226, 108, 10, W[3], 2) + ln("M152 226V196M166 226V196M180 226V196M194 226V196M208 226V196M222 226V196M236 226V196M248 226V196M146 194H254", W[3], 5) + p("M172 192V166C172 134 228 134 228 166V192z", W[2]) + p("M180 192V168C180 144 220 144 220 168V192z", B[1])) + g("dr", p("M158 366V292C158 244 242 244 242 292V366z", W[3]) + p("M168 366V294C168 256 232 256 232 294V366z", G[1]) + ln("M200 266V366", G[2], 5) + ci(190, 322, 4, C[1]) + ci(210, 322, 4, C[1])) + g("lp", ln("M120 268V282M280 268V282", K, 4) + rc(112, 282, 16, 24, "#E9A58D", 4) + rc(272, 282, 16, 24, "#E9A58D", 4)),
    play: (s) => (A(s, ".hs", RISE, 520, 60), A(s, ".wn", POP, 400, 550), A(s, ".bc", FROM(0, -30), 380, 800), A(s, ".dr", RISE, 400, 1000), A(s, ".lp", SHOW, 380, 1300), 1750),
  },
  figure: {
    svg: () => g("ph", at(200, 200, phone("", 210, 372))) + g("n", tx(200, 126, "0770 12", M[3], 34) + tx(176, 176, "458 90", M[3], 34)) + g("l", rc(244, 142, 42, 46, R[0], 7) + tx(265, 178, "7", "#FFFAF2", 36)) + g("k", Array.from({ length: 9 }, (_, i) => ci(146 + (i % 3) * 54, 232 + Math.floor(i / 3) * 48, 19, i === 6 ? R[0] : "#FFFAF2") + tx(146 + (i % 3) * 54, 240 + Math.floor(i / 3) * 48, String(i + 1), i === 6 ? "#FFFAF2" : K, 23)).join("")) + g("ar", arrow(374, 166, 300, 166, TN, 15)),
    play: (s) => (A(s, ".ph", SHOW, 300, 60), A(s, ".k", SHOW, 300, 200), A(s, ".n", WIPE("t"), 600, 400, 0, "linear"), A(s, ".l", POP, 420, 1050), A(s, ".ar", FROM(50, 0), 360, 1350), 1800),
  },
  material: {
    svg: () => g("sh", at(128, 292, shirt(B[1]), 1.3)) + g("ct", at(322, 260, cotton(), 1.0)) + g("lb", ln("M128 286V322", C[2], 4) + rc(66, 318, 124, 48, "#FFFAF2", 6) + tx(128, 351, "COTTON", K, 26)) + g("ar", arrow(262, 184, 212, 200, TN, 12)) + g("rl", rc(284, 292, 92, 76, "#FFFAF2", 6) + el(376, 330, 15, 38, C[1]) + el(376, 330, 5, 13, W[2])),
    play: (s) => (A(s, ".ct", RISE, 460, 60), A(s, ".rl", SHOW, 340, 400), A(s, ".ar", FROM(36, -14), 360, 700), A(s, ".sh", [SC(0.7, 0.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 900), A(s, ".lb", FROM(0, -24), 400, 1300), 1750),
  },
  status: {
    svg: () => { const y = [92, 164, 236, 308]; return g("ph", at(128, 200, phone("", 196, 368))) + g("ln", rc(66, 92, 10, 144, G[0])) + rc(66, 236, 10, 72, M[1]) + y.map((v, i) => g(i < 3 ? "o" : "x", ci(71, v, 18, i < 3 ? G[1] : M[1]) + (i < 3 ? tick(71, v, 8, "#FFFAF2", 6) : "") + rc(102, v - 13, 96, 10, i < 3 ? K : M[1], 4) + rc(102, v + 5, 66, 7, M[1], 3))).join("") + g("tr", at(306, 256, truck(R[0]), 0.72)) + g("bx", at(306, 368, box(W[0], W[1]), 0.72)); },
    play: (s) => (A(s, ".ph", SHOW, 300, 60), A(s, ".x", SHOW, 300, 200), A(s, ".ln", WIPE("t"), 1000, 400, 0, "linear"), A(s, ".o", POP, 320, 350, 420), A(s, ".tr", [T(-60, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 1150), A(s, ".bx", DROP(40), 400, 1500), 1950),
  },
  facility: {
    svg: () => g("bd", p("M20 366V196C80 110 320 110 380 196V366z", M[1]) + p("M20 210C80 124 320 124 380 210V196C320 110 80 110 20 196z", B[1]) + rc(20, 206, 360, 160, C[0]) + rc(290, 206, 90, 160, C[1]) + rc(150, 278, 100, 88, B[2], 3) + ln("M200 278V366", C[0], 5) + [50, 100, 280, 330].map((x) => rc(x - 18, 282, 38, 50, B[0], 3)).join("")) + g("sg", rc(104, 220, 192, 44, B[1], 6) + tx(200, 252, "SPORTS", "#FFFAF2", 34)) + g("i", at(78, 78, ball(34)) + at(200, 62, ci(0, 0, 34, "#D98055") + ln("M-34 0H34M0 -34V34M-24 -24C-6 -8 -6 8 -24 24M24 -24C6 -8 6 8 24 24", K, 4)) + at(322, 78, ci(0, 0, 34, C[1]) + ln("M-26 -22C-4 -10 -4 10 -26 22M26 -22C4 -10 4 10 26 22", "#FFFAF2", 5))),
    play: (s) => (A(s, ".bd", RISE, 540, 60), A(s, ".sg", FROM(0, -20), 380, 600), A(s, ".i", DROP(90), 520, 950), 1550),
  },
  variety: {
    svg: () => rc(20, 292, 360, 74, W[1], 5) + rc(20, 292, 360, 14, W[2], 4) + ln("M20 330H380", W[2], 4) + [["a", 66, apple(27)], ["b", 134, at(0, 6, pear(), 0.62)], ["c", 200, at(0, 6, grapes(), 0.62)], ["d", 270, `<g transform="rotate(-14)">${at(0, 2, banana(), 0.62)}</g>`], ["e", 336, ci(0, 0, 30, "#D98055") + ci(-9, -9, 6, "#E9A58D") + p("M0 -28C8 -42 22 -40 26 -34C18 -26 8 -26 0 -28z", G[1])]].map((q) => g("f", at(q[1] as number, 256, q[2] as string))).join("") + [["a", 100, ci(0, 0, 27, G[0]) + p("M0 -26C6 -38 18 -38 22 -32C16 -24 8 -24 0 -26z", G[2])], ["b", 168, ci(0, 0, 26, R[1]) + ci(-8, -8, 5, R[0])], ["c", 236, p("M-34 0C-34 -30 34 -30 34 0C34 26 -34 26 -34 0z", C[1]) + ln("M-20 -14L20 14M0 -20L30 6M-30 -4L0 20M20 -14L-20 14M0 -20L-30 6M30 -4L0 20", C[2], 3)], ["d", 304, p("M-24 -8C-24 -32 24 -32 24 -8C24 12 10 28 0 30C-10 28 -24 12 -24 -8z", R[0]) + ln("M-10 -8V-6M4 -14V-12M12 0V2M-4 6V8M4 16V18", C[0], 4) + p("M-18 -22L-6 -32L0 -24L8 -34L18 -22C6 -16 -8 -16 -18 -22z", G[1])]].map((q) => g("f", at(q[1] as number, 186, q[2] as string))).join("") + [136, 204, 270].map((x, i) => g("f", at(x, 120, i === 0 ? apple(24) : i === 1 ? ci(0, 0, 26, "#D98055") + p("M0 -24C8 -38 20 -36 24 -30C16 -22 8 -22 0 -24z", G[1]) : ci(0, 0, 24, P[1]) + ci(-7, -7, 5, P[0])))).join(""),
    play: (s) => (A(s, ".f", (i) => [T(0, -140 - (i % 3) * 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 100, 110), 1850),
  },
  object: {
    svg: () => g("tb", rc(20, 116, 360, 22, W[1], 5) + rc(44, 138, 20, 232, W[2]) + rc(336, 138, 20, 232, W[2]) + rc(20, 128, 360, 10, W[2], 3)) + g("ob", at(200, 366, p("M-70 0L-84 -54L-30 -110L36 -96L78 -44L58 0z", M[2]) + p("M36 -96L78 -44L58 0H8L-2 -50z", M[3]) + p("M-30 -110L36 -96L-2 -50L-84 -54z", M[1]) + ci(-36, -26, 11, TN) + ci(6, -76, 7, TN))) + g("q", tx(110, 236, "?", TN, 76)) + g("q", tx(300, 226, "?", TN, 60)) + g("v", at(200, 116, vase(R[0], R[1]), 0.62)),
    play: (s) => (A(s, ".tb", SHOW, 320, 60), A(s, ".v", SHOW, 320, 60), A(s, ".ob", [SC(0.5, 0.5, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 520, 450), A(s, ".q", POP, 380, 950, 180), A(s, ".ob", SHAKE(4), 460, 1350), 1850),
  },
  fashion: {
    svg: () => g("mg", `<g transform="translate(144 204) rotate(-4)">${rc(-112, -158, 236, 324, C[2], 4) + rc(-118, -164, 236, 324, P[0], 4) + tx(0, -106, "STYLE", "#FFFAF2", 58) + clip("M-118 -90H118V160H-118z", at(0, 262, man({ f: true, k: "a", cut: "bun", hair: 1, top: K, dress: K, a: [-46, 96], c: [-12, 6] }), 1.18)) + ln("M-100 -60H-56M-100 -44H-64M64 60H104M72 76H104", "#FFFAF2", 6)}</g>`) + g("i", at(332, 116, `<g transform="translate(0 40)">${bag(R[0], R[1])}</g>`, 0.72)) + g("i", at(332, 204, shades(), 0.66)) + g("i", at(330, 330, p("M-52 20L-44 -46C-34 -50 -26 -46 -24 -40C-10 -14 20 4 56 8C60 14 58 20 54 20H4L-34 -10L-40 20z", R[1]))),
    play: (s) => (A(s, ".mg", FROM(-50, 20), 480, 60), A(s, ".i", POP, 420, 600, 250), 1700),
  },
  taste: {
    svg: () => g("a", at(160, 372, portrait({ hair: 0, cut: "short", mouth: "sad", eyes: "shut", brows: "sad", shirt: B[1] }), 1.08) + p("M140 270C146 262 172 262 178 270C184 300 174 318 159 318C144 318 134 300 140 270z", P[0]) + ln("M159 274V300", P[1], 4)) + g("sp", ln("M214 304L300 330", M[1], 11) + el(196, 298, 26, 13, M[1], 'transform="rotate(16 196 298)"') + el(196, 294, 19, 8, R[1], 'transform="rotate(16 196 294)"')) + g("bt", at(336, 366, rc(-38, -104, 76, 104, W[3], 9) + rc(-20, -128, 40, 26, W[3]) + rc(-26, -150, 52, 28, "#FFFAF2", 4) + rc(-38, -78, 76, 52, "#FFFAF2") + rc(-7, -70, 14, 36, R[0]) + rc(-18, -59, 36, 14, R[0]))) + g("sq", ln("M282 96C292 80 304 110 314 94S332 106 342 90", TN, 8)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".bt", FROM(40, 0), 400, 250), A(s, ".sp", [T(120, 30, { opacity: 0 }), T(110, 24, { opacity: 1, offset: 0.2 }), N], 700, 550, 0, IO), A(s, ".a", SHAKE(7), 700, 1200), A(s, ".sq", WIPE("l"), 420, 1250), 1950),
  },
  speed: {
    svg: () => g("dl", ci(200, 156, 128, M[3]) + ci(200, 156, 114, K) + [-120, -90, -60, -30, 0, 30, 60, 90, 120].map((a) => `<g transform="rotate(${a} 200 156)">${rc(196, 50, 8, 20, a > 60 ? R[0] : "#FFFAF2", 2)}</g>`).join("") + tx(200, 236, "300", TN, 50) + tx(200, 258, "km/h", M[0], 20)) + g("nd", ln("M200 156L272 100", TN, 9) + ci(200, 156, 13, TN), [200, 156]) + g("tr", at(204, 372, train("#FFFAF2", R[0]), 0.84)) + g("ln", ln("M2 306H40M-6 330H30M6 354H42", TN, 8)),
    play: (s) => (A(s, ".dl", SHOW, 320, 60), A(s, ".nd", [RO(-172), RO(-120), RO(8), RO(-6), N], 1300, 250, 0, IO), A(s, ".tr", [T(-300, 0, { opacity: 0 }), T(-260, 0, { opacity: 1, offset: 0.1 }), N], 760, 900, 0, "ease-out"), A(s, ".ln", FROM(60, 0), 340, 1500), 1900),
  },
  ice: {
    svg: () => { const q = (x: number, y: number, r: number, z = 54) => g("q", `<g transform="translate(${x} ${y}) rotate(${r})">${rc(-z / 2, -z / 2, z, z, S[0], 9) + rc(z * 0.1, -z / 2, z * 0.4, z, S[1], 9) + ln(`M${-z * 0.28} ${-z * 0.2}V${z * 0.06}`, "#FFFAF2", 6)}</g>`); return g("gl", p("M104 96H296L276 366H124z", S[0], 'opacity=".34"') + p("M112 176H288L275 358H125z", B[0], 'opacity=".72"')) + q(160, 218, -14) + q(230, 232, 18) + q(182, 158, 22) + q(246, 172, -10) + g("ed", ln("M104 96L124 366H276L296 96", "#FFFAF2", 7) + ln("M130 200L138 320", "#FFFAF2", 6)) + g("st", ln("M262 58L236 330", R[0], 10)); },
    play: (s) => (A(s, ".gl", SHOW, 300, 60), A(s, ".ed", SHOW, 300, 60), A(s, ".st", SHOW, 300, 60), A(s, ".q", DROP(170), 560, 350, 220), 1750),
  },
  mail: {
    svg: () => g("mb", at(170, 372, mailbox(B[1], B[2], `<g transform="translate(-6 -26) rotate(-6)">${at(0, 0, envelope(), 0.36)}</g>` + at(2, 6, envelope(), 0.36)), 1.18)) + g("e1", `<g transform="translate(314 150) rotate(10)">${at(0, 0, envelope(), 0.6)}</g>`) + g("e2", `<g transform="translate(322 250) rotate(-8)">${at(0, 0, envelope(150, S[0], B[1]), 0.6)}</g>`) + g("e3", `<g transform="translate(300 336) rotate(5)">${at(0, 0, envelope(), 0.6)}</g>`),
    play: (s) => (A(s, ".mb", RISE, 480, 60), A(s, ".fg", [RO(90), RO(-8), N], 460, 550), A(s, ".e1", [T(-190, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 850), A(s, ".e2", [T(-200, -90, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 1050), A(s, ".e3", [T(-180, -170, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 1250), 1800),
  },
  radio: {
    svg: () => g("rd", at(176, 366, radio(R[0], R[1]), 1.36)) + g("wv", ln("M356 14C370 24 370 44 356 54M372 0C392 16 392 52 372 68M302 14C288 24 288 44 302 54M286 0C266 16 266 52 286 68", TN, 7)),
    play: (s) => (A(s, ".rd", POP, 460, 60), A(s, ".nl", [T(-22, 0), T(30, 0), T(-8, 0), N], 900, 550, 0, IO), A(s, ".wv", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 1050), A(s, ".rd", [N, SC(1.015, 0.985), N, SC(1.015, 0.985), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 800, 1100), 1900),
  },
  seat: {
    svg: () => g("r", [74, 326].map((x) => at(x, 366, seatFront(B[1], B[2]), 1.06)).join("")) + g("o", at(74, 268, bust({ cut: "long", hair: 0, top: G[1] }), 0.94) + at(326, 268, bust({ cut: "short", hair: 2, top: C[2] }), 0.94)) + g("f", at(200, 366, seatFront(R[0], R[1]), 1.06)) + g("ar", arrow(200, 34, 200, 100, TN, 17)),
    play: (s) => (A(s, ".r", SHOW, 320, 60), A(s, ".o", SHOW, 320, 300), A(s, ".f", POP, 460, 650), A(s, ".ar", FROM(0, -40), 380, 1050), A(s, ".ar", [N, T(0, -10), N, T(0, -10), N], 560, 1430), 2000),
  },
  mark: {
    svg: () => g("sh", at(200, 344, shirt("#FFFAF2", C[0]), 2.0)) + g("sp", p("M228 214C240 196 270 200 272 220C288 224 284 250 266 250C260 266 234 264 232 248C214 246 212 222 228 214z", W[3]) + ci(284, 206, 6, W[3]) + ci(216, 266, 5, W[3]) + ci(292, 262, 4, W[3])) + g("rg", ci(250, 232, 62, "none", `stroke="${R[0]}" stroke-width="10"`)),
    play: (s) => (A(s, ".sh", SHOW, 340, 60), A(s, ".sp", [SC(0, 0, { opacity: 0 }), SC(1.25, 0.9, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 550), A(s, ".rg", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 1100), 1650),
  },
  race: {
    svg: () => rc(0, 340, 400, 30, "#B5594B") + ln("M0 355H400", "#FFFAF2", 4) + g("fn", rc(344, 60, 8, 282, M[2]) + clip("M352 64H396V128H352z", Array.from({ length: 24 }, (_, i) => rc(352 + (i % 4) * 11, 64 + Math.floor(i / 4) * 11, 11, 11, (i + Math.floor(i / 4)) % 2 ? K : "#FFFAF2")).join(""))) + [["a", 264, R[0], 1, "7"], ["b", 160, B[1], 0, "4"], ["c", 62, G[1], 2, "9"]].map((q) => g(q[0] + "g", at(q[1] as number, 344, man({ k: q[0] as string, cut: "short", hair: q[3] as number, skin: (q[0] === "b" ? 1 : 0) as 0, top: q[2] as string, bare: true, legs: K, legs2: "#2A313C", shoe: C[0], a: [64, 84], c: [-50, 88], l: [56, -34], n: [-34, -70], lean: 12 }), 0.8))).join(""),
    play: (s) => (A(s, ".fn", SHOW, 300, 60), walk(s, "a", -260, 1400, 100, 8, 1), walk(s, "b", -260, 1500, 150, 8, 1), walk(s, "c", -260, 1600, 200, 8, 1), 1850),
  },
  scene: {
    svg: () => g("sc", rc(14, 14, 372, 214, K, 5) + rc(22, 22, 356, 198, "#5C6A86") + clip("M22 22H378V220H22z", ci(300, 92, 34, "#E9A58D") + p("M22 220V166C100 140 200 150 378 172V220z", B[2]) + at(120, 214, man({ k: "q", cut: "long", hair: 0, top: R[0], dress: R[0], a: [40, 20], c: [20, 20] }), 0.42) + at(218, 214, man({ k: "w", cut: "short", hair: 1, top: K, legs: K, legs2: K, a: [-14, 10], c: [10, 20], l: [16, -8], n: [-16, -12] }), 0.42)) + rc(22, 22, 356, 22, K) + rc(22, 198, 356, 22, K)) + g("en", tx(300, 184, "THE END", "#FFFAF2", 27)) + g("a", at(200, 372, portrait({ hair: 1, cut: "long", mouth: "sad", eyes: "shut", brows: "sad", tears: true, shirt: G[1] }), 0.46)) + g("s", [60, 130, 270, 340].map((x) => rc(x - 32, 320, 64, 60, R[1], 12)).join("")),
    play: (s) => (A(s, ".sc", SHOW, 340, 60), A(s, ".s", SHOW, 300, 60), A(s, ".w", [T(-70, 0), N], 1100, 300, 0, IO), A(s, ".en", SHOW, 420, 1200), A(s, ".a", FROM(0, 40), 440, 700), A(s, ".a", [N, T(0, 3), N, T(0, 3), N], 700, 1200), 1950),
  },
  code: {
    svg: () => g("gt", rc(20, 60, 14, 306, M[3]) + rc(200, 60, 14, 306, M[3]) + ln("M46 90V366M70 90V366M94 90V366M118 90V366M142 90V366M166 90V366M190 90V366M34 100H200M34 330H200", M[2], 8)) + g("kp", at(310, 224, keypad(""), 1.12)) + ["4", "8", "2", "6"].map((t, i) => g("d", tx(268 + i * 28, 162, t, G[2], 34))).join("") + g("ok", ci(310, 52, 34, G[1]) + tick(310, 52, 16, "#FFFAF2", 10)),
    play: (s) => (A(s, ".gt", SHOW, 300, 60), A(s, ".kp", FROM(40, 0), 400, 200), A(s, ".d", POP, 240, 600, 180), A(s, ".ok", POP, 400, 1350), A(s, ".gt", [N, T(-60, 0), N], 700, 1500, 0, IO), 2200),
  },
  pause: {
    svg: () => g("a", at(110, 372, portrait({ hair: 0, cut: "short", mouth: "firm", eyes: "side", brows: "up", shirt: B[1] }), 0.84)) + g("bb", rc(190, 34, 190, 92, C[0], 18) + p("M212 120L184 154L246 122z", C[0]) + [240, 285, 330].map((x) => g("d", ci(x, 80, 11, M[2]))).join("")) + g("pp", ci(296, 262, 74, TN) + rc(268, 228, 18, 68, "#fff", 5) + rc(306, 228, 18, 68, "#fff", 5)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".bb", POP, 420, 300), A(s, ".d", [{ opacity: 0.15 }, { opacity: 1 }, { opacity: 0.15 }, { opacity: 1 }], 1200, 600, 150), A(s, ".pp", POP, 460, 1050), 1950),
  },
  proof: {
    svg: () => g("pp", rc(28, 52, 214, 292, B[2], 9) + at(0, 12, ci(135, 156, 48, "none", `stroke="${W[0]}" stroke-width="6"`) + ln("M87 156H183M135 108V204M102 124C120 138 150 138 168 124M102 188C120 174 150 174 168 188", W[0], 5)) + tx(135, 90, "PASSPORT", W[0], 30)) + g("pg", `<g transform="translate(268 226) rotate(5)">${rc(-104, -82, 208, 164, C[0], 6) + rc(-90, -66, 70, 88, S[0], 3) + clip("M-90 -66H-20V22H-90z", at(-55, 4, bust({ cut: "short", hair: 1, top: B[1] }), 0.72)) + rc(-6, -62, 92, 9, K, 4) + rc(-6, -42, 66, 7, C[2], 3) + tx(38, 14, "2004", R[0], 38) + ln("M-90 42H90M-90 58H60", C[2], 6)}</g>`) + g("ok", ci(334, 84, 42, G[1]) + tick(334, 84, 20, "#FFFAF2", 12)),
    play: (s) => (A(s, ".pp", FROM(-40, 0), 420, 60), A(s, ".pg", [T(-120, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 500), A(s, ".ok", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 400, 1150), 1700),
  },
};
