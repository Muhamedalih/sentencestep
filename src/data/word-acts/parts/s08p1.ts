/* Stage 8, part 1: numbers and sizes */
import { A, at, B, C, ci, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { apple, bricks, bubble, cakeTop, cup, dial, house, knife, phone, photo, pin, plane, priceTag, ruler, shoe, span, suitcase, tower } from "../props";

const cols = [R[0], B[0], G[0], W[0], P[0], B[1], C[1], G[1], R[1], M[1]];

export const PICS: Record<string, Pic> = {
  hundred: {
    svg: () => Array.from({ length: 10 }, (_, r) => g("r", Array.from({ length: 10 }, (_, i) => { const x = 40 + i * 35.5, y = 146 + r * 24.5, c = cols[(i * 3 + r * 7) % 10]!; return ci(x, y - 9, 6, SKIN[((i + r) % 3) as 0][0]) + p(`M${x - 9} ${y + 8}C${x - 9} ${y - 5} ${x + 9} ${y - 5} ${x + 9} ${y + 8}z`, c); }).join(""))).join("") + g("no", tx(200, 104, "100", TN, 92)),
    play: (s) => (A(s, ".r", FROM(0, 16), 300, 60, 110), A(s, ".no", POP, 480, 1250), 1800),
  },
  thousand: {
    svg: () => g("nt", Array.from({ length: 10 }, (_, i) => g("n", at(96 + (i % 2) * 5, 356 - i * 17, rc(-66, -15, 132, 15, i % 2 ? G[2] : G[1], 3) + rc(-15, -15, 30, 15, C[0])))).join("")) + g("ph", at(296, 226, phone("", 136, 280)) + rc(238, 108, 116, 208, B[3], 5) + at(296, 200, photo(92, 84))) + g("tg", at(150, 62, priceTag("$1,000", R[0], 190), 1.12)) + g("eq", ln("M186 280H214M186 300H214", TN, 10)),
    play: (s) => (A(s, ".ph", FROM(30, 0), 400, 60), A(s, ".tg", DROP(40), 420, 350), A(s, ".n", [T(0, -90, { opacity: 0 }), { transform: "none", opacity: 1 }], 240, 650, 85, "ease-in"), A(s, ".eq", POP, 340, 1650), 2050),
  },
  million: {
    svg: () => g("ct", [[34, 46, 150], [86, 50, 210], [140, 46, 128], [194, 54, 232], [250, 48, 168], [304, 46, 214], [356, 46, 140]].map((q, i) => g("b", at(q[0]!, 372, tower(q[1], q[2], [B[1], M[1], W[0], B[2], M[2], B[0], R[0]][i]!, [B[2], M[2], W[1], B[3], M[3], B[1], R[1]][i]!, 2, 26)))).join("")) + g("no", tx(200, 96, "3,000,000", TN, 62)),
    play: (s) => (A(s, ".b", RISE, 420, 60, 100), A(s, ".no", WIPE("l"), 700, 850, 0, "steps(9)"), A(s, ".no", [N, SC(1.05), N], 340, 1600), 2000),
  },
  dozen: {
    svg: () => p("M22 214H378L362 326H38z", M[2]) + p("M22 214H378L375 236H25z", M[1]) + Array.from({ length: 6 }, (_, i) => g("e", el(62 + i * 55, 178, 22, 29, i % 2 ? C[1] : C[0]) + el(55 + i * 55, 168, 6, 9, "#ffffff77"))).join("") + rc(26, 196, 348, 22, M[2], 9) + Array.from({ length: 6 }, (_, i) => g("e", el(62 + i * 55, 226, 23, 31, i % 2 ? C[0] : W[0]) + el(55 + i * 55, 215, 6, 9, "#ffffff77"))).join("") + p("M22 244H378L362 336H38z", M[1]) + Array.from({ length: 6 }, (_, i) => `<path d="M${36 + i * 55} 246a26 22 0 0 0 52 0z" fill="${M[2]}"/>`).join("") + g("no", tx(200, 116, "12", TN, 92)),
    play: (s) => (A(s, ".e", DROP(80), 320, 60, 95), A(s, ".no", POP, 460, 1450), 1950),
  },
  couple: {
    svg: () => ci(196, 214, 146, R[0]) + ci(196, 214, 126, "#FFFAF2") + Array.from({ length: 12 }, (_, i) => `<path d="M196 104V${i % 3 ? 116 : 124}" stroke="${K}" stroke-width="${i % 3 ? 5 : 8}" stroke-linecap="round" transform="rotate(${i * 30} 196 214)"/>`).join("") + g("wd", p("M196 214L196 98A116 116 0 0 1 220.100 100.500z", TN)) + g("mn", ln("M196 214V108", K, 8), [196, 214], 'style="transform-box:view-box;transform-origin:196px 214px;transform:rotate(12deg)"') + ci(196, 214, 10, K) + g("tx", rc(118, 250, 156, 58, B[1], 10) + tx(196, 292, "2 min", "#FFFAF2", 41)),
    play: (s) => (A(s, ".mn", [RO(0), RO(0, { offset: 0.25 }), RO(6, { offset: 0.4 }), RO(6, { offset: 0.65 }), RO(12)], 1200, 200, 0, IO), A(s, ".wd", SHOW, 400, 1050), A(s, ".tx", POP, 440, 1250), 1800),
  },
  count: {
    svg: () => Array.from({ length: 10 }, (_, i) => { const x = 52 + (i % 5) * 74, y = i < 5 ? 128 : 288; return g("a", at(x, y, apple(25, i % 2 ? G[0] : R[0], i % 2 ? G[1] : R[1]))) + g("n", tx(x, y + 66, String(i + 1), i === 9 ? TN : C[2], i === 9 ? 42 : 32)); }).join(""),
    play: (s) => (A(s, ".a", POP, 260, 60, 150), A(s, ".n", POP, 260, 160, 150), 1950),
  },
  measure: {
    svg: () => g("wl", at(40, 258, bricks(7, 6, 46, 26))) + g("tp", rc(92, 296, 270, 27, C[0]) + Array.from({ length: 18 }, (_, i) => rc(102 + i * 14.5, 296, 3, i % 2 ? 10 : 17, K)).join("") + [1, 2, 3].map((n) => tx(98 + n * 74, 320, String(n), R[0], 14)).join("")) + g("cs", rc(34, 270, 74, 70, R[0], 14) + ci(71, 305, 22, R[1]) + ci(71, 305, 9, C[0])) + rc(358, 290, 8, 40, M[1], 2) + g("sp", span(46, 76, 356, 76, TN, 10)) + g("no", tx(202, 52, "3 m", TN, 42)),
    play: (s) => (A(s, ".wl", SHOW, 340, 60), A(s, ".cs", FROM(0, 20), 320, 250), A(s, ".tp", WIPE("l"), 800, 550, 0, IO), A(s, ".sp", [SC(0.1, 1, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 1250), A(s, ".no", POP, 360, 1500), 1950),
  },
  weigh: {
    svg: () => g("sc", at(200, 372, dial("", 190), 1)) + g("a", at(200, 334, man({ f: true, k: "a", cut: "short", hair: 0, top: B[0], legs: B[2], bare: true, a: [-10, -6], c: [-10, -6], head: 0 }), 0.92)) + g("no", rc(148, 340, 104, 27, "#FFFAF2", 5) + tx(200, 361, "72 kg", K, 24)) + g("bb", at(300, 96, bubble(108, 66, tx(0, 14, "72", R[0], 42)), 1)),
    play: (s) => (A(s, ".sc", SHOW, 280, 60), A(s, ".a", [T(0, -40, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 5), N], 620, 250), A(s, ".sc", [N, SC(1, 0.95), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 300, 620), A(s, ".no", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 700, 850), A(s, ".bb", POP, 420, 1450), 1900),
  },
  divide: {
    svg: () => ci(200, 206, 160, "var(--pw,#FFFAF2)") + ci(200, 206, 146, C[1]) + g("ck", at(200, 206, Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) * Math.PI) / 4 - Math.PI / 2; return `<g transform="translate(${(Math.cos(a) * 11).toFixed(1)} ${(Math.sin(a) * 11).toFixed(1)})">${cakeTop(124, 8, i, i + 1).replace(/<g class="_ct">.*?<\/g>/, "")}</g>`; }).join(""))) + g("kn", at(330, 70, knife(150), 0.9, 0.9, 40)),
    play: (s) => (A(s, ".kn", [T(-130, 30, { opacity: 0 }), T(-130, 90, { opacity: 1, offset: 0.2 }), T(-110, 40, { offset: 0.4 }), T(-150, 110, { offset: 0.6 }), T(-90, 60, { offset: 0.8 }), { transform: "none", opacity: 1 }], 1300, 250, 0, IO), A(s, ".sl", (i) => { const a = ((i + 0.5) * Math.PI) / 4 - Math.PI / 2; return [T(-Math.cos(a) * 11, -Math.sin(a) * 11), T(-Math.cos(a) * 11, -Math.sin(a) * 11, { offset: 0.2 }), N]; }, 500, 900, 60), 1900),
  },
  dollar: {
    svg: () => g("nt", `<g transform="rotate(-6 200 150)">${rc(44, 66, 312, 158, G[1], 9) + `<rect x="58" y="80" width="284" height="130" rx="6" fill="none" stroke="${G[0]}" stroke-width="6"/>` + ci(200, 145, 47, C[0]) + tx(200, 171, "$", G[2], 74) + tx(88, 118, "1", C[0], 36) + tx(312, 198, "1", C[0], 36)}</g>`) + g("cp", at(148, 366, cup(R[0], R[1]), 0.92)) + g("eq", tx(284, 344, "= $1", TN, 56)),
    play: (s) => (A(s, ".nt", [{ transform: "translateY(-60px) rotate(-12deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 560, 60), A(s, ".cp", FROM(-40, 0), 420, 650), A(s, ".eq", POP, 440, 1050), 1650),
  },
  piece: {
    svg: () => g("ck", at(144, 236, cakeTop(116, 8, 2, 8), 1)) + g("pl", ci(306, 144, 78, "var(--pw,#FFFAF2)") + ci(306, 144, 60, C[1])) + g("pc", at(272, 184, cakeTop(100, 8, 0, 1), 1)) + g("ar", `<path d="M206 118C214 92 226 82 236 78" fill="none" stroke="${TN}" stroke-width="10" stroke-linecap="round"/>`),
    play: (s) => (A(s, ".ck", POP, 480, 60), A(s, ".pl", FROM(60, 0), 420, 400), A(s, ".pc", [T(-128, 52, { opacity: 0 }), T(-128, 52, { opacity: 1, offset: 0.15 }), T(-60, -30, { offset: 0.6 }), { transform: "none", opacity: 1 }], 900, 750, 0, IO), A(s, ".ar", WIPE("l"), 340, 1450), 1850),
  },
  rest: {
    svg: () => ci(200, 206, 160, "var(--pw,#FFFAF2)") + ci(200, 206, 142, C[1]) + `<path d="M200 96A110 110 0 0 0 200 316z" fill="none" stroke="${C[2]}" stroke-width="7" stroke-dasharray="14 13"/>` + g("gone", [[166, 176], [142, 226], [172, 262], [128, 188]].map((q) => ci(q[0]!, q[1]!, 6, W[1])).join("")) + g("pz", at(206, 206, Array.from({ length: 4 }, (_, i) => { const a = (i * Math.PI) / 4 - Math.PI / 2, b = ((i + 1) * Math.PI) / 4 - Math.PI / 2, m = (a + b) / 2, q = (u: number, t: number) => `${(Math.cos(t) * u).toFixed(1)} ${(Math.sin(t) * u).toFixed(1)}`; return p(`M0 0L${q(114, a)}A114 114 0 0 1 ${q(114, b)}z`, W[1]) + p(`M0 0L${q(98, a)}A98 98 0 0 1 ${q(98, b)}z`, "#E6B892") + ci(Math.cos(m) * 66, Math.sin(m) * 66, 13, R[0]) + ci(Math.cos(m + 0.2) * 34, Math.sin(m + 0.2) * 34, 7, G[1]) + ln(`M0 0L${q(114, a)}`, W[2], 3); }).join(""))) + g("rg", `<path d="M212 78A128 128 0 0 1 212 334" fill="none" stroke="${TN}" stroke-width="10" stroke-linecap="round"/>`),
    play: (s) => (A(s, ".pz", POP, 440, 60), A(s, ".gone", SHOW, 300, 700), A(s, ".rg", WIPE("t"), 520, 950), A(s, ".pz", [N, SC(1.05), N], 380, 1400), 1850),
  },
  average: {
    svg: () => [[58, 18, 0.62, R[0], "long", 0], [130, 22, 0.86, B[1], "short", 1], [202, 20, 0.74, G[1], "short", 0], [274, 23, 0.92, W[1], "bun", 0], [346, 17, 0.56, P[1], "curly", 1]].map((q) => g("p", at(q[0] as number, 330, man({ f: true, k: "z", cut: q[4] as "long", hair: q[5] as number, top: q[3] as string }), q[2] as number)) + tx(q[0] as number, 366, String(q[1]), C[2], 30)).join("") + g("ln", ln("M16 112H384", TN, 9, 'stroke-dasharray="18 15"')) + g("no", rc(160, 32, 84, 54, R[0], 9) + tx(202, 72, "20", "#FFFAF2", 40)),
    play: (s) => (A(s, ".p", FROM(0, 30), 360, 60, 120), A(s, ".ln", [T(0, 120, { opacity: 0 }), T(0, -50, { opacity: 1 }), T(0, 30), { transform: "none", opacity: 1 }], 1000, 750, 0, IO), A(s, ".no", POP, 420, 1550), 2000),
  },
  extra: {
    svg: () => { const bl = (y: number, c: string, c2: string) => rc(62, y, 220, 50, c, 20) + rc(230, y, 52, 50, c2, 18) + rc(84, y + 20, 116, 6, c2, 3); return g("a", bl(310, B[1], B[2])) + g("a", bl(256, B[1], B[2])) + g("b", bl(180, R[0], R[1])) + `<rect x="50" y="168" width="244" height="74" rx="26" fill="none" stroke="${TN}" stroke-width="7" stroke-dasharray="15 13"/>` + g("pl", tx(350, 224, "+1", TN, 54)); },
    play: (s) => (A(s, ".a", DROP(60), 420, 60, 180), A(s, ".b", DROP(140), 560, 750), A(s, ".pl", POP, 460, 1250), 1800),
  },
  single: {
    svg: () => g("bb", at(108, 330, bubble(322, 230, "", C[0]), 1)) + g("w", [[70, 128, 74], [156, 128, 104], [272, 128, 40], [70, 164, 48], [130, 164, 60], [70, 200, 90], [176, 200, 54], [242, 200, 62], [70, 236, 60], [142, 236, 110], [264, 236, 40]].map((q) => rc(q[0]!, q[1]!, q[2]!, 15, C[1], 6)).join("")) + g("on", rc(204, 158, 92, 28, R[0], 8)) + g("rg", `<ellipse cx="250" cy="172" rx="72" ry="36" fill="none" stroke="${R[0]}" stroke-width="8"/>`) + g("no", tx(366, 64, "1", TN, 74)),
    play: (s) => (A(s, ".bb", POP, 440, 60), A(s, ".w", WIPE("l"), 600, 400), A(s, ".on", POP, 400, 950), A(s, ".rg", [SC(1.5, 1.5, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 1200), A(s, ".no", POP, 420, 1500), 1950),
  },
  percent: {
    svg: () => Array.from({ length: 10 }, (_, i) => g(i < 5 ? "gl" : "by", at(46 + (i % 5) * 77, i < 5 ? 206 : 360, man({ f: true, k: "z", cut: i < 5 ? "long" : "short", hair: 0, top: i < 5 ? R[0] : M[1], ...(i < 5 ? { dress: R[0] } : { legs: M[2], legs2: M[3] }), skin: 0 }), 0.46))).join("") + g("no", tx(200, 56, "50%", TN, 58)),
    play: (s) => (A(s, ".by", FROM(0, 24), 340, 60, 60), A(s, ".gl", FROM(0, 24), 340, 60, 60), A(s, ".gl", [N, T(0, -14), N], 420, 900, 90), A(s, ".no", POP, 460, 1350), 1850),
  },
  double: {
    svg: () => g("a", rc(62, 258, 96, 100, B[0], 5) + tx(110, 322, "$10", "#FFFAF2", 38)) + g("b", rc(236, 258, 96, 100, B[1], 5)) + g("c", rc(236, 154, 96, 100, B[1], 5)) + g("bt", tx(284, 220, "$20", "#FFFAF2", 42)) + tx(110, 386, "2025", C[2], 24) + tx(284, 386, "2026", C[2], 24) + g("x", tx(284, 118, "×2", TN, 74)) + g("ln", ln("M170 256H224", TN, 7, 'stroke-dasharray="2 15"')),
    play: (s) => (A(s, ".a", RISE, 440, 60), A(s, ".b", RISE, 440, 500), A(s, ".ln", SHOW, 260, 850), A(s, ".c", DROP(90), 460, 1000), A(s, ".bt", SHOW, 280, 1400), A(s, ".x", POP, 440, 1450), 1950),
  },
  half: {
    svg: () => ci(200, 206, 160, "var(--pw,#FFFAF2)") + ci(200, 206, 144, C[1]) + `<path d="M194 88A118 118 0 0 0 194 324z" fill="none" stroke="${W[1]}" stroke-width="7" stroke-dasharray="14 13" stroke-linejoin="round"/>` + g("ck", at(206, 206, p("M0 -122A122 122 0 0 1 0 122z", C[0]) + p("M0 -106A106 106 0 0 1 0 106z", P[0]) + [[-60, 38], [-22, 74], [22, 74], [60, 38], [0, 34]].map((q) => ci(q[1]!, q[0]!, 12, R[0]) + ci(q[1]! - 4, q[0]! - 4, 3.500, "#ffffff88")).join(""))) + g("no", tx(136, 230, "½", R[0], 78)),
    play: (s) => (A(s, ".ck", FROM(0, -30), 460, 60), A(s, ".no", POP, 460, 850), A(s, ".ck", [N, T(12, 0), N], 420, 1200), 1700),
  },
  pair: {
    svg: () => g("a", at(140, 246, shoe(R[0], R[1]), 1.42)) + g("b", at(252, 340, shoe(R[0], R[1]), 1.42)) + g("no", tx(316, 176, "2", TN, 96)),
    play: (s) => (A(s, ".a", FROM(-80, 0), 520, 60), A(s, ".b", FROM(-80, 0), 520, 450), A(s, ".b", [N, T(0, -14), N], 320, 1050), A(s, ".a", [N, T(0, -14), N], 320, 900), A(s, ".no", POP, 440, 1300), 1800),
  },
  quarter: {
    svg: () => ci(200, 206, 160, R[0]) + ci(200, 206, 138, "#FFFAF2") + g("wd", p("M200 206V84A122 122 0 0 1 322 206z", TN, 'opacity=".55"')) + Array.from({ length: 12 }, (_, i) => `<path d="M200 82V${i % 3 ? 94 : 102}" stroke="${K}" stroke-width="${i % 3 ? 5 : 9}" stroke-linecap="round" transform="rotate(${i * 30} 200 206)"/>`).join("") + g("hr", ln("M200 206V140", K, 12), [200, 206], 'style="transform-box:view-box;transform-origin:200px 206px;transform:rotate(277deg)"') + g("mi", ln("M200 206V100", K, 8), [200, 206], 'style="transform-box:view-box;transform-origin:200px 206px;transform:rotate(90deg)"') + ci(200, 206, 11, K) + g("no", tx(256, 180, "¼", K, 54)),
    play: (s) => (A(s, ".mi", [RO(0), RO(0, { offset: 0.2 }), RO(90)], 1200, 60, 0, IO), A(s, ".hr", [RO(270), RO(270, { offset: 0.2 }), RO(277)], 1200, 60, 0, IO), A(s, ".wd", SHOW, 420, 1100), A(s, ".no", POP, 420, 1350), 1850),
  },
  depth: {
    svg: () => p("M14 146H64V160H352V146H390V372H14z", C[2]) + rc(60, 150, 296, 200, B[1]) + rc(60, 150, 296, 13, S[1]) + rc(14, 136, 50, 14, C[0], 3) + rc(352, 136, 38, 14, C[0], 3) + ln("M84 200C104 192 116 208 136 200S168 192 188 200M236 236C256 228 268 244 288 236S320 228 340 236", B[0], 6) + g("a", at(40, 136, man({ k: "a", top: R[0], legs: B[2], bare: true, a: [160, 0], c: [150, 0], l: [8, 0], n: [0, 0], lean: 12 }), 0.4)) + g("ar", span(206, 168, 206, 342, TN, 11)) + g("no", tx(284, 312, "2 m", "#FFFAF2", 54)),
    play: (s) => (A(s, ".a", SHOW, 280, 60), A(s, ".ar", [SC(1, 0, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 0" })), 800, 450, 0, IO), A(s, ".no", POP, 440, 1250), 1750),
  },
  height: {
    svg: () => at(-44, 0, g("rl", at(286, 372, ruler(330), 1.0)) + g("a", at(150, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: B[1], a: [-9, -5], c: [-9, -5] }), 1.04)) + g("br", rc(104, 62, 204, 11, R[0], 4)) + g("no", at(326, 78, rc(-12, -28, 86, 42, R[0], 7) + tx(31, 3, "1.70", "#FFFAF2", 30)))),
    play: (s) => (A(s, ".rl", RISE, 480, 60), A(s, ".a", FROM(-40, 0), 420, 300), A(s, ".br", [T(0, -50, { opacity: 0 }), T(0, 6, { opacity: 1 }), { transform: "none", opacity: 1 }], 520, 800), A(s, ".no", POP, 420, 1300), 1800),
  },
  length: {
    svg: () => p("M20 262L76 90H324L380 262z", W[0]) + ln("M62 134H338M48 176H352M34 220H366M130 90L104 262M200 90V262M270 90L296 262", W[1], 4) + at(200, 178, `<g transform="scale(1 .82)">${rc(-62, -38, 124, 62, B[1], 10) + rc(-52, -20, 104, 38, B[0], 6)}</g>`) + g("ln", ln("M20 276V320M380 276V320", TN, 7)) + g("ar", span(28, 302, 372, 302, TN, 11)) + g("no", tx(200, 362, "5 m", TN, 46)),
    play: (s) => (A(s, ".ln", SHOW, 280, 250), A(s, ".ar", [SC(0, 1, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "0 50%" })), 900, 450, 0, IO), A(s, ".no", POP, 420, 1300), 1800),
  },
  weight: {
    svg: () => g("sc", at(200, 372, dial("", 230), 1)) + g("st", at(200, 332, suitcase(R[0], R[1]), 1.72)) + g("no", rc(140, 341, 120, 27, "#FFFAF2", 5) + tx(200, 363, "10 kg", K, 26)) + g("ar", ln("M52 214V286M348 214V286", TN, 10) + p("M34 276H70L52 306zM330 276H366L348 306z", TN)),
    play: (s) => (A(s, ".sc", SHOW, 280, 60), A(s, ".st", [T(0, -120, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, -10), T(0, 4), N], 760, 200), A(s, ".sc", [N, SC(1, 0.92), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 320, 480), A(s, ".ar", FROM(0, -30), 380, 850), A(s, ".no", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 600, 1100), 1800),
  },
  distance: {
    svg: () => g("a", at(62, 300, pin(1, B[1], B[2]))) + g("b", at(338, 196, pin(1))) + g("rd", `<path d="M62 304C140 380 170 250 226 262S300 260 338 204" fill="none" stroke="${TN}" stroke-width="11" stroke-dasharray="3 20" stroke-linecap="round"/>`) + g("hs", at(62, 176, house(R[0], R[1], B[1]), 0.44)) + g("pl", at(330, 74, plane(), 0.62)) + g("no", rc(136, 158, 128, 52, C[0], 9) + tx(200, 196, "12 km", K, 32)),
    play: (s) => (A(s, ".hs", RISE, 380, 60), A(s, ".a", DROP(60), 420, 200), A(s, ".rd", WIPE("l"), 900, 500, 0, "linear"), A(s, ".b", DROP(60), 420, 1250), A(s, ".pl", FROM(-50, 24), 460, 1150), A(s, ".no", POP, 420, 1500), 2000),
  },
};
