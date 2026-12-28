/* Stage 9, part 3: worth, steps, places and proof */
import { A, at, B, C, ci, clip, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, astronaut, book, bottle, bubble, bust, cactus, cage, car, cat, chair, chefHat, coat, dog, dove, finger, glint, globe, gradCap, hand, heart, helmet, house, leaf, medal, mountain, photo, pine, shoe, star, steps, sun, table, thermo, thought, tick, tree, waterTop, wheelSteer } from "../props";

const plusBadge = (x: number, y: number, r: number, c: string = G[1]) => at(x, y, ci(0, 0, r, c) + rc(-r * 0.56, -r * 0.16, r * 1.12, r * 0.32, "#FFFAF2", 3) + rc(-r * 0.16, -r * 0.56, r * 0.32, r * 1.12, "#FFFAF2", 3));

export const PICS: Record<string, Pic> = {
  quality: {
    svg: () => g("ct", at(132, 252, coat(B[1], B[2]), 1.5)) + g("ls", ci(304, 128, 66, B[1]) + ln("M262 108L286 118M296 122L320 132M330 136L350 144M258 142L282 152M292 156L316 166", C[0], 6) + `<circle cx="304" cy="128" r="66" fill="none" stroke="${M[1]}" stroke-width="12"/>` + ln("M256 178L226 210", W[2], 16)) + g("st", [0, 1, 2, 3, 4].map((i) => g("s", at(256 + i * 31, 262, star(15, TN)))).join("")),
    play: (s) => (A(s, ".ct", DROP(40), 440, 60), A(s, ".ls", [T(-90, 60, { opacity: 0 }), T(-90, 60, { opacity: 1, offset: 0.3 }), N], 760, 450, 0, IO), A(s, ".s", POP, 320, 1050, 110), 1900),
  },
  value: {
    svg: () => g("cn", [0, 1, 2, 3, 4, 5].map((i) => g("c", rc(64, 340 - i * 21, 190, 19, i % 2 ? W[1] : W[0], 8) + rc(204, 340 - i * 21, 50, 19, "#0000001c", 8))).join("")) + g("hs", at(159, 236, house(R[0], R[1], B[1]), 1.16)) + g("ar", p("M300 330V166H272L326 94L380 166H352V330z", G[1]) + tx(326, 286, "$", "#FFFAF2", 46)),
    play: (s) => (A(s, ".c", FROM(0, 14), 260, 250, 150), A(s, ".hs", [T(0, 124), T(0, 124, { offset: 0.16 }), N], 1100, 60, 0, "steps(6)"), A(s, ".ar", [SC(1, 0), SC(1, 1.05), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 640, 1100), 1850),
  },
  benefit: {
    svg: () => g("s1", at(96, 352, shoe(B[1], B[2]), 1.1) + ln("M22 372H56M74 372H108M126 372H160", C[2], 6)) + g("ar", `<path d="M96 262C96 200 124 168 168 158" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + ln("M146 138L170 158L152 184", TN, 13)) + g("ht", at(286, 166, heart(84, R[0]))) + g("pu", ln("M212 160H250L264 128L286 200L304 146L314 160H358", "#FFFAF2", 9)) + g("pb", plusBadge(350, 262, 34)),
    play: (s) => (A(s, ".s1", [T(-60, 0, { opacity: 0 }), T(-30, -14, { opacity: 1 }), T(-30, 0), T(-10, -14), N], 800, 60), A(s, ".ar", WIPE("l"), 400, 750), A(s, ".ht", POP, 460, 1000), A(s, ".pu", WIPE("l"), 520, 1300, 0, "linear"), A(s, ".pb", POP, 380, 1600), 2050),
  },
  advantage: {
    svg: () => g("mt", at(120, 316, mountain(220, 200))) + p("M10 316C120 296 280 300 390 316V372H10z", G[1]) + g("tr", at(52, 330, pine(), 0.8) + at(340, 332, pine(), 0.9)) + g("hs", at(200, 340, house(R[0], R[1], B[1]), 0.94)) + g("wn", ln("M214 74C256 74 262 46 242 42C228 40 224 56 234 60M196 104H330C360 104 362 72 340 72M250 134H300", S[1], 9)) + g("pb", plusBadge(60, 78, 44)),
    play: (s) => (A(s, ".mt", RISE, 420, 60), A(s, ".hs", RISE, 420, 350), A(s, ".tr", RISE, 400, 550), A(s, ".wn", WIPE("l"), 640, 850, 0, IO), A(s, ".pb", POP, 440, 1400), 1900),
  },
  freedom: {
    svg: () => g("cg", at(122, 366, cage(), 1.24)) + g("dw", ln("M157 316L206 296V214L157 232", M[1], 6) + ln("M182 306V223", M[1], 5)) + g("bi", at(290, 120, dove(), 0.94, -0.94, 14)) + g("ln", `<path d="M160 268C200 258 232 226 246 176" fill="none" stroke="${TN}" stroke-width="8" stroke-dasharray="2 16" stroke-linecap="round"/>`),
    play: (s) => (A(s, ".cg", SHOW, 280, 60), A(s, ".dw", [{ transform: "scaleX(.02)" }, { transform: "none" }].map((k) => ({ ...k, transformOrigin: "0 50%" })), 460, 350), A(s, ".bi", [{ transform: "translate(-170px,170px) scale(.5)" }, { transform: "translate(-160px,160px) scale(.5)", offset: 0.4 }, { transform: "translate(-70px,90px) scale(.8)", offset: 0.7 }, { transform: "none" }], 1700, 60, 0, IO), A(s, ".ln", WIPE("b"), 500, 1100), 1900),
  },
  process: {
    svg: () => [[54, 0], [150, 1], [246, 2], [342, 3]].map((q) => g("s" + q[1], p(`M${q[0]! - 40} 330C${q[0]! - 20} 312 ${q[0]! + 20} 312 ${q[0]! + 40} 330V344H${q[0]! - 40}z`, W[2]) + (q[1] === 0 ? el(q[0]!, 306, 11, 15, W[0]) : q[1] === 1 ? ln(`M${q[0]} 318V282`, G[1], 7) + at(q[0]!, 284, leaf(), 0.42, 0.42, -40) + at(q[0]!, 284, leaf(), 0.42, 0.42, 40) : q[1] === 2 ? ln(`M${q[0]} 318V220`, G[1], 8) + at(q[0]!, 280, leaf(), 0.6, 0.6, -50) + at(q[0]!, 262, leaf(), 0.6, 0.6, 50) + at(q[0]!, 226, leaf(), 0.6, 0.6, -20) + at(q[0]!, 226, leaf(), 0.6, 0.6, 30) : at(q[0]!, 322, tree(212), 0.94)))).join("") + g("a", arrow(84, 366, 120, 366, TN, 8)) + g("a", arrow(180, 366, 216, 366, TN, 8)) + g("a", arrow(276, 366, 312, 366, TN, 8)),
    play: (s) => (["s0", "s1", "s2", "s3"].forEach((k, i) => A(s, "." + k, RISE, 400, 60 + i * 450)), A(s, ".a", FROM(-16, 0), 280, 350, 450), 1950),
  },
  method: {
    svg: () => g("c1", `<g transform="rotate(-7 116 196)">${rc(44, 122, 144, 148, C[0], 10) + at(118, 224, cat(), 0.62)}</g>`) + g("c2", `<g transform="rotate(7 284 196)">${rc(212, 122, 144, 148, B[1], 10) + tx(284, 214, "cat", "#FFFAF2", 56)}</g>`) + g("cy", `<path d="M96 92C140 40 260 40 304 92" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + ln("M306 62L306 94L274 92", TN, 13) + `<path d="M304 306C260 358 140 358 96 306" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + ln("M94 336L94 304L126 306", TN, 13)),
    play: (s) => (A(s, ".c1", POP, 400, 60), A(s, ".c2", [{ transform: "scaleX(0)" }, { transform: "none" }], 380, 500), A(s, ".cy", [{ transform: "rotate(-180deg)", opacity: 0 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 850, 0, IO), 1950),
  },
  step: {
    svg: () => at(-42, 0, g("st", at(110, 372, steps(4, 72, 62, M[1], M[2]))) + g("on", rc(110, 310, 72, 62, R[1]) + rc(110, 310, 72, 12, R[0])) + g("no", tx(146, 362, "1", "#FFFAF2", 40)) + g("ft", at(136, 310, `${rc(-50, -230, 62, 130, B[2], 4) + p("M-46 -104H8L12 -70H-46z", C[0])}` + p("M-46 -76H10C18 -56 34 -46 52 -40C62 -36 64 -24 62 -12H-46C-52 -34 -52 -56 -46 -76z", K) + rc(-50, -13, 114, 13, C[0], 5)))),
    play: (s) => (A(s, ".st", SHOW, 300, 60), A(s, ".on", SHOW, 260, 150), A(s, ".no", SHOW, 260, 250), A(s, ".ft", [T(-100, 62, { opacity: 0 }), T(-100, 62, { opacity: 1, offset: 0.15 }), T(-60, -50, { offset: 0.55 }), T(0, -26, { offset: 0.8 }), N], 1200, 450, 0, IO), A(s, ".on", [N, T(0, 4), N], 260, 1600), 1950),
  },
  stage: {
    svg: () => { const o = (x: number, b: string) => g("o", `<g fill="none" stroke="${M[1]}" stroke-width="6" stroke-dasharray="9 10" stroke-linejoin="round">${b.replaceAll("X", String(x))}</g>`); const f = (x: number, d: string) => o(0, "").replace("></g>", `><g transform="translate(${x} 0)">${d}</g></g>`); return g("on", rc(20, 268, 76, 30, W[0], 3) + rc(20, 268, 76, 9, W[1], 2) + [30, 52, 74].map((x) => rc(x, 226, 9, 42, M[1], 2)).join("")) + f(124, '<path d="M0 298V228H68V298z"/>') + f(218, '<path d="M0 298V228H68V298zM-10 228L34 182L78 228z"/>') + f(312, '<path d="M0 298V228H68V298zM-10 228L34 182L78 228zM24 298V260H44V298M46 196V176H58V208"/>') + ln("M58 340H346", M[2], 8) + [152, 252, 346].map((x) => ci(x, 340, 14, M[2])).join("") + g("dt", ci(58, 340, 25, R[0]) + tx(58, 353, "1", "#FFFAF2", 35)) + g("ar", arrow(58, 116, 58, 196, TN, 13)); },
    play: (s) => (A(s, ".o", SHOW, 300, 60, 100), A(s, ".on", RISE, 520, 500), A(s, ".dt", POP, 420, 900), A(s, ".ar", FROM(0, -40), 420, 1200), 1700),
  },
  progress: {
    svg: () => g("a", at(70, 356, bubble(70, 50, tx(0, 12, "Hi", K, 28)), 1)) + g("b", at(150, 262, bubble(128, 66, tx(0, 14, "Hello!", K, 34)), 1)) + g("c", at(250, 156, bubble(222, 116, tx(0, -12, "How have", R[1], 38) + tx(0, 32, "you been?", R[1], 38)), 1)) + g("ar", `<path d="M150 354C250 350 320 290 344 206" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + ln("M318 222L346 200L364 230", TN, 13)),
    play: (s) => (A(s, ".a", POP, 380, 60), A(s, ".b", POP, 420, 500), A(s, ".c", POP, 480, 950), A(s, ".ar", WIPE("l"), 600, 1250, 0, IO), 1900),
  },
  position: {
    svg: () => g("tb", at(218, 372, table(196, 118), 1.0)) + g("r", at(352, 372, chair(W[1], W[2]), 0.98, -0.98)) + `<path d="M56 372V250H70V304H122V372M70 316H122" fill="none" stroke="${C[2]}" stroke-width="5" stroke-dasharray="10 10"/>` + g("l", at(88, 372, chair(R[0], R[1]), 0.98)) + g("ar", arrow(24, 206, 84, 206, TN, 13)),
    play: (s) => (A(s, ".tb", SHOW, 280, 60), A(s, ".r", SHOW, 280, 60), A(s, ".l", [{ transform: "translate(-60px,-86px) rotate(-24deg)", opacity: 0 }, { transform: "translate(-54px,-76px) rotate(-20deg)", opacity: 1, offset: 0.3 }, { transform: "translate(-10px,-8px) rotate(-3deg)", offset: 0.8 }, { transform: "none", opacity: 1 }], 1100, 350, 0, IO), A(s, ".ar", FROM(-30, 0), 380, 1300), 1750),
  },
  condition: {
    svg: () => g("cr", at(146, 356, car(B[0], B[1]), 1.24)) + g("cb", rc(248, 36, 138, 184, W[1], 8) + rc(260, 54, 114, 154, C[0], 3) + rc(288, 26, 58, 24, M[2], 5) + [0, 1, 2].map((i) => rc(306, 80 + i * 44, 54, 10, C[2], 4)).join("")) + g("tk", [0, 1, 2].map((i) => g("t", tick(282, 86 + i * 44, 13, G[1], 9))).join("")) + g("gl", at(88, 210, glint(20, TN)) + at(190, 196, glint(13, TN))),
    play: (s) => (A(s, ".cr", FROM(-90, 0), 560, 60, 0, "ease-out"), A(s, ".cb", DROP(40), 400, 500), A(s, ".t .dr", DRAW, 260, 900, 220), A(s, ".gl", POP, 380, 1500), 1900),
  },
  role: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: B[1], a: [-30, 104], c: [-12, -8] }), 0.96) + at(182, 206, book(R[0], R[1], 46, 58))) + g("cp", at(200, 62, gradCap(), 0.72)) + g("h1", at(66, 170, chefHat(), 1.02)) + g("h2", at(334, 168, helmet(), 1.02)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".h1", [T(134, -86, { opacity: 0 }), T(134, -86, { opacity: 1, offset: 0.2 }), T(134, -86, { offset: 0.5 }), N], 800, 250, 0, IO), A(s, ".h2", [T(-134, -84, { opacity: 0 }), T(-134, -84, { opacity: 0, offset: 0.35 }), T(-134, -84, { opacity: 1, offset: 0.45 }), T(-134, -84, { offset: 0.65 }), N], 1100, 500, 0, IO), A(s, ".cp", DROP(60), 440, 1450), A(s, ".h1", [{ opacity: 1 }, { opacity: 0.6 }], 300, 1550), A(s, ".h2", [{ opacity: 1 }, { opacity: 0.6 }], 300, 1610), 2000),
  },
  responsibility: {
    svg: () => g("a", at(110, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [58, 20], c: [-16, 20], l: [14, 0], n: [-12, 6] }), 1.0)) + g("le", `<path d="M160 200C200 226 220 262 258 290" fill="none" stroke="${W[2]}" stroke-width="5"/>`) + g("dg", at(286, 372, dog(W[0], W[2]), 1.04)) + g("bw", p("M314 126H386L374 166H326z", R[0]) + el(350, 126, 36, 9, W[2])) + g("lf", at(258, 146, bottle(0.7, B[0], false), 0.42)) + g("ht", at(300, 56, heart(26))),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".dg", FROM(60, 0), 460, 250), A(s, ".le", WIPE("l"), 340, 700), A(s, ".lf", DROP(30), 360, 950), A(s, ".bw", DROP(30), 360, 1100), A(s, ".ht", POP, 400, 1400), 1850),
  },
  control: {
    svg: () => g("wl", at(200, 210, wheelSteer(128)), [200, 210]) + g("hl", `<g transform="rotate(-62 66 236)">${at(66, 236, hand(B[1]), 0.9)}</g>`) + g("hr", `<g transform="rotate(62 334 236)">${at(334, 236, hand(B[1]), 0.9, -0.9)}</g>`) + g("ar", `<path d="M124 36C170 10 236 12 278 38" fill="none" stroke="${TN}" stroke-width="11" stroke-linecap="round"/>` + ln("M252 44L282 40L278 10M150 44L120 38L126 8", TN, 11)),
    play: (s) => (A(s, ".wl", POP, 400, 60), A(s, ".hl", FROM(-30, 50), 380, 350), A(s, ".hr", FROM(30, 50), 380, 350), A(s, ".wl", [RO(0), RO(-32), RO(28), RO(-14), N], 1300, 750, 0, IO), A(s, ".hl", [N, T(6, 34), T(4, -32), T(0, 14), N], 1300, 750, 0, IO), A(s, ".hr", [N, T(-4, -34), T(-6, 30), T(0, -14), N], 1300, 750, 0, IO), A(s, ".ar", SHOW, 400, 1400), 2100),
  },
  environment: {
    svg: () => g("gl", at(200, 180, globe(94))) + g("lf", ln("M200 88C198 66 200 52 204 38", G[1], 8) + at(200, 62, leaf(), 0.86, 0.86, 56) + at(201, 54, leaf(), 0.86, 0.86, -46)) + g("hd", p("M44 372L62 262C68 236 96 240 100 264L108 290C136 312 172 312 196 306V372z", "#E6B898") + p("M356 372L338 262C332 236 304 240 300 264L292 290C264 312 228 312 204 306V372z", "#D9AA8A") + ln("M108 290C100 280 92 274 82 276M292 290C300 280 308 274 318 276", "#C08F6E", 4)),
    play: (s) => (A(s, ".hd", FROM(0, 60), 480, 60), A(s, ".gl", DROP(90), 520, 350), A(s, ".lf", [SC(0, 0), SC(1.08), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 560, 950), A(s, ".gl", [N, SC(1.03), N], 400, 1450), 1900),
  },
  nature: {
    svg: () => g("mt", at(118, 262, mountain(230, 210)) + at(290, 262, mountain(220, 160))) + g("su", at(342, 50, sun(24))) + p("M0 258C100 238 300 238 400 258V372H0z", G[1]) + g("rv", p("M214 250C196 276 250 290 220 316C196 338 170 350 160 372H286C290 346 322 334 306 306C292 284 230 276 232 250z", B[0]) + p("M232 250C230 276 292 284 306 306C322 334 290 346 286 372H262C270 346 296 330 282 310C264 288 214 280 222 250z", S[1])) + g("tr", at(52, 320, pine(), 1.0) + at(112, 344, pine(), 0.8) + at(352, 330, pine(), 1.0)),
    play: (s) => (A(s, ".mt", RISE, 460, 60), A(s, ".su", FROM(0, 40), 460, 350), A(s, ".rv", WIPE("t"), 640, 550, 0, IO), A(s, ".tr", RISE, 460, 950), 1550),
  },
  space: {
    svg: () => [[40, 46, 5], [120, 28, 4], [214, 60, 5], [330, 34, 5], [372, 150, 4], [30, 210, 4], [70, 330, 5], [214, 356, 4], [368, 330, 5]].map((q) => g("s", at(q[0]!, q[1]!, star(q[2]! * 1.9, C[1])))).join("") + g("gl", at(322, 84, globe(40))) + g("tt", `<path d="M156 196C100 160 60 210 34 130" fill="none" stroke="${M[1]}" stroke-width="5"/>`) + g("a", at(206, 216, astronaut(), 1.12, 1.12, 12)),
    play: (s) => (A(s, ".s", SHOW, 260, 60, 70), A(s, ".gl", POP, 400, 300), A(s, ".tt", WIPE("l"), 500, 450), A(s, ".a", [{ transform: "translate(-130px,60px) rotate(-50deg)", opacity: 0 }, { transform: "translate(-90px,40px) rotate(-36deg)", opacity: 1, offset: 0.2 }, { transform: "translate(8px,-6px) rotate(6deg)", offset: 0.8 }, { transform: "none", opacity: 1 }], 1700, 350, 0, IO), 2150),
  },
  planet: {
    svg: () => `<ellipse cx="200" cy="200" rx="186" ry="62" fill="none" stroke="${M[1]}" stroke-width="4" stroke-dasharray="7 11" transform="rotate(-16 200 200)"/>` + g("pl", ci(200, 200, 112, "#C9644C") + clip("M88 200A112 112 0 1 1 312 200A112 112 0 1 1 88 200z", p("M70 150C130 130 170 168 230 150S310 120 330 140V110C280 96 210 130 160 116S90 110 70 120z", "#D98667") + p("M70 250C120 226 180 262 240 240S310 236 330 226V262C280 280 210 262 160 280S90 290 70 280z", "#A94D3B") + ci(150, 200, 17, "#A94D3B") + ci(236, 186, 11, "#A94D3B") + ci(196, 284, 9, "#D98667") + el(200, 92, 44, 11, "#F2DDCB")) + p("M200 88A112 112 0 0 1 200 312A150 150 0 0 0 258 200A150 150 0 0 0 200 88z", "#00000024")) + `<path d="M21 251C40 300 240 264 379 149" fill="none" stroke="${M[1]}" stroke-width="4" stroke-dasharray="7 11"/>` + g("mn", ci(330, 214, 15, C[1]) + ci(326, 210, 4, C[2])) + g("m2", ci(62, 180, 10, M[0])),
    play: (s) => (A(s, ".pl", POP, 520, 60), A(s, ".mn", [T(-220, 72, { opacity: 0 }), T(-180, 64, { opacity: 1, offset: 0.15 }), T(-80, 48, { offset: 0.55 }), N], 1500, 400, 0, "ease-out"), A(s, ".m2", SHOW, 400, 900), 2000),
  },
  climate: {
    svg: () => p("M0 316C110 292 290 300 400 316V372H0z", "#D9B48E") + ln("M60 336L96 330L108 352M96 330L130 322M190 330L222 344L214 366M222 344L262 336M300 338L330 330L352 350", W[2], 5) + g("su", at(112, 92, sun(44))) + g("ca", at(206, 336, cactus(), 1.12)) + g("th", at(328, 312, thermo(0.9, R[0], 220), 1.0)),
    play: (s) => (A(s, ".su", POP, 440, 60), A(s, ".ca", RISE, 460, 300), A(s, ".th", FROM(0, 24), 380, 700), A(s, ".lv", [SC(1, 0.2), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 900, 0, IO), 1950),
  },
  evidence: {
    svg: () => g("tp", `<g transform="rotate(-8 200 70)">${rc(-10, 50, 420, 40, C[0]) + tx(94, 80, "POLICE", R[0], 28) + tx(300, 80, "POLICE", R[0], 28) + rc(-10, 50, 420, 5, R[0]) + rc(-10, 85, 420, 5, R[0])}</g>`) + g("cd", rc(70, 130, 172, 226, "#FFFAF2", 7) + rc(70, 130, 172, 38, B[1], 7) + tx(156, 158, "EVIDENCE", "#FFFAF2", 24)) + g("fp", at(156, 262, finger(K, 7), 1.18)) + g("mk", p("M274 356L304 256H352L382 356z", R[0]) + p("M334 256H352L382 356H352z", R[1]) + tx(326, 340, "1", "#FFFAF2", 66)),
    play: (s) => (A(s, ".tp", WIPE("l"), 520, 60, 0, IO), A(s, ".cd", FROM(0, 40), 420, 450), A(s, ".fp", WIPE("t"), 620, 850, 0, "linear"), A(s, ".mk", DROP(60), 420, 1300), 1800),
  },
  detail: {
    svg: () => g("ph", at(150, 160, photo(268, 220, rc(-122, -98, 244, 196, S[0], 2) + clip("M-122 -98H122V98H-122z", at(-50, 98, mountain(190, 140)) + p("M-122 60C-40 44 60 50 122 60V98H-122z", G[1]) + at(-70, 78, pine(), 0.34) + at(62, 72, house(R[0], R[1], B[1]), 0.24) + ci(80, -62, 16, "#E38C74"))))) + g("le", ci(280, 274, 84, S[0]) + clip("M196 274A84 84 0 1 1 364 274A84 84 0 1 1 196 274z", p("M190 316C240 306 320 306 370 316V370H190z", G[1]) + at(280, 326, house(R[0], R[1], B[1]), 0.86)) + `<circle cx="280" cy="274" r="84" fill="none" stroke="${M[1]}" stroke-width="13"/>` + ln("M342 336L380 376", W[2], 20)),
    play: (s) => (A(s, ".ph", DROP(40), 420, 60), A(s, ".le", [{ transform: "translate(-80px,-72px) scale(.2)", opacity: 0 }, { transform: "translate(-80px,-72px) scale(.2)", opacity: 1, offset: 0.25 }, { transform: "none", opacity: 1 }], 1100, 550, 0, IO), 1800),
  },
  source: {
    svg: () => g("a", at(98, 300, bust({ grey: true, cut: "short" }), 1.4)) + g("sb", at(150, 176, bubble(118, 78, rc(-40, -16, 80, 9, M[2], 4) + rc(-40, 2, 54, 9, M[2], 4)), 1)) + g("ar", arrow(196, 262, 244, 262, TN, 13)) + g("np", rc(260, 154, 122, 206, C[0], 5) + [274, 298, 322, 346, 368].map((x) => rc(x - 5, 144, 8, 22, M[1], 4)).join("") + [0, 1, 2, 3].map((i) => rc(278, 192 + i * 24, [86, 70, 80, 50][i]!, 9, C[2], 4)).join("")) + g("tk", at(326, 324, ci(0, 0, 27, G[1]) + tick(0, 1, 14, "#FFFAF2", 9))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".sb", POP, 400, 450), A(s, ".np", FROM(40, 0), 400, 750), A(s, ".ar", FROM(-30, 0), 360, 1050), A(s, ".tk", POP, 400, 1400), 1850),
  },
  theory: {
    svg: () => g("wt", at(6, 336, waterTop(388, 36))) + g("l", rc(10, 262, 128, 22, M[1], 3) + rc(56, 284, 24, 66, M[2]) + p("M138 262L150 284H138z", M[1])) + g("r", rc(262, 262, 128, 22, M[1], 3) + rc(320, 284, 24, 66, M[2])) + g("fa", `<g transform="rotate(34 180 316)">${rc(136, 300, 70, 20, M[1], 2)}</g><g transform="rotate(-28 238 322)">${rc(204, 312, 60, 20, M[1], 2)}</g>`) + g("a", at(56, 262, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [30, 124], c: [-10, 16], head: -8 }), 0.44)) + g("th", at(88, 146, thought("", C[0], 1), 1.0)) + g("in", at(157, 38, `<g transform="scale(.96)">${ln("M-68 24H-14M-68 10H-8M-54 -4H-20", B[1], 6) + rc(6, -14, 50, 9, M[2], 2) + rc(14, -5, 8, 38, M[2]) + rc(40, -5, 8, 38, M[2]) + ln("M30 -24L24 -10L36 -4L28 8", R[0], 6)}</g>`)) + g("q", tx(304, 70, "?", TN, 74)),
    play: (s) => (A(s, ".l", SHOW, 280, 60), A(s, ".r", SHOW, 280, 60), A(s, ".fa", [T(0, -54), T(0, -50, { offset: 0.3 }), N], 620, 250, 0, "ease-in"), A(s, ".a", SHOW, 300, 700), A(s, ".th", POP, 400, 950), A(s, ".in", SHOW, 340, 1250), A(s, ".q", POP, 400, 1500), 1950),
  },
  record: {
    svg: () => g("sw", rc(140, 26, 22, 26, M[2], 3) + rc(126, 16, 50, 16, M[1], 6) + `<g transform="rotate(38 151 190)">${rc(142, 40, 18, 22, M[2], 3)}</g>` + ci(151, 190, 136, R[0]) + ci(151, 190, 114, "#FFFAF2") + Array.from({ length: 12 }, (_, i) => `<path d="M151 88V${i % 3 ? 98 : 106}" stroke="${K}" stroke-width="${i % 3 ? 4 : 7}" transform="rotate(${i * 30} 151 190)"/>`).join("")) + g("hd", ln("M151 190L151 104", R[0], 7), [151, 190], 'style="transform-box:view-box;transform-origin:151px 190px;transform:rotate(300deg)"') + ci(151, 190, 10, K) + g("tm", rc(92, 212, 118, 50, K, 7) + tx(151, 250, "9.58", "#F08A92", 38)) + g("md", at(328, 236, medal(46, "1"), 1.0)) + g("nw", rc(250, 312, 138, 48, R[0], 8) + tx(319, 346, "RECORD", "#FFFAF2", 28)),
    play: (s) => (A(s, ".sw", POP, 400, 60), A(s, ".hd", [RO(0), RO(300)], 1000, 300, 0, "linear"), A(s, ".tm", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 500, 1150), A(s, ".md", DROP(70), 440, 1400), A(s, ".nw", POP, 400, 1650), 2100),
  },
};
