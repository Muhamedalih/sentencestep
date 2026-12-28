/* Stage 27, part 2: law and court */
import { A, at, B, bend, C, ci, clip, G, g, K, ln, M, man, N, P, p, POP, R, rc, RO, S, SC, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { book, bubble, bust, car, cash, coin, cross, envelope, eye, fire, hand, helmet, laptop, lens, lock, page, store, suitcase, table, tick } from "../props";
import { bars, cuffs, dna, factory, gavel, guess, lapel, sack, scales, seated, stone, temple, thief, tie } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const suit = { top: "#45434F", top2: "#33313C", legs: "#45434F", legs2: "#33313C" } as const;
/** A red fire bottle standing, 40 x 90. */
const bottle = () => rc(-17, -70, 34, 70, R[0], 9) + rc(4, -70, 13, 70, R[1], 6) + rc(-6, -84, 12, 16, M[2], 3) + ln("M-14 -86H16M6 -80C26 -74 24 -56 24 -44", K, 5) + rc(-10, -48, 20, 16, "#FFFAF2", 2);
/** What a prisoner wears. */
const jail = { top: "#D98055", top2: "#B9683F", legs: "#D98055", legs2: "#B9683F" } as const;
/** A sheet of paper with lines, by its foot. */
const sheet = (w: number, h: number, n: number, x = "") => rc(-w / 2, -h, w, h, "#FFFDF8", 4) + Array.from({ length: n }, (_, i) => ln(`M${-w / 2 + 14} ${-h + 20 + i * 18}H${i % 3 === 2 ? w * 0.1 : w / 2 - 14}`, M[0], 5)).join("") + x;

export const PICS: Record<string, Pic> = {
  jurisdiction: {
    svg: () => g("zo", p("M24 220L70 128L178 108L246 158L258 262L196 340L78 344L30 296z", B[0], 'opacity=".5"') + guess("M24 220L70 128L178 108L246 158L258 262L196 340L78 344L30 296z", B[2], 8)) + at(140, 306, scales(), 0.92) + g("th", at(326, 372, thief({ k: "a", a: [60, 60], c: [-40, 60], l: [30, -20], n: [-30, -10] }), 0.72) + at(300, 270, sack(W[0], W[1], tx(0, -24, "$", W[3], 30)), 0.62)),
    play: (s) => (A(s, ".zo", [SC(0.5), SC(1.04), N ].map(O("50% 50%")), 600, 0), A(s, ".th", [T(-150, 0), T(-150, 0, { offset: 0.2 }), N], 1500, 300, 0, "linear"), walk(s, "a", 0, 1300, 500, 4, 0.6), 1900),
  },
  compliance: {
    svg: () => at(134, 372, factory(M[1], M[2]), 0.98) + g("me", at(306, 372, man({ k: "a", top: "#FFFDF8", top2: C[1], legs: B[2], legs2: B[3], cut: "bun", hair: 0, a: [70, 30], c: [40, 84] }), 0.9, -0.9) + at(306, 372 - 252, helmet(R[0]), 0.56)) + g("cl", at(236, 206, `<g transform="rotate(-6)">${rc(-38, -56, 76, 100, W[2], 5) + rc(-31, -46, 62, 84, "#FFFDF8", 2) + rc(-14, -62, 28, 12, M[2], 4)}${ln("M4 -28H22M4 -4H22M4 20H22", M[1], 5)}</g>`)) + [0, 1, 2].map((i) => g("t" + i, at(224 + i * 3, 180 + i * 24, tick(0, 0, 9, G[1], 6)))).join(""),
    play: (s) => (A(s, ".me", [T(60, 0, { opacity: 0 }), { opacity: 1 }], 400, 0), A(s, ".cl", [T(60, 0, { opacity: 0 }), { opacity: 1 }], 400, 0), [0, 1, 2].forEach((i) => A(s, ".t" + i, POP, 340, 550 + i * 380)), 1750),
  },
  comply: {
    svg: () => [[104, G[1], 0], [296, M[2], 1]].map((q) => at(q[0] as number, 372, store("", q[1] as string, "", 170, 196, 20), 1)).join("") + g("ok", at(46, 372, bottle(), 0.74) + at(104, 128, `${ci(0, 0, 30, G[1])}${tick(0, 0, 15, "#FFFAF2", 8)}`)) + g("no", at(296, 128, `${ci(0, 0, 30, R[0])}${cross(0, 0, 13, "#FFFAF2", 8)}`) + at(330, 372, `<g transform="rotate(-6)">${sheet(66, 84, 2, tx(4, -14, "-$", R[0], 28))}</g>`, 1)) + g("la", at(200, 90, book(B[2], B[3], 58, 76)) + at(203, 74, scales("", "", "#FFFAF2", "#FFFAF2"), 0.22)),
    play: (s) => (A(s, ".la", [T(0, -40, { opacity: 0 }), T(0, 4, { opacity: 1 }), N], 460, 60), A(s, ".ok", POP, 460, 600), A(s, ".no", POP, 460, 1150), 1650),
  },
  implicate: {
    svg: () => [[86, 0], [314, 2]].map((q, i) => g("f" + i, rc(q[0]! - 58, 46, 116, 136, "#FFFDF8", 4) + rc(q[0]! - 48, 56, 96, 104, B[0]) + at(q[0]!, 116, bust({ top: "#45434F", hair: q[1]!, cut: i ? "beard" : "short" }), 0.76) + rc(q[0]! - 20, 166, 40, 7, M[0], 2))).join("") + g("en", at(200, 306, `<g transform="rotate(-8)">${envelope(136)}</g>`, 1) + at(214, 292, `<g transform="rotate(6)">${envelope(136)}</g>`)) + g("th", ln("M200 300L86 52M214 300L314 52", R[0], 6) + ci(86, 52, 8, R[1]) + ci(314, 52, 8, R[1]) + ci(207, 304, 9, R[1])) + g("x0", `<circle cx="86" cy="112" r="50" fill="none" stroke="${R[0]}" stroke-width="8"/><circle cx="314" cy="112" r="50" fill="none" stroke="${R[0]}" stroke-width="8"/>`),
    play: (s) => (A(s, ".en", [T(0, 60, { opacity: 0 }), T(0, -4, { opacity: 1 }), N], 480, 60), A(s, ".th", WIPE("b"), 700, 550), A(s, ".x0", [{ transform: "scale(1.3)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }].map(O("50% 50%")), 420, 1250), 1750),
  },
  convict: {
    svg: () => g("me", at(112, 372, man({ f: true, k: "a", top: B[1], top2: B[2], hair: 0, head: 8, a: [-24, 60], c: [-24, 60] }), 1)) + g("cu", at(112, 214, cuffs(M[0]), 0.44)) + at(290, 318, gavel(), 1.2) + g("no", ln("M290 176L276 150M330 190L350 168M246 190L226 172", TN, 10)) + g("jb", at(112, 372, bars(172, 330, M[1], 6))),
    play: (s) => (A(s, ".gv", [RO(44), RO(44), RO(-4), N], 640, 60), A(s, ".no", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 600, 480), A(s, ".cu", POP, 360, 800), A(s, ".jb", [T(-190, 0, { opacity: 0 }), T(-150, 0, { opacity: 1 }), T(4, 0), N], 700, 1100), 1880),
  },
  verdict: {
    svg: () => [[52, 0], [126, 1], [274, 2], [348, 0]].map((q, i) => at(q[0]!, 150, bust({ top: [M[2], G[1], B[1], W[1]][i]!, hair: q[1]!, cut: i % 2 ? "bun" : "short", skin: ([0, 1, 2, 0] as const)[i]! }), 0.66)).join("") + [[52, 1], [126, 0], [274, 1], [348, 2]].map((q, i) => at(q[0]!, 238, bust({ top: [B[1], R[0], W[2], G[1]][i]!, hair: q[1]!, cut: i % 2 ? "short" : "bun", skin: ([2, 0, 0, 1] as const)[i]! }), 0.66)).join("") + g("me", at(200, 420, man({ f: true, k: "a", top: "#45434F", top2: "#33313C", legs: "none", legs2: "none", shoe: "none", hair: 2, a: [-30, 122], c: [-30, 122], chest: tie(R[0]) }), 0.94)) + g("pa", at(200, 266, rc(-46, -60, 92, 76, "#FFFDF8", 3) + at(0, 8, scales("", "", W[2], W[3]), 0.3))) + rc(12, 276, 376, 96, W[2], 5) + rc(4, 266, 392, 18, W[1], 4) + [76, 200, 324].map((x) => rc(x - 48, 298, 96, 60, W[3], 3)).join(""),
    play: (s) => (A(s, ".me", [T(0, 90), T(0, -4), N], 600, 200), A(s, ".pa", [T(0, 90, { opacity: 0 }), T(0, 90, { opacity: 0 }), { transform: "translateY(-10px) scaleY(.2)", opacity: 1 }, { transform: "scaleY(1.05)", opacity: 1 }, N].map(O("50% 50%")), 1200, 200), 1600),
  },
  testimony: {
    svg: () => g("wi", at(104, 424, man({ f: true, k: "a", top: R[0], top2: R[1], legs: "none", legs2: "none", shoe: "none", cut: "long", hair: 0, a: [-20, 40], c: [-140, -30] }), 0.92)) + at(104, 372, rc(-76, -138, 152, 138, W[2], 4) + rc(-86, -150, 172, 18, W[1], 4) + rc(-54, -114, 108, 96, W[3], 3)) + at(140, 222, rc(-34, -16, 68, 16, B[2], 3) + rc(-30, -12, 64, 8, "#FFFAF2")) + g("bu", at(166, 130, bubble(108, 80, eye(70), "#FFFDF8"))) + g("fr", at(322, 372, man({ f: true, k: "b", ...jail, hair: 0, a: [-112, -44], c: [-112, -44] }), 0.72)) + g("lc", at(322, 118, lock(M[1], M[2], true), 0.6)),
    play: (s) => (A(s, ".bu", POP, 460, 60), A(s, ".wi", [N, T(0, -4), N, T(0, -4), N], 900, 60), bend(s, ".ba", [-30, -30, 112], 700, 700), bend(s, ".bc", [30, 30, -112], 700, 700), bend(s, ".bb", [60, 60, 44], 700, 700), bend(s, ".bd", [-60, -60, -44], 700, 700), A(s, ".lc", [T(0, 100, { opacity: 0 }), T(0, 100, { opacity: 1 }), T(0, -6), N], 800, 600), 1550),
  },
  clause: {
    svg: () => at(150, 372, sheet(230, 330, 0) + ln("M-96 -304H40", K, 8) + [-276, -262, -214, -200, -128, -114, -66, -52].map((y, i) => ln(`M-70 ${y}H${i % 2 ? 40 : 96}`, M[0], 6)).join("") + [-270, -208, -122, -60].map((y, i) => tx(-90, y + 6, String(i + 1), M[2], 24)).join("")) + g("hi", rc(42, 226, 214, 50, P[0], 5) + tx(60, 257, "3", R[1], 28) + ln("M80 244H246M80 258H190", R[1], 7)) + g("le", at(290, 246, lens(52), 1)),
    play: (s) => (A(s, ".le", [T(-140, -140), T(-140, -140, { offset: 0.1 }), T(-40, -70), T(-120, 40), T(6, 0), N], 1500, 60), A(s, ".hi", [{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], 1500, 60), 1650),
  },
  liability: {
    svg: () => at(120, 372, store("HOTEL", B[1], "", 210, 270, 36), 1) + g("bx", at(318, 372, rc(-62, -112, 124, 112, M[2], 6) + rc(-50, -100, 100, 88, M[3], 4) + p("M-50 -100L-78 -88V-4L-50 -12z", M[1]) + ln("M-66 -48V-38", K, 5) + at(6, -54, guess("M-24 -10L-12 -26H12L24 -10L0 22zM-24 -10H24", S[0], 5)))) + g("ar", ln("M316 226V120Q316 92 288 92H252M276 68L250 92L276 116", TN, 12)) + g("bi", at(212, 332, `<g transform="rotate(8)">${sheet(84, 110, 3, tx(8, -14, "-$", R[0], 34))}</g>`)),
    play: (s) => (A(s, ".bx", [{ opacity: 0 }, { opacity: 1 }], 400, 0), A(s, ".ar", WIPE("b"), 700, 500), A(s, ".bi", [T(0, -140, { opacity: 0 }), T(0, 8, { opacity: 1 }), N], 560, 1150), 1750),
  },
  negligent: {
    svg: () => g("ca", at(144, 372, car(R[0], R[1]), 1.24) + clip("M130 236H176C196 238 210 254 222 288H130z", at(168, 290, bust({ top: B[1], hair: 0 }), 0.5)) + at(212, 262, `<g transform="rotate(14)">${rc(-9, -18, 18, 34, K, 3) + rc(-7, -15, 14, 26, B[0], 2)}</g>`)) + g("ch", at(338, 372, man({ k: "a", child: true, top: G[1], top2: G[2], hair: 0, a: [140, 10], c: [96, 10], lean: -16, l: [30, -10], n: [-14, 0] }), 0.62, -0.62)) + g("wr", ln("M288 186L274 160M326 172V142M364 186L380 160", TN, 10)),
    play: (s) => (A(s, ".ca", [T(-110, 0), T(-10, 0), N], 1000, 60, 0, "ease-out"), A(s, ".ch", [T(20, 0), T(20, 0), T(26, 0), T(0, 0)], 1000, 300), A(s, ".wr", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 700, 800), 1550),
  },
  injustice: {
    svg: () => at(200, 372, rc(-9, -290, 18, 282, W[2], 4) + rc(-70, -16, 140, 16, W[2], 5) + ci(0, -298, 14, W[1])) + g("be", `<g transform="rotate(16 200 84)">${rc(64, 78, 272, 13, W[1], 6)}</g>`, [200, 84]) + g("lo", ln("M69 47L28 196M69 47L110 196", W[1], 4) + at(69, 196, man({ f: true, k: "a", top: M[1], top2: M[2], legs: M[3], legs2: "#3D3B46", hair: 0, head: 8, a: [12, 0], c: [-12, 0] }), 0.4) + p("M8 194H130C120 226 18 226 8 194z", W[1])) + g("hi", ln("M331 121L290 268M331 121L372 268", W[1], 4) + at(331, 272, cash(3, 76)) + p("M270 266H392C382 298 280 298 270 266z", W[1])),
    play: (s) => (A(s, ".be", [RO(-32), RO(-32, { offset: 0.2 }), RO(4), RO(-3), N], 1300, 60), A(s, ".lo", [T(0, 74), T(0, 74, { offset: 0.2 }), T(0, -8), T(0, 6), N], 1300, 60), A(s, ".hi", [T(0, -74), T(0, -74, { offset: 0.2 }), T(0, 8), T(0, -6), N], 1300, 60), 1500),
  },
  forfeit: {
    svg: () => g("pg", at(98, 214, page(g("cr", cross(0, -52, 34, R[0], 13)), 150, 146, B[1]))) + g("gh", guess("M50 312h96v52h-96z", TN, 6)) + clip("M0 0H400V400H0z", g("mo", at(226, 340, cash(4, 96)) + at(300, 304, `<g transform="rotate(-8)">${hand(K)}</g>`, 0.96, -0.96))),
    play: (s) => (A(s, ".cr", [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], 300, 0), A(s, ".gh", [{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], 1300, 0), A(s, ".mo", [T(-128, 26), T(-128, 26, { offset: 0.4 }), N], 1500, 200), 1800),
  },
  bribery: {
    svg: () => at(200, 340, rc(-178, -170, 356, 20, W[1], 5) + rc(-160, -150, 18, 182, W[2]) + rc(142, -150, 18, 182, W[2])) + g("l", at(92, 184, bust({ top: B[1], hair: 0 }), 1.14)) + g("r", at(308, 184, bust({ top: "#45434F", hair: 2 }), 1.14)) + clip("M58 190H342V372H58z", g("hl", at(140, 252, `<g transform="rotate(6)">${hand(B[1])}</g>`, 0.9)) + g("hr", at(272, 266, `<g transform="rotate(6)">${hand("#45434F")}</g>`, 0.9, -0.9))) + g("mo", at(206, 262, envelope(84, "#EADCC8")) + at(206, 236, rc(-30, -12, 60, 18, G[1], 2) + ci(0, -3, 6, G[2]))) + g("cu", at(200, 334, cuffs(M[0]), 0.7)),
    play: (s) => (A(s, ".hl", [T(-70, 0), N], 600, 60), A(s, ".mo", [T(-70, 0), N, N], 600, 60), A(s, ".hr", [T(70, 0), T(70, 0), T(-4, 0), N], 900, 300), A(s, ".cu", POP, 460, 1250), 1750),
  },
  extortion: {
    svg: () => g("vi", at(318, 372, man({ k: "b", top: G[1], top2: G[2], hair: 2, lean: -8, a: [70, 40], c: [150, 30] }), 0.86, -0.86)) + at(300, 372, table(170, 96, W[1], W[2])) + g("mo", at(236, 276, cash(3, 66))) + g("th", at(96, 372, thief({ k: "a", lean: 10, a: [140, 20], c: [86, 4] }), 0.98)) + g("btz", at(168, 78, `<g transform="rotate(-20)">${p("M-6 40L-14 -70C-14 -84 14 -84 14 -70L6 40z", W[1]) + p("M4 40L4 -80C12 -80 14 -76 14 -70L6 40z", W[2])}</g>`)),
    play: (s) => (A(s, ".th", [T(-50, 0), T(4, 0), N], 600, 60), A(s, ".btz", [T(-50, 0), T(4, 0), T(-6, -4), T(6, 2), T(-6, -4), N], 1500, 60), A(s, ".mo", [T(80, 0), T(80, 0), T(-4, 0), N], 1000, 700), A(s, ".vi", [N, T(-3, 0), T(3, 0), T(-3, 0), T(3, 0), N], 1000, 500), 1800),
  },
  juvenile: {
    svg: () => rc(40, 40, 320, 332, C[1], 4) + rc(40, 40, 320, 18, C[2], 3) + ln("M78 90H100M78 130H92M78 170H100M78 210H92M78 250H100M78 290H92M78 330H100", W[2], 6) + g("me", at(196, 372, man({ f: true, k: "a", child: true, ...jail, hair: 0, head: 10, a: [-24, 60], c: [-24, 60] }), 0.82)) + g("ag", at(306, 122, rc(-42, -40, 84, 80, "#FFFDF8", 6) + tx(0, 20, "16", R[0], 54))) + clip("M0 26H400V400H0z", g("jb", at(200, 372, bars(336, 340, M[2], 7)))),
    play: (s) => (A(s, ".me", [T(-60, 0, { opacity: 0 }), { opacity: 1 }], 600, 0), A(s, ".ag", POP, 460, 500), A(s, ".jb", [T(0, -350, { opacity: 0 }), T(0, -300, { opacity: 1 }), T(0, 4), N], 800, 850), 1750),
  },
  confinement: {
    svg: () => at(0, -16, p("M96 60H304V372H96z", M[3]) + p("M96 60L20 20V390L96 372zM304 60L380 20V390L304 372z", M[2]) + p("M20 20H380L304 60H96z", "#3D3B46") + rc(166, 86, 68, 44, S[0], 2) + [180, 200, 220].map((x) => rc(x - 3, 84, 6, 48, K)).join("") + g("me", at(196, 494 - 14, man({ k: "a", ...jail, hair: 0, lean: 24, head: 34, a: [66, 34], c: [62, 38], l: [138, -112], n: [132, -108] }), 0.92)) + g("ta", [0, 1, 2, 3, 4, 5].map((i) => g("t" + i, ln([0, 1, 2, 3].map((j) => `M${318 + j * 10} ${150 + i * 26 + j * 1}V${166 + i * 26 + j}`).join("") + `M${313} ${166 + i * 26}L${353} ${152 + i * 26}`, "#FFFAF2", 3.5))).join(""))),
    play: (s) => ([0, 1, 2, 3, 4, 5].forEach((i) => A(s, ".t" + i, WIPE("l"), 220, 200 + i * 250)), A(s, ".ah", [RO(-20), RO(-14), RO(4), N], 1500, 60), 1850),
  },
  exploitation: {
    svg: () => g("boz", at(300, 220, seated({ k: "a", ...suit, hair: 2, lean: -8, a: [60, 60], c: [40, 70], chest: lapel(R[0]) }, R[1], W[3]), 0.72, -0.72)) + rc(226, 220, 160, 152, W[2], 4) + rc(218, 212, 176, 16, W[1], 4) + g("mo", at(346, 214, cash(6, 52))) + [[52, "b", 0], [128, "e", 1]].map((q) => g("w" + q[1], at(q[0] as number, 372, man({ k: q[1] as string, top: M[1], top2: M[2], legs: M[3], legs2: "#3D3B46", hair: q[2] as number, lean: 40, head: 6, a: [6, 10], c: [10, 14], l: [34, -30], n: [-14, -14] }), 0.66) + at((q[0] as number) - 18, 236, sack(W[0], W[1], tx(0, -24, "$", W[3], 30)), 0.86))).join("") + g("co", at(182, 336, coin(17))),
    play: (s) => (["wb", "we"].forEach((k, i) => A(s, "." + k, [N, T(0, 7), T(0, -3), T(0, 7), N], 1700, 60 + i * 60)), A(s, ".nt", [{ opacity: 0 }, { opacity: 1 }], 200, 200, 230), A(s, ".co", [T(0, -60, { opacity: 0 }), T(0, 4, { opacity: 1 }), N], 500, 1350), 1900),
  },
  forensic: {
    svg: () => g("kn", at(130, 200, `<g transform="rotate(38)">${rc(-11, 34, 22, 96, K, 6) + p("M-11 36V-130C22 -112 30 -40 26 36z", M[0]) + p("M-11 -130C22 -112 30 -40 27 -8C14 -20 4 -36 -11 -30z", R[0])}</g>`)) + g("tg", at(80, 330, rc(-44, -26, 88, 52, "#FFFDF8", 4) + tx(0, 14, "A1", K, 38))) + g("le", ln("M322 246L372 300", W[2], 20) + ci(270, 188, 84, "#FFFDF8") + clip("M196 188a74 74 0 1 0 148 0a74 74 0 1 0 -148 0z", at(270, 282, dna(190, 26, 1.5))) + `<circle cx="270" cy="188" r="80" fill="none" stroke="${M[1]}" stroke-width="13"/>`),
    play: (s) => (A(s, ".le", [T(-150, -40), T(-120, -80), T(-150, -40), T(6, 0), N], 1500, 60), A(s, ".tg", POP, 400, 300), 1650),
  },
  harassment: {
    svg: () => at(250, 372, table(230, 118, W[1], W[2])) + at(320, 254, laptop("", B[0]), 0.5, -0.5) + g("wo", at(196, 372, seated({ k: "a", top: G[1], top2: G[2], cut: "bun", hair: 0, lean: 16, head: 4, a: [70, 40], c: [50, 60] }, B[2], B[3]), 0.98)) + g("boz", at(82, 372, man({ k: "b", ...suit, hair: 2, lean: 14, a: [68, 10], c: [20, 20], chest: lapel(R[0]) }), 1)) + g("no", ci(300, 92, 46, R[0]) + rc(270, 82, 60, 20, "#FFFAF2", 3)) + g("li", ln("M196 92L190 68M226 100L236 78", TN, 9)),
    play: (s) => (A(s, ".boz", [T(-26, 0), N], 600, 60), bend(s, ".ba", [10, 10, 74], 800, 400), A(s, ".wo", [N, N, T(14, 0), T(8, 0), N], 900, 900), A(s, ".li", [{ opacity: 0 }, { opacity: 1 }], 200, 1100), A(s, ".no", POP, 420, 1250), 1750),
  },
  persecution: {
    svg: () => at(116, 372, temple(C[0], C[1], C[2]), 0.68) + p("M92 220L108 242L96 256L114 278L102 294L118 316L124 292L114 274L126 254L114 238L120 216z", "#33313C") + at(172, 246, fire(0.8), 1) + g("st", at(200, 160, stone(), 0.34) + at(250, 116, stone(), 0.28) + at(296, 150, stone(), 0.3)) + g("fa", at(252, 372, man({ k: "b", top: G[1], dress: G[1], cut: "scarf", hair: 3, lean: 10, head: 14, a: [40, 30], c: [20, 20], l: [20, -10], n: [-20, -8] }), 0.66) + at(298, 372, man({ k: "e", child: true, top: R[0], top2: R[1], hair: 0, lean: 6, head: 8, a: [-20, 20], c: [30, 20], l: [20, -10], n: [-20, -8] }), 0.46) + at(342, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, lean: 12, head: 14, a: [14, 6], c: [20, 20], l: [20, -10], n: [-20, -8] }), 0.7) + at(362, 344, suitcase(W[1], W[2]), 0.42)),
    play: (s) => (["a", "b", "e"].forEach((k) => walk(s, k, 0, 1700, 60, 4)), A(s, ".fa", [T(-80, 0), N], 1700, 60, 0, "linear"), A(s, ".st", [T(-150, 20, { opacity: 0 }), T(-60, -40, { opacity: 1 }), N], 1200, 200), A(s, ".fm", [SC(1), SC(0.9, 1.1), SC(1.06, 0.94), SC(0.95, 1.06), N].map(O("50% 100%")), 1700, 60), 1850),
  },
  perpetuate: {
    svg: () => at(72, 372, man({ k: "a", top: M[1], top2: M[2], hair: 2, a: [70, 30], c: [20, 20] }), 0.84) + at(206, 372, man({ k: "b", top: B[1], top2: B[2], hair: 0, a: [70, 30], c: [20, 20] }), 0.76) + at(330, 372, man({ k: "e", child: true, top: R[0], top2: R[1], hair: 0, a: [70, 30], c: [20, 20] }), 0.62) + [[92, 104], [214, 128], [326, 172]].map((q, i) => g("b" + i, at(q[0]!, q[1]!, rc(-44, -84, 88, 66, "#FFFDF8", 14) + p("M-18 -20L-24 2L6 -20z", "#FFFDF8") + at(0, -44, bust({ top: P[1], hair: 0, cut: "long" }), 0.34) + cross(26, -34, 11, R[0], 6)))).join("") + g("ar", ln("M142 62H160M152 52L162 62L152 72M262 92H276M268 82L278 92L268 102", TN, 8)),
    play: (s) => (A(s, ".b0", POP, 440, 60), A(s, ".b1", POP, 440, 650), A(s, ".b2", POP, 440, 1240), A(s, ".ar", WIPE("l"), 900, 400), 1750),
  },
  allegation: {
    svg: () => g("me", at(292, 372, man({ f: true, k: "a", top: B[1], top2: B[2], hair: 0, head: -4, a: [-34, -96], c: [-34, -96] }), 0.98)) + clip("M0 0H400V400H0z", g("ha", at(110, 196, `<g transform="rotate(4)">${rc(-150, -22, 86, 44, R[0], 8) + rc(-72, -26, 16, 52, C[0], 5) + p("M-58 -20H-20C-6 -26 6 -22 8 -14H62C74 -14 74 2 62 2H20C26 10 22 24 10 28C-6 34 -40 30 -58 20z", SKIN[0]![0]) + ln("M4 2H20M2 12H18", SKIN[0]![1], 3)}</g>`, 1.1))) + g("pr", guess("M40 48H150V146H40zM62 76H128M62 98H128M62 120H104", M[1], 6)) + g("qm", tx(196, 126, "?", TN, 66)),
    play: (s) => (A(s, ".ha", [T(-120, 0), T(12, 0), N], 560, 60), A(s, ".pr", POP, 400, 500), A(s, ".qm", POP, 400, 750), bend(s, ".aa", [10, 10, 46, 34], 900, 700), bend(s, ".ac", [-10, -10, -46, -34], 900, 700), A(s, ".ah", [N, RO(-10), RO(10), RO(-10), N], 900, 850), 1850),
  },
  infringe: {
    svg: () => g("zo", guess("M130 214C130 150 190 110 246 110S362 150 362 230S320 382 246 382S130 300 130 214z", G[0], 8)) + g("me", at(252, 362, man({ f: true, k: "a", top: G[1], top2: G[2], hair: 0, a: [-46, -34], c: [-46, -34] }), 0.7)) + clip("M0 0H400V400H0z", g("cm", ln("M20 40V96H50", M[2], 11) + `<g transform="translate(78 98) rotate(28)">${rc(-46, -26, 92, 50, M[0], 8) + rc(-46, 8, 92, 16, M[1], 6) + rc(40, -20, 18, 38, K, 4) + ci(-28, -10, 5, R[0])}</g>`)) + g("be", p("M118 116L330 196L236 330z", R[0], 'opacity=".34"')),
    play: (s) => (A(s, ".me", [N, T(0, -5), N, N], 800, 60), A(s, ".cm", [T(-70, -40), T(-70, -40), T(4, 2), N], 1100, 60), A(s, ".be", [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(0)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }].map(O("0% 0%")), 1300, 200), bend(s, ".aa", [-34, 46, 46], 800, 700), bend(s, ".ac", [34, -46, -46], 800, 700), 1600),
  },
  imprisonment: {
    svg: () => rc(30, 44, 200, 328, "#2C2A36", 4) + g("me", at(130, 366, man({ f: true, k: "a", ...jail, hair: 0, head: 6, a: [-120, -60], c: [-120, -60] }), 0.98)) + g("jb", at(130, 372, bars(204, 330, M[1], 6)) + rc(196, 200, 40, 52, M[2], 4) + ci(216, 220, 6, K) + rc(213, 220, 6, 18, K, 2)) + g("pg", [5, 4, 3, 2, 1, 0].map((i) => g("y" + i, at(316 + i * 5, 300 - i * 7, rc(-52, -62, 104, 104, i ? C[1] : "#FFFDF8", 6) + rc(-52, -62, 104, 28, i % 2 ? R[1] : R[0], 6)))).join("") + tx(316, 330, "10", R[0], 52)),
    play: (s) => (A(s, ".jb", [SC(0.02, 1), SC(1.03, 1), N].map(O("0% 50%")), 700, 60), [5, 4, 3, 2, 1].forEach((i) => A(s, ".y" + i, [T(-40, 0, { opacity: 0 }), { opacity: 1 }], 260, 800 + (5 - i) * 170)), 1850),
  },
  violation: {
    svg: () => at(150, 372, car(B[1], B[2]), 1.28) + g("sg", rc(328, 130, 10, 242, M[2], 3) + ci(333, 96, 54, "#FFFDF8") + tx(333, 118, "P", K, 60) + `<circle cx="333" cy="96" r="50" fill="none" stroke="${R[0]}" stroke-width="13"/>` + ln("M298 61L368 131", R[0], 13)) + g("ti", at(218, 276, `<g transform="rotate(12)">${rc(-28, -44, 56, 72, "#FFFDF8", 3) + rc(-28, -44, 56, 18, R[0], 3) + tx(0, 14, "-$", R[0], 28)}</g>`)),
    play: (s) => (A(s, ".ti", [T(60, -120, { opacity: 0 }), T(60, -120, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 1100, 500), A(s, ".sg", [N, SC(1.08), N, SC(1.08), N].map(O("50% 100%")), 1100, 60), 1700),
  },
};
