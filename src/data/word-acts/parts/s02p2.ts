/* Stage 2, part 2: when, and how often */
import { A, at, B, bend, C, ci, clip, DRAW, DROP, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, type Pic } from "../kit";
import { arrow, ball, balloon, bubble, candle, chickenLeg, clock, cup, dayPage, fish, hand, hourglass, house, moon, openBook, page, palm, paper, parasol, plate, star, steam, sun, tick, week, words } from "../props";

const low = (h: string, y = 74) => `<g transform="translate(0 ${y})">${h}</g>`;
const three = (on: 0 | 1 | 2) => [[66, 164], [200, 164], [334, 164]].map((q, i) => g("d" + i, at(q[0]!, i === on ? q[1]! - 26 : q[1]!, dayPage(4 + i, i === on, i === on ? 134 : 104, i === on ? 164 : 118)))).join("");
const back = (y: number) => ln(`M200 ${y}C160 ${y - 56} 100 ${y - 56} 74 ${y - 14}`, TN, 9, 'pathLength="1" class="_dr"') + g("tp", ln(`M70 ${y - 44}L70 ${y - 10}L102 ${y - 16}`, TN, 9));
const on = (y: number) => ln(`M200 ${y}C240 ${y - 56} 300 ${y - 56} 326 ${y - 14}`, TN, 9, 'pathLength="1" class="_dr"') + g("tp", ln(`M330 ${y - 44}L330 ${y - 10}L298 ${y - 16}`, TN, 9));
/** Two things that happen one after the other: the word is about one of them. */
const pair = (one: string, two: string, first: boolean) =>
  g("c1", rc(12, 104, 164, 186, first ? C[0] : C[1], 16, first ? "" : 'opacity=".55"') + (first ? "" : `<g opacity=".6">`) + one + (first ? "" : "</g>")) + g("ar", arrow(184, 197, 214, 197, TN, 8)) + g("c2", rc(224, 104, 164, 186, first ? C[1] : C[0], 16, first ? 'opacity=".55"' : "") + (first ? `<g opacity=".6">` : "") + two + (first ? "</g>" : "")) + g("fr", `<rect x="${first ? 12 : 224}" y="104" width="164" height="186" rx="16" fill="none" stroke="${TN}" stroke-width="8"/>`);
const washing = (x: number, y: number) => at(x, y, at(18, -6, hand(R[0]), 0.62) + at(-16, 16, hand(R[0]), 0.62, -0.62) + [[-34, -34, 9], [24, -44, 7], [40, 36, 8], [-44, 44, 7]].map((q) => ci(q[0]!, q[1]!, q[2]!, S[1])).join(""));

