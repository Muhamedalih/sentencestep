/* Stage 15, part 2: words on paper, and the subjects we study */
import { A, at, B, bend, C, ci, dr, DRAW, DROP, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { apple, arrow, bird, boat, book, bread, clock, copier, cross, divider, dove, drop, glint, globe, heart, hourglass, house, inkQuill, lens, masks, openBook, pen, priceTag, reach, reel, star, tick, trophy, txl, warn } from "../props";

export const PICS: Record<string, Pic> = {
  document: {
    svg: () => g("pp", rc(92, 38, 236, 330, C[2], 4) + rc(82, 28, 236, 330, C[1], 4) + rc(72, 18, 236, 330, "#FFFAF2", 4) + tx(190, 58, "CONTRACT", K, 32) + ln("M98 86H282M98 110H282M98 134H282M98 158H282M98 182H282M98 206H220", C[2], 8)) + g("sl", tx(108, 304, "X", R[0], 30) + ln("M126 306H262", K, 4)) + g("sg", dr("M130 296C146 256 158 256 152 290C166 264 178 266 178 290C192 272 200 274 202 292L256 278", B[1], 6)) + g("se", ci(290, 214, 34, R[0]) + ci(290, 214, 24, "none", `stroke="#FFFAF2" stroke-width="4"`) + at(290, 214, star(13, "#FFFAF2"))) + g("pn", at(258, 280, pen(B[1], B[2]), 0.9)),
    play: (s) => (A(s, ".pp", FROM(0, 40), 420, 60), A(s, ".sl", SHOW, 300, 450), A(s, ".se", POP, 380, 550), A(s, ".pn", [T(-128, 18, { opacity: 0 }), T(-128, 18, { opacity: 1 }), T(-80, 6), T(-54, 12), N], 850, 750, 0, "linear"), A(s, ".sg .dr", DRAW, 720, 860, 0, "linear"), 1700),
  },
  chart: {
    svg: () => g("ax", ln("M52 36V306H380", M[1], 8)) + [[78, 90, B[1], "MAR"], [156, 150, G[1], "APR"], [234, 120, C[2], "MAY"], [312, 224, R[0], "JUN"]].map((q) => g("b", rc(q[0] as number, 302 - (q[1] as number), 56, q[1] as number, q[2] as string, 4))).join("") + g("t", [106, 184, 262, 340].map((x, i) => tx(x, 338, ["MAR", "APR", "MAY", "JUN"][i]!, M[1], 24)).join("")) + g("bk", at(130, 92, book(R[0], R[1], 54, 68), 1)),
    play: (s) => (A(s, ".ax", SHOW, 320, 60), A(s, ".t", SHOW, 320, 200), A(s, ".b", RISE, 460, 400, 220), A(s, ".bk", POP, 400, 1400), 1850),
  },
  diagram: {
    svg: () => g("hs", p("M40 156L200 40L360 156z", "none", `stroke="${B[0]}" stroke-width="8" stroke-linejoin="round"`) + rc(66, 156, 268, 206, "none", 2, `stroke="${B[0]}" stroke-width="8"`) + ln("M66 258H334", B[0], 6)) + g("pi", dr("M18 338H118V228H262V120", TN, 10)) + g("en", ln("M262 196H302V222M118 316H190V340", TN, 9) + p("M250 124L262 102L274 124zM290 218L302 240L314 218zM178 334L190 354L202 334z", TN)) + g("k", [[42, 296, "1"], [150, 202, "2"], [296, 172, "3"]].map((q) => ci(q[0] as number, q[1] as number, 18, C[0]) + tx(q[0] as number, (q[1] as number) + 9, q[2] as string, K, 25)).join("")),
    play: (s) => (A(s, ".hs", SHOW, 380, 60), A(s, ".pi .dr", DRAW, 860, 450, 0, "linear"), A(s, ".en", SHOW, 340, 1250), A(s, ".k", POP, 380, 1450), 1880),
  },
  phrase: {
    svg: () => g("a", at(84, 372, man({ f: true, k: "a", cut: "long", hair: 0, top: R[0], a: [-14, 8], c: [-136, -14] }), 0.78)) + g("b", at(330, 372, man({ k: "b", cut: "short", hair: 1, top: B[1], a: [120, 30], c: [-10, 12], l: [18, -8], n: [-18, -12] }), 0.78)) + [["See", 98, 74, R[0]], ["you", 188, 74, B[1]], ["later", 296, 100, G[1]]].map((q) => g("w", rc((q[1] as number) - (q[2] as number) / 2, 8, q[2] as number, 58, q[3] as string, 7) + tx(q[1] as number, 50, q[0] as string, "#FFFAF2", 36))).join("") + g("br", ln("M56 78V88H350V78", TN, 7) + p("M106 88L98 112L130 88z", TN)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", SHOW, 320, 60), A(s, ".w", POP, 360, 400, 240), A(s, ".br", WIPE("l"), 420, 1200, 0, "linear"), bend(s, ".ad", [-14, -40, 10, -30, -14], 900, 700), 1700),
  },
  paragraph: {
    svg: () => g("pp", rc(70, 16, 260, 350, "#FFFAF2", 5) + ln("M96 48H304M96 72H304M96 96H240M96 296H304M96 320H304M96 344H220", C[2], 8)) + g("pr", rc(82, 122, 236, 144, S[0], 6)) + g("l", ln("M128 146H304", K, 9) + ln("M96 172H304", K, 9) + ln("M96 198H304", K, 9) + ln("M96 224H304", K, 9) + ln("M96 250H210", K, 9)) + g("bk", ln("M44 122H26V266H44", TN, 9) + tx(362, 214, "1", TN, 72)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".pr", SHOW, 340, 500), A(s, ".l", WIPE("t"), 760, 600, 0, "linear"), A(s, ".bk", SHOW, 360, 1300), 1700),
  },
  grammar: {
    svg: () => g("a", rc(20, 60, 92, 74, B[1], 8) + tx(66, 110, "She", "#FFFAF2", 38)) + g("b", rc(122, 60, 92, 74, M[2], 8) + tx(168, 110, "go", "#FFFAF2", 38)) + g("d", rc(224, 60, 156, 74, G[1], 8) + tx(302, 110, "to work", "#FFFAF2", 34)) + g("x", cross(116, 190, 21, R[0], 11)) + g("ar", arrow(168, 152, 168, 226, TN, 12)) + g("n", rc(14, 246, 84, 74, B[1], 8) + tx(56, 296, "She", "#FFFAF2", 36) + rc(106, 246, 126, 74, R[0], 8) + tx(169, 296, "goes", "#FFFAF2", 38) + rc(240, 246, 146, 74, G[1], 8) + tx(313, 296, "to work", "#FFFAF2", 32)) + g("ok", tick(346, 204, 24, G[0], 14)),
    play: (s) => (A(s, ".a", POP, 340, 60), A(s, ".b", POP, 340, 200), A(s, ".d", POP, 340, 340), A(s, ".x", POP, 340, 750), A(s, ".ar", FROM(0, -20), 300, 1000), A(s, ".n", FROM(0, 30), 440, 1150), A(s, ".ok", POP, 380, 1500), 1920),
  },
  vocabulary: {
    svg: () => { const c = (x: number, y: number, r: number, w: string, pic: string) => g("c", `<g transform="translate(${x} ${y}) rotate(${r})">${rc(-52, -56, 104, 112, "#FFFAF2", 7) + pic + tx(0, 44, w, K, 25)}</g>`); return g("bk", at(200, 368, openBook(R[0], 4), 1.36)) + c(72, 100, -8, "apple", at(0, -16, apple(22))) + c(200, 70, 0, "bird", at(0, -16, bird(), 0.5)) + c(328, 100, 8, "house", at(0, 12, house(), 0.3)) + g("gl", at(136, 198, glint(11)) + at(262, 196, glint(12)) + at(200, 176, glint(10))); },
    play: (s) => (A(s, ".bk", SHOW, 340, 60), A(s, ".c", [{ transform: "translate(0px,170px) scale(.3)", opacity: 0 }, { transform: "translate(0px,-8px) scale(1)", opacity: 1 }, N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 620, 400, 260), A(s, ".gl", SHOW, 340, 1450), 1850),
  },
  format: {
    svg: () => { const f = (x: number, t: string, c: string) => p(`M${x - 74} 76H${x + 38}L${x + 74} 112V312H${x - 74}z`, "#FFFAF2") + p(`M${x + 38} 76L${x + 74} 112H${x + 38}z`, C[2]) + rc(x - 56, 126, 112, 84, S[0], 2) + p(`M${x - 56} 210V186L${x - 24} 154L${x + 2} 188L${x + 20} 170L${x + 56} 210z`, G[1]) + ci(x + 34, 146, 9, "#E38C74") + rc(x - 84, 236, 124, 52, c, 6) + tx(x - 22, 274, t, "#FFFAF2", 36); return g("a", f(102, "JPG", B[1])) + g("ar", arrow(190, 194, 214, 194, TN, 14)) + g("b", f(308, "PDF", R[0])); },
    play: (s) => (A(s, ".a", FROM(-30, 0), 420, 60), A(s, ".ar", FROM(-24, 0), 340, 600), A(s, ".b", [{ transform: "translateX(-140px) rotateY(90deg)", opacity: 0 }, { transform: "translateX(-60px)", opacity: 1 }, N], 640, 900), 1600),
  },
  sample: {
    svg: () => g("rk", rc(30, 316, 200, 22, W[2], 4) + rc(30, 244, 200, 18, W[1], 4) + rc(40, 244, 12, 124, W[2]) + rc(208, 244, 12, 124, W[2])) + g("t1", [84, 176].map((x) => rc(x - 17, 170, 34, 156, S[0], 15) + rc(x - 22, 160, 44, 16, M[1], 4)).join("")) + g("t2", rc(113, 170, 34, 156, S[0], 15) + rc(117, 232, 26, 90, R[0], 12) + rc(108, 160, 44, 16, R[1], 4) + rc(112, 192, 36, 26, "#FFFAF2")) + g("lb", tx(130, 212, "ALI", K, 17)) + g("fg", at(268, 132, reach(S[0]), 1.08, 1.08, -10)) + g("dp", at(262, 196, drop(17, R[0]))) + g("gl", ln("M238 100L224 80M268 88L268 62", TN, 8)),
    play: (s) => (A(s, ".rk", SHOW, 320, 60), A(s, ".t1", SHOW, 320, 60), A(s, ".fg", FROM(60, -20), 420, 250), A(s, ".gl", SHOW, 260, 600), A(s, ".dp", [SC(0, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 650), A(s, ".t2", FROM(0, -50), 440, 1050), A(s, ".lb", SHOW, 260, 1450), 1750),
  },
  category: {
    svg: () => { const col = (x: number, t: string, c: string, pic: string) => rc(x - 58, 256, 116, 110, c, 5) + tx(x, 322, t, "#FFFAF2", 24) + pic; return g("c1", col(70, "Action", M[2], at(70, 206, reel(38), 1))) + g("c2", col(200, "Comedy", R[0], at(200, 206, reel(38), 1))) + g("c3", col(330, "Drama", M[2], at(330, 206, reel(38), 1))) + g("tr", at(200, 152, trophy(), 0.94)); },
    play: (s) => (A(s, ".c1", RISE, 420, 60), A(s, ".c2", RISE, 420, 200), A(s, ".c3", RISE, 420, 340), A(s, ".tr", DROP(120), 560, 850), A(s, ".c1", [{ opacity: 1 }, { opacity: 0.55 }], 340, 1200), A(s, ".c3", [{ opacity: 1 }, { opacity: 0.55 }], 340, 1200), 1650),
  },
  section: {
    svg: () => g("sh", rc(20, 116, 206, 252, W[2], 4) + rc(32, 128, 182, 230, W[0]) + [0, 1, 2].map((r) => rc(26, 196 + r * 78, 194, 10, W[2]) + [0, 1, 2, 3, 4, 5, 6].map((i) => rc(40 + i * 24, 142 + r * 78 + ((i * 7) % 3) * 5, 19, 54 - ((i * 7) % 3) * 5, [R[0], B[1], G[1], P[0], C[0], B[0], R[1]][(i + r * 2) % 7]!, 2)).join("")).join("")) + g("sg", rc(28, 36, 190, 64, G[1], 8) + tx(123, 82, "KIDS", "#FFFAF2", 48) + ln("M62 36V8M184 36V8", M[1], 5)) + g("k", at(292, 412, man({ k: "a", child: true, cut: "short", hair: 0, top: R[0], a: [58, 60], c: [50, 64], l: [88, -88], n: [84, -84], head: 14 }), 0.76, 0.76)) + g("bk", at(344, 304, openBook(B[1], 3), 0.36)) + g("st", rc(258, 330, 56, 10, W[1], 4) + rc(266, 340, 8, 28, W[2]) + rc(298, 340, 8, 28, W[2])),
    play: (s) => (A(s, ".sh", SHOW, 340, 60), A(s, ".sg", FROM(0, -40), 420, 400), A(s, ".st", SHOW, 300, 700), A(s, ".k", FROM(40, 0), 420, 850), A(s, ".bk", POP, 380, 1250), 1680),
  },
  summary: {
    svg: () => g("fr", rc(26, 60, 142, 226, R[0], 5) + rc(26, 60, 18, 226, R[1], 4) + tx(104, 118, "THE", "#FFFAF2", 28) + tx(104, 152, "SEA", "#FFFAF2", 40) + at(104, 250, boat(C[0]), 0.44)) + g("ar", `<path d="M104 40C140 8 228 8 264 34" fill="none" stroke="${TN}" stroke-width="11" stroke-linecap="round"/>` + p("M244 38L276 46L268 12z", TN)) + g("bk", rc(206, 60, 176, 286, R[0], 5) + rc(364, 60, 18, 286, R[1], 4) + rc(222, 80, 128, 160, "#FFFAF2", 4) + rc(296, 292, 54, 36, "#FFFAF2", 2) + ln("M304 300V320M311 300V320M320 300V320M326 300V320M334 300V320M342 300V320", K, 3)) + g("l", ln("M236 104H336M236 128H336M236 152H336M236 176H336M236 200H290", K, 7)),
    play: (s) => (A(s, ".fr", SHOW, 320, 60), A(s, ".ar", WIPE("l"), 460, 450, 0, IO), A(s, ".bk", [{ transform: "translateX(-170px) scaleX(0)", opacity: 0 }, { transform: "translateX(-60px) scaleX(.5)", opacity: 1 }, N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 600, 700), A(s, ".l", WIPE("t"), 560, 1250, 0, "linear"), 1880),
  },
  introduction: {
    svg: () => g("bk", rc(40, 330, 320, 34, C[1], 4) + ln("M40 341H360M40 352H360", C[2], 3) + rc(30, 362, 340, 8, B[2], 3) + rc(204, 40, 162, 300, "#FFFAF2", 4) + rc(196, 40, 170, 300, "#FFFAF2", 4)) + g("cv", p("M196 40L46 66V356L196 340z", B[1]) + p("M196 40L176 43V342L196 340z", B[2])) + g("tt", tx(282, 86, "INTRODUCTION", R[0], 18) + ln("M224 104H340", R[0], 4)) + g("l", ln("M224 132H340M224 156H340M224 180H340M224 204H340M224 228H340M224 252H340M224 276H290", C[2], 8)) + g("no", ci(122, 200, 48, "#FFFAF2") + tx(122, 226, "1", R[0], 72)),
    play: (s) => (A(s, ".bk", SHOW, 320, 60), A(s, ".cv", [{ transform: "scaleX(-1)" }, { transform: "scaleX(0)" }, N].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 760, 250, 0, IO), A(s, ".tt", SHOW, 340, 900), A(s, ".l", WIPE("t"), 560, 1000, 0, "linear"), A(s, ".no", POP, 400, 1300), 1750),
  },
  conclusion: {
    svg: () => g("a", rc(18, 28, 108, 86, C[0], 8) + at(72, 72, clock(32, 5, 30))) + g("b", rc(18, 142, 108, 86, C[0], 8) + ln("M58 168H112M58 188H112M58 208H94", C[2], 7) + tick(38, 168, 8, G[0], 5) + cross(38, 188, 6, R[0], 5) + cross(38, 208, 6, R[0], 5)) + g("d", rc(18, 256, 108, 86, C[0], 8) + at(72, 338, man({ f: true, k: "z", cut: "short", hair: 0, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.25)) + g("ln", ln("M138 71C190 71 180 178 214 184M138 185H214M138 299C190 299 180 192 214 186", TN, 9) + p("M208 164L240 185L208 206z", TN)) + g("rs", at(318, 284, hourglass(0.4), 0.92)) + g("pl", ci(368, 96, 25, R[0]) + tx(368, 110, "+", "#FFFAF2", 38)),
    play: (s) => (A(s, ".a", FROM(-40, 0), 360, 60), A(s, ".b", FROM(-40, 0), 360, 260), A(s, ".d", FROM(-40, 0), 360, 460), A(s, ".ln", WIPE("l"), 520, 750, 0, "linear"), A(s, ".rs", POP, 440, 1200), A(s, ".pl", POP, 360, 1550), 1950),
  },
  definition: {
    svg: () => g("bk", rc(30, 34, 300, 326, G[1], 7) + rc(30, 34, 24, 326, G[2], 6) + rc(66, 48, 250, 298, "#FFFAF2", 3) + rc(312, 70, 22, 34, R[0], 3) + tx(322, 96, "A", "#FFFAF2", 22)) + g("w", txl(84, 102, "apple", R[0], 44) + txl(214, 100, "(noun)", M[1], 25)) + g("d", txl(84, 146, "a round red fruit", K, 24)) + g("im", at(136, 232, apple(38), 1)) + g("l", ln("M216 196H296M216 220H296M216 244H270M84 300H296M84 324H240", C[2], 8)) + g("ln", at(316, 210, lens(48))),
    play: (s) => (A(s, ".bk", SHOW, 340, 60), A(s, ".l", SHOW, 320, 200), A(s, ".w", WIPE("l"), 420, 450, 0, "linear"), A(s, ".ln", [T(-200, -110, { opacity: 0 }), T(-200, -110, { opacity: 1 }), T(-30, -84), T(-190, -72), T(-60, -72), N], 1300, 550, 0, IO), A(s, ".d", WIPE("l"), 520, 950, 0, "linear"), A(s, ".im", POP, 400, 1400), 1920),
  },
  symbol: {
    svg: () => g("dv", at(112, 130, dove(), 1.02)) + g("eq", tx(236, 144, "=", TN, 60)) + g("m", rc(268, 88, 122, 72, B[1], 8) + tx(329, 137, "PEACE", "#FFFAF2", 32)) + g("h2", at(50, 290, heart(34, R[0])) + tx(106, 308, "=", TN, 44) + tx(158, 306, "love", M[1], 30)) + g("h3", at(234, 296, warn(36, R[0])) + tx(288, 308, "=", TN, 44) + tx(350, 306, "danger", M[1], 25)),
    play: (s) => (A(s, ".dv", [T(120, 40, { opacity: 0 }), T(60, 10, { opacity: 1 }), N], 700, 60), A(s, ".wg", [N, SC(1, 0.5), N, SC(1, 0.6), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 700, 60), A(s, ".eq", POP, 340, 750), A(s, ".m", FROM(-30, 0), 380, 950), A(s, ".h2", SHOW, 320, 1300), A(s, ".h3", SHOW, 320, 1450), 1800),
  },
  comparison: {
    svg: () => g("a", tx(100, 62, "2027", M[1], 42) + at(100, 210, bread(), 0.72) + at(66, 262, priceTag("$1", M[2], 110), 1.0)) + g("b", tx(300, 62, "2028", TN, 42) + at(300, 210, bread(), 0.72) + at(266, 262, priceTag("$2", R[0], 110), 1.0)) + g("ln", ln("M200 36V340", M[1], 6, 'stroke-dasharray="4 15"')) + g("ar", arrow(384, 214, 384, 130, TN, 14)) + g("lt", ci(200, 188, 30, C[0]) + tx(200, 204, "&lt;", K, 46)),
    play: (s) => (A(s, ".a", FROM(-30, 0), 420, 60), A(s, ".ln", WIPE("t"), 380, 400, 0, "linear"), A(s, ".b", FROM(30, 0), 420, 650), A(s, ".lt", POP, 380, 1100), A(s, ".ar", FROM(0, 40), 380, 1350), 1780),
  },
  clue: {
    svg: () => g("wn", rc(20, 24, 170, 196, W[2], 4) + rc(32, 36, 146, 172, S[0]) + rc(100, 36, 10, 172, W[2]) + p("M112 100L132 64L150 92L172 70L164 118L176 146L146 142L132 168L122 138z", "#23262E") + ln("M124 98L112 76M166 74L172 52", "#FFFAF2", 4)) + g("gs", [[52, 252, 12], [92, 262, -20], [138, 250, 40]].map((q) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">${p("M-12 8L0 -12L14 6z", S[0])}</g>`).join("")) + g("fp", [[72, 330, 1], [150, 344, 1], [250, 292, 1.9]].map((q) => `<g transform="translate(${q[0]} ${q[1]}) rotate(72) scale(${q[2]})">${p("M-10 -14C-14 -32 12 -34 12 -16C12 -4 8 2 7 10H-6C-6 2 -9 -4 -10 -14zM-6 16H7V26C6 32 -5 32 -6 26z", W[2])}</g>`).join("")) + g("ln", at(250, 280, lens(66), 1)),
    play: (s) => (A(s, ".wn", SHOW, 340, 60), A(s, ".gs", DROP(40), 360, 300), A(s, ".ln", [T(-190, -190, { opacity: 0 }), T(-120, -170, { opacity: 1 }), T(-170, 30), N], 1300, 500, 0, IO), A(s, ".fp", SHOW, 380, 800), A(s, ".ln", [N, SC(1.06), N].map((k) => ({ ...k, transformOrigin: "36% 36%" })), 340, 1820), 2150),
  },
  copy: {
    svg: () => { const d = (x: number, y: number) => rc(x, y, 118, 152, "#FFFAF2", 4) + tx(x + 59, y + 30, "CONTRACT", K, 17) + ln(`M${x + 16} ${y + 48}H${x + 102}M${x + 16} ${y + 64}H${x + 102}M${x + 16} ${y + 80}H${x + 102}M${x + 16} ${y + 96}H${x + 76}`, C[2], 6) + `<path d="M${x + 18} ${y + 130}c10 -24 16 -20 14 -4c10 -16 18 -10 18 4l24 -8" fill="none" stroke="${B[1]}" stroke-width="4" stroke-linecap="round"/>`; return g("mc", at(200, 368, copier(), 1.24)) + g("a", d(40, 6)) + g("b", d(242, 6)) + g("eq", tx(200, 98, "=", TN, 56)); },
    play: (s) => (A(s, ".mc", SHOW, 320, 60), A(s, ".a", FROM(0, -40), 380, 200), A(s, ".cb", [N, T(130, 0), N], 700, 550, 0, "linear"), A(s, ".b", [T(-90, 200, { opacity: 0 }), T(-90, 160, { opacity: 1 }), N], 700, 1050, 0, IO), A(s, ".eq", POP, 360, 1600), 2000),
  },
  examination: {
    svg: () => g("p", at(126, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: SKIN[0]![0], top2: SKIN[0]![1], bare: true, a: [-14, 8], c: [-14, 8] }), 1.02)) + g("d", at(286, 372, man({ k: "b", cut: "short", hair: 0, top: "#FFFAF2", top2: C[1], legs: B[2], legs2: "#24405F", a: [78, 6], c: [-8, 14] }), 1.02, -1.02)) + g("st", `<path d="M262 134C240 150 236 214 210 200S166 190 146 190" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` + ci(140, 190, 14, M[1]) + ci(140, 190, 7, M[3])) + g("ok", [0, 1, 2].map((i) => g("k", tick(28, 80 + i * 60, 13, G[0], 9) + ln(`M50 ${80 + i * 60}H78`, M[1], 7))).join("")),
    play: (s) => (A(s, ".p", SHOW, 320, 60), A(s, ".d", FROM(50, 0), 440, 200), A(s, ".st", SHOW, 320, 600), A(s, ".st", [N, T(0, 12), T(8, 4), N], 800, 850, 0, IO), A(s, ".k", POP, 340, 1000, 260), 1900),
  },
  essay: {
    svg: () => g("pp", rc(64, 16, 246, 350, "#FFFAF2", 4) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ln(`M64 ${104 + i * 28}H310`, S[0], 3)).join("") + ln("M96 16V366", P[0], 3)) + g("tt", tx(204, 66, "Our Town", R[0], 38)) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => g("w" + i, `<path d="M108 ${98 + i * 28}q9 -14 18 0t18 0t18 0t18 0t18 0${i === 7 ? "" : "t18 0t18 0t18 0t18 0"}" fill="none" stroke="${B[2]}" stroke-width="4.5" stroke-linecap="round"/>`)).join("") + g("pn", at(214, 294, pen(W[0], W[2]), 1.16)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".tt", WIPE("l"), 380, 350, 0, "linear"), [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => A(s, ".w" + i, WIPE("l"), 150, 700 + i * 150, 0, "linear")), A(s, ".pn", [T(-100, -196, { opacity: 0 }), T(78, -196, { opacity: 1 }), T(-100, -168), T(78, -168), T(-100, -112), T(78, -112), T(-100, -56), T(78, -56), T(-100, 0), N], 1250, 650, 0, "linear"), 1950),
  },
  literature: {
    svg: () => at(-54, 0, g("b", at(126, 366, rc(-100, -42, 200, 42, R[1], 4) + rc(-86, -42, 10, 42, W[0]) + rc(76, -42, 10, 42, W[0]) + tx(0, -12, "POEMS", C[0], 26))) + g("b", at(132, 324, rc(-92, -42, 184, 42, B[2], 4) + rc(-78, -42, 10, 42, W[0]) + rc(68, -42, 10, 42, W[0]) + tx(0, -12, "NOVELS", C[0], 26))) + g("b", at(122, 282, rc(-88, -42, 176, 42, G[2], 4) + rc(-74, -42, 10, 42, W[0]) + rc(64, -42, 10, 42, W[0]) + tx(0, -12, "PLAYS", C[0], 26))) + g("mk", at(122, 154, masks(), 0.84)) + g("iq", at(306, 366, inkQuill(), 1.24))),
    play: (s) => (A(s, ".b", DROP(70), 400, 60, 240), A(s, ".mk", POP, 440, 900), A(s, ".iq", FROM(50, 0), 440, 1200), 1700),
  },
  mathematics: {
    svg: () => g("n", tx(46, 92, "7", R[0], 84)) + g("n", tx(108, 84, "+", M[1], 60)) + g("n", tx(168, 92, "3", B[1], 84)) + g("n", tx(236, 84, "=", M[1], 60)) + g("n", tx(326, 92, "10", G[0], 84)) + g("n", tx(150, 196, "%", M[1], 56)) + g("tr", p("M210 352L210 166L384 352z", W[0]) + p("M236 326V232L324 326z", "#111319", 'opacity=".9"') + ln("M210 200H222M210 230H222M210 260H222M210 290H222M210 320H222", W[2], 4)) + g("dv", at(96, 366, divider(), 0.98)),
    play: (s) => (A(s, ".n", POP, 360, 60, 150), A(s, ".tr", FROM(50, 30), 440, 950), A(s, ".dv", [RO(-24, { opacity: 0 }), RO(14, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "20% 100%" })), 560, 1250), 1880),
  },
  logic: {
    svg: () => { const b = (k: string, x: number, y: number, t: string, c: string) => g(k, rc(x - 46, y - 40, 92, 80, c, 12) + tx(x, y + 19, t, "#FFFAF2", 54)); return b("b1", 64, 92, "A", B[1]) + g("a1", arrow(122, 92, 162, 92, TN, 13)) + b("b2", 218, 92, "B", G[1]) + g("a2", ln("M218 144V196", TN, 13) + p("M196 182L218 212L240 182z", TN)) + b("b3", 218, 262, "C", R[0]) + g("a3", ln("M64 144V262H140", M[1], 9, 'stroke-dasharray="4 16"') + p("M136 244L164 262L136 280z", M[1])) + g("hd", ci(330, 178, 34, "none", `stroke="${G[0]}" stroke-width="9"`) + tick(330, 178, 16, G[0], 10)); },
    play: (s) => (A(s, ".b1", POP, 360, 60), A(s, ".a1", FROM(-24, 0), 300, 400), A(s, ".b2", POP, 360, 600), A(s, ".a2", FROM(0, -24), 300, 900), A(s, ".b3", POP, 360, 1050), A(s, ".a3", SHOW, 380, 1350), A(s, ".hd", POP, 380, 1550), 1950),
  },
  philosophy: {
    svg: () => g("rk", p("M58 372L46 300L78 262L196 256L226 300L220 372z", M[1]) + p("M196 256L226 300L220 372H168L176 300z", M[2])) + g("a", at(132, 398, man({ k: "a", cut: "short", hair: 2, top: C[0], legs: C[1], legs2: C[2], a: [36, 124], c: [30, 60], l: [80, -78], n: [74, -72], lean: 20, head: 12 }), 1.0)) + g("q", tx(306, 156, "?", TN, 150)) + g("st", at(244, 60, glint(13)) + at(372, 72, glint(15)) + at(366, 208, glint(12)) + at(60, 70, glint(12))) + g("mo", at(324, 262, globe(40))),
    play: (s) => (A(s, ".rk", SHOW, 320, 60), A(s, ".a", SHOW, 340, 200), A(s, ".q", [{ transform: "translateY(20px) scale(.7)", opacity: 0 }, { transform: "none", opacity: 1 }], 620, 650), A(s, ".mo", POP, 420, 1050), A(s, ".st", SHOW, 380, 1300), A(s, ".q", [N, T(0, -8), N], 600, 1300, 0, IO), 1950),
  },
};
