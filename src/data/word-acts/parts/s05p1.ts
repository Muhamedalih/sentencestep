/* Stage 5, part 1: study */
import { A, at, B, bend, C, ci, dr, DRAW, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, atom, board, book, bubble, bust, cat, certificate, chefHat, clock, cup, face, flask, globe, gradCap, heart, milk, openBook, openHand, paper, pen, phone, pin, profile, pupil, sun, table, tick, win, words } from "../props";

const spine = (x: number, y: number, w: number, h: number, c: string) => rc(x, y - h, w, h, c, 3) + rc(x + 4, y - h + 12, w - 8, 6, C[0], 2) + rc(x + 4, y - 18, w - 8, 5, C[0], 2);
const lying = (x: number, y: number, w: number, c: string, c2: string) => rc(x - w / 2, y - 26, w, 26, c, 4) + rc(x - w / 2 + 8, y - 21, w - 8, 16, C[0], 2) + rc(x - w / 2, y - 26, 12, 26, c2, 4);
const deskLamp = (c: string = R[0]) => rc(-30, -8, 60, 8, M[3], 4) + ln("M0 -6L-22 -74L26 -118", M[2], 7) + p("M8 -132L44 -112L52 -76L-8 -108z", c);

export const PICS: Record<string, Pic> = {
  class: {
    svg: () => g("bd", at(200, 92, board(tx(0, 14, "A  B  C", "#FFFAF2", 40), 300, 128))) + [[80, 262, B[0], 0], [200, 262, P[0], 1], [320, 262, G[0], 3]].map((q) => g("pp", at(q[0] as number, q[1] as number, pupil(q[2] as string, HAIR[q[3] as number]!), 0.8))).join("") + [[80, 350, R[0], 1], [200, 350, B[1], 0], [320, 350, W[0], 1]].map((q) => g("pp", at(q[0] as number, q[1] as number, pupil(q[2] as string, HAIR[q[3] as number]!), 0.96))).join(""),
    play: (s) => (A(s, ".bd", FROM(0, -24), 400, 60), A(s, ".pp", FROM(0, 40), 400, 350, 180), 1800),
  },
  lesson: {
    svg: () => g("bd", at(250, 150, board([-52, 2, 56].map((x, i) => g("lt", tx(x, 10, "ABC"[i]!, "#FFFAF2", 60))).join("") + g("li", rc(-90, 38, 180, 8, C[2], 4)), 268, 178))) + at(72, 372, man({ k: "a", cut: "bun", hair: 0, top: R[0], a: [112, 14], c: [30, 80] }), 1.04) + g("ck", at(330, 308, clock(50, 10, 0))),
    play: (s) => (A(s, ".bd", FROM(0, -20), 380, 60), bend(s, ".aa", [10, 116, 108, 114, 108, 112], 1500, 300), A(s, ".lt", SHOW, 220, 700, 330), A(s, ".li", WIPE("l"), 360, 1500), A(s, ".ck", POP, 400, 1500), 1950),
  },
  test: {
    svg: () => g("pp", rc(56, 34, 248, 338, C[0], 8) + tx(180, 84, "TEST", K, 40) + [126, 186, 246, 306].map((y, i) => tx(84, y + 14, String(i + 1), M[2], 26) + [0, 1, 2].map((j) => ci(126 + j * 62, y + 5, 19, "var(--pw,#FFFAF2)") + tx(126 + j * 62, y + 13, "abc"[j]!, M[2], 22)).join("")).join("")) + [[188, 131], [126, 191], [250, 251]].map((q) => g("mk", ci(q[0]!, q[1]!, 19, B[1]) + tick(q[0]!, q[1]!, 9, "#FFFAF2", 6))).join("") + g("pn", at(262, 262, pen(R[0], R[2]), 1.3)) + g("ck", at(330, 94, clock(46, 12, 40))),
    play: (s) => (A(s, ".pp", FROM(0, 40), 380, 60), A(s, ".pn", [T(-62, -120, { opacity: 0 }), T(-62, -120, { opacity: 1, offset: 0.2 }), T(-124, -60, { offset: 0.5 }), T(-124, -60, { offset: 0.6 }), { transform: "none", opacity: 1 }], 1400, 400, 0, IO), A(s, ".mk", POP, 260, 700, 500), A(s, ".ck", POP, 380, 300), A(s, ".ck .mh", [RO(-240), N], 1500, 500, 0, "linear"), 2150),
  },
  homework: {
    svg: () => rc(20, 300, 360, 15, W[1], 5) + rc(44, 315, 14, 57, W[2]) + rc(342, 315, 14, 57, W[2]) + g("bg", at(330, 300, rc(-38, -92, 76, 92, R[0], 18) + rc(-26, -44, 52, 34, R[1], 8) + ln("M-14 -92C-14 -108 14 -108 14 -92", R[2], 7) + rc(-38, -66, 76, 7, R[2]))) + g("bd", at(150, 222, bust({ top: G[1], hair: 0 }), 1.3)) + g("bk", p("M70 300L92 270H214L236 300z", "var(--pw,#FFFAF2)") + ln("M100 279H148M96 289H146M160 279H206M162 289H212", C[2], 4) + ln("M153 270V300", C[2], 3)) + g("pn", at(196, 290, pen(B[1], B[3]), 0.86)) + g("lp", at(48, 300, deskLamp(B[1]), 1.1)) + g("wd", at(270, 110, win(-44, -52, 88, 104, B[3], ""))),
    play: (s) => (A(s, ".bd", FROM(0, 30), 380, 60), A(s, ".bk", SHOW, 260, 300), A(s, ".lp", SHOW, 300, 200), A(s, ".wd", SHOW, 380, 300), A(s, ".pn", SHOW, 240, 250), A(s, ".pn", [T(-70, -8), T(-40, -8), T(-68, 0), T(-36, 0), T(0, -10), T(-14, -6), N], 1600, 450, 0, "linear"), A(s, ".bg", DROP(60), 420, 1500), 2150),
  },
  practice: {
    svg: () => g("ky", rc(20, 226, 360, 140, M[3], 8) + Array.from({ length: 9 }, (_, i) => g(`w${i}`, rc(30 + i * 38, 240, 36, 118, "var(--pw,#FFFAF2)", 4))).join("") + [0, 1, 3, 4, 5, 7].map((i) => rc(56 + i * 38, 240, 23, 70, K, 3)).join("")) + g("h1", at(120, 330, `<g transform="rotate(-6)">${openHand(B[1])}</g>`, 0.72)) + g("h2", at(282, 330, `<g transform="rotate(6)">${openHand(B[1])}</g>`, 0.72, -0.72)) + g("lp", ln("M262 74A66 66 0 1 0 262 128", TN, 13) + p("M282 132L238 134L260 96z", TN)) + tx(206, 122, "♪", TN, 62),
    play: (s) => (A(s, ".ky", FROM(0, 30), 360, 60), A(s, ".h1", [T(0, -14), T(0, 6), T(0, -14), T(20, 6), T(20, -14), T(0, 6), T(0, -14), N], 1800, 300, 0, IO), A(s, ".h2", [T(0, 6), T(0, -14), T(0, 6), T(0, -14), T(-20, 6), T(-20, -14), T(0, 6), N], 1800, 300, 0, IO), A(s, ".lp", [RO(-360), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1800, 300, 0, "linear"), 2200),
  },
  study: {
    svg: () => rc(20, 300, 360, 15, W[1], 5) + rc(44, 315, 14, 57, W[2]) + rc(342, 315, 14, 57, W[2]) + g("hd", at(196, 178, face({ hair: 1, skin: 1, mouth: "calm", eyes: "shut", brows: "calm", cut: "long" }), 0.92)) + g("bk", at(196, 314, openBook(R[0], 4), 1.36)) + [[62, 300, 100, B[1], B[2]], [66, 274, 88, G[1], G[2]], [58, 248, 94, W[0], W[1]]].map((q) => g("st", lying(q[0] as number, q[1] as number, q[2] as number, q[3] as string, q[4] as string))).join("") + g("cp", at(342, 300, cup(B[0], B[1]), 0.8)) + [334, 350].map((x) => g("sm", ln(`M${x} 224C${x - 8} 212 ${x + 8} 202 ${x} 190`, C[2], 5))).join(""),
    play: (s) => (A(s, ".st", DROP(70), 380, 60, 140), A(s, ".bk", FROM(0, 40), 420, 300), A(s, ".hd", [T(-6, 0), T(6, 2), T(-6, 0), T(6, 4), N], 1800, 350, 0, IO), A(s, ".cp", SHOW, 260, 500), A(s, ".sm", [T(0, 10, { opacity: 0 }), T(0, -8, { opacity: 1 }), T(0, 10, { opacity: 0 }), { transform: "none", opacity: 1 }], 1300, 800, 150), 2250),
  },
  teach: {
    svg: () => at(210, 372, table(330, 110)) + at(88, 372, man({ f: true, k: "a", cut: "bun", hair: 0, top: R[0], a: [-58, 34], c: [-20, 60] }), 0.98) + g("k", at(226, 372, man({ f: true, k: "b", child: true, cut: "curly", hair: 0, top: B[1], a: [-40, 70], c: [-30, 60] }), 0.84)) + rc(36, 262, 348, 13, W[1], 4) + rc(50, 275, 12, 97, W[2]) + rc(358, 275, 12, 97, W[2]) + g("bw", at(178, 262, p("M-58 -46H58C56 -10 34 0 0 0S-56 -10 -58 -46z", B[0]) + el(0, -46, 58, 10, C[0])) + g("sp", ln("M192 220L222 160", W[2], 8), [192, 220])) + g("eg", at(292, 262, milk(), 0.52) + el(334, 249, 11, 14, C[1]) + el(358, 249, 11, 14, C[0])),
    play: (s) => (A(s, ".a", FROM(-30, 0), 380, 60), A(s, ".k", FROM(30, 0), 380, 180), A(s, ".bw", FROM(0, -20), 360, 400), A(s, ".eg", FROM(20, 0), 360, 550), A(s, ".sp", [RO(-20), RO(20), RO(-20), RO(20), RO(-20), RO(10), N], 1600, 700, 0, IO), A(s, ".ah", [N, RO(8), RO(8), N], 1300, 800), A(s, ".bh", [N, RO(-8), RO(-8), N], 1300, 900), 2350),
  },
  science: {
    svg: () => g("at", at(200, 118, atom(96))) + g("f1", at(110, 372, flask(R[0]), 1.06)) + g("f2", at(286, 372, rc(-24, -120, 48, 120, S[0], 22, 'opacity=".75"') + g("lq", rc(-24, -66, 48, 66, G[0], 22)) + rc(-30, -126, 60, 11, M[1], 4)) + at(348, 372, rc(-18, -90, 36, 90, S[0], 16, 'opacity=".75"') + g("lq", rc(-18, -54, 36, 54, B[1], 16)) + rc(-23, -95, 46, 10, M[1], 4))) + [[110, 196, 8], [122, 168, 6], [286, 230, 7]].map((q) => g("bb", ci(q[0]!, q[1]!, q[2]!, S[1]))).join(""),
    play: (s) => (A(s, ".at", POP, 460, 60), A(s, ".eo", [RO(-160), N], 1900, 150, 0, "ease-out"), A(s, ".f1", FROM(-30, 0), 380, 400), A(s, ".f2", FROM(30, 0), 380, 500), A(s, ".lq", RISE, 620, 800, 160), A(s, ".bb", [T(0, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 1350, 160), 2150),
  },
  history: {
    svg: () => g("py", p("M22 300L150 92L278 300z", W[0]) + p("M150 92L278 300H186z", W[1]) + ln("M106 164H190M80 208H220M54 252H248", W[1], 3) + p("M222 300L300 176L378 300z", W[0]) + p("M300 176L378 300H322z", W[1])) + g("su", at(322, 92, sun(30))) + g("sc", rc(64, 312, 272, 60, C[0]) + rc(48, 304, 28, 76, C[1], 12) + rc(324, 304, 28, 76, C[1], 12) + tx(200, 354, "3000 BC", W[3], 32)),
    play: (s) => (A(s, ".py", RISE, 760, 60), A(s, ".su", POP, 420, 650), A(s, ".sc", [SC(0.12, 1, { opacity: 0 }), SC(0.12, 1, { opacity: 1, offset: 0.2 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 950, 0, IO), 1950),
  },
  language: {
    svg: () => [[66, 158, 156, 104, "A", B[1], 1, "#FFFAF2"], [334, 150, 150, 100, "ع", R[0], -1, "#FFFAF2"], [64, 340, 148, 98, "文", C[0], 1, K], [334, 340, 156, 104, "ñ", G[1], -1, "#FFFAF2"]].map((q) => g("bb", at(q[0] as number, q[1] as number, bubble(q[2] as number, q[3] as number, tx(0, 24, q[4] as string, q[7] as string, 70), q[5] as string, q[6] as number)))).join(""),
    play: (s) => (A(s, ".bb", POP, 460, 80, 330), A(s, ".bb", [N, RO(-4), RO(4), N], 520, 700, 330), 2200),
  },
  example: {
    svg: () => g("a", rc(50, 40, 300, 110, B[1], 16) + tx(200, 114, "a + b = c", "#FFFAF2", 58)) + g("ar", arrow(200, 164, 200, 218, TN, 14)) + g("b", rc(50, 236, 300, 124, C[0], 16)) + [[96, "2", R[0]], [146, "+", K], [198, "3", R[0]], [250, "=", K], [304, "5", R[0]]].map((q) => g("n", tx(q[0] as number, 320, q[1] as string, q[2] as string, 62))).join(""),
    play: (s) => (A(s, ".a", FROM(0, -24), 420, 60), A(s, ".ar", FROM(0, -30), 420, 600), A(s, ".b", FROM(0, 20), 380, 850), A(s, ".n", POP, 340, 1100, 130), 2000),
  },
  information: {
    svg: () => g("ps", rc(192, 210, 16, 162, M[1]) + rc(150, 360, 100, 12, M[2], 4)) + g("sg", ci(200, 130, 104, B[1]) + p("M200 26A104 104 0 0 1 200 234C254 200 254 60 200 26z", B[2])) + g("i", ci(200, 82, 16, "#FFFAF2") + p("M176 112H216V172H230V190H170V172H184V130H176z", "#FFFAF2")) + g("ln", at(62, 384, paper(92, 118, 4), 1)) + g("ln", at(340, 330, phone(words(3, 40, B[1]), 60, 112), 1)),
    play: (s) => (A(s, ".ps", RISE, 420, 60), A(s, ".sg", POP, 460, 350), A(s, ".i", DROP(50), 440, 750), A(s, ".ln", [SC(0.2, 0.2, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 1150, 250), 1950),
  },
  knowledge: {
    svg: () => at(176, 372, profile(B[1], B[2]), 1.62) + [[110, 196, 28, 74, R[0]], [140, 196, 24, 62, C[0]], [166, 196, 30, 80, G[0]], [198, 196, 22, 58, W[0]], [116, 108, 22, 40, C[1]], [140, 108, 28, 50, P[0]], [170, 108, 24, 44, B[0]]].map((q) => g("bk", spine(q[0] as number, q[1] as number, q[2] as number, q[3] as number, q[4] as string))).join("") + g("sh", rc(100, 196, 130, 7, C[1], 3) + rc(108, 108, 96, 7, C[1], 3)) + g("in", at(340, 80, book(R[0], R[1], 48, 62), 1, 1, 20)) + g("ar", ln("M306 96C284 110 268 116 246 120", TN, 8, 'stroke-dasharray="4 16"')),
    play: (s) => (A(s, ".sh", SHOW, 300, 200), A(s, ".bk", (i) => [{ transform: `translate(${180 - i * 14}px,${-60 - i * 6}px) rotate(50deg)`, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }], 620, 350, 170), A(s, ".ar", SHOW, 260, 300), A(s, ".in", [T(30, -20, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1500), 2150),
  },
  skill: {
    svg: () => at(200, 372, man({ f: true, top: B[1], a: [-50, -80], c: [-50, -80] }), 0.94) + [[104, 158, R[0]], [138, 74, G[0]], [200, 40, "#D98055"], [262, 74, B[0]], [296, 158, P[0]]].map((q, i) => g(`b${i}`, ci(q[0] as number, q[1] as number, 21, q[2] as string) + ci((q[0] as number) - 7, (q[1] as number) - 7, 6, "#ffffff55"))).join("") + dr("M104 190C60 30 340 30 296 190", C[2], 3, "tr"),
    play: (s) => { const way = [[104, 158], [138, 74], [200, 40], [262, 74], [296, 158]]; [0, 1, 2, 3, 4].forEach((i) => { const o = way[i]!; const k = Array.from({ length: 11 }, (_, j) => { const q = way[(i + j) % 5]!; const wrap = (i + j) % 5 === 0 && j > 0; return T(q[0]! - o[0]!, q[1]! - o[1]! + (wrap ? 30 : 0), { easing: "linear" }); }); A(s, `.b${i}`, k, 2100, 100, 0, "linear"); }); A(s, ".tr", SHOW, 200, 60); bend(s, ".mb", [60, 90, 60, 90, 60, 90], 2100, 100); bend(s, ".md", [-60, -90, -60, -90, -60, -90], 2100, 100); return 2250; },
  },
  subject: {
    svg: () => [[108, 112, R[0], tx(0, 24, "+ ×", "#FFFAF2", 62)], [292, 112, G[1], at(0, 50, flask(C[1]), 0.7)], [108, 290, B[1], at(0, 0, globe(46))], [292, 290, W[0], at(-6, 8, el(0, 0, 50, 40, C[0]) + ci(-24, -8, 9, R[0]) + ci(0, -20, 9, B[1]) + ci(24, -8, 9, G[1]) + el(20, 18, 12, 9, W[0]))]].map((q, i) => g(i ? "o" : "on", rc((q[0] as number) - 80, (q[1] as number) - 76, 160, 152, q[2] as string, 18) + at(q[0] as number, q[1] as number, q[3] as string))).join("") + g("ht", at(184, 44, ci(0, 0, 27, "var(--pw,#FFFAF2)") + heart(16, R[0]))),
    play: (s) => (A(s, ".on", POP, 400, 60), A(s, ".o", POP, 400, 250, 200), A(s, ".on", [N, SC(1.08), SC(1.08), N], 700, 1200), A(s, ".ht", POP, 420, 1450), 2050),
  },
  page: {
    svg: () => at(200, 372, p("M-176 -20C-120 -44 -40 -40 0 -12C40 -40 120 -44 176 -20V-236C120 -258 40 -254 0 -226C-40 -254 -120 -258 -176 -236z", B[1]) + p("M-166 -34C-116 -54 -40 -50 0 -24V-226C-40 -252 -116 -256 -166 -240z", C[0]) + p("M166 -34C116 -54 40 -50 0 -24V-226C40 -252 116 -256 166 -240z", "var(--pw,#FFFAF2)")) + [0, 1, 2, 3].map((i) => ln(`M52 ${168 + i * 28}C90 ${158 + i * 28} 130 ${160 + i * 28} 172 ${172 + i * 28}`, C[2], 6)).join("") + g("no", tx(292, 226, "10", R[0], 74)) + g("tn", p("M200 146C230 108 280 90 330 108L340 300C290 288 236 300 200 342z", "var(--pw,#FFFAF2)") + ln("M232 164C262 142 290 136 314 140M234 200C264 178 292 172 318 176", C[2], 6), [200, 250], 'opacity="0"') + ln("M200 146V346", C[2], 4) + g("rb", p("M252 122H282V60L267 74L252 60z", R[0]).replace("V60L267 74L252 60z", "V84L267 98L252 84z")),
    play: (s) => (A(s, ".tn", [{ transform: "none", opacity: 1 }, { transform: "none", opacity: 1, offset: 0.2 }, { transform: "scaleX(.04)", opacity: 1, offset: 0.55 }, { transform: "scaleX(-.94)", opacity: 1, offset: 0.92 }, { transform: "scaleX(-.94)", opacity: 0 }], 1300, 60, 0, IO), A(s, ".no", POP, 440, 1000), 1750),
  },
  paper: {
    svg: () => [[-9, C[2], 0], [-4, C[1], 1], [3, "var(--pw,#FFFAF2)", 2]].map((q) => g("p" + q[2], at(182, 200, `<g transform="rotate(${q[0]})">${rc(-112, -156, 224, 312, q[1] as string, 4)}${q[2] === 2 ? [-104, -62, -20, 22, 64, 106].map((y) => rc(-92, y, 184, 3, C[1])).join("") + ln("M-72 -150V150", P[0], 2.5) : ""}</g>`))).join("") + g("bl", at(338, 330, p("M-38 6L-30 -28L-4 -40L26 -34L40 -6L32 26L4 40L-28 32z", C[0]) + p("M-30 -28L-8 -10L-38 6zM26 -34L10 -6L40 -6zM-28 32L-8 -10L10 -6L4 40z", C[2]))),
    play: (s) => (A(s, ".p0", FROM(-60, 30), 420, 60), A(s, ".p1", FROM(-60, 30), 420, 280), A(s, ".p2", FROM(-60, 30), 420, 500), A(s, ".bl", [{ transform: "translate(-60px,-180px) rotate(-160deg)", opacity: 0 }, { transform: "translate(-10px,0) rotate(-20deg)", opacity: 1, offset: 0.6 }, { transform: "translate(-4px,-22px)", offset: 0.8 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 950), 1950),
  },
  pen: {
    svg: () => dr("M40 338C64 296 92 296 88 326C86 352 120 338 132 316C146 292 172 300 164 326C160 346 178 350 194 330", B[1], 9) + g("pn", at(200, 330, `<g transform="rotate(38)">${p("M0 0L-17 -46H17z", M[0]) + p("M0 0L-5 -14H5z", K) + rc(-17, -250, 34, 206, B[1], 8) + rc(3, -250, 14, 206, B[2], 6) + rc(-19, -146, 38, 14, W[0], 3) + rc(-19, -262, 38, 20, B[3], 6) + rc(17, -246, 9, 80, W[0], 4)}</g>`)),
    play: (s) => (A(s, ".pn", [T(-156, 8), T(-110, -8, { easing: "linear" }), T(-74, -10, { easing: "linear" }), T(-32, -8, { easing: "linear" }), N], 1500, 200, 0, "linear"), A(s, ".dr", DRAW, 1500, 200, 0, "linear"), 1850),
  },
  note: {
    svg: () => rc(20, 330, 360, 16, W[1], 5) + rc(48, 346, 14, 26, W[2]) + rc(338, 346, 14, 26, W[2]) + at(330, 330, cup(B[0], B[1]), 1) + g("nt", at(170, 330, `<g transform="rotate(-5)">${p("M-106 -218H106V-30L72 0H-106z", P[0]) + p("M106 -30L72 0V-30z", P[1]) + tx(-8, -154, "Back at 6", K, 38) + rc(-84, -124, 160, 8, "#0000002b", 4) + rc(-84, -100, 130, 8, "#0000002b", 4) + at(-56, -56, heart(20, R[0]))}</g>`)) + g("pn", at(170, 100, pin(0.7, R[0], R[1]))),
    play: (s) => (A(s, ".nt", [{ transform: "translate(60px,-120px) rotate(14deg)", opacity: 0 }, { transform: "translate(-20px,-50px) rotate(-8deg)", opacity: 1, offset: 0.5 }, { transform: "none", opacity: 1 }], 1000, 60, 0, IO), A(s, ".pn", DROP(70), 420, 1000), A(s, ".nt", [N, RO(-1.6), RO(1), N], 480, 1350), 1950),
  },
  sentence: {
    svg: () => [["My", 66, 82, R[0]], ["cat", 160, 88, B[1]], ["is", 246, 66, G[1]], ["big", 332, 86, W[1]]].map((q) => g("w", rc((q[1] as number) - (q[2] as number) / 2, 126, q[2] as number, 74, q[3] as string, 12) + tx(q[1] as number, 178, q[0] as string, "#FFFAF2", 42))).join("") + g("dt", ci(388, 192, 9, TN)) + dr("M26 226H374", TN, 9) + g("cp", ln("M52 108L52 86", "none", 0) + arrow(56, 62, 56, 108, TN, 9)) + g("dg", at(200, 372, cat(), 1.02)),
    play: (s) => (A(s, ".w", (i) => [T([60, -40, 50, -30][i]!, [-90, 90, 70, -80][i]!, { opacity: 0 }), { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }], 620, 100, 260), A(s, ".dt", POP, 300, 1300), A(s, ".dr", DRAW, 420, 1450), A(s, ".cp", FROM(0, -20), 320, 1500), A(s, ".dg", FROM(0, 30), 420, 1500), 2050),
  },
  university: {
    svg: () => g("bl", rc(30, 220, 340, 140, C[0]) + rc(20, 352, 360, 20, C[2], 3) + [54, 98, 278, 322].map((x) => rc(x, 246, 26, 42, B[1], 3) + rc(x, 304, 26, 36, B[1], 3)).join("") + rc(138, 204, 124, 156, C[1]) + p("M126 208L200 156L274 208z", C[2]) + [148, 178, 208, 238].map((x) => rc(x, 212, 14, 128, "var(--pw,#FFFAF2)")).join("") + rc(184, 288, 32, 72, W[3])) + g("dm", p("M148 172C148 96 252 96 252 172z", B[0]) + p("M206 116C240 120 252 140 252 172H216C222 150 220 130 206 116z", B[1]) + rc(194, 92, 12, 28, C[2]) + ci(200, 88, 9, W[0])) + g("cp", at(312, 96, gradCap(), 0.66)),
    play: (s) => (A(s, ".bl", RISE, 620, 60), A(s, ".dm", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 550), A(s, ".cp", [{ transform: "translate(-60px,120px) rotate(-40deg)", opacity: 0 }, { transform: "translate(4px,-20px) rotate(12deg)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 900, 1000), 2000),
  },
  college: {
    svg: () => g("hs", rc(40, 214, 320, 158, R[0]) + rc(284, 214, 76, 158, R[1]) + p("M28 218L60 178H340L372 218z", B[3]) + [60, 106, 268, 314].map((x) => win(x, 240, 30, 44)).join("") + [60, 106, 268, 314].map((x) => win(x, 304, 30, 40)).join("")) + g("tw", rc(158, 110, 84, 262, R[1]) + p("M146 114L200 44L254 114z", B[3]) + at(200, 156, clock(28, 8, 0, W[3])) + p("M178 372V312A22 22 0 0 1 222 312V372z", W[3])) + g("s1", at(80, 372, man({ k: "a", top: B[0], a: [10, 30], c: [-14, 20], l: [20, 4], n: [-18, 14], back: rc(-46, -84, 30, 58, G[1], 10) }), 0.5)) + g("s2", at(134, 372, man({ k: "b", cut: "long", hair: 1, top: C[0], a: [10, 30], c: [-14, 20], l: [-14, 14], n: [20, 4], back: rc(-46, -84, 30, 58, W[0], 10) }), 0.48)),
    play: (s) => (A(s, ".hs", RISE, 560, 60), A(s, ".tw", RISE, 560, 300), walk(s, "a", -100, 1300, 700, 5), walk(s, "b", -110, 1300, 850, 5), A(s, ".s1", SHOW, 200, 700), A(s, ".s2", SHOW, 200, 850), 2200),
  },
  library: {
    svg: () => rc(24, 30, 352, 342, W[2], 7) + rc(38, 44, 324, 314, W[3]) + [132, 226, 320].map((y) => rc(38, y, 324, 13, W[1])).join("") + [132, 226, 320].map((y, r) => g("rw", Array.from({ length: 10 }, (_, i) => { const h = [66, 74, 58, 70, 62, 76, 60, 72, 64, 70][(i + r * 3) % 10]!; return (r === 1 && i === 6) ? "" : spine(44 + i * 31.4, y, 28, h, [R[0], B[1], G[1], C[1], W[0], B[0], P[0], G[0]][(i * 3 + r * 2) % 8]!); }).join(""))).join("") + g("bk", at(246, 226, spine(-14, 0, 28, 72, R[0]))) + rc(38, 333, 324, 25, W[2]) + g("ld", ln("M312 366L286 60M352 366L326 60", W[0], 9) + [100, 150, 200, 250, 300, 344].map((y) => ln(`M${290 + (y - 60) * 0.085} ${y}h40`, W[0], 7)).join("")),
    play: (s) => (A(s, ".rw", FROM(-40, 0), 460, 60, 220), A(s, ".ld", FROM(60, 0), 560, 650, 0, IO), A(s, ".bk", [T(0, 0, { opacity: 0 }), { transform: "translateY(-6px) scale(1.18)", opacity: 1 }, { transform: "translateY(-6px) scale(1.18)", opacity: 1 }, { transform: "none", opacity: 1 }], 900, 1150), 2150),
  },
  education: {
    svg: () => [[70, 372, 104, B[1], B[2]], [170, 372, 96, R[0], R[1]], [170, 346, 96, G[1], G[2]], [268, 372, 92, W[0], W[1]], [268, 346, 92, B[0], B[1]], [268, 320, 92, P[0], P[1]]].map((q) => g("bk", lying(q[0] as number, q[1] as number, q[2] as number, q[3] as string, q[4] as string))).join("") + at(264, 294, man({ k: "a", top: G[1], top2: G[2], a: [30, 10], c: [-20, 10], l: [16, 2], n: [-16, 10], cut: "short" }), 0.5) + g("cp", at(266, 160, gradCap(), 0.3)) + g("dr", at(360, 372, rc(-34, -250, 68, 250, "#F3C9A8") + p("M-34 -250L-60 -236V14L-34 0z", B[1])).replace("V14L", "V0L")) + g("ry", at(352, 80, ln("M-50 20L-70 8M-30 0L-42 -22M0 -8V-32", TN, 8))),
    play: (s) => (A(s, ".bk", DROP(60), 340, 60, 110), A(s, ".a", [T(-196, 52), T(-150, 30), T(-98, 26), T(-60, 4), N], 1300, 500, 0, IO), A(s, ".al", [RO(24), RO(-24), RO(24), RO(-24), N], 1300, 500), A(s, ".an", [RO(-24), RO(24), RO(-24), RO(24), N], 1300, 500), A(s, ".cp", [T(0, -70, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1650), A(s, ".dr", SHOW, 380, 1300), A(s, ".ry", SHOW, 240, 1800), 2150),
  },
  course: {
    svg: () => g("pg", rc(30, 60, 226, 250, C[0], 12) + rc(30, 60, 226, 50, R[0], 12) + rc(30, 90, 226, 20, R[0]) + at(143, 99, chefHat(), 0.001) + tx(143, 98, "1  2  3  4", "#FFFAF2", 30)) + [[70, 146], [128, 146], [186, 146], [70, 204], [128, 204], [186, 204], [70, 262], [128, 262]].map((q, i) => rc(q[0]! - 19, q[1]! - 19, 40, 40, C[1], 8) + (i < 6 ? g("tk", tick(q[0]! + 1, q[1]! + 1, 12, G[1], 8)) : "")).join("") + g("ct", at(278, 306, certificate(190, 130))) + g("ch", at(318, 210, chefHat(), 1.05)),
    play: (s) => (A(s, ".pg", FROM(0, 30), 360, 60), A(s, ".tk .dr", DRAW, 240, 450, 170), A(s, ".ct", [{ transform: "translateY(60px) rotate(8deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 460, 1450), A(s, ".ch", DROP(70), 440, 1650), 2150),
  },
};