export const PICS: Record<string, Pic> = {
  morning: {
    svg: () => clip("M0 -40H400V268H0z", g("su", at(210, 236, sun(76)))) + p("M10 372V286C80 232 150 262 210 262S330 226 390 272V372z", G[0]) + p("M10 372V326C90 288 190 330 260 312S350 296 390 306V372z", G[1]) + g("ck", at(92, 306, p("M-34 0C-52 -34 -40 -62 -20 -66C-20 -96 2 -104 14 -92L20 -74C38 -62 44 -26 24 0z", C[0]) + p("M-34 -4C-66 -20 -70 -60 -52 -82C-48 -60 -38 -50 -26 -46z", R[1]) + p("M-14 -88C-16 -104 -4 -108 -2 -100C0 -112 12 -110 10 -98C18 -104 22 -94 16 -88z", R[0]) + p("M18 -86L36 -78L20 -72z", W[1]) + ci(8, -84, 3, K) + p("M14 -70C22 -70 22 -56 16 -56C10 -56 10 -66 14 -70z", R[0]) + ln("M-8 0V16M8 0V16", W[2], 5))),
    play: (s) => (A(s, ".su", [T(0, 130), N], 1500, 100, 0, "ease-out"), A(s, ".ck", DROP(40), 420, 700), A(s, ".ck", [N, RO(-8), RO(-8), N], 800, 1350), 2250),
  },
  night: {
    svg: () => rc(20, 24, 360, 348, B[3], 26) + clip("M20 24H380V346A26 26 0 0 1 354 372H46A26 26 0 0 1 20 346z", p("M20 372V292C90 250 160 286 230 276S340 246 380 262V372z", "#22384F") + at(144, 316, `<g transform="scale(.72)">${house(R[1], R[2], B[2]).replace(/opacity="0"/g, 'opacity="1"').replace(/var\(--pc0,#F5EBDD\)|var\(--pc1,#EADCC8\)/g, "#8E94A6")}</g>`) + at(290, 326, p("M0 -110L38 0H-38z", "#1C3A3A") + rc(-5, 0, 10, 14, "#3A2A22"))) + g("mn", at(292, 104, p("M16 -44A44 44 0 1 0 44 16A36 36 0 0 1 16 -44z", "#F5EBDD"))) + [[74, 74, 5], [130, 116, 4], [190, 62, 6], [226, 142, 4], [350, 184, 5], [58, 164, 4], [340, 54, 4]].map((q) => g("st", at(q[0]!, q[1]!, star(q[2]! * 1.9, "#F5EBDD")))).join(""),
    play: (s) => (A(s, ".mn", [T(-70, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 1100, 100), A(s, ".st", POP, 320, 700, 120), A(s, ".st", [{ opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }], 700, 1750, 60), 2700),
  },
  hour: {
    svg: () => at(200, 200, clock(160, 9, 0, B[1])) + g("sw", at(200, 200, ln("M0 -118A118 118 0 1 1 -.1 -118", TN, 15, 'pathLength="1" class="_dr"'))),
    play: (s) => (A(s, ".mh", [RO(0), RO(360)], 1900, 200, 0, "linear"), A(s, ".hh", [RO(240), RO(270)], 1900, 200, 0, "linear"), A(s, ".dr", DRAW, 1900, 200, 0, "linear"), 2250),
  },
  minute: {
    svg: () => rc(182, 28, 36, 32, M[2], 5) + rc(166, 18, 68, 20, M[1], 8) + `<g transform="rotate(42 200 216)">${rc(188, 50, 24, 22, M[2], 5)}</g>` + ci(200, 216, 154, M[1]) + ci(200, 216, 130, "var(--pw,#FFFAF2)") + Array.from({ length: 60 }, (_, i) => `<path d="M200 ${i % 5 ? 98 : 94}V${i % 5 ? 104 : 110}" stroke="${M[2]}" stroke-width="${i % 5 ? 2 : 4.5}" transform="rotate(${i * 6} 200 216)"/>`).join("") + tx(200, 296, "60", K, 42) + g("nd", ln("M200 236V112", R[0], 8) + ci(200, 216, 11, R[0]), [200, 216]),
    play: (s) => (A(s, ".nd", [RO(0), RO(360)], 2000, 150, 0, "linear"), 2250),
  },
  moment: {
    svg: () => g("hn", at(158, 372, p("M-52 0V-88C-60 -110 -58 -124 -44 -126C-34 -126 -30 -118 -28 -110V-222C-28 -244 2 -244 2 -222V-138C6 -150 28 -150 30 -134C36 -144 54 -140 54 -126C62 -132 74 -126 74 -114V-60C74 -30 62 -14 52 0z", SKIN[0][0]) + ln("M2 -138V-112M30 -132V-110M54 -126V-106M-28 -110V-80", SKIN[0][1], 4) + rc(-64, -18, 126, 22, C[0], 5) + rc(-70, 0, 138, 12, B[1], 3))) + g("ck", at(306, 128, clock(66, 12, 5))) + g("wd", at(306, 128, p("M0 0V-50A50 50 0 0 1 25 -43.300z", TN, 'opacity=".55"'))),
    play: (s) => (A(s, ".hn", [{ transform: "translateY(120px)", opacity: 0 }, { transform: "translateY(-10px)", opacity: 1, offset: 0.75 }, { transform: "none", opacity: 1 }], 620, 100, 0, "ease-out"), A(s, ".ck", POP, 420, 650), A(s, ".mh", [RO(0), RO(30)], 600, 1100), A(s, ".wd", SHOW, 300, 1450), A(s, ".hn", [N, RO(3), RO(-3), N], 500, 1200), 1950),
  },
  today: {
    svg: () => low(three(1) + g("ar", arrow(200, 46, 200, 106, TN, 11)), 70),
    play: (s) => (A(s, ".d0", SHOW, 300, 60), A(s, ".d2", SHOW, 300, 200), A(s, ".d1", POP, 480, 450), A(s, ".ar", DROP(50), 480, 950), A(s, ".d1", [N, SC(1.05), N], 420, 1500), 2000),
  },
  tomorrow: {
    svg: () => low(three(2) + on(118), 70),
    play: (s) => (A(s, ".d0", SHOW, 300, 60), A(s, ".d1", SHOW, 300, 200), A(s, ".dr", DRAW, 600, 600), A(s, ".tp", SHOW, 100, 1100), A(s, ".d2", POP, 480, 1150), A(s, ".d2", [N, SC(1.05), N], 420, 1700), 2200),
  },
  yesterday: {
    svg: () => low(three(0) + back(118), 70),
    play: (s) => (A(s, ".d2", SHOW, 300, 60), A(s, ".d1", SHOW, 300, 200), A(s, ".dr", DRAW, 600, 600), A(s, ".tp", SHOW, 100, 1100), A(s, ".d0", POP, 480, 1150), A(s, ".d0", [N, SC(1.05), N], 420, 1700), 2200),
  },
  now: {
    svg: () => rc(10, 294, 380, 12, M[1], 6) + [40, 92, 308, 360].map((x) => rc(x - 3, 284, 6, 32, M[2], 3)).join("") + g("ck", at(200, 144, clock(108, 3, 0))) + g("pn", p("M200 262L226 306L200 332L174 306z", R[0])) + g("nw", rc(142, 330, 116, 44, R[0], 12) + tx(200, 363, "NOW", "#FFFAF2", 32)),
    play: (s) => (A(s, ".pn", [T(-180, 0), T(8, 0, { offset: 0.8 }), N], 900, 150, 0, IO), A(s, ".nw", POP, 400, 1050), A(s, ".ck", [N, SC(1.06), N, SC(1.06), N], 1000, 1100), 2150),
  },
  soon: {
    svg: () => at(200, 206, hourglass(0.16)),
    play: (s) => (A(s, ".s1", [T(0, -92), N], 2000, 150, 0, "linear"), A(s, ".s2", [SC(0.7, 0.2), N], 2000, 150, 0, "linear"), 2300),
  },
  always: {
    svg: () => low(g("su", at(200, 104, sun(48))) + week("vvvvvvv"), 98),
    play: (s) => (A(s, ".wk", POP, 300, 200, 230), A(s, ".su", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 800, 100), A(s, ".su", [N, SC(1.1), N], 500, 1800), 2350),
  },
  never: {
    svg: () => low(g("fs", at(200, 116, fish(), 0.98)) + g("xx", `<circle cx="196" cy="114" r="88" fill="none" stroke="${R[0]}" stroke-width="13"/>` + ln("M134 176L258 52", R[0], 13)) + week("xxxxxxx", 24, 246), 66),
    play: (s) => (A(s, ".fs", FROM(-70, 0), 520, 60), A(s, ".wk", POP, 300, 500, 180), A(s, ".xx", [SC(1.5, 1.5, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1750), 2250),
  },
  often: {
    svg: () => low(g("ho", at(200, 172, `<g transform="scale(.62)">${house()}</g>`) + g("hr", at(262, 70, p("M0 26C-34 2 -30 -26 -10 -26C-4 -26 0 -20 0 -16C0 -20 4 -26 10 -26C30 -26 34 2 0 26z", TN), 0.8))) + week("vv.vv.v"), 98),
    play: (s) => (A(s, ".ho", RISE, 460, 60), A(s, ".hr", POP, 380, 1700), A(s, ".wk", POP, 300, 300, 200), 2150),
  },
  sometimes: {
    svg: () => low(g("c1", at(136, 172, cup(R[0], R[1]), 1.2)) + g("c2", at(262, 172, cup(B[1], B[2]), 1.2)) + steam(136, 76, 2, 26) + week("..v...v"), 98),
    play: (s) => (A(s, ".c1", FROM(-40, 0), 420, 60), A(s, ".c2", FROM(40, 0), 420, 250), A(s, ".st", [T(0, 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 700, 120), A(s, ".wk", POP, 360, 700, 200), A(s, ".wk", [N, SC(1.15), N], 420, 2150), 2650),
  },
  again: {
    svg: () => g("rg", ln("M300 96A144 144 0 1 0 342 214", TN, 19, 'pathLength="1" class="_dr"') + g("tp", p("M322 40L332 124L250 104z", TN))) + g("bb", at(166, 268, bubble(150, 96, words(3, 104, B[1])))),
    play: (s) => (A(s, ".bb", POP, 420, 100), A(s, ".dr", DRAW, 900, 550, 0, IO), A(s, ".tp", SHOW, 120, 550), A(s, ".bb", [N, SC(0.05), SC(1.08), N].map((k, i) => ({ ...k, offset: [0, 0.35, 0.8, 1][i] })), 900, 1300), 2300),
  },
  before: {
    svg: () => low(pair(washing(94, 197), at(306, 197, plate(56, chickenLeg().replace(/^/, '<g transform="scale(.6)">') + "</g>")), true), 66),
    play: (s) => (A(s, ".c2", SHOW, 380, 100), A(s, ".c1", FROM(-60, 0), 520, 600), A(s, ".ar", SHOW, 300, 1150), A(s, ".fr", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 900, 1300), 2250),
  },
  after: {
    svg: () => low(pair(at(94, 262, openBook(B[1], 3), 0.66), at(306, 197, ball(48, W[0])), false), 66),
    play: (s) => (A(s, ".c1", SHOW, 380, 100), A(s, ".ar", SHOW, 300, 500), A(s, ".c2", FROM(60, 0), 520, 700), A(s, ".fr", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 900, 1250), 2250),
  },
  ago: {
    svg: () => low(g("a", at(82, 158, dayPage("2024", true, 142, 156).replace(/font-size="[^"]*"/, 'font-size="44"'))) + g("b", at(224, 190, dayPage("2025", false, 92, 100).replace(/font-size="[^"]*"/, 'font-size="29"'))) + g("c", at(340, 190, dayPage("2026", false, 92, 100).replace(/font-size="[^"]*"/, 'font-size="29"'))) + ln("M340 160C300 66 170 48 96 116", TN, 10, 'pathLength="1" class="_dr"') + g("tp", ln("M96 78L88 122L130 126", TN, 10)), 44),
    play: (s) => (A(s, ".c", FROM(0, 30), 380, 60), A(s, ".dr", DRAW, 1100, 450, 0, IO), A(s, ".b", FROM(0, 30), 380, 700), A(s, ".tp", SHOW, 120, 1450), A(s, ".a", POP, 460, 1300), 2000),
  },
  already: {
    svg: () => g("pp", at(168, 372, paper(230, 290, 0)) + [146, 204, 262, 320].map((y) => rc(124, y - 5, 136, 11, C[2], 5) + rc(72, y - 16, 32, 32, "var(--pw,#FFFAF2)", 6)).join("")) + [146, 204, 262, 320].map((y) => g("tk", tick(89, y, 15, G[1], 8))).join("") + g("bd", at(308, 124, ci(0, 0, 62, G[1]) + g("bt", tick(0, 0, 28, "#FFFAF2", 14)))),
    play: (s) => (A(s, ".pp", FROM(0, 50), 420, 60), A(s, ".tk .dr", DRAW, 260, 500, 240), A(s, ".bd", POP, 460, 1500), A(s, ".bt .dr", DRAW, 340, 1800), 2300),
  },
  still: {
    svg: () => rc(206, 34, 172, 154, "var(--pw,#FFFAF2)", 5) + rc(216, 44, 152, 134, B[3]) + g("mx", at(320, 92, moon(20))) + [[246, 74], [272, 124], [348, 146]].map((q) => ci(q[0]!, q[1]!, 3, "#F5EBDD")).join("") + rc(290, 44, 6, 134, "var(--pw,#FFFAF2)") + rc(172, 270, 216, 14, W[1], 5) + rc(190, 284, 12, 88, W[2]) + rc(358, 284, 12, 88, W[2]) + g("lp", p("M346 270V214L318 196", "none", `stroke="${M[2]}" stroke-width="7"`) + p("M328 178L294 200L318 222z", R[0]) + rc(328, 264, 36, 7, M[2], 3)) + g("gl", p("M296 204L318 222L330 270H226z", "#F3C9A8", 'opacity=".45"')) + rc(228, 262, 66, 8, C[0], 2) + rc(60, 272, 84, 13, B[3], 5) + rc(54, 176, 13, 196, B[3], 5) + rc(130, 284, 12, 88, B[3]) + at(100, 420, man({ top: G[1], top2: G[2], a: [40, 46], c: [48, 36], l: [88, -84], n: [82, -80], head: 12, lean: 6 }), 1),
    play: (s) => (A(s, ".mx", [T(-60, 60), N], 1900, 100, 0, "linear"), bend(s, ".mb", [44, 52, 40, 52, 40, 52, 42], 1900, 300), A(s, ".gl", [{ opacity: 0.45 }, { opacity: 0.3 }, { opacity: 0.45 }], 1000, 700), 2250),
  },
  end: {
    svg: () => rc(24, 54, 352, 226, M[3], 12) + rc(38, 68, 324, 198, "#1B1E27", 4) + g("tt", tx(200, 158, "THE", "#F5EBDD", 48) + tx(200, 214, "END", "#F5EBDD", 62)) + g("c1", p("M30 40H214C200 140 206 220 198 292H30z", R[0]) + [72, 118, 164].map((x) => rc(x, 40, 12, 252, R[1])).join("")) + g("c2", p("M370 40H186C200 140 194 220 202 292H370z", R[0]) + [224, 270, 316].map((x) => rc(x, 40, 12, 252, R[1])).join("")) + rc(14, 26, 372, 24, R[2], 8) + [50, 114, 178, 242, 306].map((x) => at(x + 22, 372, p("M-26 0V-52C-26 -72 26 -72 26 -52V0z", B[3]))).join(""),
    play: (s) => (A(s, ".tt", SHOW, 500, 200), A(s, ".c1", [SC(0.16, 1), SC(0.16, 1), SC(0.34, 1)].map((k, i) => ({ ...k, transformOrigin: "0 0", offset: [0, 0.5, 1][i] })), 1700, 200, 0, IO), A(s, ".c2", [SC(0.16, 1), SC(0.16, 1), SC(0.34, 1)].map((k, i) => ({ ...k, transformOrigin: "100% 0", offset: [0, 0.5, 1][i] })), 1700, 200, 0, IO), 2150),
  },
  date: {
    svg: () => g("pg", at(200, 372, page("", 280, 290)) + tx(200, 118, "MAY", "#FFFAF2", 34)) + g("nm", tx(200, 298, "5", K, 178)),
    play: (s) => (A(s, ".pg", FROM(0, 50), 420, 60), A(s, ".nm", [{ transform: "scale(1,0)", transformOrigin: "50% 0", opacity: 0 }, { transform: "scale(1,1.06)", transformOrigin: "50% 0", opacity: 1, offset: 0.75 }, { transform: "none", transformOrigin: "50% 0", opacity: 1 }], 560, 560), 1400),
  },
  age: {
    svg: () => [[56, 0.34, "1"], [136, 0.56, "10"], [232, 0.86, "20"], [336, 0.94, "70"]].map((q, i) => g("a" + i, at(q[0] as number, 372, man({ f: true, k: "abcd"[i], top: [P[0], R[0], G[1], M[1]][i], bare: i < 2, legs: i < 3 ? B[2] : M[2], hair: i === 3 ? 2 : 0, cut: "short" }), q[1] as number) + g("n", tx(q[0] as number, 372 - (q[1] as number) * 320 - 16, q[2] as string, i === 1 ? TN : C[1], i === 1 ? 44 : 30)))).join(""),
    play: (s) => ([0, 1, 2, 3].forEach((i) => (A(s, ".a" + i, FROM(-20, 0), 420, 100 + i * 400))), A(s, ".n", [SC(0), SC(1.15), N].map((k, i) => ({ ...k, offset: [0, 0.65, 1][i] })), 360, 350, 400), 2200),
  },
  birthday: {
    svg: () => g("b1", at(52, 250, balloon(B[0], B[1]), 0.72)) + g("b2", at(352, 230, balloon(R[0], R[1]), 0.8)) + g("ck", rc(76, 352, 248, 14, M[0], 7) + rc(96, 256, 208, 96, P[0], 10) + rc(268, 256, 36, 96, "#0000001a", 10) + p("M96 282C96 258 104 246 120 246H280C296 246 304 258 304 282C292 304 276 300 268 284C258 306 238 304 232 284C222 306 200 306 194 284C184 306 164 304 158 284C148 304 128 304 122 286C114 300 100 296 96 282z", C[0]) + [[128, 322, R[0]], [168, 330, G[1]], [208, 322, R[0]], [248, 330, G[1]]].map((q) => ci(q[0] as number, q[1] as number, 7, q[2] as string)).join("")) + [132, 166, 200, 234, 268].map((x) => g("cd", candle(x, 248))).join(""),
    play: (s) => (A(s, ".ck", RISE, 500, 60), A(s, ".cd", DROP(60), 360, 560, 110), A(s, ".fl", POP, 260, 1150, 90), A(s, ".b1", [T(0, 120, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 900), A(s, ".b2", [T(0, 120, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 1100), 2150),
  },
  holiday: {
    svg: () => g("su", at(74, 84, sun(36))) + rc(0, 244, 400, 72, B[0]) + g("wv", ln("M10 268C24 258 38 278 52 268S80 258 94 268S122 278 136 268S164 258 178 268S206 278 220 268S248 258 262 268S290 278 304 268S332 258 346 268S374 278 390 268", S[0], 5)) + p("M0 372V318C100 286 260 330 400 300V372z", "#E3C39F") + g("pm", at(320, 330, palm(250))) + g("ps", at(140, 356, `<g transform="rotate(-10)">${parasol()}</g>`, 0.96)) + g("bd", at(196, 352, p("M-52 0L52 -14L60 -4L-44 12z", B[1]) + p("M40 -12L70 -56L80 -52L60 -4z", B[2]))),
    play: (s) => (A(s, ".su", FROM(0, 60), 700, 60), A(s, ".wv", [T(0, 0), T(-12, 0), T(8, 0), N], 2200, 60), A(s, ".pm", RISE, 560, 300), A(s, ".ps", DROP(90), 520, 800), A(s, ".bd", FROM(60, 0), 460, 1250), 2150),
  },
};
