/* Stage 10, part 1: what something or somebody is like */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, bag, book, brain, bubble, bulb, bust, car, cat, cloud, drop, dumbbell, eye, flag, gauge, glint, heart, leaf, lock, moon, parliament, plant, portrait, profile, rainFall, rays, star, suitcase, tap, thought, tick, tripod, umbrella, warn } from "../props";

const plusSign = (x: number, y: number, r: number, c = "#FFFAF2") => rc(x - r, y - r * 0.28, r * 2, r * 0.56, c, 4) + rc(x - r * 0.28, y - r, r * 0.56, r * 2, c, 4);

export const PICS: Record<string, Pic> = {
  obvious: {
    svg: () => g("a", at(170, 372, portrait({ hair: 0, cut: "long", mouth: "oh", eyes: "shut", brows: "sad", shirt: B[1] }), 1.18) + ln("M118 212C126 220 142 220 150 212M190 212C198 220 214 220 222 212", "#B98CA0", 6)) + g("z", tx(292, 128, "z", TN, 52)) + g("z", tx(326, 88, "z", TN, 66)) + g("z", tx(366, 50, "z", TN, 52)) + g("ey", at(336, 292, eye(104, B[1]))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".a", [N, RO(4), RO(4), RO(-1), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1400, 350, 0, IO), A(s, ".z", [T(-20, 24, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 500, 230), A(s, ".ey", POP, 420, 1350), 1800),
  },
  similar: {
    svg: () => g("a", at(98, 356, bag(R[0], R[1]), 1.08)) + g("b", at(292, 356, bag(R[0], R[1]), 1.36)) + g("eq", ln("M176 214C184 204 194 204 202 212S220 220 228 210M176 240C184 230 194 230 202 238S220 246 228 236", TN, 11)),
    play: (s) => (A(s, ".a", POP, 420, 60), A(s, ".b", [T(-194, 0, { opacity: 0 }), T(-194, 0, { opacity: 1, offset: 0.2 }), N], 900, 450, 0, IO), A(s, ".eq", POP, 420, 1250), 1700),
  },
  various: {
    svg: () => [150, 268, 372].map((y) => rc(24, y - 12, 352, 12, W[2], 3)).join("") + [[70, 138, R[0], 0], [160, 138, G[1], 1], [250, 138, B[1], 2], [334, 138, W[0], 3], [70, 256, P[0], 2], [160, 256, C[1], 3], [250, 256, G[0], 0], [334, 256, M[1], 1], [70, 360, B[0], 1], [160, 360, R[1], 2], [250, 360, C[2], 3], [334, 360, G[2], 0]].map((q) => { const x = q[0] as number, y = q[1] as number, k = q[3] as number; return g("c", (k === 0 ? rc(x - 26, y - 70, 52, 70, q[2] as string, 5) + rc(x - 29, y - 78, 58, 14, "#00000033", 4) : k === 1 ? p(`M${x - 30} ${y}V${y - 44}L${x - 18} ${y - 72}H${x + 18}L${x + 30} ${y - 44}V${y}z`, q[2] as string) : k === 2 ? rc(x - 32, y - 52, 64, 52, q[2] as string, 4) + rc(x - 32, y - 52, 64, 12, "#00000022", 4) : ci(x, y - 30, 30, q[2] as string) + rc(x - 13, y - 68, 26, 12, W[2], 3)) + rc(x - 17, y - 38, 34, 22, "#FFFAF2", 3) + at(x, y - 26, leaf(), 0.18, 0.18, -30)); }).join(""),
    play: (s) => (A(s, ".c", POP, 340, 60, 115), 1750),
  },
  particular: {
    svg: () => rc(18, 306, 364, 15, W[2], 4) + [[34, 38, 186, M[2]], [76, 32, 160, M[1]], [112, 42, 200, M[2]], [240, 36, 176, M[1]], [280, 42, 196, M[2]], [326, 34, 158, M[1]]].map((q) => g("o", rc(q[0] as number, 306 - (q[2] as number), q[1] as number, q[2] as number, q[3] as string, 3) + rc((q[0] as number) + 6, 326 - (q[2] as number), (q[1] as number) - 12, 7, "#ffffff44", 2))).join("") + g("me", rc(160, 88, 62, 200, R[0], 4) + rc(160, 88, 14, 200, R[1], 4) + rc(180, 116, 32, 9, C[0], 3) + rc(180, 132, 32, 9, C[0], 3) + at(197, 236, star(12, C[0]))) + g("rg", `<ellipse cx="191" cy="188" rx="62" ry="132" fill="none" stroke="${TN}" stroke-width="9"/>`),
    play: (s) => (A(s, ".o", SHOW, 300, 60, 50), A(s, ".me", [T(0, 18, { opacity: 0 }), T(0, 18, { opacity: 1 }), T(0, 18), N], 1000, 300, 0, IO), A(s, ".rg", WIPE("t"), 560, 1150, 0, IO), 1800),
  },
  general: {
    svg: () => g("sh", rc(40, 40, 320, 320, C[0], 8) + tx(200, 88, "PLAN", K, 40)) + `<g fill="none" stroke="${B[1]}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round">` + g("bg", '<path d="M96 320V214H304V320zM76 216L200 118L324 216"/>') + "</g>" + g("dt", `<g fill="none" stroke="${C[2]}" stroke-width="5" stroke-dasharray="6 9"><rect x="126" y="236" width="44" height="40"/><rect x="230" y="236" width="44" height="40"/><path d="M184 320V268H218V320"/></g>` + tx(148, 268, "?", C[2], 30) + tx(252, 268, "?", C[2], 30)),
    play: (s) => (A(s, ".sh", FROM(0, 30), 400, 60), A(s, ".bg", WIPE("l"), 900, 450, 0, IO), A(s, ".dt", SHOW, 420, 1300), A(s, ".dt", [{ opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }], 500, 1500), 2050),
  },
  personal: {
    svg: () => g("bk", at(172, 366, book(P[0], P[1], 224, 300)) + rc(90, 112, 164, 66, C[0], 6) + tx(172, 158, "DIARY", R[1], 43) + at(172, 298, heart(26, R[0]))) + g("st", rc(214, 210, 82, 34, W[1], 5) + rc(276, 210, 20, 34, W[2], 5)) + g("lk", at(300, 288, lock(M[1], M[2]), 1.12)),
    play: (s) => (A(s, ".bk", POP, 420, 60), A(s, ".st", WIPE("r"), 380, 550), A(s, ".lk", DROP(70), 440, 850), A(s, ".lk", [RO(0), RO(-7), RO(6), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 440, 1290), 1800),
  },
  professional: {
    svg: () => g("li", ln("M54 372V130M54 330L24 372M54 330L84 372", M[2], 7) + p("M20 78L84 58L104 150L34 156z", K) + p("M84 58L104 150L120 146L100 54z", "#FFFAF2")) + g("bm", p("M112 62L292 372H372L120 142z", "#F3C9A8", 'opacity=".2"')) + g("a", at(196, 372, man({ k: "a", cut: "short", hair: 1, top: K, legs: M[2], a: [92, 14], c: [80, 26], lean: 9, head: 4 }), 1.02)) + g("cm", at(286, 372, tripod(), 1.06)) + g("fl", at(380, 196, glint(26, "#F3C9A8"))),
    play: (s) => (A(s, ".li", SHOW, 300, 60), A(s, ".cm", FROM(30, 0), 400, 200), A(s, ".a", FROM(-40, 0), 420, 350), A(s, ".bm", SHOW, 340, 850), A(s, ".fl", [SC(0, 0), SC(2.6), SC(0.6), SC(2.2), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 700, 1150), 1950),
  },
  official: {
    svg: () => g("pp", rc(54, 28, 244, 334, C[0], 5) + rc(54, 28, 244, 12, R[0]) + at(176, 82, star(28, B[1])) + rc(98, 126, 156, 11, K, 4) + [156, 178, 200, 222, 244].map((y, i) => rc(80, y, i === 4 ? 110 : 192, 9, C[2], 4)).join("")) + g("sl", ci(236, 300, 46, "none", `stroke="${R[0]}" stroke-width="7"`) + ci(236, 300, 34, "none", `stroke="${R[0]}" stroke-width="3"`) + at(236, 300, star(19, R[0]))) + g("st", at(330, 214, rc(-46, 40, 92, 26, W[2], 5) + rc(-38, 64, 76, 11, K, 3) + p("M-18 42C-10 10 -22 -6 -20 -30H20C22 -6 10 10 18 42z", W[1]) + ci(0, -42, 28, W[0]))),
    play: (s) => (A(s, ".pp", FROM(0, 34), 420, 60), A(s, ".st", [T(0, -60, { opacity: 0 }), T(-94, -60, { opacity: 1, offset: 0.35 }), T(-94, 26, { offset: 0.5 }), T(-94, 26, { offset: 0.62 }), T(-60, -30, { offset: 0.8 }), N], 1400, 450, 0, IO), A(s, ".sl", SHOW, 120, 1180), 1950),
  },
  social: {
    svg: () => g("ln", ln("M200 200L84 96M200 200L318 90M200 200L58 262M200 200L344 262M200 200L200 336M84 96L318 90M58 262L200 336L344 262", M[1], 6)) + [[84, 96, "long", 0, R[0]], [318, 90, "short", 1, B[1]], [58, 262, "short", 2, G[1]], [344, 262, "bun", 3, P[0]], [200, 334, "long", 1, W[0]]].map((q) => g("p", ci(q[0] as number, q[1] as number, 44, B[3]) + clip(`M${(q[0] as number) - 44} ${q[1]}a44 44 0 1 1 88 0a44 44 0 1 1 -88 0z`, at(q[0] as number, (q[1] as number) + 14, bust({ cut: q[2] as "long", hair: q[3] as number, top: q[4] as string }), 0.68)))).join("") + g("me", ci(200, 200, 58, R[0]) + clip("M142 200a58 58 0 1 1 116 0a58 58 0 1 1 -116 0z", at(200, 220, bust({ cut: "short", hair: 0, top: C[0] }), 0.9))),
    play: (s) => (A(s, ".me", POP, 420, 60), A(s, ".p", POP, 380, 400, 130), A(s, ".ln", SHOW, 500, 1000), A(s, ".me", [N, SC(1.08), N], 360, 1400), 1850),
  },
  political: {
    svg: () => g("pl", at(200, 250, parliament(), 0.96)) + g("fg", at(200, 56, flag(R[0], 56), 0.7)) + g("l", at(78, 320, bust({ cut: "short", hair: 1, top: B[2] }), 0.84) + rc(26, 346, 104, 26, W[1], 3)) + g("r", at(322, 320, bust({ cut: "long", hair: 0, top: R[1] }), 0.84) + rc(270, 346, 104, 26, W[1], 3)) + g("bb", at(120, 332, bubble(74, 42, "", P[0]), 1) + at(280, 332, bubble(74, 42, "", B[0]), 1, -1)),
    play: (s) => (A(s, ".pl", RISE, 520, 60), A(s, ".fg", RISE, 320, 550), A(s, ".l", FROM(-40, 0), 400, 700), A(s, ".r", FROM(40, 0), 400, 850), A(s, ".bb", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 700, 1250), 2000),
  },
  physical: {
    svg: () => g("a", at(180, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: SKIN[0][0], top2: SKIN[0][1], bare: true, legs: B[2], legs2: B[3], a: [-92, -84], c: [-92, -84], l: [10, -4], n: [10, -4] }) + p("M-24 -228C-26 -200 -24 -176 -24 -146H24C24 -176 26 -200 24 -228C14 -206 -14 -206 -24 -228z", R[0]), 1.08)) + g("db", at(80, 90, dumbbell(), 0.36) + at(280, 90, dumbbell(), 0.36)) + g("mu", el(116, 124, 24, 15, R[0], 'opacity=".5"') + el(244, 124, 24, 15, R[0], 'opacity=".5"')) + g("ln", ln("M330 150L352 142M334 176H358M20 142L42 150M16 176H40", TN, 9)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".ab", [RO(84), RO(84, { offset: 0.1 }), N, RO(70), N], 1400, 150, 0, IO), A(s, ".ad", [RO(-84), RO(-84, { offset: 0.1 }), N, RO(-70), N], 1400, 150, 0, IO), A(s, ".db", SHOW, 300, 1100), A(s, ".mu", [{ opacity: 0 }, { opacity: 1 }], 380, 1300), A(s, ".ln", POP, 340, 1500), 1900),
  },
  mental: {
    svg: () => g("a", at(150, 372, profile(B[1], B[2]), 1.45)) + g("br", at(129, 150, brain(), 1.02)) + g("ht", at(346, 178, heart(28))) + g("mo", at(346, 84, moon(34))),
    play: (s) => (A(s, ".a", SHOW, 380, 60), A(s, ".br", POP, 480, 500), A(s, ".br", [N, SC(1.07), N, SC(1.07), N], 900, 1000), A(s, ".mo", POP, 380, 900), A(s, ".ht", POP, 380, 1300), 1950),
  },
  emotional: {
    svg: () => at(-48, 0, g("a", at(168, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [84, 30], c: [70, 44], lean: 7, head: 14 }), 1.0)) + g("b", at(236, 372, man({ k: "b", cut: "short", hair: 1, top: B[1], a: [70, 40], c: [84, 24], lean: 7, head: 14 }), 1.04, -1.04)) + g("cs", at(334, 372, suitcase(W[1], W[2]), 0.86)) + g("dp", at(172, 126, drop(9)) + at(232, 124, drop(9)) + at(164, 164, drop(7)) + at(242, 160, drop(7))) + g("ht", at(200, 34, heart(24)))),
    play: (s) => (A(s, ".cs", SHOW, 280, 60), A(s, ".a", FROM(-60, 0), 560, 60), A(s, ".b", FROM(60, 0), 560, 60), bend(s, ".aa", [20, 60, 84], 600, 350), bend(s, ".ba", [20, 60, 70], 600, 350), A(s, ".dp", [T(0, -18, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 12, { opacity: 0.3 }), { transform: "none", opacity: 1 }], 900, 950), A(s, ".ht", POP, 380, 1450), 1950),
  },
  positive: {
    svg: () => g("su", ci(200, 196, 116, "#E89B80")) + g("ry", at(200, 196, rays(134, 30, 14, "#E89B80", 11))) + g("a", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "laugh", eyes: "joy", shirt: G[1] }), 0.98)) + g("pl", ci(326, 308, 48, G[1]) + plusSign(326, 308, 26)),
    play: (s) => (A(s, ".su", FROM(0, 120), 620, 60), A(s, ".ry", POP, 460, 550), A(s, ".a", FROM(0, 40), 440, 450), A(s, ".pl", POP, 440, 1150), A(s, ".ry", [RO(0), RO(12), N], 900, 1000, 0, IO), 1950),
  },
  negative: {
    svg: () => g("a", at(170, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: M[1], legs: M[2], legs2: M[3], a: [-6, 4], c: [-6, 4], head: 0 }), 0.78)) + g("cl", at(170, 62, cloud(230, M[2]))) + rainFall(84, 130, 176, 110, 3, B[0], 5) + g("mn", ci(326, 300, 52, R[0]) + rc(298, 292, 56, 16, "#FFFAF2", 5)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".cl", FROM(-80, 0), 600, 200), A(s, ".rn", [T(6, -30, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 700, 120), A(s, ".ah", [T(0, 0), T(0, 8), N], 700, 900), A(s, ".mn", POP, 440, 1250), 1800),
  },
  major: {
    svg: () => g("wn", at(200, 112, warn(94))) + p("M10 222H390V372H10z", M[3]) + ln("M10 296H390", C[0], 4, 'stroke-dasharray="18 14"') + [[68, 284, R[0], R[1]], [162, 284, B[0], B[1]], [256, 284, C[1], C[2]], [348, 284, G[0], G[1]], [50, 362, W[0], W[1]], [146, 362, M[0], M[1]], [242, 362, R[0], R[1]], [338, 362, B[1], B[2]]].map((q) => g("c", at(q[0] as number, q[1] as number, car(q[2] as string, q[3] as string), 0.4))).join(""),
    play: (s) => (A(s, ".c", (i) => [T(-120 - (i % 4) * 30, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 60, 90), A(s, ".wn", [SC(0, 0, { opacity: 0 }), SC(1.1, 1.1, { opacity: 1 }), N], 520, 1050), A(s, ".wn", [N, SC(1.05), N, SC(1.05), N], 700, 1550), 2250),
  },
  minor: {
    svg: () => rc(40, 330, 320, 14, M[1], 5) + g("tp", at(140, 330, tap(0.001), 1.9)) + g("dp", at(228, 266, drop(13))) + g("pd", el(228, 326, 54, 7, B[0])) + g("wn", at(336, 214, warn(30, P[1]))),
    play: (s) => (A(s, ".tp", SHOW, 300, 60), A(s, ".pd", [SC(0.2, 1, { opacity: 0 }), SC(0.6, 1, { opacity: 1 }), N], 1200, 500), A(s, ".dp", [T(0, -26, { opacity: 0 }), T(0, -22, { opacity: 1, offset: 0.1 }), T(0, 50, { opacity: 1, offset: 0.45 }), T(0, -26, { opacity: 0, offset: 0.5 }), { transform: "none", opacity: 1 }], 1300, 350), A(s, ".wn", POP, 400, 1400), 1850),
  },
  basic: {
    svg: () => [[92, 282, R[0], R[1], "A"], [200, 282, B[1], B[2], "B"], [308, 282, G[1], G[2], "C"], [146, 174, C[1], C[2], "Hi"], [254, 174, W[0], W[1], "Yes"]].map((q) => { const x = q[0] as number, y = q[1] as number; return g("b", rc(x - 50, y - 24, 100, 100, q[2] as string, 9) + `<rect x="${x - 40}" y="${y - 14}" width="80" height="80" rx="6" fill="none" stroke="${q[3]}" stroke-width="6"/>` + tx(x, y + ((q[4] as string).length > 1 ? 40 : 48), q[4] as string, "#FFFAF2", (q[4] as string).length > 2 ? 34 : (q[4] as string).length > 1 ? 44 : 62)); }).join(""),
    play: (s) => (A(s, ".b", DROP(160), 440, 60, 200), 1650),
  },
  complete: {
    svg: () => `<circle cx="200" cy="200" r="140" fill="none" stroke="${M[3]}" stroke-width="30"/>` + g("rr", dr("M200 60A140 140 0 1 1 199.900 60", G[0], 30)) + g("no", tx(200, 200, "100%", G[0], 68)) + g("tk", tick(200, 248, 24, G[0], 14)),
    play: (s) => (A(s, ".rr .dr", DRAW, 1300, 60, 0, IO), A(s, ".no", POP, 420, 1200), A(s, ".tk .dr", DRAW, 360, 1450), 1900),
  },
  independent: {
    svg: () => at(-61, 0, g("wl", ln("M318 0V62", M[2], 6) + p("M264 96C264 52 372 52 372 96z", R[0]) + at(318, 122, bulb(24))) + g("la", ln("M150 372L212 122M262 372L224 122M164 316H254M176 266H246M188 216H240", W[1], 11) + rc(192, 114, 52, 12, W[2], 3)) + g("a", at(214, 316, man({ k: "a", cut: "bun", hair: 0, top: G[1], a: [146, -6], c: [124, 0], l: [12, 0], n: [-8, 0], head: -14 }), 0.92)) + g("gl", at(318, 126, rays(38, 16, 7, "#F3C9A8", 7, 90, 270)))),
    play: (s) => (A(s, ".wl", SHOW, 280, 60), A(s, ".la", FROM(-40, 0), 380, 60), A(s, ".a", [T(-14, 60, { opacity: 0 }), T(-14, 56, { opacity: 1 }), T(-7, 28), T(-7, 28), N], 900, 400, 0, IO), bend(s, ".aa", [60, 60, 146], 800, 700), bend(s, ".ac", [40, 40, 124], 800, 700), A(s, ".on", [{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], 1400, 100), A(s, ".gl", POP, 400, 1500), 1950),
  },
  likely: {
    svg: () => g("cl", at(120, 92, cloud(190, M[2])) + at(210, 110, cloud(160, M[3]))) + rainFall(70, 154, 60, 40, 1, B[0], 2) + g("ga", at(276, 262, gauge(0.86, 104))) + g("um", at(104, 300, umbrella(R[0], R[1]), 0.94)),
    play: (s) => (A(s, ".cl", FROM(-90, 0), 620, 60), A(s, ".rn", SHOW, 300, 700), A(s, ".ga", SHOW, 320, 400), A(s, ".nd", [RO(-145), RO(-145, { offset: 0.2 }), RO(10, { offset: 0.8 }), N], 1100, 600, 0, IO), A(s, ".um", POP, 460, 1300), 1900),
  },
  unlikely: {
    svg: () => g("sil", `<g transform="translate(120 372)">${`<path d="M-26 -262a26 30 0 1 1 52 0a26 30 0 1 1 -52 0zM-48 -112V-200C-48 -218 -30 -224 0 -224S48 -218 48 -200V-112H30V-4H5V-104H-5V-4H-30V-112z" fill="none" stroke="${M[1]}" stroke-width="6" stroke-dasharray="14 9" stroke-linejoin="round"/>`}</g>`) + g("dy", rc(226, 46, 152, 158, C[0], 9) + rc(226, 46, 152, 34, R[0], 9) + [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => rc(238 + c * 34, 92 + r * 36, 27, 27, B[1], 4)).join("")).join("")) + g("pc", tx(302, 328, "5%", TN, 98)),
    play: (s) => (A(s, ".sil", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 0.8 }, { opacity: 0.4 }, { opacity: 1 }], 1500, 60), A(s, ".dy", DROP(40), 420, 400), A(s, ".pc", [SC(1.6, 1.6, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 1100), 1750),
  },
  aware: {
    svg: () => p("M0 330H230V372H0zM330 330H400V372H330z", M[2]) + rc(230, 340, 100, 32, "#0B0D11") + g("a", at(132, 330, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [60, 60], c: [-30, 30], l: [10, 0], n: [-12, 0], lean: -8, head: 12 }), 0.94)) + g("wn", at(334, 170, warn(48)) + rc(330, 210, 8, 120, M[1])) + g("sb", ln("M168 86L196 70M172 106L206 104M156 72L172 48", TN, 10)),
    play: (s) => (A(s, ".wn", SHOW, 280, 60), walk(s, "a", -120, 900, 60, 4), A(s, ".at", [RO(6), RO(6, { offset: 0.5 }), RO(-14, { offset: 0.8 }), N], 1300, 200), A(s, ".sb", POP, 360, 1100), A(s, ".wn", [N, SC(1.08), N], 400, 1250), 1800),
  },
  familiar: {
    svg: () => g("a", at(98, 290, bust({ cut: "short", hair: 1, top: B[1] }), 1.42)) + g("b", at(304, 290, bust({ cut: "long", hair: 3, top: R[0] }), 1.42)) + g("th", at(128, 176, thought("", C[0], 1), 1.02) + at(190, 78, bust({ cut: "long", hair: 3, top: R[0] }), 0.62)) + g("q", tx(330, 104, "?", TN, 84)),
    play: (s) => (A(s, ".a", FROM(-40, 0), 420, 60), A(s, ".b", FROM(40, 0), 420, 250), A(s, ".th", POP, 480, 750), A(s, ".q", POP, 420, 1250), 1700),
  },
  responsible: {
    svg: () => g("pt", `<g transform="rotate(82 66 330)">${at(80, 352, plant(), 0.8)}</g>`) + g("so", p("M112 372C122 348 150 352 170 358C196 350 222 362 230 372z", W[3]) + ci(196, 344, 6, W[2]) + ci(236, 356, 5, W[2])) + g("pw", [[238, 340], [262, 326], [284, 340]].map((q) => g("w", ci(q[0]!, q[1]!, 6, W[3]) + ci(q[0]! - 6, q[1]! - 9, 3, W[3]) + ci(q[0]!, q[1]! - 11, 3, W[3]) + ci(q[0]! + 6, q[1]! - 9, 3, W[3]))).join("")) + g("ct", at(324, 372, cat(M[1], M[2]), 0.92)) + g("ar", arrow(338, 128, 338, 226, TN, 16)) + g("q", tx(338, 104, "?", TN, 78)),
    play: (s) => (A(s, ".pt", [{ transform: "rotate(-82deg)" }, { transform: "rotate(-82deg)", offset: 0.2 }, { transform: "rotate(6deg)", offset: 0.85 }, N].map((k) => ({ ...k, transformOrigin: "0% 100%" })), 620, 60, 0, "ease-in"), A(s, ".so", SHOW, 200, 640), A(s, ".w", POP, 260, 800, 130), A(s, ".ct", FROM(-60, 0), 420, 450), A(s, ".q", POP, 380, 1150), A(s, ".ar", FROM(0, -40), 400, 1350), 1850),
  },
};
