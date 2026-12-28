/* Stage 11, part 4: how, how much and how often */
import { A, at, B, bend, C, ci, clip, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { ambulance, arrow, badge, bed, briefcase, bunting, bust, cake, car, chickenLeg, clapper, clock, cloud, coatOn, cross, drop, face, flake, gauge, heart, moon, pen, portrait, profile, quill, rainFall, rays, screwdriver, star, suitcase, sun, thermo, thought, thumb, tick, toothbrush, train, warn } from "../props";

const month = (x: number, y: number, w: number, on: (i: number) => string, rows = 4, cols = 7) => { const q = (w - 24) / cols; return rc(x, y, w, 46 + rows * q + 12, C[0], 9) + rc(x, y, w, 36, R[0], 9) + rc(x, y + 20, w, 16, R[0]) + Array.from({ length: rows * cols }, (_, i) => rc(+(x + 12 + (i % cols) * q + 2).toFixed(1), +(y + 46 + Math.floor(i / cols) * q + 2).toFixed(1), +(q - 5).toFixed(1), +(q - 5).toFixed(1), on(i), 3)).join(""); };

export const PICS: Record<string, Pic> = {
  recently: {
    svg: () => g("mo", month(28, 34, 262, (i) => (i > 23 ? C[1] : C[2]))) + g("dd", [20, 21, 22].map((i) => { const q = 34; return rc(28 + 12 + (i % 7) * q + 2, 34 + 46 + Math.floor(i / 7) * q + 2, 29, 29, TN, 3); }).join("")) + g("td", `<rect x="${28 + 12 + 2 * 34 - 1}" y="${34 + 46 + 3 * 34 - 1}" width="35" height="35" rx="6" fill="none" stroke="${B[1]}" stroke-width="6"/>`) + g("fl", at(276, 292, clapper(), 1.24)) + g("ar", `<path d="M118 252C112 300 70 300 58 262" fill="none" stroke="${TN}" stroke-width="10" stroke-linecap="round"/>` + p("M42 268L54 240L76 262z", TN)),
    play: (s) => (A(s, ".mo", FROM(-30, 0), 420, 60), A(s, ".td", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 500), A(s, ".ar", WIPE("r"), 420, 800, 0, IO), A(s, ".dd", SHOW, 340, 1100), A(s, ".fl", FROM(40, 0), 420, 1250), A(s, ".cp", [RO(0), RO(-24), N], 360, 1600), 2050),
  },
  nearly: {
    svg: () => g("ck", at(186, 214, clock(146, 11, 56, B[1]))) + g("gp", `<path d="M186 214L171 98A118 118 0 0 1 186 96z" fill="${TN}"/>` + ln("M186 96V214", TN, 5, 'stroke-dasharray="7 8"')) + g("mo", at(344, 76, moon(34))),
    play: (s) => (A(s, ".ck", POP, 440, 60), A(s, ".mo", FROM(0, 40), 440, 400), A(s, ".mh", [RO(-170), RO(-10, { offset: 0.85 }), N], 1200, 350, 0, IO), A(s, ".gp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 620, 1450), 2050),
  },
  clearly: {
    svg: () => g("a", at(88, 372, portrait({ hair: 0, cut: "short", mouth: "oh", eyes: "open", shirt: G[1] }), 0.62)) + g("b1", rc(160, 30, 212, 94, M[1], 14) + p("M186 118L156 152L226 122z", M[1]) + ln("M184 78C196 54 206 102 218 76S238 58 246 84S262 60 274 82S292 56 304 80S330 62 346 76", M[3], 7)) + g("b2", rc(160, 188, 212, 104, C[0], 14) + p("M186 286L150 306L226 288z", C[0]) + tx(266, 258, "HELLO", B[1], 54)) + g("tk", ci(362, 312, 28, G[1]) + tick(362, 312, 13, "#FFFAF2", 8)) + g("xx", cross(356, 34, 15, R[0], 9)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b1", POP, 400, 300), A(s, ".b1", SHAKE(4), 460, 700), A(s, ".xx", POP, 320, 900), A(s, ".b2", POP, 440, 1150), A(s, ".tk", POP, 360, 1550), 1950),
  },
  easily: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: B[1], bare: true, a: [-26, 4], c: [-26, 4] }), 1.1)) + g("l", at(92, 356, suitcase(R[0], R[1]), 1.16)) + g("r", at(308, 356, suitcase(G[1], G[2]), 1.16)) + g("fe", at(332, 78, `<g transform="rotate(24)">${quill()}</g>`, 0.5)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".l", SHOW, 320, 60), A(s, ".r", SHOW, 320, 60), A(s, ".l", [T(0, 14), T(0, -26), T(0, 6), T(0, -18), N], 1300, 400, 0, IO), A(s, ".r", [T(0, 14), T(0, -26), T(0, 6), T(0, -18), N], 1300, 400, 0, IO), bend(s, ".ab", [4, 34, 4, 26, 4], 1300, 400), bend(s, ".ad", [4, 34, 4, 26, 4], 1300, 400), A(s, ".fe", [T(-30, -40, { opacity: 0 }), T(12, -14, { opacity: 1 }), N], 1100, 800, 0, IO), 1950),
  },
  carefully: {
    svg: () => rc(0, 300, 400, 66, M[3], 0) + ln("M10 334H390", C[0], 5, 'stroke-dasharray="26 20"') + g("wt", el(300, 322, 56, 8, B[0]) + el(90, 348, 44, 7, B[0])) + g("cr", at(140, 324, car(B[1], B[2]), 1.0)) + g("sg", rc(320, 130, 8, 172, M[1]) + at(324, 100, p("M0 -54L56 44H-56z", C[0], `stroke="${R[0]}" stroke-width="12" stroke-linejoin="round"`) + ln("M-24 32C-34 18 -10 16 -20 2M18 32C8 18 32 16 22 2", K, 5) + rc(-14, -20, 28, 16, K, 4))) + rainFall(20, 40, 250, 160, 4, B[0], 7),
    play: (s) => (A(s, ".rn", [T(8, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 60, 90), A(s, ".wt", SHOW, 320, 300), A(s, ".sg", RISE, 380, 300), A(s, ".cr", [T(-220, 0, { opacity: 0 }), T(-190, 0, { opacity: 1, offset: 0.1 }), T(-50, 0, { offset: 0.65 }), N], 1700, 250, 0, "ease-out"), 2000),
  },
  unfortunately: {
    svg: () => g("bd", at(216, 372, bed(B[1], B[2]), 0.94)) + g("a", at(108, 268, face({ hair: 1, cut: "short", mouth: "sad", eyes: "open", brows: "sad" }), 0.46) + ln("M118 292L148 276", M[1], 7) + ci(150, 275, 6, R[0])) + g("bl", p("M150 322C190 288 330 290 374 316V340H150z", B[0])) + g("iv", `<g transform="rotate(6 268 120)">${rc(170, 44, 196, 140, C[0], 6) + bunting(178, 358, 56, 7, 18) + tx(268, 126, "PARTY", R[0], 46) + tx(268, 164, "8 PM", K, 29)}</g>`) + g("xx", cross(268, 116, 54, R[0], 14)) + g("dp", at(78, 214, drop(8)) + at(64, 244, drop(6))),
    play: (s) => (A(s, ".iv", DROP(50), 440, 60), A(s, ".bd", SHOW, 320, 550), A(s, ".a", SHOW, 320, 650), A(s, ".bl", SHOW, 300, 650), A(s, ".dp", POP, 340, 1000), A(s, ".xx", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 1300), 1750),
  },
  extremely: {
    svg: () => g("a", at(140, 372, portrait({ hair: 0, cut: "short", mouth: "firm", eyes: "shut", brows: "sad", skin: 0, shirt: B[2] }), 0.98) + p("M66 160C76 96 206 92 216 160C190 146 92 146 66 160z", R[0]) + rc(62, 150, 158, 22, R[1], 9) + ci(140, 96, 15, C[0]) + rc(76, 304, 132, 30, R[0], 12)) + g("ic", [[92, 172], [118, 176], [146, 174], [172, 176], [196, 172]].map((q, i) => p(`M${q[0]! - 7} ${q[1]! - 4}H${q[0]! + 7}L${q[0]} ${q[1]! + 20 + (i % 2) * 9}z`, S[0])).join("")) + g("th", at(322, 366, thermo(0.1, B[0], 270), 1.14)) + g("no", tx(322, 44, "-20°", B[0], 46)) + g("fk", [[34, 90], [256, 70], [26, 220], [248, 220], [238, 140]].map((q, i) => at(q[0]!, q[1]!, flake(9 + (i % 3) * 3))).join("")),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".th", SHOW, 320, 60), A(s, ".lv", [SC(1, 6), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1000, 350, 0, IO), A(s, ".fk", [T(6, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 500), A(s, ".no", POP, 400, 1250), A(s, ".ic", [SC(1, 0), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 500, 900), A(s, ".a", SHAKE(3), 700, 1250), 2000),
  },
  mostly: {
    svg: () => Array.from({ length: 10 }, (_, i) => { const on = i < 8; return g(on ? "p" : "o", at(56 + (i % 5) * 72, 140 + Math.floor(i / 5) * 132, bust({ cut: (["short", "long", "short", "bun", "beard"] as const)[i % 5]!, hair: [0, 1, 1, 3, 1, 2, 0, 1, 0, 1][i]!, skin: ([0, 1, 0, 2, 1, 0, 1, 0, 2, 0] as const)[i]!, top: on ? B[1] : C[2] }), 0.94) + (on ? at(56 + (i % 5) * 72 + 4, 158 + Math.floor(i / 5) * 132, badge(R[0]), 0.36) : "")); }).join("") + g("br", rc(36, 344, 328, 20, M[3], 9) + rc(36, 344, 262, 20, TN, 9)),
    play: (s) => (A(s, ".p", POP, 340, 60, 90), A(s, ".o", POP, 340, 850, 90), A(s, ".br", WIPE("l"), 700, 1050, 0, IO), 1800),
  },
  fairly: {
    svg: () => g("pp", rc(30, 30, 170, 214, C[0], 5) + rc(48, 50, 90, 11, K, 4) + [0, 1, 2, 3].map((i) => rc(48, 82 + i * 36, 92, 10, C[2], 4) + (i < 3 ? tick(170, 88 + i * 36, 11, G[0], 7) : cross(170, 88 + i * 36, 9, R[0], 6))).join("")) + g("ga", at(276, 214, gauge(0.64, 104))) + g("t", rc(34, 296, 332, 16, M[3], 8) + rc(34, 296, 212, 16, TN, 8) + ci(246, 304, 17, "#FFFAF2") + tx(60, 352, "hard", M[1], 28) + tx(340, 352, "easy", M[1], 28)),
    play: (s) => (A(s, ".pp", FROM(-30, 0), 420, 60), A(s, ".ga", SHOW, 320, 350), A(s, ".nd", [RO(-115), RO(-115, { offset: 0.15 }), RO(14, { offset: 0.75 }), RO(-8, { offset: 0.88 }), N], 1300, 450, 0, IO), A(s, ".t", WIPE("l"), 800, 900, 0, IO), 1850),
  },
  seriously: {
    svg: () => rc(0, 350, 400, 12, M[3]) + g("am", at(248, 350, ambulance(), 0.92)) + g("st", rc(8, 304, 150, 10, M[1], 4) + ln("M30 314L56 346M128 314L102 346", M[1], 6) + ci(56, 346, 7, K) + ci(102, 346, 7, K) + ci(28, 288, 16, SKIN[0]![0]) + p("M14 284C14 268 42 268 42 284z", "#FFFAF2") + p("M44 304V282C80 272 120 280 152 290V304z", S[0]) + rc(80, 280, 9, 22, R[0]) + rc(73, 287, 23, 9, R[0])) + g("w", at(74, 132, warn(56))),
    play: (s) => (A(s, ".am", [T(200, 0, { opacity: 0 }), T(180, 0, { opacity: 1, offset: 0.1 }), N], 800, 60, 0, "ease-out"), A(s, ".sr", [{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1600, 200), A(s, ".st", FROM(-60, 0), 480, 750), A(s, ".w", POP, 440, 1200), 1800),
  },
  truly: {
    svg: () => g("a", at(196, 372, portrait({ hair: 0, cut: "short", mouth: "calm", eyes: "shut", brows: "sad", shirt: B[1] }), 1.16)) + g("hd", p("M60 372C70 338 110 330 146 330L230 318C246 316 250 330 238 336L206 344L240 340C254 340 254 354 240 356L204 360L232 360C242 362 240 372 230 372z", SKIN[0]![0]) + p("M20 372C36 330 84 322 122 326L130 372z", B[2])) + g("ht", at(304, 296, heart(40, R[0]))) + g("gl", at(304, 292, rays(54, 16, 10, "#F3C9A8", 7))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".hd", [T(-90, 50, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 450), A(s, ".ht", POP, 440, 1000), A(s, ".gl", SHOW, 340, 1300), A(s, ".ht", [N, SC(1.12), N, SC(1.12), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 1440), 2250),
  },
  simply: {
    svg: () => g("k", ln("M26 200C60 60 170 80 130 170S30 250 70 290S190 250 150 170S50 120 90 230S180 300 170 220S110 90 60 150S90 310 140 280", M[1], 8)) + g("ar", arrow(196, 200, 236, 200, TN, 14)) + g("s", ci(276, 110, 27, B[1]) + tx(276, 122, "1", "#FFFAF2", 34)) + g("s", ln("M276 142V168", B[1], 8) + ci(276, 200, 27, B[1]) + tx(276, 212, "2", "#FFFAF2", 34)) + g("s", ln("M276 232V258", B[1], 8) + ci(276, 290, 27, G[1]) + tick(276, 290, 12, "#FFFAF2", 8)) + [102, 192, 282].map((y) => g("ln", rc(318, y, 66, 14, C[2], 6))).join(""),
    play: (s) => (A(s, ".k", WIPE("l"), 700, 60, 0, "linear"), A(s, ".ar", FROM(-30, 0), 360, 750), A(s, ".s", POP, 360, 950, 200), A(s, ".ln", WIPE("l"), 300, 1100, 200), 1850),
  },
  completely: {
    svg: () => g("a", at(140, 372, profile(M[1], M[2]), 1.42)) + g("em", el(118, 146, 62, 52, "#0F1116") + `<ellipse cx="118" cy="146" rx="62" ry="52" fill="none" stroke="${C[0]}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>`) + g("ck", rc(276, 60, 108, 116, C[0], 8) + rc(276, 60, 108, 30, R[0], 8) + at(330, 168, cake(), 0.46)) + g("wy", cross(236, 122, 15, R[0], 9)) + g("z", tx(118, 164, "0%", C[0], 50)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".ck", [T(-176, 26, { opacity: 0 }), T(-176, 26, { opacity: 1, offset: 0.2 }), T(-176, 26, { offset: 0.35 }), N], 1300, 250, 0, IO), A(s, ".em", SHOW, 300, 60), A(s, ".wy", POP, 360, 1350), A(s, ".z", SHOW, 360, 1200), 1800),
  },
  absolutely: {
    svg: () => g("a", at(132, 372, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "open", brows: "up", shirt: R[0] }), 0.98)) + g("bb", rc(226, 34, 160, 84, G[1], 14) + p("M248 114L222 148L286 116z", G[1]) + tx(306, 94, "YES!", "#FFFAF2", 52)) + g("pc", tx(314, 236, "100%", TN, 56)) + g("tu", at(322, 316, thumb(B[1]), 0.8)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".bb", POP, 440, 400), A(s, ".a", [T(0, 0), T(0, 9), T(0, 0), T(0, 9), N], 800, 650), A(s, ".pc", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 950), A(s, ".tu", FROM(0, 40), 400, 1300), 1750),
  },
  definitely: {
    svg: () => g("mo", month(24, 60, 228, (i) => (i === 17 ? "#0000" : C[2]))) + g("d", ci(24 + 12 + 3 * 29.140 + 15, 60 + 46 + 2 * 29.140 + 14, 27, "none", `stroke="${R[0]}" stroke-width="8"`) + tick(24 + 12 + 3 * 29.140 + 15, 60 + 46 + 2 * 29.140 + 13, 13, R[0], 8)) + g("a", at(318, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: B[1], a: [-22, 150], c: [-46, -112] }), 1.0)),
    play: (s) => (A(s, ".mo", FROM(-40, 0), 420, 60), A(s, ".a", SHOW, 340, 300), bend(s, ".ac", [-6, -20, -46], 520, 650), bend(s, ".ad", [6, -60, -112], 520, 650), A(s, ".d", [SC(2, 2, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 1200), 1750),
  },
  generally: {
    svg: () => [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = i < 4 ? 58 + i * 95 : 104 + (i - 4) * 95, y = i < 4 ? 116 : 260, off = i === 6; return g(off ? "o" : "c", ci(x - 24, y - 38, 12, off ? M[2] : R[0]) + ci(x + 24, y - 38, 12, off ? M[2] : R[0]) + at(x, y, clock(38, off ? 10 : 6, 0, off ? M[2] : R[0])) + tx(x, y + 68, ["S", "M", "T", "W", "T", "F", "S"][i]!, off ? M[1] : TN, 27)); }).join(""),
    play: (s) => (A(s, ".c", POP, 360, 60, 140), A(s, ".o", POP, 400, 1050), A(s, ".c", SHAKE(2), 460, 1400), 1900),
  },
  eventually: {
    svg: () => rc(0, 340, 400, 16, M[2]) + g("ck", at(76, 80, clock(50, 5, 0, B[1]))) + g("a", at(66, 412, man({ k: "a", cut: "short", hair: 0, top: G[1], a: [40, 60], c: [34, 56], l: [88, -88], n: [84, -84], head: 6 }), 0.66)) + rc(20, 292, 94, 9, W[1], 3) + rc(30, 300, 7, 40, W[2]) + rc(98, 300, 7, 40, W[2]) + g("tr", clip("M130 100H400V360H130z", at(296, 340, train(R[0], R[1]), 0.76))) + g("ar", tx(214, 98, "2 h", TN, 50)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".ck", SHOW, 300, 60), A(s, ".mh", [RO(-720), N], 1300, 200, 0, "linear"), A(s, ".ah", [RO(0), RO(12), RO(-6), RO(12), N], 1200, 200, 0, IO), A(s, ".ar", POP, 380, 900), A(s, ".tr", [T(290, 0), T(290, 0, { offset: 0.1 }), N], 900, 1200, 0, "ease-out"), 2150),
  },
  slightly: {
    svg: () => g("a", at(128, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: R[0], dress: R[0], a: [-12, 8], c: [-12, 8] }), 1.08)) + g("b", at(262, 372, man({ f: true, k: "b", cut: "long", hair: 0, top: B[1], dress: B[1], a: [-12, 8], c: [-12, 8] }), 1.0)) + g("l1", ln("M60 46H356", TN, 5, 'stroke-dasharray="12 10"')) + g("l2", ln("M196 70H356", TN, 5, 'stroke-dasharray="12 10"')) + g("sp", arrow(340, 14, 340, 40, TN, 8) + arrow(340, 104, 340, 76, TN, 8)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 420, 60), A(s, ".b", FROM(30, 0), 420, 200), A(s, ".l1", WIPE("l"), 420, 700, 0, IO), A(s, ".l2", WIPE("l"), 420, 900, 0, IO), A(s, ".sp", POP, 400, 1250), 1700),
  },
  highly: {
    svg: () => g("pd", rc(140, 212, 120, 160, B[1], 4) + rc(206, 212, 54, 160, B[2], 4) + rc(128, 200, 144, 20, B[0], 4) + at(200, 296, star(28, C[0]))) + g("a", at(200, 202, man({ f: true, k: "a", cut: "short", hair: 2, top: S[0], legs: B[2], a: [-14, 8], c: [-14, 8] }) + coatOn(), 0.62)) + g("cr", [[34, 1, G[1]], [92, 0, P[0]], [308, 2, W[0]], [366, 3, R[0]]].map((q, i) => at(q[0] as number, 330, bust({ cut: i % 2 ? "long" : "short", hair: q[1] as number, skin: (i % 3) as 0, top: q[2] as string }), 0.72)).join("")) + [[78, 158], [112, 104], [288, 104], [322, 158]].map((q) => g("s", at(q[0]!, q[1]!, star(18, TN)))).join("") + g("cl", [34, 92, 308, 366].map((x) => ln(`M${x - 20} 262L${x - 28} 246M${x + 20} 262L${x + 28} 246M${x} 254V236`, TN, 7)).join("")),
    play: (s) => (["pd", "a"].forEach((k) => A(s, "." + k, [T(0, 150, { opacity: 0 }), T(0, 140, { opacity: 1, offset: 0.1 }), N], 800, 60, 0, IO)), A(s, ".cr", FROM(0, 40), 400, 650), A(s, ".s", POP, 340, 950, 100), A(s, ".cl", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 1150), 1950),
  },
  totally: {
    svg: () => g("a", at(94, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: K, legs: K, legs2: K, shoe: K, a: [-12, 6], c: [-12, 6] }) + p("M-10 -222L0 -160L10 -222z", "#FFFAF2") + p("M-4 -218H4L6 -176L0 -166L-6 -176z", R[0]), 1.0) + at(142, 292, briefcase(), 0.36)) + g("b", at(306, 372, man({ f: true, k: "b", cut: "curly", hair: 3, top: R[0], bare: true, legs: G[1], legs2: G[2], shoe: C[0], a: [-54, 104], c: [-30, 30], l: [12, 0], n: [12, 0] }), 1.0)) + g("ne", ln("M170 178H232M170 206H232", TN, 14) + ln("M216 148L186 236", TN, 12)) + g("sk", at(306, 372, rc(-70, -4, 140, 10, W[1], 5) + ci(-44, 10, 7, K) + ci(44, 10, 7, K))),
    play: (s) => (A(s, ".a", FROM(-50, 0), 440, 60), A(s, ".b", [T(120, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 640, 350), A(s, ".sk", [T(120, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 640, 350), A(s, ".ne", POP, 440, 1100), 1650),
  },
  currently: {
    svg: () => g("a", at(130, 206, bust({ cut: "long", hair: 1, top: R[0] }), 1.28)) + rc(20, 278, 264, 14, W[1], 5) + rc(38, 292, 12, 60, W[2]) + rc(254, 292, 12, 60, W[2]) + g("lp", p("M176 278L190 252H256L248 278z", "#FFFAF2") + ln("M196 262H242M192 270H236", C[2], 4) + at(230, 262, pen(B[1], B[2]), 0.42)) + g("tl", ln("M306 60V340", M[2], 8) + ci(306, 100, 10, M[2]) + ci(306, 300, 10, M[2])) + g("nw", ci(306, 200, 17, TN) + p("M322 200L340 178H396V222H340z", TN) + tx(364, 208, "NOW", "#fff", 20)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".lp", SHOW, 320, 250), A(s, ".tl", RISE, 420, 400), A(s, ".nw", [T(0, -100, { opacity: 0 }), T(0, -90, { opacity: 1, offset: 0.2 }), N], 800, 700, 0, IO), A(s, ".nw", [N, SC(1.08), N].map((k) => ({ ...k, transformOrigin: "20% 50%" })), 400, 1520), 1950),
  },
  hopefully: {
    svg: () => g("a", at(98, 372, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "side", brows: "up", shirt: G[1] }), 0.72)) + g("td", at(70, 80, cloud(120, M[2])) + rainFall(36, 108, 76, 40, 2, B[0], 3)) + g("ar", arrow(146, 84, 196, 84, M[1], 11)) + g("th", at(168, 216, thought("", C[0], 1), 1.5)) + g("su", at(262, 62, sun(32))) + g("hd", `<g transform="translate(316 366)">${rc(-26, -46, 52, 46, R[0], 5) + p("M-24 -40V-92C-24 -108 22 -108 24 -92V-40z", SKIN[0]![0]) + ln("M-9 -92L11 -164M11 -92L-9 -164", SKIN[0]![0], 17) + ln("M-9 -164L2 -124", SKIN[0]![1], 4) + p("M-24 -84C-4 -92 10 -84 8 -72C4 -62 -14 -64 -24 -62z", SKIN[0]![1])}</g>`),
    play: (s) => (A(s, ".td", FROM(-30, 0), 420, 60), A(s, ".a", SHOW, 340, 250), A(s, ".th", POP, 480, 650), A(s, ".ar", FROM(-20, 0), 340, 850), A(s, ".su", [SC(0, 0, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 480, 1050), A(s, ".hd", FROM(0, 70), 480, 1250), 1800),
  },
  rarely: {
    svg: () => g("mo", month(30, 26, 340, (i) => (i === 16 ? C[0] : C[2]), 4)) + g("ci", ci(30 + 12 + 2 * 45.140 + 20, 26 + 46 + 2 * 45.140 + 20, 46, C[0], `stroke="${TN}" stroke-width="9"`) + at(30 + 12 + 2 * 45.140 + 18, 26 + 46 + 2 * 45.140 + 34, chickenLeg(), 0.52, 0.52, -40)) + g("x1", tx(216, 340, "1 / 30", TN, 70)),
    play: (s) => (A(s, ".mo", FROM(0, 30), 420, 60), A(s, ".ci", POP, 480, 750), A(s, ".x1", POP, 420, 1200), 1650),
  },
  properly: {
    svg: () => rc(52, 24, 14, 342, W[3]) + rc(212, 24, 14, 342, W[3]) + rc(52, 14, 174, 14, W[3]) + rc(66, 28, 146, 338, B[3]) + g("dw", rc(67, 28, 144, 338, B[1]) + rc(86, 52, 106, 124, B[2], 3) + rc(86, 206, 106, 134, B[2], 3) + ci(196, 204, 8, C[1])) + g("sc", `<g transform="translate(296 190) rotate(-52)">${screwdriver()}</g>`) + g("tk", ci(320, 312, 44, G[1]) + tick(320, 312, 21, "#FFFAF2", 13)),
    play: (s) => (A(s, ".dw", [{ transform: "rotate(5deg) translate(10px,4px)" }, { transform: "rotate(5deg) translate(10px,4px)", offset: 0.55 }, { transform: "rotate(-1deg)", offset: 0.85 }, N].map((k) => ({ ...k, transformOrigin: "0 100%" })), 1400, 60, 0, IO), A(s, ".sc", FROM(60, -30), 420, 250), A(s, ".sc", SHAKE(5), 500, 650), A(s, ".tk", POP, 440, 1450), 1900),
  },
  twice: {
    svg: () => g("l", at(96, 78, sun(34)) + at(104, 214, toothbrush(B[1], B[0]), 0.72)) + g("r", at(304, 78, moon(36)) + at(300, 214, toothbrush(R[0], R[1]), 0.72)) + g("x2", tx(200, 346, "× 2", TN, 104)),
    play: (s) => (A(s, ".l", FROM(-50, 0), 440, 60), A(s, ".l", [N, T(8, 0), T(-8, 0), T(8, 0), N], 500, 450), A(s, ".r", FROM(50, 0), 440, 850), A(s, ".r", [N, T(8, 0), T(-8, 0), T(8, 0), N], 500, 1240), A(s, ".x2", POP, 440, 1450), 1950),
  },
};
