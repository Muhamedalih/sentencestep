/* Stage 25, part 3: how strong is it, how clear is it */
import { A, at, B, bend, C, ci, clip, DRAW, DROP, el, G, g, K, ln, M, man, N, P, p, POP, R, rc, RO, S, SC, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { book, bubble, bust, cake, camera, candle, car, clock, cross, drop, face, gem, glass, glint, heart, lock, pen, priceTag, profile, shirt, shoe, star, thermo, tick, week } from "../props";
import { bouquet, guess, pillJar, seated, wall } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const text = (x: number, y: number, n: number, w: number, c: string = M[0], gap = 18) => Array.from({ length: n }, (_, i) => ln(`M${x} ${y + i * gap}H${x + (i === n - 1 ? w * 0.6 : w)}`, c, 6)).join("");
/** A mushroom of light under a lamp, from (x, y) down. */
const beam = (x: number, y: number, w: number, h: number) => p(`M${x - 12} ${y}H${x + 12}L${x + w / 2} ${y + h}H${x - w / 2}z`, "#FFFAF2", 'opacity=".2"');

/** A calendar sheet with one sign on it, by its foot. */
const sheet = (t: string) => rc(-52, -118, 104, 118, "#FFFDF8", 7) + p("M-52 -84V-111A7 7 0 0 1 -45 -118H45A7 7 0 0 1 52 -111V-84z", R[0]) + tx(0, -18, t, K, 62);

export const PICS: Record<string, Pic> = {
  plausible: {
    svg: () => g("wo", at(74, 372, man({ k: "a", top: R[0], dress: R[0], cut: "bun", hair: 0, a: [70, 50], c: [30, 60] }), 0.84)) + g("boz", at(330, 372, man({ k: "b", top: B[2], top2: B[3], legs: B[3], legs2: "#26405F", hair: 2, a: [30, 116], c: [20, 20] }), 0.88, -0.88)) + g("bu", rc(110, 14, 190, 124, "#FFFAF2", 16) + p("M130 132L116 164L164 136z", "#FFFAF2") + at(206, 112, car(B[1], B[2]), 0.62) + g("ty", rc(148, 98, 36, 15, "#FFFAF2") + p("M146 110C146 88 188 88 188 110C188 116 146 116 146 110z", K) + ci(167, 103, 6, M[1]))) + g("cl", at(206, 226, clock(38, 9, 20, "#FFFAF2"))),
    play: (s) => (A(s, ".bu", [{ transform: "scale(0)" }, { transform: "scale(1.05)" }, N ].map(O("4% 100%")), 520, 60), bend(s, ".aa", [30, 80, 60, 78], 1200, 60), A(s, ".bh", [N, RO(14), N, RO(14), N], 1000, 850), 1880),
  },
  credible: {
    svg: () => at(-32, 0, g("me", at(180, 372, man({ f: true, k: "a", top: G[1], top2: G[2], cut: "bun", hair: 0, a: [-20, 60], c: [-50, -118] }), 1.02)) + rc(96, 262, 168, 110, W[1], 4) + rc(220, 262, 44, 110, W[2]) + rc(86, 250, 188, 14, W[0], 4) + g("bk", rc(192, 226, 66, 24, R[1], 3) + rc(196, 231, 60, 12, "#FFFAF2", 2)) + g("sh", at(330, 130, p("M0 -58C18 -44 36 -40 50 -40C50 10 38 42 0 62C-38 42 -50 10 -50 -40C-36 -40 -18 -44 0 -58z", G[1]) + p("M0 -58C18 -44 36 -40 50 -40C50 10 38 42 0 62z", G[2]) + tick(0, 0, 25, "#FFFAF2", 12)))),
    play: (s) => (bend(s, ".ac", [-10, -10, -56, -46], 900, 60), bend(s, ".ad", [-10, -10, -128, -112], 900, 60), A(s, ".sh", [{ transform: "scale(0)" }, { transform: "scale(1.14)" }, N].map(O("50% 50%")), 480, 1000), 1600),
  },
  pertinent: {
    svg: () => at(210, 186, ci(0, 0, 150, "#FFFDF8") + ci(0, 0, 112, B[0]) + ci(0, 0, 72, "#FFFDF8") + ci(0, 0, 46, C[1]) + p("M0 0V-46A46 46 0 0 1 43.700 14.200z", R[0]) + p("M0 0L43.700 14.200A46 46 0 0 1 -14.200 43.700z", G[1])) + g("a0", at(212, 188, ln("M0 0L-150 70", W[2], 8) + p("M-128 58L-164 60L-186 80L-150 86L-122 74z", R[0]), 1)) + g("a1", at(218, 180, ln("M0 0L-150 -20", W[2], 8) + p("M-130 -26L-158 -40L-186 -26L-160 -10L-132 -10z", G[1]))) + g("a2", at(206, 196, ln("M0 0L-90 140", W[2], 8) + p("M-84 118L-110 142L-112 172L-88 156L-72 128z", B[2]))),
    play: (s) => (["a0", "a1", "a2"].forEach((k, i) => A(s, "." + k, [{ transform: ["translate(-90px,42px)", "translate(-110px,-15px)", "translate(-60px,94px)"][i], opacity: 0 }, { opacity: 1, offset: 0.5 }, { transform: "translate(0,0)" }], 360, 100 + i * 480, 0, "ease-in")), 1500),
  },
  inherent: {
    svg: () => [90, 200, 310].map((x, i) => g("r" + i, ln(`M${x} 360C${x - 8} 290 ${x + 8} 220 ${x} 130`, G[2], 10) + p(`M${x + 4} 250C${x + 24} 228 ${x + 44} 232 ${x + 48} 240C${x + 40} 262 ${x + 18} 264 ${x + 4} 250z`, G[1]) + p(`M${x - 4} 290C${x - 24} 268 ${x - 44} 272 ${x - 48} 280C${x - 40} 302 ${x - 18} 304 ${x - 4} 290z`, G[1]) + at(x, 96, p("M-40 -14C-44 -50 44 -50 40 -14C40 22 18 40 0 42C-18 40 -40 22 -40 -14z", [R[0], P[0], C[0]][i]!) + p("M0 42C-26 24 -30 -10 -10 -24C10 -34 26 -14 12 0C2 8 -8 0 -2 -8M40 -14C40 22 18 40 0 42C22 20 26 -6 40 -14z", [R[1], P[1], C[2]][i]!)) + g("t" + i, [[180, -1], [212, 1], [256, -1], [306, 1], [330, -1]].map((q) => p(`M${x + q[1]! * 3} ${q[0]! - 10}L${x + q[1]! * 26} ${q[0]! - 6}L${x + q[1]! * 3} ${q[0]! + 9}z`, TN)).join("")))).join(""),
    play: (s) => ([0, 1, 2].forEach((i) => (A(s, ".r" + i, [SC(1, 0.1, { opacity: 0 }), SC(1, 1.03, { opacity: 1 }), N].map(O("50% 100%")), 700, 60 + i * 200), A(s, ".t" + i, [SC(0.2, 1, { opacity: 0 }), SC(1.3, 1, { opacity: 1 }), N].map(O("50% 50%")), 440, 900 + i * 260))), 1950),
  },
  ambiguous: {
    svg: () => rc(40, 30, 320, 320, K, 6) + g("vb", p("M40 30L128 30C142 44 150 66 150 92C150 106 146 112 146 122C150 140 170 154 172 164C172 172 160 172 158 178C158 184 168 188 167 195C166 200 160 201 160 204C160 207 167 209 166 216C164 222 156 224 156 230C156 238 164 246 160 258C154 274 134 272 124 280C116 292 118 320 126 350H40zM360 30L272 30C258 44 250 66 250 92C250 106 254 112 254 122C250 140 230 154 228 164C228 172 240 172 242 178C242 184 232 188 233 195C234 200 240 201 240 204C240 207 233 209 234 216C236 222 244 224 244 230C244 238 236 246 240 258C246 274 266 272 276 280C284 292 282 320 274 350H360z", C[0])),
    play: (s) => (A(s, ".vb", [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.45 }, { opacity: 0.25, offset: 0.6 }, { opacity: 0.25, offset: 0.72 }, { opacity: 1 }], 1850, 60), 1950),
  },
  profound: {
    svg: () => at(-32, -4, at(312, 180, rc(-56, -70, 112, 140, W[2], 5) + rc(-44, -58, 88, 116, "#FFFAF2", 2) + clip("M-44 -58H44V58H-44z", at(0, 18, bust({ top: M[1], hair: 2, cut: "bun" }), 0.8))) + p("M330 110H352L368 126V148z", K) + rc(236, 292, 152, 12, W[1], 3) + rc(300, 304, 22, 68, W[2]) + candle(270, 292) + g("me", at(108, 372, seated({ k: "a", top: B[2], top2: B[3], hair: 0, lean: 24, head: 28, a: [70, 126], c: [70, 126] }, W[1], W[2]), 0.92)) + g("he", at(196, 74, heart(48, R[0]) + ln("M4 -34L-8 -14L10 2L-6 20L4 46", K, 7)))),
    play: (s) => (A(s, ".he", [SC(1.1), SC(0.96), SC(1.04), N].map(O("50% 50%")), 1100, 60), A(s, ".at", [RO(-22), RO(-22), RO(3), N], 1400, 100), A(s, ".ah", [RO(-24), RO(-24), RO(4), N], 1400, 100), A(s, ".fl", [SC(1), SC(0.92, 1.12), SC(1.04, 0.94), SC(1), SC(0.95, 1.08), N].map(O("50% 100%")), 1700, 60), 1800),
  },
  superficial: {
    svg: () => rc(20, 150, 360, 222, W[2]) + rc(20, 150, 360, 22, G[1]) + rc(20, 172, 360, 28, W[0]) + g("sc", p("M150 150H262C256 176 236 188 206 188S156 176 150 150z", "#3A2B2B")) + [[80, 300], [164, 330], [250, 292], [334, 322]].map((q, i) => at(q[0]!, q[1]!, book([R[0], B[1], G[1], R[0]][i]!, [R[1], B[2], G[2], R[1]][i]!, 48, 62))).join("") + g("sh", at(232, 158, `<g transform="rotate(28)">${rc(-6, -126, 12, 116, W[1], 4)}${rc(-22, -136, 44, 13, W[1], 6)}${p("M-22 -14H22V18C22 34 10 44 0 48C-10 44 -22 34 -22 18z", M[1])}</g>`)),
    play: (s) => (A(s, ".sh", [{ transform: "translate(50px,-60px)" }, { transform: "translate(0,0)" }, { transform: "translate(-30px,-4px) rotate(-10deg)" }, { transform: "translate(30px,-40px) rotate(14deg)" }, N].map(O("30% 90%")), 1500, 60), A(s, ".sc", [SC(0.2, 0), SC(0.6, 0.6), N].map(O("50% 0%")), 1100, 300), 1700),
  },
  robust: {
    svg: () => g("wa", at(246, 372, wall(200, 250))) + g("b0", at(116, 150, ci(0, 0, 17, M[2]) + ci(-5, -5, 5, M[1]))) + g("b1", at(96, 246, ci(0, 0, 17, M[2]) + ci(-5, -5, 5, M[1]))) + g("b2", at(120, 342, ci(0, 0, 17, M[2]) + ci(-5, -5, 5, M[1]))) + g("hi", ln("M136 122L118 104M138 176L122 192M136 218L116 206M136 274L120 288M136 312L120 302", TN, 8)),
    play: (s) => (["b0", "b1", "b2"].forEach((k, i) => A(s, "." + k, [T(-120, -40, { opacity: 0 }), T(8 + i * 4, 4, { opacity: 1, offset: 0.45 }), T(-24, -24, { offset: 0.7 }), N], 700, 60 + i * 420, 0, "linear")), A(s, ".wa", [N, T(3, 0), N, N, T(3, 0), N, N, T(3, 0), N], 1300, 340), A(s, ".hi", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 1000, 400), 1750),
  },
  negligible: {
    svg: () => at(104, 246, shirt(B[1], B[2]), 1.06) + at(296, 246, shirt(B[1], B[2]), 1.06) + g("p0", at(24, 304, priceTag("20.00", G[1], 146))) + g("p1", at(216, 304, priceTag("20.01", G[1], 146))) + g("co", at(200, 58, ci(0, 0, 20, "#D98055") + ci(0, 0, 14, "#B9683F") + tx(0, 8, "1", "#FFFAF2", 22))),
    play: (s) => (A(s, ".p0", [{ transform: "rotate(30deg)", opacity: 0 }, { opacity: 1 }].map(O("6% 50%")), 440, 60), A(s, ".p1", [{ transform: "rotate(30deg)", opacity: 0 }, { opacity: 1 }].map(O("6% 50%")), 440, 440), A(s, ".co", [{ transform: "scale(0)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }, T(0, -8), N], 900, 850), 1800),
  },
  marginal: {
    svg: () => at(110, 340, thermo(0.8, R[0], 250)) + at(290, 340, thermo(0.75, R[0], 250)) + g("pi", at(200, 330, rc(-34, -15, 68, 30, "#FFFDF8", 15) + p("M0 -15H19A15 15 0 0 1 19 15H0z", R[0]))) + g("ar", ln("M160 260H236", TN, 9) + ln("M216 242L238 260L216 278", TN, 9)) + g("li", guess("M70 166H350", TN, 6)),
    play: (s) => (A(s, ".pi", DROP(90), 460, 60), A(s, ".ar", WIPE("l"), 400, 460), A(s, ".lv", [SC(1, 1.06), SC(1, 1.06), N].map(O("50% 100%")), 1000, 700), A(s, ".li", SHOW, 400, 1200), 1700),
  },
  conditional: {
    svg: () => rc(28, 26, 186, 250, "#FFFDF8", 5) + rc(48, 50, 96, 16, B[1], 4) + text(48, 92, 4, 146) + ln("M48 238C64 214 72 256 88 230S112 242 124 230", K, 5) + g("lo", at(290, 180, lock(M[1], M[2], true), 1)) + g("ck", rc(222, 262, 154, 96, "#FFFDF8", 6) + at(262, 310, heart(26, R[0]) + ln("M-26 0H-12L-4 -12L6 12L12 0H26", "#FFFAF2", 5)) + tick(334, 308, 24, G[1], 12)) + g("ar", `<path d="M124 292C124 330 160 330 204 322" fill="none" stroke="${TN}" stroke-width="9" stroke-linecap="round"/>` + ln("M184 304L208 322L188 342", TN, 9)),
    play: (s) => (A(s, ".ar", WIPE("l"), 460, 200), A(s, ".ck", [{ transform: "scale(.5)", opacity: 0 }, { transform: "scale(1.06)", opacity: 1 }, N], 440, 560), A(s, ".dr", DRAW, 300, 950), A(s, ".lo", [N, T(-4, 0), T(4, 0), N, SC(1.12), N].map(O("50% 50%")), 700, 1200), 1950),
  },
  contradictory: {
    svg: () => at(84, 372, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [70, 40], c: [20, 20] }), 0.76) + at(316, 372, man({ k: "b", top: W[1], dress: W[1], cut: "bun", hair: 1, a: [70, 40], c: [20, 20] }), 0.76, -0.76) + g("b0", at(84, 128, bubble(150, 106, at(0, 28, car(R[0], R[1]), 0.5), "#FFFAF2"))) + g("b1", at(316, 128, bubble(150, 106, at(0, 28, car(B[1], B[2]), 0.5, -0.5), "#FFFAF2", -1))) + g("ar", ln("M172 206H232M214 188L236 206L214 224", R[0], 10) + ln("M228 254H168M186 236L164 254L186 272", B[1], 10)),
    play: (s) => (A(s, ".b0", POP, 460, 60), bend(s, ".aa", [20, 80, 70], 600, 60), A(s, ".b1", POP, 460, 600), bend(s, ".ba", [20, 80, 70], 600, 600), A(s, ".ar", [SC(0.2, 1, { opacity: 0 }), SC(1.2, 1, { opacity: 1 }), SC(0.9, 1), SC(1.1, 1), N].map(O("50% 50%")), 800, 1050), 1900),
  },
  indefinite: {
    svg: () => at(130, 366, `${p("M-110 -150L0 -210L110 -150z", C[1])}${rc(-104, -150, 208, 20, C[2])}${rc(-96, -130, 192, 110, C[0])}${[-84, -44, 20, 60].map((x) => rc(x, -130, 22, 110, C[1])).join("")}${rc(-110, -20, 220, 20, C[2])}${rc(-17, -86, 34, 66, W[3])}`) + g("sg", at(130, 290, ln("M-34 -34L0 -64L34 -34", M[1], 5) + rc(-56, -36, 112, 42, R[0], 5) + tx(0, -6, "CLOSED", "#FFFAF2", 25))) + g("ca", at(312, 330, sheet("?"))) + g("p0", at(300, 96, `<g transform="rotate(-16)">${rc(-34, -40, 68, 76, "#FFFDF8", 4)}${rc(-34, -40, 68, 18, R[0], 3)}</g>`)) + g("p1", at(362, 142, `<g transform="rotate(20)">${rc(-24, -28, 48, 54, "#FFFDF8", 4)}${rc(-24, -28, 48, 13, R[0], 3)}</g>`)),
    play: (s) => (A(s, ".sg", DROP(60), 440, 60), A(s, ".p0", [{ transform: "translate(12px,150px)", opacity: 0 }, { opacity: 1 }], 700, 400), A(s, ".p1", [{ transform: "translate(-50px,110px)", opacity: 0 }, { opacity: 1 }], 700, 750), A(s, ".ca", [N, SC(1, 0.96), N, SC(1, 0.96), N, SC(1.05), N].map(O("50% 0%")), 1400, 400), 1900),
  },
  notable: {
    svg: () => rc(0, 290, 400, 82, B[1]) + ln("M30 322H100M180 340H270M310 316H372", B[0], 6) + `<path d="M20 290C110 190 290 190 380 290" fill="none" stroke="${W[2]}" stroke-width="20"/><path d="M20 250C110 150 290 150 380 250" fill="none" stroke="${W[1]}" stroke-width="10"/>` + ln("M20 296V244M80 252V206M140 226V182M200 218V172M260 226V182M320 252V206M380 296V244", W[1], 9) + ln("M120 240V340M280 240V340", W[3], 13) + g("st", at(200, 84, star(50, R[0]))) + g("gl", at(120, 70, glint(16)) + at(288, 56, glint(20)) + at(280, 130, glint(12))),
    play: (s) => (A(s, ".st", [{ transform: "scale(0) rotate(-90deg)" }, { transform: "scale(1.16)" }, N].map(O("50% 50%")), 700, 200), A(s, ".gl", [{ transform: "scale(0)" }, { transform: "scale(1.2)" }, { transform: "scale(.7)" }, N].map(O("50% 50%")), 900, 800), 1750),
  },
  insightful: {
    svg: () => rc(26, 30, 210, 300, "#FFFDF8", 5) + text(48, 66, 12, 166, M[0], 21) + g("le", ci(212, 190, 84, "#1F2B45") + at(212, 186, gem(44)) + `<circle cx="212" cy="190" r="84" fill="none" stroke="${M[1]}" stroke-width="15"/>` + ln("M274 252L350 330", W[2], 24)) + g("gl", at(262, 140, glint(13)) + at(168, 226, glint(11))),
    play: (s) => (A(s, ".le", [T(-110, -100), T(-60, -30), T(20, 10), N], 1100, 60), A(s, ".gl", [{ transform: "scale(0)" }, { transform: "scale(1.3)" }, { transform: "scale(.7)" }, N].map(O("50% 50%")), 700, 1100), 1850),
  },
  perceptive: {
    svg: () => g("fa", at(112, 208, face({ hair: 1, cut: "short", top: B[1], mouth: "smile", eyes: "open", brows: "sad" }), 0.86)) + g("te", at(80, 224, drop(9, S[1]))) + g("w2", at(326, 372, man({ k: "a", top: R[0], dress: R[0], cut: "bun", hair: 0, head: 6, a: [96, -10], c: [20, 20] }), 0.98, -0.98)) + g("lo", guess("M284 104L108 216", TN, 7)) + g("ri", `<circle cx="82" cy="222" r="26" fill="none" stroke="${TN}" stroke-width="7"/>`),
    play: (s) => (A(s, ".te", [T(0, -14, { opacity: 0 }), { opacity: 1 }], 500, 200), A(s, ".lo", WIPE("r"), 500, 600), A(s, ".ri", [{ transform: "scale(2)", opacity: 0 }, { transform: "scale(.9)", opacity: 1 }, N].map(O("50% 50%")), 460, 1000), bend(s, ".aa", [20, 20, 104, 92], 900, 900), 1900),
  },
  imperative: {
    svg: () => g("we", week("vvvvvvv", 10, 36, 50)) + g("pi", at(130, 350, pillJar(R[0], R[1]), 1.24)) + g("gl", at(236, 350, glass(110, 0.8))) + g("mk", rc(316, 160, 34, 120, R[0], 10) + ci(333, 318, 21, R[0])),
    play: (s) => (A(s, ".wk", SHOW, 200, 60, 170), A(s, ".mk", [SC(0), SC(1.2), SC(1), SC(1.14), SC(1), SC(1.1), N].map(O("50% 100%")), 1300, 500), A(s, ".pi", [N, RO(-5), RO(5), N], 500, 1200), 1900),
  },
  intuitive: {
    svg: () => at(168, 190, `<g transform="rotate(-6)">${rc(-122, -152, 244, 304, M[3], 18)}${rc(-108, -138, 216, 276, "#FFFDF8", 8)}</g>`) + g("i0", rc(76, 72, 82, 82, G[1], 18) + p("M94 98C94 92 100 88 104 88L114 104L106 110C110 122 118 130 128 134L134 126L148 136C148 142 144 146 138 146C112 144 94 122 94 98z", "#FFFAF2")) + g("i1", rc(170, 62, 82, 82, R[0], 18) + at(211, 104, heart(24, "#FFFAF2"))) + g("i2", rc(86, 168, 82, 82, B[1], 18) + at(127, 210, camera(), 0.34)) + g("i3", rc(180, 158, 82, 82, W[1], 18) + p("M208 176L246 199L208 222z", "#FFFAF2")) + g("ha", at(284, 296, `<g transform="rotate(-38)">${p("M-14 -84C-14 -100 12 -100 12 -84V-34C24 -38 30 -32 32 -26C42 -30 50 -22 50 -12V24C50 48 36 62 14 62H-6C-24 62 -34 48 -44 26L-56 0C-60 -12 -44 -20 -36 -10L-14 14z", SKIN[0]![0])}${rc(-18, 60, 56, 34, R[0], 5)}</g>`)) + g("tk", tick(330, 110, 36, G[0], 15)),
    play: (s) => (A(s, ".ha", [T(70, 60), T(6, 8), T(-6, -6), N], 700, 60), A(s, ".i3", [N, N, SC(0.88), SC(1.08), N].map(O("50% 50%")), 700, 400), A(s, ".tk", POP, 440, 1000), 1550),
  },
  obscure: {
    svg: () => rc(20, 150, 360, 14, W[1], 3) + rc(20, 346, 360, 16, W[1], 3) + [0, 1, 2, 3, 4, 5].map((i) => rc(130 + i * 38, 40 + (i % 3) * 8, 32, 110 - (i % 3) * 8, [R[0], B[1], G[1], W[2], R[0], B[2]][i]!, 3) + rc(136 + i * 38, 70, 20, 6, "#FFFAF2")).join("") + beam(240, -6, 260, 156) + g("bk", at(130, 346, rc(-27, -128, 54, 128, M[2], 3) + rc(-17, -100, 34, 40, M[1], 2) + tx(0, -70, "?", "#FFFAF2", 32))) + ln("M20 164V346M20 200C50 200 70 180 72 164M20 236C70 230 106 200 110 164M20 270C36 236 34 200 20 164M56 226L20 164M92 190L20 164", M[1], 3) + g("du", [[176, 340], [200, 342], [92, 340], [120, 212], [140, 214]].map((q) => ci(q[0]!, q[1]!, 5, M[1])).join("")),
    play: (s) => (A(s, ".bk", [{ opacity: 0 }, { opacity: 1 }], 900, 200), A(s, ".du", [T(0, -30, { opacity: 0 }), T(10, -14, { opacity: 1 }), N], 1500, 200), 1800),
  },
  integral: {
    svg: () => g("a", p("M40 50H200V110C216 102 234 112 234 130S216 158 200 150V200H140C148 216 138 234 120 234S92 216 100 200H40z", P[0]) + at(110, 176, man({ f: true, k: "a", top: "#FFFDF8", dress: "#FFFDF8", cut: "bun", hair: 0, a: [10, 0], c: [-10, 0] }), 0.36) + at(150, 176, man({ f: true, k: "b", top: K, top2: "#3D3B46", legs: K, legs2: K, hair: 1, a: [10, 0], c: [-10, 0] }), 0.38)) + g("b", p("M204 50H360V200H300C308 184 298 166 280 166S252 184 260 200H204V154C222 160 238 148 238 130S222 100 204 106z", B[0]) + at(296, 160, cake(), 0.5)) + g("c", p("M40 204H96C90 222 102 238 120 238S150 222 144 204H200V260C184 252 166 262 166 280S184 308 200 300V350H40z", G[0]) + at(108, 320, bouquet(), 0.9)) + g("d", p("M204 204H256C250 188 262 170 280 170S310 188 304 204H360V350H204V304C188 312 170 298 170 280S188 248 204 256z", R[0]) + at(286, 284, `${el(-26, 34, 20, 15, "#FFFAF2")}${el(30, 24, 20, 15, "#FFFAF2")}${p("M-14 34V-46L42 -56V24H32V-28L-4 -20V34z", "#FFFAF2")}`)),
    play: (s) => (A(s, ".d", [{ transform: "translate(60px,60px) rotate(20deg)", opacity: 0 }, { transform: "translate(50px,46px) rotate(16deg)", opacity: 1 }, T(-6, -6), N], 1200, 200), ["a", "b", "c"].forEach((k) => A(s, "." + k, [N, SC(1.03), N].map(O("50% 50%")), 400, 1250)), 1700),
  },
  legitimate: {
    svg: () => g("sh", at(116, 330, shoe(R[0], R[1]), 1.24) + p("M42 326L84 340L128 326L186 342L210 330L204 352H42z", C[0]) + p("M96 322L118 300L140 320z", K)) + g("re", rc(214, 40, 150, 210, "#FFFDF8", 3) + p("M214 248L229 262L244 248L259 262L274 248L289 262L304 248L319 262L334 248L349 262L364 248V240H214z", "#FFFDF8") + text(234, 70, 4, 108, M[0], 22) + tx(312, 176, "$60", K, 34)) + g("se", at(254, 212, `<g transform="rotate(-14)"><circle r="31" fill="none" stroke="${G[1]}" stroke-width="8"/>${tick(0, 0, 16, G[1], 8)}</g>`)) + g("mk", ln("M60 236L46 212M108 222V194M156 238L172 214", TN, 9)),
    play: (s) => (A(s, ".sh", [T(-60, 0, { opacity: 0 }), { opacity: 1 }], 460, 60), A(s, ".mk", POP, 360, 460), A(s, ".re", [T(0, -60, { opacity: 0 }), { opacity: 1 }], 460, 700), A(s, ".se", [{ transform: "scale(2)", opacity: 0 }, { transform: "scale(.92)", opacity: 1 }, N].map(O("50% 50%")), 420, 1200), 1720),
  },
  adverse: {
    svg: () => g("pi", at(80, 330, pillJar(B[1], B[2]), 1.1)) + g("fa", at(270, 204, face({ hair: 0, cut: "short", top: G[1], mouth: "sad", eyes: "open", brows: "sad" }), 0.94)) + g("sp", [[232, 236], [246, 252], [222, 254], [304, 232], [318, 248], [300, 256], [252, 160], [284, 156], [270, 170], [262, 276]].map((q) => ci(q[0]!, q[1]!, 6, R[0])).join("")) + g("sw", `<path d="M206 66C206 30 262 26 262 58C262 82 226 80 230 62M340 66C340 34 300 34 300 60" fill="none" stroke="${TN}" stroke-width="8" stroke-linecap="round"/>`),
    play: (s) => (A(s, ".pi", [N, RO(-14), RO(10), N], 600, 60), A(s, ".sp", POP, 340, 700, 90), A(s, ".sw", [RO(-20), RO(16), RO(-14), RO(10), N].map(O("50% 50%")), 1600, 200), A(s, ".fa", [N, N, T(-5, 0), T(5, 0), T(-4, 0), N], 900, 900), 1900),
  },
  compelling: {
    svg: () => at(292, 300, profile(SKIN[0]![0], SKIN[0]![1]), 1.24, -1.24) + g("no", ci(306, 142, 44, R[0]) + cross(306, 142, 19, "#FFFAF2", 10)) + g("ye", ci(306, 142, 44, G[1]) + tick(306, 142, 21, "#FFFAF2", 11)) + g("e0", at(78, 96, `<g transform="rotate(-8)">${rc(-52, -34, 104, 72, "#FFFDF8", 4)}${rc(-40, 4, 16, 24, B[1])}${rc(-16, -8, 16, 36, B[1])}${rc(8, -22, 16, 50, G[1])}</g>`)) + g("e1", at(82, 190, `<g transform="rotate(5)">${rc(-52, -34, 104, 72, "#FFFDF8", 4)}${text(-38, -14, 3, 76)}</g>`)) + g("e2", at(78, 284, `<g transform="rotate(-6)">${rc(-52, -34, 104, 72, "#FFFDF8", 4)}${ln("M-38 20L-14 -4L8 8L38 -20", R[0], 7)}</g>`)) + g("ar", ln("M146 190H188M170 170L190 190L170 210", TN, 10)),
    play: (s) => (["e0", "e1", "e2"].forEach((k, i) => A(s, "." + k, [T(-120, 0, { opacity: 0 }), T(8, 0, { opacity: 1 }), N], 460, 60 + i * 280)), A(s, ".ar", [T(-20, 0, { opacity: 0 }), { opacity: 1 }], 380, 850), A(s, ".no", [{ opacity: 1 }, { opacity: 1, offset: 0.99 }, { opacity: 0 }], 1250, 0), A(s, ".ye", [{ transform: "scale(0)" }, { transform: "scale(1.16)" }, N].map(O("50% 50%")), 460, 1250), 1800),
  },
  tentative: {
    svg: () => rc(30, 40, 340, 290, "#FFFDF8", 5) + g("pl", guess("M70 280V150L140 96L210 150V280zM116 280V210H164V280", M[2], 7) + guess("M250 280V200M250 200C216 196 214 130 250 126S290 196 250 200", M[2], 7)) + g("er", at(272, 236, `<g transform="rotate(-24)">${rc(-40, -20, 80, 40, P[0], 7)}${rc(-6, -20, 46, 40, B[1], 5)}</g>`)) + g("pe", at(214, 146, pen(R[0], R[1]), 1.3)),
    play: (s) => (A(s, ".pl", WIPE("l"), 1100, 60, 0, "linear"), A(s, ".pe", [T(-140, 120), T(-80, -40), T(-20, 10), T(20, 80), N], 1100, 60), A(s, ".er", [T(70, 60, { opacity: 0 }), T(-20, 0, { opacity: 1 }), T(14, 0), T(-20, 0), T(10, 0), N], 1000, 900), 1980),
  },
  arbitrary: {
    svg: () => at(262, 350, rc(-110, -290, 220, 290, "#FFFDF8", 8) + p("M-110 -240V-282A8 8 0 0 1 -102 -290H102A8 8 0 0 1 110 -282V-240z", R[0]) + [0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => rc(-96 + c * 40, -226 + r * 43, 32, 34, C[1], 4)).join("")).join("")) + g("da", at(302, 200, ln("M0 0L-56 -34", W[2], 8) + ln("M0 0L-14 -8", M[2], 6) + p("M-50 -30L-80 -30L-94 -58L-66 -56z", B[1]))) + g("me", at(74, 372, man({ k: "a", top: G[1], top2: G[2], hair: 0, a: [70, 6], c: [20, 20] }), 0.9) + rc(56, 122, 40, 13, K, 3)),
    play: (s) => (bend(s, ".aa", [60, 160, 160, 84], 900, 60), bend(s, ".ab", [30, 60, 60, 0], 900, 60), A(s, ".da", [T(-150, -10, { opacity: 0 }), T(-150, -10, { opacity: 1, offset: 0.3 }), T(4, 2), N], 700, 400, 0, "linear"), 1300),
  },
};
