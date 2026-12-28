/* Stage 8, part 4: health and the body */
import { A, at, B, bend, C, ci, clip, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, ball, barbell, bone, bust, capsule, chair, clock, cloud, cross, dial, dog, drip, drop, ear, face, fork, gem, glass, glint, heart, knife, leaf, moon, openBook, openHand, page, plaster, plate, portrait, profile, rays, sun, toothShape, waves, win } from "../props";

const plus = (x: number, y: number, r: number, c: string) => rc(x - r / 3, y - r, (r * 2) / 3, r * 2, c, 2) + rc(x - r, y - r / 3, r * 2, (r * 2) / 3, c, 2);
const ache = (x: number, y: number, s = 1) => at(x, y, p("M0 -34L8 -12L30 -22L16 -2L36 10L12 12L10 32L-4 14L-22 28L-16 8L-36 2L-16 -6L-26 -26L-6 -14z", TN), s);

export const PICS: Record<string, Pic> = {
  injury: {
    svg: () => at(-54, 0, g("a", at(170, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], bare: true, legs: SKIN[0][0], legs2: SKIN[0][1], a: [58, 60], c: [40, 80], l: [44, -58], n: [-4, 0], lean: 20, head: 14 }) + p("M-20 -160H22L30 -116H-14z", B[2]), 1.08)) + g("kn", at(224, 266, `<g transform="rotate(40)">${rc(-20, -24, 40, 46, "#FFFAF2", 8) + ln("M-18 -10L18 -2M-18 8L18 16", C[2], 4)}</g>` + ci(0, -2, 8, R[0]))) + g("hu", ache(272, 214, 0.72)) + g("bl", at(334, 342, ball(30)))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".bl", [{ transform: "translateX(-60px) rotate(-160deg)" }, { transform: "none" }], 900, 60, 0, "ease-out"), A(s, ".at", [RO(-16), RO(-16, { offset: 0.3 }), N], 900, 300, 0, IO), A(s, ".hu", POP, 380, 900), A(s, ".kn", POP, 420, 1300), 1850),
  },
  fever: {
    svg: () => g("a", at(186, 372, portrait({ hair: 0, cut: "long", mouth: "firm", eyes: "shut", brows: "sad", shirt: B[0] }), 1.18)) + g("rd", ci(130, 238, 25, R[0], 'opacity=".5"') + ci(242, 238, 25, R[0], 'opacity=".5"')) + g("th", `<g transform="rotate(-62 206 262)">${rc(198, 262, 16, 104, "#FFFAF2", 8) + rc(203, 270, 6, 74, R[0], 3)}</g>`) + g("sw", at(116, 150, drop(11)) + at(262, 146, drop(12)) + at(274, 184, drop(9))) + g("no", rc(284, 40, 106, 50, R[0], 9) + tx(337, 77, "39°", "#FFFAF2", 38)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".rd", [{ opacity: 0 }, { opacity: 0.5 }], 900, 300), A(s, ".th", FROM(60, 30), 420, 700), A(s, ".sw", [T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 600, 1000), A(s, ".no", POP, 440, 1400), 1900),
  },
  cough: {
    svg: () => g("a", at(140, 372, profile("#E6B898", "#D3A07E"), 1.42) + ln("M212 208C220 216 232 216 240 210", K, 6) + ln("M206 184L240 192", HAIR[0], 8)) + g("ha", rc(214, 338, 60, 34, B[1], 6) + p("M208 344C196 318 212 292 240 290C270 288 288 306 284 326C282 340 272 346 262 346z", "#E6B898") + ln("M246 296C254 306 254 316 248 324M264 300C272 310 270 320 264 326", "#D3A07E", 4)) + g("pf", at(330, 246, cloud(74, S[1])) + ci(296, 292, 7, S[1]) + ci(326, 288, 6, S[1]) + ci(352, 276, 7, S[1]) + ci(372, 210, 6, S[1])) + g("ln", ln("M308 190L332 168M326 316L356 330", TN, 10)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".ha", FROM(20, 40), 400, 300), A(s, ".a", [N, T(12, 6), N, T(14, 8), N], 900, 750), A(s, ".pf", [{ transform: "translate(-60px,0) scale(.3)", opacity: 0 }, { transform: "translate(8px,0) scale(1.06)", opacity: 1 }, { transform: "translate(-30px,0) scale(.6)", opacity: 0.2 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "0 60%" })), 900, 850), A(s, ".ln", POP, 340, 1450), 1850),
  },
  blood: {
    svg: () => g("bg", ln("M150 30V52M150 30C150 16 130 16 130 30", M[1], 7) + rc(74, 52, 152, 196, C[0], 22) + clip("M88 66H212V234H88z", g("fl", rc(88, 120, 124, 114, R[0], 8) + p("M88 122C108 110 128 134 150 122S194 110 212 122V134H88z", R[1]))) + rc(106, 140, 88, 58, "#FFFAF2", 6) + tx(150, 183, "A+", R[0], 38) + rc(140, 248, 20, 18, M[1], 3)) + g("tu", ln("M150 266C150 300 176 306 214 306", R[1], 8)) + g("dp", at(286, 262, drop(62, R[0]) + ln("M-34 22C-32 40 -20 48 -6 50", "#ffffff66", 8))),
    play: (s) => (A(s, ".bg", DROP(40), 440, 60), A(s, ".fl", [SC(1, 1.35), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1200, 450, 0, IO), A(s, ".tu", WIPE("l"), 420, 500), A(s, ".dp", [SC(0, 0, { opacity: 0 }), SC(1.08, 1.08, { opacity: 1 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 0" })), 760, 850), 1750),
  },
  medicine: {
    svg: () => g("bt", rc(76, 52, 72, 38, C[0], 6) + rc(88, 88, 48, 26, W[2]) + rc(48, 108, 128, 252, W[1], 24) + rc(136, 108, 40, 252, W[2], 20) + rc(48, 186, 128, 112, C[0]) + plus(112, 242, 32, R[0])) + g("sp", `<g transform="rotate(-10 270 180)">${rc(286, 166, 108, 13, M[1], 6) + el(256, 172, 46, 25, M[0]) + el(256, 168, 38, 17, R[0])}</g>`) + g("x2", tx(300, 268, "×2", TN, 72)) + g("dn", at(258, 326, sun(17)) + at(342, 326, moon(24))),
    play: (s) => (A(s, ".bt", FROM(0, 30), 420, 60), A(s, ".sp", [T(60, -20, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 500), A(s, ".x2", POP, 420, 1000), A(s, ".dn", FROM(0, 24), 380, 1250), 1750),
  },
  patient: {
    svg: () => g("bd", rc(20, 160, 14, 212, M[1], 5) + rc(362, 226, 14, 146, M[1], 5) + rc(26, 306, 344, 22, M[2], 4) + rc(30, 262, 336, 46, C[1], 10) + p("M34 264C30 224 60 200 96 206C122 210 130 240 126 264z", "#FFFAF2")) + g("a", `<g transform="translate(118 210) rotate(-52)">${bust({ cut: "short", hair: 0, top: S[0] }) + rc(-30, -60, 60, 17, "#FFFAF2", 5) + ci(12, -52, 6, R[0])}</g>`) + g("bl", p("M136 262C150 208 250 214 362 238V306H136z", B[1]) + p("M136 284H362V306H136z", B[2])) + g("dr", at(320, 236, drip(), 0.72)),
    play: (s) => (A(s, ".bd", SHOW, 300, 60), A(s, ".a", SHOW, 340, 250), A(s, ".bl", WIPE("r"), 480, 450), A(s, ".dr", FROM(30, 0), 440, 850), A(s, ".bl", [N, SC(1, 1.05), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 800, 1200), 2050),
  },
  nurse: {
    svg: () => at(-49, 0, g("a", at(170, 372, man({ f: true, k: "a", cut: "bun", hair: 0, top: "#FFFAF2", dress: "#FFFAF2", a: [-20, 118], c: [-12, 118], gear: p("M-21 -17C-18 -40 18 -40 21 -17C10 -22 -10 -22 -21 -17z", "#FFFAF2") + plus(0, -27, 6, R[0]) }), 1.12)) + g("cb", at(170, 196, rc(-34, -44, 68, 88, W[1], 5) + rc(-27, -36, 54, 74, C[0], 2) + rc(-12, -50, 24, 12, M[2], 3) + plus(0, -12, 13, R[0]) + ln("M-18 14H18M-18 26H8", C[2], 4))) + g("rm", rc(272, 60, 104, 74, B[1], 9) + tx(324, 111, "12", "#FFFAF2", 46)) + g("ar", arrow(272, 172, 376, 172, TN, 13))),
    play: (s) => (A(s, ".a", FROM(-50, 0), 460, 60), A(s, ".cb", FROM(0, 24), 380, 450), A(s, ".rm", DROP(40), 420, 850), A(s, ".ar", FROM(-40, 0), 420, 1200), 1750),
  },
  clinic: {
    svg: () => g("hs", rc(54, 140, 292, 232, "#FFFAF2", 5) + p("M250 140H341A5 5 0 0 1 346 145V372H250z", C[1]) + rc(40, 122, 320, 26, R[0], 6) + rc(80, 178, 62, 58, S[0], 4) + rc(258, 178, 62, 58, S[0], 4) + rc(80, 268, 62, 58, S[0], 4) + rc(258, 268, 62, 58, S[0], 4) + rc(160, 246, 80, 126, "#F6D9BC", 3)) + g("cs", rc(152, 32, 96, 96, R[0], 14) + plus(200, 80, 32, "#FFFAF2")) + g("ld", rc(160, 246, 16, 126, B[1])) + g("rd", rc(224, 246, 16, 126, B[1])) + g("tm", rc(156, 172, 88, 48, K, 6) + tx(200, 208, "8:00", "#F08A92", 34)),
    play: (s) => (A(s, ".hs", RISE, 480, 60), A(s, ".cs", DROP(50), 420, 450), A(s, ".tm", POP, 400, 850), A(s, ".ld", [{ transform: "scaleX(2.5)" }, { transform: "scaleX(2.5)", offset: 0.4 }, { transform: "none" }].map((k) => ({ ...k, transformOrigin: "0 50%" })), 1300, 500, 0, IO), A(s, ".rd", [{ transform: "scaleX(2.5)" }, { transform: "scaleX(2.5)", offset: 0.4 }, { transform: "none" }].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 1300, 500, 0, IO), 1950),
  },
  pill: {
    svg: () => g("pl", at(124, 128, plate(96, [[-40, -8], [-26, 22], [12, -36], [40, 30], [6, 12], [46, -10]].map((q) => ci(q[0]!, q[1]!, 5, W[1])).join(""))) + at(20, 128, fork(150), 0.86) + at(236, 128, knife(150), 0.86)) + g("gl", at(314, 356, glass(170, 0.7), 1)) + g("ca", `<g transform="rotate(-24 142 304)">${at(142, 304, capsule(), 1.7)}</g>`),
    play: (s) => (A(s, ".pl", SHOW, 340, 60), A(s, ".gl", FROM(30, 0), 420, 450), A(s, ".ca", [{ transform: "translate(0,-60px) rotate(-120deg)", opacity: 0 }, { transform: "translate(0,6px) rotate(8deg)", opacity: 1, offset: 0.75 }, { transform: "none", opacity: 1 }], 640, 850), 1650),
  },
  stomach: {
    svg: () => clip("M0 0H400V372H0z", g("a", at(200, 580, man({ f: true, k: "a", cut: "short", hair: 1, top: B[0], a: [-34, 100], c: [-34, 100], head: 0 }), 1.86))) + g("st", at(200, 262, p("M-8 -44C-6 -32 -14 -30 -18 -20C-38 -26 -50 10 -30 30C-10 48 30 40 38 14C42 -2 30 -12 18 -6C10 -2 8 8 -2 6C-10 2 6 -20 4 -44z", R[0]) + ln("M-26 6C-26 18 -14 26 0 26", "#ffffff55", 5))) + g("hu", ache(130, 222, 0.62) + ache(272, 222, 0.62)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".st", POP, 440, 500), A(s, ".st", [N, SC(1.12, 0.92), SC(0.94, 1.08), SC(1.08, 0.95), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 950), A(s, ".hu", POP, 400, 1100), 1850),
  },
  skin: {
    svg: () => g("su", at(80, 84, sun(38))) + g("ry", ln("M138 118L166 138M112 150L128 182", "#E38C74", 10)) + g("am", p("M150 372L168 250C158 214 164 176 188 160L206 96C212 82 230 86 230 100L226 150L250 74C256 60 274 66 272 80L256 156L290 92C298 80 314 88 308 102L278 172L312 136C322 126 336 138 328 150L284 220C274 262 268 300 270 372z", "#E6B898")) + g("rd", p("M168 250C158 214 164 176 188 160C204 156 226 160 244 168C262 178 282 196 284 220C274 262 268 280 269 300L160 310z", R[0], 'opacity=".62"')) + g("pe", ln("M190 204C200 196 210 204 220 198M206 232C216 226 226 234 238 226M184 262C196 254 204 264 214 258", C[0], 5)),
    play: (s) => (A(s, ".am", FROM(0, 40), 420, 60), A(s, ".su", POP, 420, 300), A(s, ".ry", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 900, 600), A(s, ".rd", [{ opacity: 0 }, { opacity: 0.62 }], 900, 750), A(s, ".pe", SHOW, 400, 1450), 1900),
  },
  bone: {
    svg: () => g("bn", `<g transform="rotate(-18 200 120)">${at(200, 120, bone(), 1.7)}</g>`) + g("dg", at(140, 372, dog(W[0], W[2]), 1.16)) + g("b2", at(282, 278, bone(), 0.42)),
    play: (s) => (A(s, ".bn", [{ transform: "translateY(-70px) rotate(-50deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 560, 60), A(s, ".dg", FROM(-60, 0), 460, 500), A(s, ".b2", FROM(30, 0), 340, 850), A(s, ".b2", [N, RO(-14), RO(10), RO(-14), N], 800, 1200), A(s, ".dg", [N, T(0, 3), N, T(0, 3), N], 800, 1200), 2050),
  },
  tooth: {
    svg: () => g("th", at(188, 212, toothShape(), 1.42)) + g("hl", p("M128 108C140 96 162 104 166 118C168 134 150 146 136 140C122 134 118 118 128 108z", K) + ci(146, 122, 8, W[2])) + g("ac", ln("M300 96L278 134L306 140L284 180", TN, 12) + ln("M88 60L72 40M124 50L118 26", TN, 11)),
    play: (s) => (A(s, ".th", POP, 480, 60), A(s, ".hl", POP, 380, 600), A(s, ".ac", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.15 }, { opacity: 1 }], 800, 950), A(s, ".th", SHAKE(5), 500, 1000), A(s, ".hl", SHAKE(5), 500, 1000), 1800),
  },
  ear: {
    svg: () => g("er", at(236, 196, ear(), 3.2)) + g("bb", at(70, 206, `<g transform="scale(1)">${waves(3, 26, 24, TN, 11)}</g>`)) + g("ds", ci(52, 206, 8, C[2])),
    play: (s) => (A(s, ".er", POP, 480, 60), A(s, ".ds", SHOW, 200, 550), A(s, ".wv", [T(-30, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 650, 200), A(s, ".er", [N, SC(1.04), N], 380, 1350), 1800),
  },
  nose: {
    svg: () => g("a", at(200, 190, face({ hair: 1, mouth: "sad", eyes: "shut", brows: "sad" }), 1.4)) + g("ns", el(200, 224, 23, 18, R[0], 'opacity=".78"')) + g("dp", at(210, 258, drop(7, S[0]))) + g("ts", p("M296 300L330 238L352 268L388 244L372 306L390 350H300z", "#FFFAF2") + ln("M334 262L338 306M360 280L354 316", C[1], 5)) + g("rg", `<circle cx="200" cy="222" r="40" fill="none" stroke="${TN}" stroke-width="8"/>`),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".ns", POP, 420, 500), A(s, ".rg", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 420, 850), A(s, ".dp", [T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 1150), A(s, ".ts", FROM(40, 20), 420, 1300), 1850),
  },
  exercise: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: R[0], bare: true, legs: B[2], legs2: B[3], a: [-140, -34], c: [-140, -34], l: [10, -6], n: [10, -6] }), 0.94)) + g("br", at(200, 46, barbell(), 1.14)) + g("ht", at(336, 190, heart(30))) + g("sw", at(118, 128, drop(9)) + at(284, 118, drop(9))),
    play: (s) => (A(s, ".a", SHOW, 260, 60), A(s, ".br", [T(0, 96), T(0, 0), T(0, 0), T(0, 96), N], 1500, 100, 0, IO), A(s, ".aa", [RO(100), N, N, RO(100), N], 1500, 100, 0, IO), A(s, ".ab", [RO(-110), N, N, RO(-110), N], 1500, 100, 0, IO), A(s, ".ac", [RO(-100), N, N, RO(-100), N], 1500, 100, 0, IO), A(s, ".ad", [RO(110), N, N, RO(110), N], 1500, 100, 0, IO), A(s, ".sw", SHOW, 300, 1100), A(s, ".ht", POP, 400, 1200), A(s, ".ht", [N, SC(1.2), N, SC(1.2), N], 600, 1600), 2250),
  },
  diet: {
    svg: () => g("pl", at(136, 236, plate(116))) + g("sl", [[96, 220, -20], [150, 196, 30], [178, 246, 80], [120, 266, 140], [138, 230, 200]].map((q) => at(q[0]!, q[1]!, leaf(), 0.86, 0.86, q[2])).join("") + ci(112, 240, 15, R[0]) + ci(168, 222, 14, R[0]) + ci(150, 268, 12, R[0])) + g("sg", `<g transform="translate(318 96)">${p("M-44 -10L0 -34L44 -10L0 14z", "#FFFAF2") + p("M-44 -10L0 14V60L-44 36z", C[0]) + p("M44 -10L0 14V60L44 36z", C[1])}</g>`) + g("no", `<circle cx="318" cy="108" r="64" fill="none" stroke="${R[0]}" stroke-width="12"/>` + ln("M273 63L363 153", R[0], 12)) + g("ds", at(318, 356, dial("", 116), 1) + g("dn", p("M306 240H330V276H348L318 306L288 276H306z", TN))),
    play: (s) => (A(s, ".pl", POP, 420, 60), A(s, ".sl", DROP(50), 420, 450), A(s, ".sg", POP, 380, 750), A(s, ".no", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1100), A(s, ".ds", SHOW, 320, 1300), A(s, ".dn", [T(0, -30), T(0, 6), N], 460, 1400), 1950),
  },
  fit: {
    svg: () => g("sp", ln("M14 150H76M6 206H62M12 262H60", M[1], 8)) + g("a", at(176, 366, man({ k: "a", cut: "short", hair: 1, top: R[0], bare: true, legs: B[2], legs2: B[3], shoe: C[0], a: [56, 84], c: [-52, 84], l: [64, -58], n: [-40, -62], lean: 14, head: -8 }), 1.12)) + g("pu", ln("M280 74H306L318 44L336 104L348 74H384", TN, 10)),
    play: (s) => (A(s, ".a", [T(-120, 0, { opacity: 0 }), T(-90, 0, { opacity: 1 }), { transform: "none", opacity: 1 }], 1300, 60, 0, "ease-out"), A(s, ".al", [RO(-104), N, RO(-104), N], 1300, 60), A(s, ".an", [RO(104), N, RO(104), N], 1300, 60), A(s, ".aa", [RO(-108), N, RO(-108), N], 1300, 60), A(s, ".ac", [RO(108), N, RO(108), N], 1300, 60), A(s, ".a", [N, T(0, -12), N, T(0, -12), N], 1300, 60), A(s, ".sp", [T(-20, 0, { opacity: 0 }), T(10, 0, { opacity: 1 }), N], 900, 400), A(s, ".pu", WIPE("l"), 560, 1250), 1900),
  },
  breathe: {
    svg: () => g("a", at(200, 250, bust({ cut: "long", hair: 0, top: B[0] }), 2.1) + ln("M170 182C176 188 184 188 190 182M210 182C216 188 224 188 230 182", K, 5)) + g("in", ln("M10 178C40 158 62 198 92 178C102 170 110 176 112 186", S[1], 11) + ln("M20 224C46 208 66 240 94 226", S[1], 11)) + g("ou", ln("M390 178C360 158 338 198 308 178C298 170 290 176 288 186", B[0], 11) + ln("M380 224C354 208 334 240 306 226", B[0], 11)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".in", WIPE("l"), 700, 350, 0, IO), A(s, ".a", [N, { transform: "scale(1.06)" }, { transform: "scale(1.06)" }, N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1500, 400, 0, IO), A(s, ".ou", WIPE("l"), 700, 1150, 0, IO), 2050),
  },
  wake: {
    svg: () => g("wn", win(322, 96, 106, 124, "#F3C9A8")) + g("bd", rc(16, 204, 14, 168, W[3], 5) + rc(24, 322, 350, 22, W[2], 4) + rc(30, 284, 340, 40, C[1], 10) + p("M34 286C30 248 58 230 90 236C110 240 114 264 112 286z", "#FFFAF2")) + g("a", `<g>${at(142, 226, bust({ cut: "short", hair: 0, top: B[0] }), 1.02)}</g>` + g("ar", ln("M100 246L70 190L58 130M184 246L212 192L226 132", B[0], 20) + ci(57, 122, 11, SKIN[0][0]) + ci(227, 124, 11, SKIN[0][0])), [142, 286]) + g("bl", p("M92 288C110 258 250 262 372 278V326H92z", R[0]) + p("M92 306H372V326H92z", R[1])) + g("ck", at(330, 236, clock(34, 7, 0, B[1]))) + g("rg", ln("M286 202L272 190M374 202L388 190", TN, 9)),
    play: (s) => (A(s, ".wn", SHOW, 400, 60), A(s, ".bd", SHOW, 260, 60), A(s, ".bl", SHOW, 260, 60), A(s, ".ck", SHAKE(5), 800, 150), A(s, ".rg", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 900, 150), A(s, ".a", [RO(-74), RO(-74, { offset: 0.35 }), RO(4, { offset: 0.85 }), N], 1300, 250, 0, IO), A(s, ".ar", [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }], 460, 1400), 1950),
  },
  treat: {
    svg: () => at(104, 372, chair(M[2], M[3]), 0.94) + g("a", at(98, 446, man({ k: "a", cut: "short", hair: 0, top: G[1], bare: true, a: [78, 4], c: [20, 60], l: [88, -88], n: [84, -84] }), 1.04)) + g("wr", rc(166, 200, 40, 26, "#FFFAF2", 7) + ln("M176 201V225M188 201V225", C[2], 4)) + g("b", at(296, 372, man({ k: "b", cut: "bald", hair: 2, top: "#FFFAF2", top2: C[1], dress: "#FFFAF2", legs: B[2], a: [58, 20], c: [70, 0], lean: 10, head: 8 }), 1.04, -1.04)) + g("pl", rc(158, 66, 60, 60, R[0], 9) + plus(188, 96, 20, "#FFFAF2")),
    play: (s) => (A(s, ".a", SHOW, 280, 60), A(s, ".b", FROM(50, 0), 480, 200), A(s, ".pl", DROP(40), 400, 600), bend(s, ".ba", [40, 58, 44, 58, 44, 58], 1100, 750), A(s, ".wr", WIPE("l"), 800, 900, 0, "steps(5)"), 1900),
  },
  recover: {
    svg: () => g("a", at(78, 372, man({ k: "a", cut: "short", hair: 0, top: M[1], top2: M[2], legs: M[2], legs2: M[3], a: [30, 20], c: [10, 20], lean: 12, head: 16, gear: rc(-22, -20, 44, 12, "#FFFAF2", 4) }), 0.9) + ln("M116 214L130 372M102 214H132", W[2], 9)) + g("ar", arrow(160, 246, 236, 246, TN, 13)) + g("b", at(324, 372, man({ f: true, k: "b", cut: "short", hair: 0, top: G[1], a: [-144, -20], c: [-144, -20], l: [8, 0], n: [8, 0] }), 0.92)) + g("cl", at(184, 168, page(tx(0, -30, "30", K, 70), 150, 150, R[0]), 0.6)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".cl", POP, 400, 450), A(s, ".ar", WIPE("l"), 420, 750), A(s, ".b", FROM(-50, 0), 480, 1000), A(s, ".ba", [RO(130), RO(130, { offset: 0.4 }), N], 900, 1000, 0, IO), A(s, ".bc", [RO(-130), RO(-130, { offset: 0.4 }), N], 900, 1000, 0, IO), A(s, ".b", [N, T(0, -16), N], 360, 1750), 2150),
  },
  heal: {
    svg: () => g("h1", at(108, 330, openHand(B[1]), 0.96)) + g("ct", ln("M86 214L128 196", R[0], 9) + ln("M94 200L100 218M108 194L114 212M120 190L126 206", R[1], 4)) + g("ar", arrow(180, 200, 224, 200, TN, 12)) + g("h2", at(304, 330, openHand(B[1]), 0.96)) + g("pl", `<g transform="translate(304 206) rotate(-22)">${plaster(C[0], C[1])}</g>`) + g("gl", at(368, 82, glint(19, TN)) + at(246, 100, glint(12, TN))),
    play: (s) => (A(s, ".h1", FROM(0, 24), 400, 60), A(s, ".ct", SHOW, 300, 450), A(s, ".ar", FROM(-20, 0), 340, 750), A(s, ".h2", FROM(0, 24), 400, 950), A(s, ".pl", POP, 400, 1250), A(s, ".gl", POP, 340, 1550), 2000),
  },
  illness: {
    svg: () => g("bd", rc(16, 176, 14, 196, W[3], 5) + rc(24, 318, 262, 22, W[2], 4) + rc(272, 262, 14, 110, W[3], 5) + rc(30, 278, 246, 42, C[1], 10) + p("M34 280C30 240 58 222 92 228C112 232 116 258 114 280z", "#FFFAF2")) + g("a", `<g transform="translate(124 238) rotate(-38)">${bust({ cut: "short", hair: 0, top: B[0] }) + p("M-26 -58C-22 -84 22 -84 26 -58C14 -50 -14 -50 -26 -58z", S[1]) + rc(-7, -86, 14, 14, B[1], 3)}</g>`) + g("bl", p("M118 282C140 236 220 244 272 262V322H118z", G[1]) + p("M118 302H272V322H118z", G[2])) + g("gm", [[66, 132, 17], [150, 92, 21], [218, 156, 15]].map((q) => at(q[0]!, q[1]!, rays(q[2]!, 8, 8, R[0], 6) + ci(0, 0, q[2]!, R[0]) + ci(-5, -4, 4, R[1]) + ci(6, 4, 3, R[1]))).join("")) + g("sc", at(340, 372, rc(-46, -78, 92, 11, W[1], 3) + rc(-38, -67, 9, 67, M[2]) + rc(29, -67, 9, 67, M[2]) + at(0, -78, openBook(R[0]), 0.36))) + g("cr", cross(340, 226, 22, TN, 12)),
    play: (s) => (A(s, ".bd", SHOW, 280, 60), A(s, ".a", SHOW, 340, 200), A(s, ".bl", WIPE("r"), 440, 400), A(s, ".gm", [T(0, -30, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 700, 700), A(s, ".sc", FROM(30, 0), 380, 1050), A(s, ".cr", POP, 380, 1400), 1850),
  },
  neck: {
    svg: () => g("a", p("M36 372C40 306 116 292 160 280C172 274 168 230 164 196H236C232 230 228 274 240 280C284 292 360 306 364 372z", SKIN[0][0]) + p("M36 372C40 330 84 310 112 304C134 340 266 340 288 304C316 310 360 330 364 372z", R[0]) + p("M164 196H236C234 220 230 236 230 250C210 262 184 240 165 214z", SKIN[0][1]) + ci(200, 20, 30, HAIR[0]) + at(200, 118, face({ hair: 0, mouth: "calm", eyes: "open" }), 0.98)) + g("ch", `<path d="M158 282C164 326 236 326 242 282" fill="none" stroke="${W[0]}" stroke-width="8" stroke-dasharray="7 4"/>` + at(200, 330, gem(14))) + g("br", ln("M282 222H304V282H282", TN, 9) + arrow(372, 252, 322, 252, TN, 12)),
    play: (s) => (A(s, ".a", FROM(0, 24), 420, 60), A(s, ".ch", [T(0, -40, { opacity: 0 }), T(0, 5, { opacity: 1 }), N], 560, 600), A(s, ".br", FROM(40, 0), 420, 1150), 1650),
  },
};
