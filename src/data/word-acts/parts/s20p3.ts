/* Stage 20, part 3: the mind */
import { A, at, B, bend, C, ci, clip, DRAW, DROP, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RO, S, SC, SHOW, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { ball, bed, book, bust, cat, clock, cloud, coin, cross, dog, drop, envelope, face, hand, heart, leaf, lens, openBook, page, phone, profile, star, sun, table, thought, tick, trophy } from "../props";
import { castle, chess, crown, dolphin, lotus, oldMap, scales, tie, tune, wheelchair } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });

export const PICS: Record<string, Pic> = {
  conscious: {
    svg: () => { const f = (e: "open" | "shut") => face({ eyes: e, mouth: "calm", hair: 1 }); const band = p("M96 126C140 104 260 104 304 126L300 160C256 140 144 140 100 160z", "#FFFAF2") + p("M176 112H224V152H176z", "#FFFAF2") + rc(191, 119, 18, 30, R[0], 3) + rc(185, 125, 30, 18, R[0], 3); return rc(46, 60, 308, 240, C[0], 46) + p("M354 120V254C354 280 334 300 308 300H280C310 260 316 160 300 66C330 64 354 84 354 120z", C[1]) + at(200, 190, f("open"), 0.94) + g("sl", at(200, 190, f("shut"), 0.94)) + band + g("hb", ln("M60 344H146L160 318L178 366L194 330L204 344H340", G[1], 9)); },
    play: (s) => (A(s, ".hb", WIPE("l"), 1100, 60, 0, "linear"), A(s, ".sl", [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0, offset: 0.74 }, { opacity: 0, offset: 0.84 }, { opacity: 1, offset: 0.87 }, { opacity: 0, offset: 0.92 }, { opacity: 0 }], 1700, 60), 1800),
  },
  conscience: {
    svg: () => at(200, 372, profile(B[1], B[2]), 1.6) + g("sc", at(188, 222, scales(heart(24), heart(24), "#FFFAF2", "#FFFAF2"), 0.86)),
    play: (s) => (A(s, ".sc", SHOW, 300, 60), A(s, ".bm", [RO(14), RO(-10), RO(7), RO(-4), RO(2), N ].map(O("50% 0%")), 1700, 150, 0, IO), 1950),
  },
  ponder: {
    svg: () => at(31, 33, p("M20 372C60 330 160 350 210 318C250 294 300 300 330 268H352C334 318 280 316 240 340C200 366 180 372 180 372z", C[2]) + g("th", at(186, 138, thought(ln("M0 26V4L-26 -22M0 4L26 -22", W[2], 9) + p("M-36 -16L-32 -34L-16 -26zM36 -16L32 -34L16 -26z", W[2]), C[0]), 1.02)) + at(136, 356, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [38, 116], c: [-20, 40], l: [16, 0], n: [-16, 8], head: 14 }), 0.88), 0.91),
    play: (s) => (walk(s, "a", -90, 1600, 60, 5), bend(s, ".aa", [38, 38], 1600, 60), bend(s, ".ab", [116, 116], 1600, 60), A(s, ".th", POP, 480, 900), 1900),
  },
  meditate: {
    svg: () => rc(70, 356, 260, 16, P[1], 7) + g("me", at(200, 356, lotus(), 1.24)) + g("w1", ln("M76 120C60 150 60 186 76 214M324 120C340 150 340 186 324 214", TN, 7)) + g("w2", ln("M46 100C24 142 24 194 46 236M354 100C376 142 376 194 354 236", TN, 7)),
    play: (s) => (A(s, ".me", [T(0, 0), T(0, -10), T(0, 0), T(0, -10), N], 1950, 60, 0, IO), A(s, ".w1", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], 1700, 250), A(s, ".w2", [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 1700, 250), 2050),
  },
  obsession: {
    svg: () => [[56, 60], [128, 60], [272, 60], [344, 60], [56, 140], [344, 140]].map((q, i) => g("fr", rc(q[0]! - 30, q[1]! - 34, 60, 68, i % 2 ? B[2] : W[2], 3) + rc(q[0]! - 24, q[1]! - 28, 48, 56, "#FFFAF2") + at(q[0]!, q[1]!, ball(18)))).join("") + g("tr", at(200, 100, trophy(), 0.5)) + at(200, 372, man({ f: true, k: "a", top: R[0], hair: 1, legs: "#FFFAF2", legs2: C[1], a: [-30, 90], c: [-30, 90], chest: tx(0, -62, "10", "#FFFAF2", 34) }), 0.84) + g("bg", at(200, 252, ball(34))) + [[60, 346, 25], [112, 356, 16], [292, 356, 16], [342, 346, 25], [70, 298, 18], [334, 298, 18]].map((q) => g("bl", at(q[0]!, q[1]!, ball(q[2]!)))).join(""),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".bg", POP, 340, 200), A(s, ".fr", POP, 260, 400, 110), A(s, ".tr", POP, 300, 900), A(s, ".bl", DROP(160), 460, 800, 110), 2000),
  },
  tempt: {
    svg: () => { const bar = rc(-50, -34, 100, 68, W[3], 6) + [0, 1, 2].map((x) => [0, 1].map((y) => rc(-44 + x * 31, -28 + y * 30, 26, 25, W[2], 3)).join("")).join("") + p("M-54 6L-40 14L-26 4L-12 14L2 4L16 14L30 4L54 12V40H-54z", R[0]); return g("br", at(184, 176, `<g transform="rotate(-10)">${bar}</g>`, 1.1) + at(122, 212, hand(P[1]), 0.8)) + at(330, 358, man({ k: "a", top: B[1], top2: B[2], hair: 1, a: [86, 40], c: [-10, 14], lean: -10, head: 8 }), 0.96, -0.96) + g("sc", at(324, 372, rc(-66, -14, 132, 14, M[2], 4))); },
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".br", [T(-150, 0), T(0, 0), T(-22, 0), T(6, 0), T(-14, 0), N], 1700, 60, 0, IO), A(s, ".a", [RO(0), RO(0), RO(5), RO(-3), RO(4), N], 1500, 300, 0, IO), bend(s, ".aa", [6, 6, 86], 700, 400), 1950),
  },
  temptation: {
    svg: () => at(18, 11, g("ev", at(238, 298, envelope(220), 1)) + g("gl", ln("M238 112V84M168 126L152 102M308 126L324 102M118 166L94 150M358 166L382 150", TN, 9)) + g("h", at(120, 256, hand(B[1]), 0.86)), 0.97),
    play: (s) => (A(s, ".ev", SHOW, 200, 60), A(s, ".gl", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 1700, 250), A(s, ".h", [T(-150, 0), T(-20, 0), T(-70, 0), T(-10, 0), T(-60, 0), N], 1850, 60, 0, IO), 2000),
  },
  fantasy: {
    svg: () => g("cs", at(262, 158, castle(), 0.82) + at(262, 176, cloud(230, "#FFFAF2")) + at(262, 176, cloud(230, "#FFFAF2"))) + g("pf", ci(150, 250, 8, C[0]) + ci(170, 224, 12, C[0])) + at(84, 372, man({ k: "a", top: C[2], top2: W[1], hair: 1, a: [10, 110], c: [4, 90], head: -18 }), 0.92) + g("cr", at(96, 94, `<g transform="rotate(-14)">${crown("#FFFAF2", C[1])}</g>`, 0.46)),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".pf", SHOW, 300, 300), A(s, ".cs", [{ transform: "translate(-90px,80px) scale(.2)", opacity: 0 }, { transform: "scale(1.04)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 800, 450), A(s, ".cs", [T(0, 0), T(0, -9), N], 800, 1250, 0, IO), A(s, ".cr", [T(0, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1200), 2060),
  },
  fascinate: {
    svg: () => at(220, 372, table(320, 104, W[1], W[2])) + g("mp", at(236, 196, oldMap(), 1.18)) + at(66, 372, man({ k: "a", top: R[0], top2: R[1], hair: 1, a: [58, 40], c: [50, 50], lean: 16, head: 14 }), 0.94) + g("ls", at(200, 190, lens(34), 1)) + g("ck", at(340, 66, clock(38, 11, 0))),
    play: (s) => (A(s, ".mp", [SC(0.1, 1, { opacity: 0 }), { transform: "none", opacity: 1 }].map(O("50% 50%")), 520, 60), A(s, ".ck", SHOW, 260, 500), A(s, ".mh", [RO(-1080), N], 1500, 450, 0, "linear"), A(s, ".hh", [RO(-90), N], 1500, 450, 0, "linear"), A(s, ".ls", [T(-40, -10), T(60, 20), T(90, -10), T(20, 10), N], 1700, 300, 0, IO), 2050),
  },
  curiosity: {
    svg: () => at(-2, 11, g("ct", at(118, 372, cat(), 1.2)) + g("bx", at(290, 372, p("M-78 -108L-40 -128H92L62 -108z", W[3]) + rc(-78, -108, 140, 108, W[1]) + p("M62 -108L92 -128V-22L62 0z", W[2]) + p("M-78 -108L-112 -86L-104 -78L-66 -100z", W[0]) + p("M62 -108L92 -128L118 -108L90 -88z", W[0]) + rc(-22, -108, 26, 34, C[1]))) + g("ln", ln("M250 218L240 190M290 208V178M330 218L342 190", TN, 8)), 0.97),
    play: (s) => (A(s, ".bx", SHOW, 200, 60), A(s, ".bx", [T(0, 0), T(3, 0), T(-3, 0), T(3, 0), N], 500, 200), A(s, ".ct", [T(-110, 0), T(-40, 0), T(-60, 0), T(0, 0)], 1300, 200, 0, IO), A(s, ".ln", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 800, 1150), 2000),
  },
  inspiration: {
    svg: () => { const sea = (w: number, h: number) => rc(0, 0, w, h, S[0]) + ci(w * 0.7, h * 0.32, h * 0.13, "#E38C74") + p(`M0 ${h * 0.5}C${w * 0.12} ${h * 0.42} ${w * 0.25} ${h * 0.42} ${w * 0.36} ${h * 0.5}S${w * 0.62} ${h * 0.58} ${w * 0.74} ${h * 0.5}S${w * 0.94} ${h * 0.44} ${w} ${h * 0.5}V${h}H0z`, B[1]) + p(`M0 ${h * 0.74}C${w * 0.2} ${h * 0.64} ${w * 0.36} ${h * 0.84} ${w * 0.56} ${h * 0.74}S${w * 0.86} ${h * 0.66} ${w} ${h * 0.74}V${h}H0z`, B[2]); return g("se", `<g transform="translate(10 14)">${sea(200, 122)}</g>`) + ln("M262 372L304 150M382 372L340 150M322 372V160", W[2], 8) + rc(248, 296, 148, 10, W[1], 3) + rc(252, 176, 140, 120, "#FFFAF2", 2, `stroke="${C[2]}" stroke-width="3"`) + g("cv", `<g transform="translate(258 182)">${sea(128, 108)}</g>`) + at(134, 372, man({ k: "a", top: "var(--pw,#FFFAF2)", top2: C[1], hair: 1, a: [80, 10], c: [30, 60], hold: ln("M0 0V44", W[1], 6) + p("M-5 44H5L0 62z", B[2]) }), 0.72); },
    play: (s) => (A(s, ".se", SHOW, 340, 60), A(s, ".cv", WIPE("l"), 1400, 500, 0, "linear"), bend(s, ".aa", [70, 92, 70, 92, 74, 88, 80], 1500, 450), 2000),
  },
  intellectual: {
    svg: () => { const sq = (i: number, j: number) => p(`M${30 + i * 57 - j * 0} ${300 + j * 24}h57v24h-57z`, (i + j) % 2 ? W[3] : C[0]); return Array.from({ length: 18 }, (_, n) => sq(n % 6, Math.floor(n / 6))).join("") + rc(22, 372 - 8, 358, 8, W[2], 2) + g("k1", at(92, 322, chess("king", C[0], C[2]), 1.2)) + at(150, 346, chess("pawn", C[0], C[2]), 0.98) + at(330, 322, chess("king", W[2], W[3]), 1.2) + at(270, 346, chess("pawn", W[2], W[3]), 0.98) + g("kn", at(206, 326, chess("knight", C[0], C[2]), 1.2, -1.2)) + g("hn", at(150, 128, hand(B[1]), 0.86)); },
    play: (s) => (A(s, ".kn", [T(-86, 24), T(-86, 24, { offset: 0.25 }), T(-86, -34, { offset: 0.45 }), T(0, -34, { offset: 0.75 }), N], 1600, 60, 0, IO), A(s, ".hn", [T(-150, 24), T(-86, 24, { offset: 0.25 }), T(-86, -34, { offset: 0.45 }), T(0, -34, { offset: 0.75 }), N], 1600, 60, 0, IO), 1800),
  },
  intelligence: {
    svg: () => { const hole = (x: number, s: string) => at(x, 316, s); const tri = (c: string) => p("M0 -24L26 20H-26z", c), sqr = (c: string) => rc(-22, -22, 44, 44, c), cir = (c: string) => ci(0, 0, 23, c); return rc(196, 268, 194, 104, W[1], 6) + rc(196, 356, 194, 16, W[2], 6) + hole(234, cir(W[3])) + hole(294, tri(W[3])) + hole(352, sqr(W[3])) + g("s1", hole(234, cir(B[1]))) + g("s3", hole(352, sqr(G[1]))) + g("s2", hole(294, tri(R[0]))) + g("dg", at(104, 372, dog(), 1.18)) + g("bn", at(294, 176, ln("M-24 0H24", C[0], 12) + ci(-28, -7, 9, C[0]) + ci(-28, 7, 9, C[0]) + ci(28, -7, 9, C[0]) + ci(28, 7, 9, C[0]))); },
    play: (s) => (A(s, ".dg", [T(-40, 0), T(0, 0), T(-14, 0), T(10, 0), N], 1300, 60, 0, IO), A(s, ".s2", [T(-92, -46), T(-92, -46, { offset: 0.25 }), T(-10, -60, { offset: 0.75 }), N], 1200, 60, 0, IO), A(s, ".bn", POP, 420, 1350), 1850),
  },
  intelligent: {
    svg: () => p("M10 292c16 -12 32 -12 48 0s32 12 48 0s32 -12 48 0s32 12 48 0s32 -12 48 0s32 12 48 0s32 -12 48 0s30 12 44 0V372H10z", B[1]) + p("M10 326c16 -12 32 -12 48 0s32 12 48 0s32 -12 48 0s32 12 48 0s32 -12 48 0s32 12 48 0s32 -12 48 0s30 12 44 0V372H10z", B[2]) + `<ellipse cx="236" cy="150" rx="34" ry="84" fill="none" stroke="${R[1]}" stroke-width="13"/>` + clip("M0 0H400V292H0z", g("dl", at(196, 168, `<g transform="rotate(-8)">${dolphin()}</g>`, 1.24))) + p("M236 66A34 84 0 0 1 236 234", "none").replace("/>", ` stroke="${R[0]}" stroke-width="13"/>`) + g("dr", [[88, 276, 9], [66, 256, 6], [110, 252, 7]].map((q) => at(q[0]!, q[1]!, drop(q[2]!, S[0]))).join("")),
    play: (s) => (A(s, ".dl", [{ transform: "translate(-160px,190px) rotate(-60deg)", opacity: 0 }, { transform: "translate(-130px,130px) rotate(-50deg)", opacity: 1, offset: 0.2 }, { transform: "translate(-40px,14px) rotate(-18deg)", offset: 0.7 }, N].map(O("50% 50%")), 1200, 60, 0, "ease-out"), A(s, ".dl", [N, T(5, -3), N], 700, 1270, 0, IO), A(s, ".dr", [T(0, 30, { opacity: 0 }), T(0, -16, { opacity: 1 }), N], 700, 400), 2000),
  },
  genius: {
    svg: () => rc(24, 24, 260, 200, W[2], 5) + rc(34, 34, 240, 180, "#2F5E50", 2) + g("f1", tx(154, 96, "E=mc²", "#FFFAF2", 52)) + g("f2", ln("M56 194L92 126L128 194zM92 126V194", C[1], 4) + `<circle cx="180" cy="160" r="32" fill="none" stroke="${C[1]}" stroke-width="4"/>` + ln("M180 160L202 138M226 194C236 130 250 130 260 194", C[1], 4)) + at(326, 372, man({ k: "a", child: true, top: R[0], top2: R[1], cut: "curly", hair: 0, a: [124, 14], c: [-10, 20], head: -8 }), 0.98, -0.98) + g("st", at(372, 38, star(20, R[0]))) + [[70, 1], [150, 2]].map((q, i) => g("y" + i, at(q[0]!, 330, bust({ hair: q[1]!, top: B[2 - i]!, cut: i ? "long" : "short" }), 0.72))).join(""),
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".f2", WIPE("l"), 700, 150, 0, "linear"), A(s, ".f1", WIPE("l"), 700, 750, 0, "linear"), bend(s, ".aa", [100, 116, 98, 118, 110, 128, 118, 124], 1400, 100), A(s, ".st", POP, 420, 1500), 2000),
  },
  wise: {
    svg: () => at(88, 372, man({ k: "a", top: P[1], dress: P[1], cut: "bun", hair: 2, a: [64, 20], c: [30, 60], lean: 6, head: 6 }), 0.92) + at(330, 372, man({ k: "z", child: true, top: B[1], top2: B[2], hair: 0, a: [50, 40], c: [44, 46], head: -10 }), 0.78, -0.78) + g("jr", at(216, 372, rc(-42, -104, 84, 104, S[0], 14, 'opacity=".55"') + rc(-46, -114, 92, 14, M[2], 5) + [[-20, -14], [4, -14], [26, -14], [-10, -36], [14, -36], [2, -58]].map((q) => at(q[0]!, q[1]!, coin(13))).join(""))) + g("sp", at(216, 262, ln("M0 0C-3 -20 3 -40 0 -62", G[2], 8) + p("M0 -30C-30 -30 -44 -46 -46 -64C-20 -66 -4 -52 0 -30zM0 -46C26 -46 42 -62 44 -82C20 -84 4 -70 0 -46z", G[1]))) + g("cn", at(170, 196, coin(16))),
    play: (s) => (A(s, ".jr", SHOW, 200, 60), A(s, ".cn", [T(0, -4), T(0, -14), N], 700, 200), bend(s, ".aa", [30, 72, 60, 70, 64], 1400, 100), A(s, ".sp", [SC(0.4, 0), SC(1.05), N].map(O("50% 100%")), 800, 850), 1850),
  },
  foolish: {
    svg: () => rc(8, 20, 66, 352, W[2]) + rc(48, 20, 26, 352, W[3]) + p("M8 0H190C180 40 150 60 96 58C60 60 20 50 8 30z", G[1]) + g("br", rc(62, 206, 300, 26, W[1], 10) + rc(62, 220, 300, 12, W[2], 6) + at(334, 202, leaf(G[0], G[1]), 0.5) + at(262, 270, man({ k: "a", top: R[0], top2: R[1], hair: 0, l: [80, -78], n: [74, -82], a: [58, 14], c: [52, 20], lean: 10, head: 12 }), 0.78, -0.78)) + g("cu", p("M116 204H124L121 222H119z", "#1F222A")) + g("sw", at(120, 206, `<g transform="rotate(-20)">` + p("M-54 -8L48 -20V6L-54 6z", M[0]) + ln("M-54 6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6l6 6l6 -6", M[1], 3) + p("M44 -26H78C88 -26 88 12 78 12H44z", R[1]) + rc(54, -14, 18, 14, "#26304A", 4) + "</g>")),
    play: (s) => (A(s, ".sw", [T(24, -6), T(-18, 4), T(24, -6), T(-18, 4), T(24, -6), T(-18, 4), T(20, -4), N], 1700, 60, 0, IO), bend(s, ".aa", [70, 48, 70, 48, 70, 48, 66, 58], 1700, 60), A(s, ".cu", [SC(1, 0), N].map(O("50% 0%")), 1500, 200), A(s, ".br", [RO(0), RO(1.5), RO(0), RO(2), RO(0), RO(2.5), N].map(O("0 0")), 1700, 200), 2000),
  },
  insane: {
    svg: () => at(186, 372, profile(M[2], M[3]), 1.6) + g("tg", `<g transform="translate(-72 -84) scale(1.35)">` + ln("M150 170C120 120 220 90 230 140C240 190 130 200 140 150C150 100 260 120 240 170C220 220 120 190 160 140C190 104 250 150 210 190C180 214 130 170 170 130C200 104 236 140 214 166C196 186 160 168 178 150", TN, 6) + "</g>") + g("sw", at(352, 74, rc(-13, -10, 26, 12, M[0], 3) + p("M-6 2H6L4 38L0 46L-4 38z", M[1]) + ln("M-7 12L7 8M-7 22L7 18M-6 32L6 28", M[2], 3))) + g("sp", ln("M322 60C314 48 324 36 336 40M374 104C386 112 380 126 368 124", TN, 7)),
    play: (s) => (A(s, ".tg", WIPE("l"), 1100, 100, 0, "linear"), A(s, ".tg", [RO(0), RO(6), RO(-6), RO(4), N].map(O("50% 50%")), 700, 1250), A(s, ".sw", [{ transform: "translate(-76px,60px) rotate(-200deg)", opacity: 0 }, { transform: "translate(-60px,40px) rotate(-160deg)", opacity: 1, offset: 0.2 }, { transform: "rotate(0deg)", opacity: 1 }].map(O("50% 50%")), 800, 1050, 0, "ease-out"), A(s, ".sp", SHOW, 260, 1700), 2000),
  },
  distract: {
    svg: () => p("M24 372V206C24 150 60 96 120 84H270L372 206V372z", R[0]) + p("M48 202C48 160 76 118 124 110H256L330 202z", S[0]) + rc(48, 202, 300, 150, "#26304A", 4) + clip("M24 84H372V340H24z", at(196, 420, man({ k: "a", top: B[1], top2: B[2], hair: 1, l: [84, -70], n: [80, -74], a: [78, 0], c: [70, 8], head: -4 }), 1.0) + `<ellipse cx="314" cy="238" rx="10" ry="38" fill="none" stroke="${K}" stroke-width="10" transform="rotate(16 314 238)"/>` + g("z", at(98, 414, man({ k: "z", child: true, top: G[1], top2: G[2], hair: 0, a: [88, 4], c: [20, 60], head: -4 }), 0.92))) + p("M24 330H372V372H24z", R[1]) + g("ln", ln("M150 92L142 66M184 84V56M218 92L228 66", TN, 9)),
    play: (s) => (bend(s, ".za", [30, 30, 88, 60, 90, 62, 88], 1500, 100), A(s, ".ah", [N, N, RO(-26), RO(-26), RO(-26), N], 1900, 60, 0, IO), A(s, ".ln", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 900, 650), A(s, ".a", [T(0, 0), T(4, 0), T(-4, 0), T(4, 0), N], 700, 900), 2050),
  },
  distraction: {
    svg: () => at(170, 372, table(300, 112, W[1], W[2])) + at(126, 260, openBook(B[1], 5), 0.72) + g("ph", at(286, 176, phone("", 76, 142), 1)) + g("n0", at(286, 176, ci(38, -70, 20, R[0]) + tx(38, -60, "9", "#FFFAF2", 28))) + [[222, 78, heart(17)], [348, 66, envelope(48)], [366, 160, tune(TN)]].map((q, i) => g("i" + i, at(q[0] as number, q[1] as number, q[2] as string, i === 2 ? 0.7 : 1))).join("") + at(58, 372, man({ k: "a", top: G[1], top2: G[2], hair: 1, a: [40, 60], c: [34, 66], head: -8, lean: 4 }), 0.92),
    play: (s) => (A(s, ".ah", [RO(34), RO(34, { offset: 0.35 }), N], 1200, 60, 0, IO), A(s, ".ph", [T(0, 0), T(-4, 0), T(4, 0), T(-4, 0), T(4, 0), T(-4, 0), T(4, 0), N], 700, 350), A(s, ".n0", POP, 320, 500), [0, 1, 2].forEach((i) => A(s, ".i" + i, [{ transform: "translate(0,60px) scale(.3)", opacity: 0 }, { transform: "none", opacity: 1 }], 420, 700 + i * 260)), 1950),
  },
  optimistic: {
    svg: () => { const o = { top: B[1], top2: B[2], hair: 1 }; return at(96, 372, wheelchair({ k: "a", ...o, a: [60, 30], c: [40, 50], head: -10 }), 0.8) + g("th", at(150, 190, thought("", C[0]), 1.16)) + g("rn", at(222, 122, man({ k: "z", ...o, a: [70, 70], c: [-50, 60], l: [50, -20], n: [-40, -50], lean: 10 }), 0.36)) + g("ar", ln("M236 340L356 220", G[1], 15) + ln("M304 218H358V272", G[1], 15)); },
    play: (s) => (A(s, ".a", SHOW, 200, 60), A(s, ".th", POP, 460, 250), walk(s, "z", -30, 1300, 650, 6, 1), A(s, ".rn", SHOW, 260, 600), A(s, ".ar", WIPE("l"), 520, 1250), 2000),
  },
  pessimistic: {
    svg: () => at(16, 19, g("sn", at(84, 78, sun(40))) + g("th", at(206, 170, thought(at(-8, -10, cloud(86, M[2])) + p("M-4 4L-18 30H-6L-14 52L14 20H0L8 4z", TN), C[0]), 1.1)) + at(170, 372, man({ k: "a", top: M[2], top2: M[3], hair: 1, a: [44, 70], c: [-8, 12], head: 20, lean: 6 }), 0.86), 0.95),
    play: (s) => (A(s, ".sn", POP, 420, 60), A(s, ".a", SHOW, 200, 60), A(s, ".th", POP, 480, 600), bend(s, ".ah", [-8, -8, 20], 800, 700), 1800),
  },
  realistic: {
    svg: () => g("wk", at(110, 168, page(tx(0, -34, "7", K, 74), 140, 140))) + g("ex", at(110, 118, cross(0, 0, 46, R[0], 16))) + g("yr", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => rc(222 + (i % 4) * 42, 40 + Math.floor(i / 4) * 44, 34, 36, C[0], 4) + rc(222 + (i % 4) * 42, 40 + Math.floor(i / 4) * 44, 34, 11, B[1], 4)).join("")) + g("tk", at(304, 104, tick(0, 0, 40, G[0], 18))) + at(200, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, a: [92, 6], c: [-6, 12] }), 0.62) + g("bk", at(110, 372, book(R[0], R[1]), 0.6)),
    play: (s) => (A(s, ".wk", POP, 400, 60), A(s, ".ex", POP, 340, 520), A(s, ".yr", WIPE("l"), 620, 850, 0, "linear"), A(s, ".tk .dr", DRAW, 340, 1500), bend(s, ".aa", [10, 10, 92], 800, 800), 1950),
  },
  memorable: {
    svg: () => g("fr", rc(70, 34, 260, 300, W[1], 6) + rc(84, 48, 232, 272, W[2], 3) + rc(92, 56, 216, 256, "#FFFAF2") + rc(102, 66, 196, 236, S[0])) + clip("M102 66H298V302H102z", at(164, 306, man({ f: true, k: "a", top: K, top2: "#1F222A", legs: K, legs2: "#1F222A", shoe: K, hair: 1, a: [-10, 6], c: [-10, 6], chest: tie() }), 0.74) + at(236, 306, man({ f: true, k: "z", top: "#FFFDF8", dress: "#FFFDF8", cut: "long", hair: 0, a: [-20, 80], c: [-20, 80]}), 0.7) + g("bq", at(236, 226, [0, 1, 2].map((i) => ci(-10 + i * 10, -4 + (i % 2) * -6, 8, [R[0], P[0], R[0]][i]!)).join("")))) + g("ht", at(306, 60, heart(34))) + p("M150 334H250L262 372H138z", W[2]),
    play: (s) => (A(s, ".fr", SHOW, 260, 60), A(s, ".bq", SHOW, 200, 700), A(s, ".a", FROM(-60, 0), 560, 250), A(s, ".z", FROM(60, 0), 560, 250), A(s, ".ht", POP, 460, 900), A(s, ".ht", [N, SC(1.16), N, SC(1.1), N].map(O("50% 50%")), 600, 1380), 2000),
  },
  nightmare: {
    svg: () => p("M10 20H390V372H10z", "#1B2338") + g("mo", p("M120 40C170 -10 330 10 356 90C372 150 366 230 340 262L318 236L300 268L276 238L254 268L232 236L208 262C150 220 90 200 120 40z", K) + p("M168 96L216 112C206 132 176 130 168 96zM316 96L268 112C278 132 308 130 316 96z", R[0]) + p("M190 166C220 190 264 190 294 166L280 196L266 182L252 200L240 184L228 200L216 182L204 196z", R[0]) + ln("M116 130C70 140 60 170 66 206M66 206L54 226M66 206L70 230M66 206L82 224", K, 13)) + at(206, 372, bed(B[1], B[2]), 1) + g("sh", at(112, 300, bust({ top: "#FFFAF2", hair: 1 }), 0.8)) + g("dr", at(76, 250, drop(7, B[0])) + at(148, 244, drop(7, B[0]))),
    play: (s) => (A(s, ".mo", [{ transform: "scale(.7)", opacity: 0 }, { transform: "scale(1.03)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }].map(O("50% 100%")), 1000, 60), A(s, ".mo", [T(0, 0), T(-6, 0), T(6, 0), N], 700, 1080, 0, IO), A(s, ".sh", [T(0, 10), T(0, 10, { offset: 0.5 }), T(0, -6, { offset: 0.8 }), N], 1300, 60), A(s, ".sh", [T(0, 0), T(-3, 0), T(3, 0), T(-3, 0), T(3, 0), N], 600, 1380), A(s, ".dr", SHOW, 260, 1100), 2050),
  },
};
