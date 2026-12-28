/* Stage 27, part 1: who holds power */
import { A, at, B, bend, C, ci, clip, dr, DRAW, el, G, g, K, ln, M, man, N, p, POP, R, rc, RISE, RO, S, SC, SKIN, T, TN, W, walk, WIPE, type Pic } from "../kit";
import { bird, book, box, bust, cash, clock, cross, flag, flower, hand, helmet, laptop, lens, note, openBook, pine, plane, profile, star, table, tick, tree } from "../props";
import { blast, capitol, castle, crown, enthroned, fist, gavel, gradCap, grave, ladder, lapel, placard, podium, seated, soldier, tank, throne, tie } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const suit = { top: "#45434F", top2: "#33313C", legs: "#45434F", legs2: "#33313C" } as const;

export const PICS: Record<string, Pic> = {
  accountability: {
    svg: () => at(278, 372, man({ f: true, k: "a", ...suit, hair: 2, a: [-46, 100], c: [-46, 100], chest: tie(R[0]) }), 0.98) + g("bk", at(278, 246, openBook(R[0]), 0.86)) + [[34, "b", R[0], 0], [100, "e", G[1], 1]].map((q) => at(q[0] as number, 372, man({ k: q[1] as string, top: q[2] as string, hair: q[3] as number, cut: q[1] === "e" ? "bun" : "short", a: [q[1] === "e" ? 84 : 20, 6], c: [20, 20] }), 0.76)).join("") + g("le", at(232, 214, lens(44), 1)),
    play: (s) => (A(s, ".bk", [{ transform: "scaleX(.2)" }, { transform: "scaleX(1)" }].map(O("50% 50%")), 460, 60), A(s, ".le", [T(-90, 20, { opacity: 0 }), T(-20, 0, { opacity: 1 }), T(56, 4), T(56, 24), T(-6, 20), N ], 1600, 200), bend(s, ".ea", [20, 84, 78], 700, 60), 1850),
  },
  autonomy: {
    svg: () => g("la", p("M34 214L78 172L142 180L188 152L250 166L306 150L366 192L350 256L372 304L304 348L226 332L160 356L92 328L50 336L28 280z", M[1])) + g("re", p("M188 152L250 166L306 150L366 192L350 256L372 304L304 348L226 332L206 280L222 232L186 200z", G[1]) + p("M306 150L366 192L350 256L372 304L304 348L320 270L298 214z", G[2]) + at(286, 296, capitol(B[2], R[0]), 0.56)),
    play: (s) => (A(s, ".la", [{ opacity: 0 }, { opacity: 1 }], 400, 0), A(s, ".re", [N, N, T(22, -16), T(16, -12), T(18, -13), N], 1500, 300), 1850),
  },
  sovereignty: {
    svg: () => el(200, 322, 188, 50, B[0]) + ln("M38 316H78M320 340H360M140 356H214", S[0], 6) + p("M88 316C96 268 150 250 206 250S306 270 314 316C290 336 112 336 88 316z", G[1]) + p("M88 316C112 336 290 336 314 316C306 340 270 348 200 348S98 340 88 316z", W[2]) + at(130, 292, pine(70)) + at(276, 296, tree(80)) + g("fl", rc(196, 78, 9, 190, W[3], 3) + p("M205 84C240 70 262 100 302 84V158C262 174 240 144 205 158z", R[0]) + at(252, 128, star(17, "#FFFAF2"))) + g("cr", at(200, 84, crown(), 0.62)),
    play: (s) => (A(s, ".fl", [T(0, -200, { opacity: 0 }), T(0, 0, { opacity: 1 }), { transform: "skewY(4deg)" }, { transform: "skewY(-3deg)" }, { transform: "skewY(3deg)" }, N].map(O("0% 100%")), 1800, 60), A(s, ".cr", [T(0, -40, { opacity: 0 }), T(0, 4, { opacity: 1 }), N], 460, 700), 1900),
  },
  coalition: {
    svg: () => [0, 1, 2, 3].map((r) => { const n = 7 + r * 2, R0 = 62 + r * 32; return Array.from({ length: n }, (_, i) => { const t = Math.PI * (1 - (i + 0.5) / n), z = i / n; return [200 + R0 * Math.cos(t), 268 - R0 * Math.sin(t), z < 0.34 ? 0 : z < 0.48 ? 1 : z < 0.62 ? 2 : 3] as const; }); }).flat().reduce((m, q) => { m[q[2]]!.push(ci(q[0], q[1], 13, [B[1], G[1], "#D98055", M[2]][q[2]]!)); return m; }, [[], [], [], []] as string[][]).map((q, i) => g("s" + i, q.join(""))).join("") + dr("M22 268A178 178 0 0 1 266 103", G[0], 10) + at(200, 372, podium(W[1], W[2]), 0.72),
    play: (s) => (A(s, ".s0", [{ opacity: 0 }, { opacity: 1 }], 400, 0), A(s, ".s1", [T(60, -70, { opacity: 0 }), T(60, -70, { opacity: 1 }), N], 700, 400), A(s, ".s2", [T(90, -90, { opacity: 0 }), T(90, -90, { opacity: 1 }), N], 700, 800), A(s, ".dr", DRAW, 500, 1450), 1980),
  },
  dissent: {
    svg: () => at(-10, 4, [[50, "a", 0], [122, "b", 1], [278, "e", 2], [350, "h", 0]].map((q) => g("p" + q[1], at((q[0] as number) + 20, 226, placard(tick(0, 0, 12, G[1], 8), 62, 50, "#FFFAF2"), 1))).join("") + [[50, "a", 0], [122, "b", 1], [278, "e", 2], [350, "h", 0]].map((q) => at(q[0] as number, 372, man({ f: true, k: q[1] as string, top: M[1], top2: M[2], legs: M[3], legs2: "#3D3B46", hair: q[2] as number, a: [-120, -60], c: [-7, 5] }), 0.7)).join("") + g("me", at(238, 232, placard(cross(0, 0, 18, "#FFFAF2", 9), 92, 70, R[0]), 1) + at(200, 372, man({ f: true, k: "i", top: R[0], top2: R[1], hair: 0, a: [-130, -46], c: [-34, 96] }), 0.92)), 0.99),
    play: (s) => (["pa", "pb", "pe", "ph"].forEach((k, i) => A(s, "." + k, [T(0, 60, { opacity: 0 }), T(0, -5, { opacity: 1 }), N], 420, 60 + i * 70)), A(s, ".me", [T(0, 60, { opacity: 0 }), T(0, -12, { opacity: 1 }), N], 520, 750), 1500),
  },
  diplomacy: {
    svg: () => at(200, 372, table(150, 92, W[1], W[2]), 1) + g("l", at(68, 372, man({ k: "a", ...suit, hair: 2, a: [78, 8], c: [20, 30], lean: 8, chest: lapel(B[1]) }), 0.92)) + g("r", at(332, 372, man({ k: "b", ...suit, hair: 1, a: [78, 8], c: [20, 30], lean: 8, chest: lapel(R[0]) }), 0.92, -0.92)) + at(166, 280, flag(B[1], 70), 0.8, -0.8) + at(234, 280, flag(R[0], 70), 0.8) + g("tk", at(200, 112, tank(), 0.56) + cross(200, 78, 48, TN, 12)),
    play: (s) => (bend(s, ".aa", [16, 16, 86], 700, 200), bend(s, ".ba", [16, 16, 86], 700, 200), A(s, ".l", [N, N, T(0, 3), T(0, -3), T(0, 3), N], 900, 700), A(s, ".r", [N, N, T(0, 3), T(0, -3), T(0, 3), N], 900, 700), A(s, ".tk", [{ opacity: 0 }, { opacity: 1 }], 400, 1200), 1700),
  },
  ideology: {
    svg: () => g("l", at(100, 330, profile(SKIN[0]![0], SKIN[0]![1]), 0.98)) + g("r", at(300, 330, profile(SKIN[2]![0], SKIN[2]![1]), 0.98, -0.98)) + [0, 1].map((i) => g("e" + i, at(i ? 312 : 88, 204, ci(0, 0, 40, R[0]) + star(26, "#FFFAF2") + star(10, R[0])))),
    play: (s) => (A(s, ".l", [T(-30, 0), N], 600, 60), A(s, ".r", [T(30, 0), N], 600, 60), A(s, ".e0", POP, 460, 500), A(s, ".e1", POP, 460, 900), 1500),
  },
  bureaucratic: {
    svg: () => [[104, 140], [304, 140], [104, 306], [304, 306]].map((q, i) => at(q[0]!, q[1]! + 6, bust({ top: [B[1], G[1], R[0], M[2]][i]!, hair: i % 3, cut: i % 2 ? "bun" : "short" }), 0.7) + at(q[0]!, q[1]! + 66, table(150, 44, W[1], W[2]), 1) + rc(q[0]! + 44, q[1]! + 14, 24, 9, W[3], 2) + rc(q[0]! + 52, q[1]!, 8, 16, W[3], 3)).join("") + g("pa", at(254, 316, rc(-20, -44, 40, 52, "#FFFDF8", 3) + ln("M-12 -36H12", M[0], 4) + [[-9, -22], [9, -22], [-9, -6], [9, -6]].map((q, i) => g("k" + i, ci(q[0]!, q[1]!, 6.5, R[0]))).join(""))) + at(204, 62, clock(36, 4, 45, "#FFFAF2")),
    play: (s) => (A(s, ".pa", [T(-200, -166), T(-200, -166, { offset: 0.12 }), T(0, -166, { offset: 0.3 }), T(0, -166, { offset: 0.42 }), T(-200, 0, { offset: 0.6 }), T(-200, 0, { offset: 0.72 }), T(0, 0)], 1900, 40), [0, 1, 2, 3].forEach((i) => A(s, ".k" + i, POP, 240, [60, 620, 1200, 1700][i]!)), A(s, ".hh", [RO(-60), RO(4 * 30 + 22.5)], 1900, 40, 0, "linear"), 1960),
  },
  faction: {
    svg: () => g("gr", [[44, 2, "a"], [110, 0, "b"], [176, 1, "e"]].map((q) => at(q[0] as number, 372, man({ f: true, k: q[2] as string, top: B[1], top2: B[2], hair: q[1] as number }), 0.7)).join("") + rc(50, 100, 120, 48, B[1], 4) + at(110, 124, star(17, "#FFFAF2"))) + g("sp", [[284, 0, "h"], [350, 2, "i"]].map((q) => at(q[0] as number, 372, man({ f: true, k: q[2] as string, top: R[0], top2: R[1], hair: q[1] as number, cut: q[2] === "i" ? "bun" : "short" }), 0.7)).join("") + rc(262, 100, 110, 48, R[0], 4) + at(317, 124, star(17, "#FFFAF2"))) + g("cu", ln("M230 92V372", TN, 7, 'stroke-dasharray="2 17"')),
    play: (s) => (A(s, ".sp", [T(-42, 0), T(-42, 0, { offset: 0.3 }), T(6, 0), N], 1300, 60), A(s, ".gr", [T(24, 0), T(24, 0, { offset: 0.3 }), N], 1300, 60), A(s, ".cu", WIPE("t"), 500, 500), 1450),
  },
  succession: {
    svg: () => at(200, 372, throne(), 1.12) + g("ol", at(64, 372, man({ k: "a", top: "#6F465D", dress: "#6F465D", hair: 2, cut: "short", head: 14, a: [60, 20], c: [40, 40] }), 0.9)) + g("ne", at(338, 372, man({ k: "b", top: B[1], top2: B[2], legs: B[2], legs2: B[3], hair: 0, a: [24, 40], c: [10, 20] }), 0.84, -0.84)) + g("cw", at(336, 112, crown(), 0.42)) + g("ar", `<path d="M76 66C130 10 260 10 318 60" fill="none" stroke="${TN}" stroke-width="9" stroke-linecap="round"/>` + ln("M292 58L320 63L322 34", TN, 9)),
    play: (s) => (A(s, ".cw", [T(-270, -20), T(-270, -20, { offset: 0.25 }), T(-134, -90, { offset: 0.6 }), T(0, -6, { offset: 0.9 }), N], 1500, 60), A(s, ".ar", WIPE("l"), 900, 450), A(s, ".ol", [N, N, { transform: "none", opacity: 0.55 }], 900, 900), 1850),
  },
  oversee: {
    svg: () => p("M20 300C20 250 90 226 200 226S380 250 380 300V340C380 366 290 372 200 372S20 366 20 340z", M[1]) + el(200, 292, 180, 58, M[0]) + el(200, 298, 128, 36, G[1]) + ln("M200 262V334", "#FFFAF2", 4) + [40, 84, 316, 360].map((x) => rc(x - 5, 300, 10, 52, M[2])).join("") + g("sc", ln("M306 236V72M306 80H384M306 96L346 80M374 80V128", R[0], 8) + rc(362, 128, 24, 18, W[1], 2)) + g("pl", rc(96, 204, 88, 12, W[1], 3) + ln("M108 214V286M172 214V286M108 284L172 216", W[2], 6)) + g("me", at(134, 204, man({ k: "a", top: R[0], top2: R[1], cut: "bun", hair: 0, a: [84, 6], c: [40, 80], head: 6 }), 0.56) + at(135, 44, helmet("#FFFAF2"), 0.37) + at(184, 88, `<g transform="rotate(-24)">${rc(-10, -14, 40, 28, B[0], 2)}${ln("M-2 -6H20M-2 4H14", "#FFFAF2", 3)}</g>`)),
    play: (s) => (A(s, ".me", [T(-44, 0, { opacity: 0 }), { opacity: 1 }], 500, 60), bend(s, ".aa", [10, 10, 92, 76, 90], 1500, 200), A(s, ".sc", [T(0, 0), T(0, -8), N], 900, 300), 1750),
  },
  upheaval: {
    svg: () => g("l", p("M10 372L26 300L150 286L186 330L170 372z", W[2]) + p("M26 300L150 286L186 330L164 322L128 306L30 318z", G[1])) + g("r", p("M196 372L214 316L258 262L384 248L392 372z", W[2]) + p("M214 316L258 262L384 248L385 266L270 282L226 326z", G[1])) + g("cp", at(206, 268, `<g transform="rotate(-16)">${capitol(B[2], R[0])}</g>`, 0.86)),
    play: (s) => (A(s, ".cp", [{ transform: "rotate(16deg) translateY(6px)" }, { transform: "rotate(16deg) translateY(6px)" }, RO(-8), RO(6), RO(-3), N].map(O("50% 100%")), 1600, 100), A(s, ".l", [T(16, 16), T(16, 16), T(-4, 0), T(2, 3), N], 1400, 150), A(s, ".r", [T(-14, 34), T(-14, 34), T(4, -6), T(-2, 2), N], 1400, 150), 1780),
  },
  turmoil: {
    svg: () => g("ch", dr("M20 210L60 110L92 250L132 70L168 280L204 100L240 300L276 90L312 270L346 130L382 226", R[0], 13)) + g("bi", [[70, 330, 20], [196, 350, -14], [322, 340, 30], [130, 40, -24], [300, 42, 16]].map((q) => at(q[0]!, q[1]!, `<g transform="rotate(${q[2]!})">${note(84)}</g>`)).join("")),
    play: (s) => (A(s, ".dr", DRAW, 1300, 60, 0, "linear"), A(s, ".bi", [T(0, 0, { opacity: 0 }), { transform: "rotate(-14deg)", opacity: 1 }, { transform: "rotate(12deg)" }, { transform: "rotate(-8deg)" }, { transform: "none", opacity: 1 }].map(O("50% 50%")), 1700, 100), A(s, ".ch", [N, T(0, 10), T(0, -10), T(0, 6), N], 700, 1200), 1900),
  },
  predecessor: {
    svg: () => at(22, 7, at(258, 372, table(180, 108, W[1], W[2]), 1) + at(330, 264, laptop("", B[0]), 0.44, -0.44) + g("nw", at(208, 372, seated({ k: "a", top: R[0], top2: R[1], cut: "bun", hair: 0, a: [70, 20], c: [62, 26] }, B[2], B[3]), 0.98)) + g("ol", at(70, 372, man({ k: "b", top: M[2], top2: M[3], legs: M[3], legs2: "#3D3B46", hair: 2, head: 10, a: [40, 62], c: [36, 66] }), 0.92, -0.92) + at(30, 246, box(W[0], W[1], 56, 44))), 0.97),
    play: (s) => (A(s, ".ol", [T(140, 0), T(140, 0), N], 1300, 60, 0, "ease-in-out"), walk(s, "b", 0, 900, 400, 3), A(s, ".nw", [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], 1500, 100), 1700),
  },
  domination: {
    svg: () => clip("M0 0H400V400H0z", g("ha", at(200, 92, `<g transform="rotate(90)">${hand(K)}</g>`, 1.5, 1.5) + ln("M178 128L56 222M190 138L128 222M200 140V228M212 138L262 222M222 124L334 222", M[1], 4))) + [[90, "a", G[1], G[2], 0], [200, "b", B[1], B[2], 1], [300, "e", W[1], W[2], 2]].map((q) => at(q[0] as number, 372, man({ f: true, k: q[1] as string, top: q[2] as string, top2: q[3] as string, hair: q[4] as number, a: [-120, -40], c: [-120, -40], head: 0 }), 0.56)).join(""),
    play: (s) => (A(s, ".ha", [T(0, -12), T(10, 0), T(-10, -6), T(8, 0), N], 1800, 60), ["a", "b", "e"].forEach((k, i) => { bend(s, `.${k}a`, [100, 130, 104, 130], 1800, 60 + i * 30); bend(s, `.${k}c`, [-130, -100, -130, -104], 1800, 60 + i * 30); }), 1950),
  },
  legacy: {
    svg: () => g("pt", at(80, 200, rc(-58, -86, 116, 150, W[2], 5) + rc(-47, -75, 94, 128, C[1]) + clip("M-47 -75H47V53H-47z", at(0, 4, bust({ top: "#45434F", hair: 2 }), 0.86)))) + g("tr", rc(262, 214, 22, 158, W[3], 5) + ln("M273 262L230 214M273 246L318 200", W[3], 12) + p("M170 170C150 120 196 82 230 92C246 50 316 50 326 96C372 92 392 150 360 184C344 218 206 220 170 170z", G[1]) + p("M326 96C372 92 392 150 360 184C344 218 290 216 262 204C330 190 344 140 326 96z", G[2])) + g("do", at(270, 66, bird("#FFFDF8", C[1]), 0.62)) + g("ki", at(206, 372, man({ f: true, k: "a", child: true, top: R[0], top2: R[1], hair: 0, a: [-46, -20], c: [-46, -20] }), 0.44) + at(336, 372, man({ f: true, k: "b", child: true, top: B[1], top2: B[2], hair: 1, cut: "bun", a: [-46, -20], c: [-46, -20] }), 0.44)),
    play: (s) => (A(s, ".pt", [{ opacity: 0 }, { opacity: 1 }], 350, 0), A(s, ".tr", [SC(0.05), SC(0.6), SC(1.03), N].map(O("50% 100%")), 1000, 250), A(s, ".do", [T(-90, -40, { opacity: 0 }), T(0, 4, { opacity: 1 }), N], 600, 1000), A(s, ".ki", [T(0, 0, { opacity: 0 }), T(0, -12, { opacity: 1 }), N], 500, 1200), 1800),
  },
  authoritative: {
    svg: () => g("bg", at(200, 288, book(R[0], R[1], 176, 214)) + ci(200, 176, 40, W[0]) + ci(200, 176, 31, "#FFFAF2") + star(22, R[0]).replace("<path", '<path transform="translate(200 176)"') + p("M182 208L174 248L190 238L198 250L200 214zM218 208L226 248L210 238L202 250L200 214z", W[0])) + at(200, 372, rc(-120, -84, 240, 16, W[1], 4) + rc(-100, -68, 200, 68, W[2], 3)) + [[34, 372, B[1]], [366, 372, G[1]]].map((q, i) => g("s" + i, at(q[0] as number, 372, book(q[2] as string, q[2] as string, 44, 66)))).join("") + g("ar", ln("M34 278V230Q34 206 58 206H92M72 186L94 206L72 226M366 278V230Q366 206 342 206H308M328 186L306 206L328 226", TN, 9)),
    play: (s) => (A(s, ".bg", [T(0, -160, { opacity: 0 }), T(0, 5, { opacity: 1 }), N], 560, 60), A(s, ".s0", RISE, 400, 600), A(s, ".s1", RISE, 400, 700), A(s, ".ar", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 800, 1000), 1850),
  },
  conquest: {
    svg: () => at(214, 372, castle(), 1.36) + g("f0", at(214, 254, flag(B[1], 100), 0.9)) + g("f1", at(214, 254, flag(R[0], 128), 1)) + at(112, 372, `<g transform="rotate(14)">${ladder(190, W[2])}</g>`, 1) + g("so", at(46, 372, soldier({ k: "a", a: [110, 10], c: [70, 20], l: [16, 0], n: [-16, 0] }), 0.56) + at(120, 300, soldier({ k: "b", a: [130, 20], c: [110, 20], l: [50, -50], n: [6, 0], lean: 12 }), 0.5)) + g("blz", at(300, 318, blast(44))),
    play: (s) => (A(s, ".so", [T(-46, 30), T(4, -4), N], 900, 60), A(s, ".f0", [N, T(0, 0), T(0, 70, { opacity: 0 })], 700, 500), A(s, ".f1", [T(0, 90, { opacity: 0 }), T(0, 90, { opacity: 0 }), T(0, -6, { opacity: 1 }), N], 1100, 700), A(s, ".blz", [SC(0), SC(1.2), SC(0.85), SC(1.05), N].map(O("50% 50%")), 800, 300), 1880),
  },
  defy: {
    svg: () => at(12, -16, at(306, 372, throne(), 1) + at(306, 372, enthroned({ k: "e", top: "#6F465D", top2: "#573548", legs: "#573548", hair: 2, a: [-30, 60], c: [-86, -8] }), 0.94) + g("cw", at(306, 372 - 250, crown(), 0.42)) + [[48, "a"], [200, "b"]].map((q) => at(q[0] as number, 372 + 46, man({ k: q[1] as string, top: M[1], top2: M[2], legs: M[3], legs2: "#3D3B46", hair: 2, lean: 46, head: 26, l: [96, -96], n: [10, -100], a: [30, 30], c: [40, 30] }), 0.56)).join("") + g("me", at(124, 372, man({ k: "h", top: R[0], top2: R[1], hair: 0, a: [30, 128], c: [40, 118], head: -8 }), 0.92))),
    play: (s) => (A(s, ".ah", [RO(24), RO(24), RO(-10), N], 1000, 60), bend(s, ".ha", [-10, -10, 40], 800, 200), bend(s, ".hb", [10, 10, 138], 800, 200), bend(s, ".ec", [-10, -10, -70, -100], 1100, 500), A(s, ".cw", [N, N, T(-3, -3), T(3, 0), N], 700, 1000), 1750),
  },
  overthrow: {
    svg: () => at(27, 19, g("th", at(168, 372, `<g transform="rotate(-24)">${throne()}${enthroned({ k: "e", top: "#6F465D", top2: "#573548", legs: "#573548", hair: 2, a: [-120, -20], c: [-120, -20] })}</g>`, 0.96)) + g("cw", at(56, 150, `<g transform="rotate(-52)">${crown()}</g>`, 0.44)) + g("ge", at(290, 372, soldier({ k: "a", lean: 26, a: [80, 6], c: [92, 4], l: [44, -20], n: [-24, -4] }), 0.84, -0.84) + at(340, 372, soldier({ k: "b", lean: 26, a: [80, 6], c: [92, 4], l: [44, -20], n: [-24, -4] }), 0.84, -0.84)), 0.91),
    play: (s) => (A(s, ".th", [{ transform: "rotate(24deg) translateX(20px)" }, { transform: "rotate(24deg) translateX(20px)" }, RO(-5), N].map(O("50% 100%")), 1000, 300, 0, "ease-in"), A(s, ".cw", [T(130, -20, { opacity: 0 }), T(130, -20, { opacity: 0, offset: 0.55 }), T(100, -50, { opacity: 1, offset: 0.6 }), N], 1500, 100), A(s, ".ge", [T(60, 0), T(4, 0), N], 1000, 60), walk(s, "a", 0, 800, 60, 2), walk(s, "b", 0, 800, 60, 2), 1750),
  },
  tyranny: {
    svg: () => rc(60, 240, 280, 20, W[2], 3) + g("ty", at(200, 240, throne(), 0.86) + at(200, 240, enthroned({ k: "e", top: "#45434F", top2: "#33313C", legs: "#33313C", hair: 1, a: [-34, 96], c: [-120, -60] }), 0.8) + at(200, 50, crown(), 0.34)) + g("cr", [[52, "a", 1], [126, "b", 1], [274, "h", -1], [348, "i", -1]].map((q) => at(q[0] as number, 372, man({ k: q[1] as string, top: M[1], top2: M[2], legs: M[3], legs2: "#3D3B46", hair: 0, lean: 30, head: 14, a: [150, 20], c: [140, 20], l: [30, -50], n: [-8, -30] }), 0.52, 0.52 * (q[2] as number))).join("")),
    play: (s) => (A(s, ".ty", [T(0, -10), T(0, 3), T(0, -3), T(0, 3), N], 1500, 60), A(s, ".cr", [SC(1, 1.05), SC(1, 0.95), SC(1, 1.02), SC(1, 0.95), N].map(O("50% 100%")), 1500, 60), bend(s, ".ec", [-10, -110, -90, -120], 1500, 200), 1800),
  },
  privileged: {
    svg: () => at(296, 372, rc(-82, -196, 164, 196, C[0]) + p("M-96 -192L0 -256L96 -192z", C[1]) + rc(-92, -196, 184, 14, C[2], 2) + [-66, -40, 26, 52].map((x) => rc(x, -182, 14, 166, C[1])).join("") + rc(-18, -112, 38, 98, W[3]) + rc(-90, -16, 180, 16, C[2]) + at(0, -214, gradCap(), 0.4)) + [[30, "b", 0], [74, "e", 2], [118, "h", 1]].map((q) => at(q[0] as number, 372, man({ k: q[1] as string, top: M[1], top2: M[2], legs: M[3], legs2: "#3D3B46", hair: q[2] as number, cut: q[1] === "e" ? "bun" : "short", a: [30, 20], c: [10, 20] }), 0.5)).join("") + [10, 148].map((x) => rc(x - 4, 292, 8, 80, W[1], 3) + ci(x, 288, 8, W[0])).join("") + `<path d="M10 300Q79 340 148 300" fill="none" stroke="${R[0]}" stroke-width="9"/>` + g("me", at(224, 372, man({ k: "a", ...suit, hair: 1, a: [60, 30], c: [20, 20], chest: lapel(R[0]) }), 0.66) + at(262, 270, cash(3, 40))),
    play: (s) => (A(s, ".me", [T(-66, 0), N], 1100, 60, 0, "linear"), walk(s, "a", 0, 1100, 60, 3), ["bh", "eh", "hh"].forEach((k, i) => A(s, "." + k, [RO(0), RO(-10), RO(0), N], 900, 500 + i * 80)), 1700),
  },
  contested: {
    svg: () => g("la", p("M112 128L160 102L204 118L252 98L296 134L288 198L302 250L252 290L198 272L150 294L108 250L120 188z", M[0]) + p("M204 118L252 98L296 134L288 198L302 250L252 290L198 272L212 224L190 174z", M[1]) + ln("M204 118L190 174L212 224L198 272", TN, 9, 'stroke-dasharray="3 16"') + at(144, 238, flag(B[1], 92), 0.8) + at(238, 238, flag(R[0], 92), 0.8)) + g("l", at(44, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, lean: -10, a: [98, 6], c: [88, 10], l: [22, -4], n: [-10, 0] }), 0.88)) + g("r", at(362, 372, man({ k: "b", top: R[0], top2: R[1], hair: 1, lean: -10, a: [98, 6], c: [88, 10], l: [22, -4], n: [-10, 0] }), 0.88, -0.88)),
    play: (s) => (["la", "l", "r"].forEach((k) => A(s, "." + k, [N, T(-14, 0), T(12, 0), T(-12, 0), T(9, 0), N], 1700, 60)), 1850),
  },
  demise: {
    svg: () => at(200, 372, grave(), 2.0) + g("pl", at(194, 178, plane(M[0]), 0.44)) + g("fw", at(120, 372, `<g transform="rotate(-24)">${flower(76, R[0])}</g>`, 1) + at(286, 372, `<g transform="rotate(26)">${flower(66, "#FFFAF2")}</g>`, 1)),
    play: (s) => (A(s, ".pl", [{ transform: "translate(-120px,-120px) rotate(-10deg) scale(1.4)", opacity: 0 }, { transform: "translate(-70px,-120px) rotate(4deg) scale(1.4)", opacity: 1 }, { transform: "translate(0px,-60px) rotate(40deg) scale(1.2)" }, N].map(O("50% 50%")), 1200, 60), A(s, ".fw", RISE, 460, 1200), 1750),
  },
  outrage: {
    svg: () => g("ga", at(200, 116, gavel(), 0.96)) + g("li", ln("M66 96L44 84M72 60L56 40M334 96L356 84M328 60L344 40", TN, 10)) + [[50, 330, R[0], R[1], 0], [126, 300, B[1], B[2], 2], [202, 336, G[1], G[2], 0], [278, 300, W[1], W[2], 1], [352, 330, M[2], M[3], 2]].map((q, i) => g("p" + i, at(q[0] as number, q[1] as number, fist(q[2] as string, q[3] as string, q[4] as number) + rc(-30, 24, 60, (366 - (q[1] as number)) / 0.92 - 24, q[2] as string) + rc(4, 24, 26, (366 - (q[1] as number)) / 0.92 - 24, q[3] as string), 0.92))).join(""),
    play: (s) => (A(s, ".gv", [RO(40), RO(40), RO(-4), N], 500, 60), [0, 1, 2, 3, 4].forEach((i) => A(s, ".p" + i, [T(0, 60, { opacity: 0 }), T(0, -12, { opacity: 1 }), T(0, 8), T(0, -10), T(0, 6), N], 1100, 480 + i * 60)), A(s, ".li", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 700), 1850),
  },
};
