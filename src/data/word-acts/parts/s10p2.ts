/* Stage 10, part 2: the words of the news */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, backOf, ballotBox, bankHouse, battery, bricks, bubble, bust, camera, cash, clock, cloud, coin, coins, cross, factory, flag, glass, glint, globe, lectern, note, oldHall, palm, parliament, phone, placard, plane, priceTag, rainFall, stamp, star, store, sun, tap, thermo, thumb, tick, tower, wallet, warn } from "../props";

const head = (x: number, y: number, i: number, s = 0.5) => at(x, y, bust({ cut: (["short", "long", "bun"] as const)[i % 3]!, hair: i % 4, skin: (i % 3) as 0, top: [R[0], B[1], G[1], C[0], P[0], W[0]][i % 6]! }), s);

export const PICS: Record<string, Pic> = {
  issue: {
    svg: () => at(-71, 0, g("e", at(150, 214, globe(118))) + g("th", at(318, 366, thermo(0.86, R[0], 250), 1.15)) + g("w", at(236, 88, warn(50)))),
    play: (s) => (A(s, ".e", POP, 440, 60), A(s, ".th", SHOW, 300, 350), A(s, ".lv", [SC(1, 0.25), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1000, 500, 0, IO), A(s, ".w", POP, 440, 1250), A(s, ".e", [N, RO(-3), RO(3), N], 500, 1500), 2000),
  },
  policy: {
    svg: () => g("pg", rc(48, 24, 210, 280, C[0], 5) + tx(153, 72, "RULES", K, 42) + rc(70, 86, 166, 6, R[0], 2) + rc(70, 112, 166, 10, C[2], 4) + rc(70, 134, 140, 10, C[2], 4)) + g("ol", rc(70, 164, 166, 34, M[0], 4) + rc(82, 176, 120, 10, M[2], 4)) + g("xx", ln("M64 194L242 168", R[0], 9)) + g("nw", rc(70, 216, 166, 44, G[1], 4) + rc(82, 233, 92, 11, C[0], 4) + tick(212, 238, 12, C[0], 7)) + g("cr", at(300, 330, placard("NO", R[0], "#FFFAF2", 44, 96), 1.05) + at(366, 344, placard("!", C[0], R[1], 48, 60), 0.9) + head(268, 336, 0, 0.64) + head(328, 340, 1, 0.64) + head(382, 344, 3, 0.6)),
    play: (s) => (A(s, ".pg", FROM(-30, 0), 420, 60), A(s, ".ol", SHOW, 300, 300), A(s, ".cr", FROM(60, 0), 480, 550), A(s, ".cr", [N, T(0, -10), N, T(0, -10), N], 700, 1050), A(s, ".xx", WIPE("l"), 340, 1250), A(s, ".nw", WIPE("l"), 420, 1550), 2050),
  },
  factor: {
    svg: () => g("ph", at(96, 206, phone(rc(-70, -110, 140, 220, B[3], 6) + [0, 1, 2, 3, 4, 5].map((i) => rc(-54 + (i % 3) * 40, -88 + Math.floor(i / 3) * 44, 28, 28, [R[0], B[0], G[0], P[0], W[0], C[1]][i]!, 7)).join(""), 152, 290))) + g("o", ln("M184 92H216", M[1], 6) + at(268, 92, camera(), 0.62)) + g("o", ln("M184 330H216", M[1], 6) + at(268, 330, battery(0.8, G[0]), 0.62)) + g("me", ln("M184 212H204", TN, 9) + at(212, 212, priceTag("$300", R[0], 128), 1.3)),
    play: (s) => (A(s, ".ph", POP, 420, 60), A(s, ".o", FROM(-30, 0), 400, 500, 160), A(s, ".me", FROM(-40, 0), 460, 900), A(s, ".me", [N, SC(1.1), N, SC(1.06), N], 700, 1350), 2050),
  },
  aspect: {
    svg: () => g("cu", p("M200 44L346 120L200 196L54 120z", B[0]) + p("M54 120L200 196V364L54 288z", R[0]) + p("M346 120L200 196V364L346 288z", C[1])) + g("f2", `<g transform="matrix(.88 -.46 0 1 273 242)">${clock(48, 4, 0, B[1])}</g>`) + g("f3", `<g transform="matrix(.9 .47 -.9 .47 200 120)">${ci(0, 0, 40, B[1])}${tx(0, 20, "?", C[0], 58)}</g>`) + g("f1", `<g transform="matrix(.88 .46 0 1 127 242)">${coin(50)}</g>`) + g("ed", ln("M54 120L200 196V364L54 288z", TN, 9)),
    play: (s) => (A(s, ".cu", POP, 480, 60), A(s, ".f2", SHOW, 360, 500), A(s, ".f3", SHOW, 360, 700), A(s, ".f1", SHOW, 360, 900), A(s, ".ed", SHOW, 400, 1250), A(s, ".f1", [{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], 500, 1400), 1950),
  },
  feature: {
    svg: () => g("ph", rc(92, 22, 176, 344, M[3], 26) + rc(100, 30, 160, 328, B[1], 20) + p("M200 30H240a20 20 0 0 1 20 20V338a20 20 0 0 1 -20 20H200z", B[2])) + g("cm", rc(112, 44, 96, 104, B[3], 20) + ci(140, 74, 20, K) + ci(140, 74, 11, B[0]) + ci(180, 74, 20, K) + ci(180, 74, 11, B[0]) + ci(160, 118, 22, K) + ci(160, 118, 13, R[0]) + ci(155, 112, 4, C[0])) + g("rg", ci(160, 96, 74, "none", `stroke="${TN}" stroke-width="8"`)) + g("tg", rc(262, 60, 118, 60, R[0], 8) + p("M266 78L238 92L266 106z", R[0]) + tx(322, 104, "NEW", "#FFFAF2", 40)) + g("gl", at(330, 176, glint(22)) + at(364, 216, glint(13))),
    play: (s) => (A(s, ".ph", FROM(0, 50), 440, 60), A(s, ".cm", POP, 420, 450), A(s, ".rg", [SC(1.5, 1.5, { opacity: 0 }), { transform: "none", opacity: 1 }], 400, 850), A(s, ".tg", POP, 420, 1150), A(s, ".gl", POP, 380, 1450), 1850),
  },
  approach: {
    svg: () => g("wl", at(196, 372, bricks(3, 8, 28, 24))) + g("a", at(56, 372, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [96, 14], c: [-10, 10] }), 0.74)) + g("bd", ln("M92 332H148", M[1], 10, 'stroke-dasharray="14 14"') + cross(150, 302, 15, R[0], 9)) + g("nw", dr("M78 130C96 36 300 40 330 240", TN, 13) + g("tp", p("M306 232L332 268L354 230z", TN))) + g("fl", at(330, 372, flag(R[0], 96), 1)),
    play: (s) => (A(s, ".wl", RISE, 420, 60), A(s, ".fl", SHOW, 300, 200), A(s, ".a", SHOW, 300, 200), A(s, ".bd", WIPE("l"), 420, 500), A(s, ".nw .dr", DRAW, 760, 1050, 0, IO), A(s, ".tp", SHOW, 160, 1750), 1950),
  },
  attitude: {
    svg: () => g("gs", at(200, 372, glass(150, 0.5), 1.1)) + g("a", at(76, 314, bust({ cut: "long", hair: 0, top: R[0] }), 1)) + g("b", at(324, 314, bust({ cut: "short", hair: 1, top: M[2] }), 1)) + g("ta", at(92, 100, sun(38))) + g("tb", at(316, 98, cloud(118, M[2])) + rainFall(286, 128, 66, 40, 2, B[0], 2)) + g("tk", tick(92, 178, 18, G[0], 11)),
    play: (s) => (A(s, ".gs", DROP(50), 420, 60), A(s, ".a", FROM(-40, 0), 400, 350), A(s, ".b", FROM(40, 0), 400, 450), A(s, ".tb", SHOW, 380, 900), A(s, ".ta", POP, 460, 1150), A(s, ".tk", POP, 360, 1500), 1900),
  },
  behavior: {
    svg: () => g("bd", rc(60, 20, 280, 150, C[0], 6) + `<rect x="60" y="20" width="280" height="150" rx="6" fill="none" stroke="${W[1]}" stroke-width="9"/>` + [0, 1, 2].map((r) => ci(92, 56 + r * 38, 13, [R[0], B[1], G[1]][r]!)).join("")) + [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => g("st", at(134 + c * 42, 57 + r * 38, star(15, R[0])))).join("")).join("") + [0, 1, 2].map((i) => g("k", at(82 + i * 118, 372, man({ f: true, k: ["d", "e", "h"][i]!, cut: (["long", "short", "bun"] as const)[i]!, hair: [0, 1, 3][i]!, skin: (i % 2) as 0, top: [R[0], B[1], G[1]][i]!, a: [-20, 74], c: [-20, 74], child: true }), 0.66))).join(""),
    play: (s) => (A(s, ".bd", SHOW, 300, 60), A(s, ".k", (i) => [T([-14, 12, -10][i]!, -18, { opacity: 0 }), T([14, -12, 10][i]!, 0, { opacity: 1 }), { transform: "none", opacity: 1 }], 700, 200, 80, IO), A(s, ".st", POP, 280, 800, 60), 1900),
  },
  opinion: {
    svg: () => g("a", at(96, 300, bust({ cut: "short", hair: 0, top: B[1] }), 1.24)) + g("bb", at(152, 232, bubble(214, 176, "", C[0]), 1)) + g("in", at(160, 130, bust({ cut: "bun", hair: 1, top: G[1] }), 0.7) + at(244, 140, thumb(B[1]), 0.46)) + [0, 1, 2, 3, 4].map((i) => g("s", at(124 + i * 36, 192, star(16, i < 4 ? R[0] : C[2])))).join(""),
    play: (s) => (A(s, ".a", FROM(-30, 0), 400, 60), A(s, ".bb", POP, 460, 450), A(s, ".in", SHOW, 340, 850), A(s, ".s", POP, 300, 1050, 110), 1850),
  },
  view: {
    svg: () => g("nn", rc(140, 262, 120, 100, C[0], 8) + `<g transform="translate(200 312) rotate(90)">${tx(0, 32, "6", R[0], 92)}</g>`) + g("c1", p("M92 210L142 268V356L92 226z", "#F3C9A8", 'opacity=".3"')) + g("c2", p("M308 210L258 268V356L308 226z", "#F3C9A8", 'opacity=".3"')) + g("a", at(58, 372, man({ k: "a", cut: "short", hair: 1, top: B[1], a: [56, 30], c: [-6, 6], head: 16 }), 0.76)) + g("b", at(342, 372, man({ k: "b", cut: "long", hair: 0, top: R[0], a: [56, 30], c: [-6, 6], head: 16 }), 0.76, -0.76)) + g("v1", at(84, 118, bubble(92, 78, tx(0, 28, "6", R[0], 66), C[0]), 1)) + g("v2", at(316, 118, bubble(92, 78, "", C[0]), 1, -1) + tx(297, 88, "9", B[1], 66)),
    play: (s) => (A(s, ".nn", POP, 420, 60), A(s, ".a", FROM(-40, 0), 400, 350), A(s, ".b", FROM(40, 0), 400, 450), A(s, ".c1", SHOW, 300, 750), A(s, ".c2", SHOW, 300, 750), A(s, ".v1", POP, 400, 1000), A(s, ".v2", POP, 400, 1350), 1850),
  },
  population: {
    svg: () => g("ct", at(66, 250, tower(70, 150, B[1], B[2], 2, 32)) + at(140, 250, tower(64, 200, M[1], M[2], 2, 32)) + at(218, 250, tower(74, 170, R[0], R[1], 2, 32)) + at(296, 250, tower(64, 216, B[0], B[1], 2, 32)) + at(360, 250, tower(50, 130, W[0], W[1], 1, 32))) + [0, 1, 2].map((r) => Array.from({ length: 6 + (r % 2) }, (_, i) => g("h", head((r % 2 ? 26 : 54) + i * 58, 262 + r * 40, i + r * 2, 0.56))).join("")).join(""),
    play: (s) => (A(s, ".ct", RISE, 480, 60), A(s, ".h", (i) => [T(0, 30 + (i % 3) * 6, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 450, 70), 2050),
  },
  economy: {
    svg: () => g("fc", at(92, 300, factory(C[1], C[2]), 0.72)) + g("sh", at(292, 300, store("SHOP", R[0], "", 260, 230, 50), 0.6)) + g("cn", at(200, 372, coins(3, 25), 0.92)) + g("a1", `<path d="M96 322C104 372 136 376 158 362" fill="none" stroke="${G[0]}" stroke-width="9" stroke-linecap="round"/>` + p("M152 344L176 354L156 374z", G[0]) + `<path d="M242 362C270 374 296 362 300 330" fill="none" stroke="${G[0]}" stroke-width="9" stroke-linecap="round"/>` + p("M284 336L302 312L316 338z", G[0])) + g("gr", dr("M30 136L104 110L166 124L240 72L352 32", TN, 12) + g("tp", p("M330 14L376 22L348 58z", TN))),
    play: (s) => (A(s, ".fc", RISE, 420, 60), A(s, ".sh", RISE, 420, 200), A(s, ".cn", DROP(50), 420, 500), A(s, ".a1", WIPE("l"), 520, 750), A(s, ".gr .dr", DRAW, 700, 1050, 0, IO), A(s, ".tp", SHOW, 140, 1700), 1900),
  },
  budget: {
    svg: () => g("sh", rc(30, 26, 224, 336, C[0], 6) + tx(142, 70, "KITCHEN", K, 38) + rc(48, 82, 188, 5, R[0], 2)) + [["tap", 116], ["ov", 176], ["pt", 236]].map((q, i) => g("r", (i === 0 ? at(68, 146, tap(0.001), 0.62) : i === 1 ? rc(52, 160, 40, 42, M[2], 4) + rc(58, 172, 28, 22, K, 3) + ln("M58 167H86", C[0], 3) : rc(52, 232, 40, 30, B[0], 3) + rc(48, 226, 48, 9, B[1], 3) + `<path d="M54 226C56 204 88 204 90 226" fill="none" stroke="${M[2]}" stroke-width="4"/>`) + rc(108, (q[1] as number) + 10, 54, 9, C[2], 4) + tx(204, (q[1] as number) + 26, ["$90", "$400", "$60"][i]!, B[1], 29))).join("") + g("tt", rc(48, 288, 188, 5, K, 2) + tx(146, 338, "$550", R[0], 48)) + g("ca", rc(272, 196, 106, 150, M[3], 10) + rc(284, 208, 82, 32, S[0], 4) + tx(325, 234, "550", K, 27) + [0, 1, 2].map((r) => [0, 1, 2].map((c) => rc(284 + c * 29, 252 + r * 29, 23, 22, c === 2 ? R[0] : C[0], 4)).join("")).join("")) + g("cs", at(324, 172, cash(3, 104), 1)),
    play: (s) => (A(s, ".sh", FROM(-30, 0), 400, 60), A(s, ".cs", FROM(0, -40), 400, 250), A(s, ".r", FROM(-20, 0), 340, 500, 200), A(s, ".ca", FROM(40, 0), 400, 900), A(s, ".tt", POP, 400, 1350), 1800),
  },
  tax: {
    svg: () => g("co", at(118, 196, coin(104, "$"))) + g("sl", `<g transform="translate(118 196)">${p("M0 0L104 0A104 104 0 0 1 32 99z", R[0]) + tx(52, 46, "TAX", "#FFFAF2", 27, 'transform="rotate(8 52 46)"')}</g>`) + g("ar", arrow(212, 276, 262, 296, TN, 11)) + g("gv", at(312, 366, parliament(), 0.56)),
    play: (s) => (A(s, ".co", POP, 460, 60), A(s, ".sl", [{ transform: "translate(0,0)", opacity: 0 }, { transform: "translate(0,0)", opacity: 1, offset: 0.3 }, { transform: "translate(0,0)", offset: 0.5 }, N], 900, 500), A(s, ".gv", RISE, 440, 700), A(s, ".ar", FROM(-30, -16), 400, 1350), 1800),
  },
  income: {
    svg: () => g("dy", rc(24, 40, 150, 164, C[0], 8) + rc(24, 40, 150, 42, R[0], 8) + tx(99, 72, "MAY", "#FFFAF2", 30) + [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => rc(38 + c * 32, 96 + r * 34, 24, 24, r === 2 && c === 3 ? TN : C[2], 4)).join("")).join("")) + g("wa", at(270, 330, wallet(W[2], W[3]), 1.5)) + g("nt", at(262, 196, note(140, G[1], G[2]), 1, 1, -8)) + g("nt", at(290, 162, note(140, G[0], G[1]), 1, 1, 10)) + g("ar", arrow(330, 56, 330, 118, TN, 13)),
    play: (s) => (A(s, ".dy", DROP(40), 420, 60), A(s, ".wa", FROM(0, 50), 420, 300), A(s, ".nt", [T(-150, -70, { opacity: 0 }), T(-100, -80, { opacity: 1, offset: 0.25 }), { transform: "none", opacity: 1 }], 800, 750, 220, IO), A(s, ".ar", FROM(0, -30), 380, 1450), 1850),
  },
  organization: {
    svg: () => g("gl", at(200, 196, globe(72))) + g("ln", [0, 60, 120, 180, 240, 300].map((a) => ln(`M${(200 + Math.cos((a * Math.PI) / 180) * 80).toFixed(0)} ${(196 + Math.sin((a * Math.PI) / 180) * 80).toFixed(0)}L${(200 + Math.cos((a * Math.PI) / 180) * 104).toFixed(0)} ${(196 + Math.sin((a * Math.PI) / 180) * 104).toFixed(0)}`, TN, 7)).join("")) + [0, 60, 120, 180, 240, 300].map((a, i) => { const x = Math.round(200 + Math.cos((a * Math.PI) / 180) * 144), y = Math.round(196 + Math.sin((a * Math.PI) / 180) * 144); return g("p", ci(x, y, 40, [B[1], R[0], G[1], P[0], B[0], W[1]][i]!) + clip(`M${x - 40} ${y}a40 40 0 1 1 80 0a40 40 0 1 1 -80 0z`, at(x, y + 13, bust({ cut: (["long", "short", "beard", "short", "bun", "short"] as const)[i]! as "long", hair: [0, 1, 2, 3, 1, 0][i]!, skin: ([0, 1, 2, 0, 1, 2] as const)[i]!, top: [R[0], C[0], B[1], K, C[0], B[1]][i]! }), 0.62))); }).join(""),
    play: (s) => (A(s, ".gl", POP, 440, 60), A(s, ".p", POP, 380, 400, 140), A(s, ".ln", SHOW, 400, 1300), 1800),
  },
  department: {
    svg: () => rc(44, 40, 312, 332, M[2], 5) + rc(34, 26, 332, 18, M[3], 4) + [0, 1, 2].map((r) => [0, 1].map((c) => { const me = r === 1 && c === 1, x = 58 + c * 146, y = 56 + r * 106; return me ? "" : g("o", rc(x, y, 138, 96, M[1], 3) + rc(x + 34, y + 60, 70, 7, M[2], 2) + rc(x + 40, y + 66, 5, 30, M[2]) + rc(x + 92, y + 66, 5, 30, M[2]) + ci(x + 68, y + 32, 11, M[2]) + p(`M${x + 48} ${y + 60}C${x + 48} ${y + 42} ${x + 88} ${y + 42} ${x + 88} ${y + 60}z`, M[2])); }).join("")).join("") + g("me", rc(198, 154, 154, 112, C[0], 4) + `<rect x="198" y="154" width="154" height="112" rx="4" fill="none" stroke="${TN}" stroke-width="8"/>` + rc(210, 164, 130, 30, R[0], 3) + tx(275, 188, "SALES", "#FFFAF2", 25) + head(248, 232, 1, 0.42) + head(304, 232, 0, 0.42) + rc(214, 246, 122, 9, W[1], 2)),
    play: (s) => (A(s, ".o", SHOW, 300, 60, 90), A(s, ".me", [SC(0.8, 0.8, { opacity: 0 }), SC(1.12, 1.12, { opacity: 1 }), { transform: "none", opacity: 1 }], 640, 800), A(s, ".me", [N, SC(1.04), N], 400, 1500), 1950),
  },
  agency: {
    svg: () => g("st", at(200, 372, store("TRAVEL", B[1], "", 300, 262, 44))) + g("po", rc(88, 230, 78, 100, S[0], 3) + rc(88, 292, 78, 38, "#D9B08C") + at(126, 306, palm(150), 0.42) + ci(150, 250, 9, "#E38C74")) + g("pl", at(200, 70, plane("var(--pw,#FFFAF2)", R[0]), 0.62)),
    play: (s) => (A(s, ".st", RISE, 500, 60), A(s, ".po", SHOW, 360, 600), A(s, ".pl", [T(-240, 40, { opacity: 0 }), T(-160, 26, { opacity: 1, offset: 0.2 }), N], 1100, 700, 0, "ease-out"), 1850),
  },
  committee: {
    svg: () => [0, 1, 2, 3, 4].map((i) => g("p", at(52 + i * 74, 218 - (i === 2 ? 14 : 0), bust({ cut: (["short", "long", "beard", "bun", "short"] as const)[i]!, hair: [2, 0, 1, 3, 1][i]!, skin: ([0, 1, 0, 2, 1] as const)[i]!, top: [B[1], R[0], K, G[1], W[0]][i]! }), 0.94))).join("") + g("tb", rc(10, 262, 380, 20, W[1], 6) + p("M22 282H378L366 352H34z", W[2]) + rc(150, 300, 100, 34, C[0], 4) + ln("M164 317H236", R[0], 7)) + [52, 126, 200, 274, 348].map((x) => g("pp", p(`M${x - 24} 262L${x - 17} 246H${x + 17}L${x + 24} 262z`, "#FFFAF2") + ln(`M${x - 12} 252H${x + 12}`, C[2], 3))).join("") + g("dy", rc(150, 26, 100, 88, C[0], 7) + rc(150, 26, 100, 28, R[0], 7) + tx(200, 98, "MON", K, 36)),
    play: (s) => (A(s, ".tb", SHOW, 300, 60), A(s, ".p", FROM(0, 40), 380, 250, 110), A(s, ".pp", SHOW, 260, 850, 60), A(s, ".dy", POP, 420, 1250), 1750),
  },
  institution: {
    svg: () => g("hl", at(200, 344, oldHall(), 1.14)) + p("M10 344H390V356H10z", G[1]) + g("yr", at(334, 74, stamp("1850", R[0], 34, 116), 1)) + g("p", head(70, 338, 0, 0.5) + head(330, 338, 1, 0.5)),
    play: (s) => (A(s, ".hl", RISE, 700, 60), A(s, ".yr", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 850), A(s, ".p", FROM(0, 30), 420, 1100), 1650),
  },
  campaign: {
    svg: () => g("sg", at(82, 318, placard("HOMES", R[0], "#FFFAF2", 27, 122), 1.12) + at(318, 318, placard("HOMES", R[0], "#FFFAF2", 27, 122), 1.12)) + g("a", at(200, 300, man({ f: true, k: "a", cut: "bun", hair: 0, top: B[1], legs: K, a: [-118, -30], c: [-24, 74] }), 0.86)) + g("le", at(200, 336, lectern(), 0.92)) + g("cr", [36, 92, 148, 204, 260, 316, 372].map((x, i) => at(x, 382, backOf([M[2], B[2], M[3], B[2], M[2], M[3], B[2]][i]!, HAIR[i % 4]!), 0.5)).join("")),
    play: (s) => (A(s, ".le", RISE, 340, 60), A(s, ".a", FROM(0, 40), 420, 250), A(s, ".cr", FROM(0, 40), 400, 450), A(s, ".sg", FROM(0, 120), 480, 750), A(s, ".sg", [N, T(0, -14), N, T(0, -14), N], 700, 1250), bend(s, ".aa", [-30, -118, -100, -118], 900, 700), 2000),
  },
  election: {
    svg: () => g("bx", at(172, 366, ballotBox(), 1.42)) + g("pp", rc(120, 84, 104, 112, "#FFFAF2", 4) + ln("M134 108H176M134 134H176M134 160H176", C[2], 7) + ci(202, 108, 9, "none", `stroke="${M[1]}" stroke-width="4"`) + ci(202, 160, 9, "none", `stroke="${M[1]}" stroke-width="4"`) + tick(202, 134, 13, R[0], 7)) + g("dy", rc(282, 40, 98, 104, C[0], 8) + rc(282, 40, 98, 32, R[0], 8) + tx(331, 126, "APR", K, 40)),
    play: (s) => (A(s, ".bx", POP, 420, 60), A(s, ".dy", DROP(40), 400, 350), A(s, ".pp", [T(0, -110, { opacity: 0 }), T(0, -60, { opacity: 1, offset: 0.3 }), T(0, -60, { offset: 0.5 }), N], 1000, 700, 0, IO), 1800),
  },
  crisis: {
    svg: () => g("bk", at(196, 330, bankHouse(), 1.16)) + g("cr", ln("M196 330L212 276L186 244L214 196L196 150", K, 9) + ln("M212 276L244 262M186 244L158 236", K, 6)) + g("gr", dr("M20 54L92 86L146 62L214 142L268 122L356 268", R[0], 13) + g("tp", p("M330 266L368 298L376 250z", R[0]))) + g("cn", at(66, 350, `<g transform="rotate(-16)">${coin(24)}</g>`) + at(318, 354, `<g transform="rotate(20)">${coin(20)}</g>`) + at(352, 346, coin(14))) + g("w", at(336, 74, warn(42))),
    play: (s) => (A(s, ".bk", RISE, 420, 60), A(s, ".gr .dr", DRAW, 760, 450, 0, "ease-in"), A(s, ".tp", SHOW, 120, 1180), A(s, ".cr", WIPE("t"), 420, 1100), A(s, ".bk", SHAKE(7), 460, 1150), A(s, ".cn", DROP(140), 460, 1200), A(s, ".w", POP, 380, 1500), 1950),
  },
  decline: {
    svg: () => [[52, 250, B[1]], [122, 206, B[1]], [192, 156, B[0]], [262, 108, B[0]], [332, 62, S[1]]].map((q) => g("b", rc((q[0] as number) - 25, 350 - (q[1] as number), 50, q[1] as number, q[2] as string, 4))).join("") + rc(16, 350, 368, 12, M[2], 3) + g("ar", dr("M60 46C160 64 270 130 342 222", TN, 13) + g("tp", p("M320 226L360 254L358 204z", TN))) + g("tg", at(338, 80, priceTag("$ +", R[0], 100), 0.86)),
    play: (s) => (A(s, ".tg", DROP(40), 380, 60), A(s, ".b", (i) => [SC(1, [1, 1.2, 1.6, 2.3, 4][i]!), SC(1, [1, 1.2, 1.6, 2.3, 4][i]!, { offset: 0.2 }), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 300, 130, IO), A(s, ".ar .dr", DRAW, 700, 1050, 0, IO), A(s, ".tp", SHOW, 140, 1700), 1900),
  },
  growth: {
    svg: () => rc(10, 352, 380, 14, M[2], 3) + [[52, 58, 66, W[0], W[1], 1], [120, 62, 112, R[0], R[1], 1], [192, 68, 164, B[0], B[1], 2], [266, 68, 222, B[1], B[2], 2], [342, 74, 284, M[1], M[2], 2]].map((q) => g("b", at(q[0] as number, 352, tower(q[1] as number, q[2] as number, q[3] as string, q[4] as string, q[5] as number, 32)))).join("") + g("ar", dr("M34 238C120 210 210 130 258 60", G[0], 13) + g("tp", p("M236 54L280 24L276 78z", G[0]))),
    play: (s) => (A(s, ".b", (i) => [SC(1, 0.2 + i * 0.02, { opacity: 0 }), SC(1, 0.25, { opacity: 1, offset: 0.2 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 800, 60, 170, IO), A(s, ".ar .dr", DRAW, 600, 1100, 0, IO), A(s, ".tp", SHOW, 140, 1650), 1850),
  },
};
