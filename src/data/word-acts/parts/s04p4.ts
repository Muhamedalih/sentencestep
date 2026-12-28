/* Stage 4, part 4: the world outside */
import { A, at, B, C, ci, dr, DRAW, DROP, el, FROM, G, g, IO, ln, M, N, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { ball, bird, boat, cat, cloud, cow, dog, drop, elephant, fire, fish, flag, flake, flower, glint, globe, house, leaf, mountain, palm, parasol, pine, plane, rays, snowman, star, sun, tree, umbrella, waterTop } from "../props";

const breeze = (x: number, y: number, s = 1) => at(x, y, ln("M0 0H96C124 0 124 -36 98 -36C82 -36 78 -20 88 -14M-20 24H150C184 24 184 64 152 62C136 60 134 46 144 40", S[1], 9), s);

export const PICS: Record<string, Pic> = {
  weather: {
    svg: () => rc(40, 40, 152, 152, S[1], 20) + rc(208, 40, 152, 152, M[2], 20) + rc(40, 208, 152, 152, B[3], 20) + rc(208, 208, 152, 152, B[0], 20) + g("a", at(116, 116, sun(32, "#D9694F"))) + g("b", at(284, 96, cloud(100, C[0])) + [252, 284, 316].map((x, i) => at(x, 142 + (i % 2) * 14, drop(9, S[0]))).join("")) + g("c", at(116, 256, cloud(100, M[1])) + p("M122 272L96 312H114L104 348L140 302H120L134 272z", "#F3C9A8")) + g("d", at(262, 262, flake(34, C[0])) + at(316, 306, flake(24, C[0])) + at(258, 326, flake(17, C[0]))),
    play: (s) => (["a", "b", "c", "d"].forEach((q, i) => A(s, "." + q, POP, 420, 100 + i * 330)), A(s, ".a", [N, RO(45)].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 700), A(s, ".d", [N, T(0, 8), N], 700, 1500), 2250),
  },
  rain: {
    svg: () => g("cl", at(126, 90, cloud(190, M[1])) + at(280, 74, cloud(170, M[2]))) + Array.from({ length: 15 }, (_, i) => g("dp", ln(`M${44 + (i % 8) * 46 + (i > 7 ? 22 : 0)} ${i > 7 ? 190 : 134}l-9 34`, B[0], 7))).join("") + g("um", at(200, 306, umbrella(R[0], R[1]), 1.28)) + g("pd", el(90, 364, 54, 8, B[0]) + el(318, 364, 60, 8, B[0])),
    play: (s) => (A(s, ".cl", FROM(-50, 0), 460, 60), A(s, ".dp", [T(12, -46, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(-14, 52, { opacity: 0 }), T(12, -46, { opacity: 0 }), { transform: "none", opacity: 1 }], 1300, 400, 45, "linear"), A(s, ".um", [SC(0.2, 0.7, { opacity: 0 }), SC(1.05, 1.02, { opacity: 1 }), { transform: "none", opacity: 1 }], 520, 750), A(s, ".pd", [SC(0, 1), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 800, 1100), 2350),
  },
  sun: {
    svg: () => g("ry", at(200, 204, rays(118, 44, 12, "#E38C74", 17)), [200, 204]) + g("ds", ci(200, 204, 96, "#E38C74") + p("M200 108A96 96 0 0 1 200 300C252 270 252 138 200 108z", "#D9785F")),
    play: (s) => (A(s, ".ds", [T(0, 200, { opacity: 0 }), T(0, -8, { opacity: 1, offset: 0.8 }), { transform: "none", opacity: 1 }], 900, 60, 0, "ease-out"), A(s, ".ry", [{ transform: "rotate(-60deg) scale(.5)", opacity: 0 }, { transform: "rotate(-20deg) scale(1.05)", opacity: 1, offset: 0.5 }, { transform: "none", opacity: 1 }], 1300, 750), 2100),
  },
  wind: {
    svg: () => g("tr", `<g transform="translate(300 372)">${p("M-11 0C-8 -70 4 -120 34 -168L46 -160C26 -110 18 -60 14 0z", W[2]) + p("M-6 -150C-14 -210 30 -252 78 -236C116 -232 112 -186 92 -168C84 -132 20 -118 -6 -150z", G[1]) + p("M20 -132C70 -130 96 -160 92 -168C112 -186 116 -232 78 -236C96 -200 70 -150 20 -132z", G[2])}</g>`, [300, 372]) + g("br", breeze(56, 130)) + g("br", breeze(30, 262, 0.9)) + [[226, 86, 40], [196, 206, 70], [366, 260, 100], [240, 320, 60]].map((q) => g("lf", at(q[0]!, q[1]!, leaf(), 0.4, 0.4, q[2]!))).join(""),
    play: (s) => (A(s, ".tr", [RO(-22), RO(-22, { offset: 0.2 }), RO(8, { offset: 0.5 }), RO(-6, { offset: 0.7 }), RO(3, { offset: 0.86 }), N], 2000, 60, 0, IO), A(s, ".br", WIPE("l"), 900, 300, 300, IO), A(s, ".lf", [T(-140, 30, { opacity: 0 }), T(-60, -30, { opacity: 1 }), { transform: "none", opacity: 1 }], 1100, 550, 180, "ease-out"), 2250),
  },
  snow: {
    svg: () => g("sm", at(200, 372, snowman(), 1.28)) + [[52, 70, 18], [118, 40, 13], [300, 52, 16], [360, 116, 19], [40, 190, 13], [344, 220, 13], [66, 320, 16], [356, 330, 14]].map((q) => g("fk", at(q[0]!, q[1]!, flake(q[2]!)))).join(""),
    play: (s) => (A(s, ".sm", [SC(0.7, 0, { opacity: 1 }), SC(1.03, 1.05, { offset: 0.8 }), N], 900, 300), A(s, ".fk", [T(-14, -90, { opacity: 0 }), T(8, -36, { opacity: 1 }), { transform: "none", opacity: 1 }], 1400, 100, 90, "linear"), 2250),
  },
  sky: {
    svg: () => g("su", at(312, 92, sun(34))) + g("c1", at(126, 100, cloud(180, S[0]))) + g("c2", at(250, 236, cloud(220, S[1]))) + g("c3", at(84, 312, cloud(130, S[2]))) + g("pl", at(206, 164, plane(), 0.52, 0.52, -8)) + g("bd", ln("M298 322C306 310 316 312 320 322C324 312 334 310 342 322M344 356C350 346 358 348 361 356C364 348 372 346 378 356", M[2], 6)),
    play: (s) => (A(s, ".su", POP, 420, 60), A(s, ".c1", FROM(-90, 0), 1600, 60, 0, "ease-out"), A(s, ".c2", FROM(90, 0), 1600, 160, 0, "ease-out"), A(s, ".c3", FROM(-70, 0), 1600, 260, 0, "ease-out"), A(s, ".pl", FROM(-190, 28), 1500, 500, 0, "ease-out"), A(s, ".bd", [T(40, 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 1000), 2050),
  },
  sea: {
    svg: () => g("bt", at(214, 262, boat(R[0]), 1.24)) + at(8, 262, waterTop(384, 110)) + g("fs", at(92, 214, `<g transform="rotate(-38)">${fish(B[1], B[3])}</g>`, 0.52)) + g("bd", ln("M318 84C326 72 336 74 340 84C344 74 354 72 362 84M286 122C292 112 300 114 303 122C306 114 314 112 320 122", M[1], 6)),
    play: (s) => (A(s, ".w1", [T(0, 0), T(30, 0), T(0, 0), T(20, 0), N], 2300, 0, 0, IO), A(s, ".w2", [T(0, 0), T(-28, 0), T(0, 0), T(-20, 0), N], 2300, 0, 0, IO), A(s, ".bt", [{ transform: "translate(-90px,0) rotate(-5deg)" }, { transform: "translate(-50px,-6px) rotate(4deg)" }, { transform: "translate(-20px,2px) rotate(-3deg)" }, N], 2200, 60, 0, IO), A(s, ".fs", [{ transform: "translate(-40px,120px) rotate(-10deg)", opacity: 0 }, { transform: "translate(-10px,10px)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }], 800, 900), A(s, ".bd", FROM(30, 10), 900, 500), 2350),
  },
  river: {
    svg: () => p("M10 372V196C70 150 120 170 170 190H230C290 150 340 160 390 190V372z", G[1]) + p("M230 190C290 150 340 160 390 190V372H320C330 300 300 230 230 190z", G[2]) + g("mt", at(130, 192, mountain(210, 130)) + at(270, 194, mountain(230, 160))) + g("rv", p("M194 188C230 216 262 226 214 256C150 290 110 310 120 372H298C290 326 306 306 280 278C262 250 262 220 214 188z", B[0]) + ln("M218 224C222 236 206 244 196 252M176 296C160 312 158 330 160 352M246 290C254 310 250 330 252 350", S[0], 6)) + g("tr", at(60, 340, pine(200), 0.5) + at(348, 340, pine(200), 0.56) + at(320, 286, pine(200), 0.34)),
    play: (s) => (A(s, ".mt", RISE, 460, 60), A(s, ".rv", [{ clipPath: "inset(-4px -4px 100% -4px)" }, { clipPath: "inset(-4px)" }], 1300, 400, 0, IO), A(s, ".rv ._x", SHOW, 10, 0), A(s, ".tr", RISE, 420, 1500), 2000),
  },
  tree: {
    svg: () => g("tk", p("M170 372C186 330 186 270 180 210H220C214 270 216 330 236 372z", W[2]) + p("M206 210H220C214 270 216 330 236 372H212C204 320 202 260 206 210z", W[3]) + ln("M196 250L150 200M206 232L252 190", W[2], 15)) + g("lv", [[200, 96, 72], [124, 150, 60], [276, 150, 60], [160, 86, 54], [246, 84, 54], [200, 168, 62]].map((q) => ci(q[0]!, q[1]!, q[2]!, G[1])).join("") + p("M246 30A54 54 0 0 1 298 94A60 60 0 0 1 276 210C240 220 210 226 190 230C250 200 270 100 246 30z", G[2]) + [[132, 126], [184, 76], [236, 128], [176, 176], [284, 150], [220, 186]].map((q) => ci(q[0]!, q[1]!, 11, R[0])).join(""), [200, 230]),
    play: (s) => (A(s, ".tk", RISE, 620, 60), A(s, ".lv", [SC(0, 0), SC(1.05), N], 900, 450), A(s, ".lv", [N, RO(2), RO(-2), RO(1), N], 1000, 1350), 2350),
  },
  flower: {
    svg: () => g("sm", ln("M200 372C196 320 204 270 200 214", G[2], 11) + at(200, 340, leaf(), 1.1, 1.1, 58) + at(200, 318, leaf(), 1.1, 1.1, -58)) + Array.from({ length: 8 }, (_, i) => g("pt", at(200, 142, `<ellipse cx="0" cy="-66" rx="34" ry="56" fill="${i % 2 ? R[1] : R[0]}"/>`, 1, 1, i * 45), [200, 142])).join("") + g("ct", ci(200, 142, 34, W[0]) + ci(200, 142, 22, W[1])),
    play: (s) => (A(s, ".sm", RISE, 700, 60), A(s, ".ct", POP, 340, 700), A(s, ".pt", [SC(0, 0), SC(1.08), N], 520, 850, 90), 2150),
  },
  animal: {
    svg: () => g("el", at(172, 372, elephant(), 1.34)) + g("cb", at(352, 372, elephant(), 0.38, -0.38)),
    play: (s) => (A(s, ".el", [T(-80, 0, { opacity: 0 }), T(-50, -6, { opacity: 1 }), T(-24, 0), T(-10, -5), { transform: "none", opacity: 1 }], 1400, 60, 0, IO), A(s, ".cb", [T(70, 0, { opacity: 0 }), T(40, -8, { opacity: 1 }), T(20, 0), T(8, -8), { transform: "none", opacity: 1 }], 1100, 700, 0, IO), 1950),
  },
  dog: {
    svg: () => g("dg", at(186, 372, dog(), 2.3)) + g("bn", at(80, 104, `<g transform="rotate(-20)">${ln("M-34 0H34", C[0], 15) + ci(-38, -9, 11, C[0]) + ci(-38, 9, 11, C[0]) + ci(38, -9, 11, C[0]) + ci(38, 9, 11, C[0])}</g>`)),
    play: (s) => (A(s, ".dg", [T(-60, 0, { opacity: 0 }), T(-20, -20, { opacity: 1 }), T(0, 0), T(0, -16), { transform: "none", opacity: 1 }], 1200, 60, 0, IO), A(s, ".bn", DROP(80), 460, 1050), A(s, ".dg", [N, RO(-3), N, RO(-3), N], 700, 1350), 2100),
  },
  cat: {
    svg: () => g("ct", at(186, 372, cat(), 2.1)) + g("yn", ci(344, 344, 28, R[0]) + ln("M322 332C336 340 352 340 366 330M320 348C336 356 352 358 368 350M334 320C340 336 342 354 338 370", R[1], 4) + ln("M322 366C290 372 280 362 262 370", R[0], 4)),
    play: (s) => (A(s, ".ct", [SC(1, 0.7, { opacity: 0 }), SC(1, 1.03, { opacity: 1 }), { transform: "none", opacity: 1 }], 620, 60), A(s, ".yn", [{ transform: "translateX(60px) rotate(180deg)", opacity: 0 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 900, 600), A(s, ".ct", [N, RO(2.5), N, RO(2.5), N].map((k) => ({ ...k, transformOrigin: "20% 100%" })), 800, 1250), 2100),
  },
  bird: {
    svg: () => ln("M14 306C120 286 250 300 386 272M286 288L336 330", W[2], 14) + at(110, 296, leaf(), 0.62, 0.62, -30) + at(350, 278, leaf(), 0.62, 0.62, 30) + at(330, 324, leaf(), 0.62, 0.62, 120) + g("bd", ln("M178 282V250M204 282V250", W[3], 6) + at(186, 214, bird(B[0], B[1]), 1.7)) + g("nt", tx(326, 128, "♪", TN, 58)) + g("nt", tx(362, 72, "♫", TN, 48)),
    play: (s) => (A(s, ".bd", [T(-120, -120, { opacity: 0 }), T(-50, -70, { opacity: 1 }), T(0, 4), { transform: "none", opacity: 1 }], 1000, 60, 0, IO), A(s, ".wg", [RO(-30), RO(20), RO(-30), RO(20), RO(-30), N], 1000, 60), A(s, ".bd", [N, T(0, -10), N, T(0, -10), N], 700, 1150), A(s, ".nt", [T(-30, 30, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 1150, 330), 2100),
  },
  fish: {
    svg: () => g("fs", at(214, 214, fish(B[0], B[1]), 1.72)) + [[348, 130, 13], [364, 90, 9], [340, 62, 6]].map((q) => g("bb", `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="none" stroke="${S[1]}" stroke-width="5"/>`)).join("") + g("wd", ln("M44 372C30 344 58 330 44 300M76 372C92 350 66 338 78 316", G[1], 10)),
    play: (s) => (A(s, ".wd", RISE, 420, 60), A(s, ".fs", [{ transform: "translateX(-190px) rotate(4deg)", opacity: 0 }, { transform: "translateX(-120px) rotate(-5deg)", opacity: 1 }, { transform: "translateX(-60px) rotate(4deg)" }, { transform: "translateX(-16px) rotate(-3deg)" }, { transform: "none", opacity: 1 }], 1600, 60, 0, IO), A(s, ".bb", [T(-6, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 1350, 170), 2250),
  },
  earth: {
    svg: () => g("gb", at(206, 206, globe(146))) + g("mo", at(356, 62, ci(0, 0, 26, C[1]) + ci(-8, -6, 6, C[2]) + ci(9, 8, 5, C[2]))),
    play: (s) => (A(s, ".gb", [SC(0.2, 0.2, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 620, 60), A(s, ".ld", [T(-60, 0), N], 1900, 60, 0, "ease-out"), A(s, ".mo", [T(-300, 40, { opacity: 0 }), T(-160, -30, { opacity: 1 }), { transform: "none", opacity: 1 }], 1500, 500, 0, "ease-out"), 2150),
  },
  ground: {
    svg: () => p("M20 252H380V372H20z", W[2]) + p("M20 316C110 300 220 334 380 312V372H20z", W[3]) + rc(20, 236, 360, 26, G[1], 6) + Array.from({ length: 12 }, (_, i) => p(`M${30 + i * 30} 238l6 -16l6 16z`, G[1])).join("") + [[72, 288, 11], [150, 344, 14], [250, 292, 9], [320, 340, 13], [200, 306, 7]].map((q) => el(q[0]!, q[1]!, q[2]! * 1.4, q[2]!, M[1])).join("") + g("bl", at(200, 196, ball(44))) + g("ar", ln("M200 40V120", TN, 9, 'stroke-dasharray="14 16"')),
    play: (s) => (A(s, ".bl", [{ transform: "translateY(-190px)", easing: "ease-in" }, { transform: "none", offset: 0.4, easing: "ease-out" }, { transform: "translateY(-80px)", offset: 0.6, easing: "ease-in" }, { transform: "none", offset: 0.78, easing: "ease-out" }, { transform: "translateY(-22px)", offset: 0.88, easing: "ease-in" }, N], 1600, 60, 0, "linear"), A(s, ".ar", SHOW, 300, 1500), 1950),
  },
  air: {
    svg: () => rc(110, 40, 180, 250, W[1], 6) + rc(124, 54, 152, 222, S[0]) + at(236, 100, cloud(70, "#FFFDF8")) + rc(96, 286, 208, 18, W[2], 5) + g("l", p("M124 54L60 30V306L124 276z", W[1]) + p("M114 68L70 52V284L114 262z", S[1])) + g("cu", p("M276 44C300 110 340 150 376 158C352 190 380 230 352 268C320 260 296 280 276 300z", C[0]) + p("M276 44C290 130 330 200 352 268C320 260 296 280 276 300z", C[1])) + g("br", breeze(150, 170, 0.8)) + g("br", at(170, 240, ln("M0 0H92C120 0 120 34 94 34", S[2], 8))) + at(0, 0, g("lf", at(330, 330, leaf(), 0.46, 0.46, 70)) + g("lf", at(230, 352, leaf(), 0.4, 0.4, 100))),
    play: (s) => (A(s, ".l", [SC(-0.98, 1), N].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 600, 60, 0, IO), A(s, ".cu", [SC(0.35, 1), SC(1.1, 1), SC(0.86, 1), SC(1.05, 1), N].map((k) => ({ ...k, transformOrigin: "0 0" })), 1600, 600, 0, IO), A(s, ".br", WIPE("l"), 800, 700, 220, IO), A(s, ".lf", [T(-120, -110, { opacity: 0 }), T(-40, -50, { opacity: 1 }), { transform: "none", opacity: 1 }], 1100, 900, 200), 2300),
  },
  fire: {
    svg: () => at(200, 372, fire(2.05), 1) + [[120, 90, 7], [286, 70, 8], [310, 150, 6], [92, 170, 6]].map((q) => g("sp", ci(q[0]!, q[1]!, q[2]!, "#E38C74"))).join(""),
    play: (s) => (A(s, ".fm", [SC(0.2, 0), SC(1, 1.05), SC(0.94, 0.92), SC(1.05, 1.06), SC(0.95, 0.94), SC(1.03, 1.04), N], 2100, 60, 0, IO), A(s, ".sp", [T(0, 90, { opacity: 0 }), { transform: "none", opacity: 1 }], 800, 900, 170), 2250),
  },
  star: {
    svg: () => g("st", at(200, 208, star(150, "#E38C74") + p("M0 -150L33.700 -46.400L142.700 -46.400L54.600 17.700L88.200 121.400L0 67.500z", "#D9785F")), [200, 208]) + g("gl", at(66, 82, glint(22, TN)) + at(340, 72, glint(16, TN)) + at(48, 306, glint(14, TN)) + at(362, 300, glint(19, TN))),
    play: (s) => (A(s, ".st", [{ transform: "rotate(-140deg) scale(0)" }, { transform: "rotate(10deg) scale(1.08)", offset: 0.75 }, N], 1000, 60), A(s, ".gl", POP, 420, 1000), A(s, ".st", [N, SC(1.07), N, SC(1.07), N], 1000, 1100), 2150),
  },
  hill: {
    svg: () => p("M6 372C70 330 110 206 200 204S330 330 394 372z", G[1]) + p("M200 204C290 206 330 330 394 372H250C270 320 250 240 200 204z", G[2]) + dr("M126 366C190 350 246 336 206 300C180 276 190 250 204 226", C[2], 11) + g("hs", at(204, 214, house(R[0], R[1], B[1]), 0.68)) + g("tr", at(126, 292, tree(200), 0.36) + at(290, 292, tree(200), 0.36)) + g("cl", at(74, 90, cloud(100)) + at(330, 70, cloud(90, S[0]))),
    play: (s) => (A(s, ".hs", DROP(80), 520, 400), A(s, ".tr", RISE, 420, 800), A(s, ".dr", DRAW, 800, 900, 0, IO), A(s, ".cl", FROM(-40, 0), 1400, 60), 1950),
  },
  mountain: {
    svg: () => g("m2", at(96, 372, mountain(220, 190, M[2], M[3])) + at(326, 372, mountain(180, 160, M[2], M[3]))) + g("m1", at(206, 372, mountain(370, 320))) + g("cl", at(322, 170, cloud(120, S[0])) + at(80, 190, cloud(96, S[1]))) + g("fg", at(199, 56, flag(R[0], 60), 0.7)),
    play: (s) => (A(s, ".m2", RISE, 560, 60), A(s, ".m1", [SC(1, 0), SC(1, 1.03, { offset: 0.8 }), N], 900, 250), A(s, ".cl", FROM(60, 0), 1100, 700, 0, "ease-out"), A(s, ".fg", RISE, 360, 1300), 1950),
  },
  beach: {
    svg: () => g("su", at(330, 76, sun(32))) + at(10, 256, waterTop(380, 70)) + p("M10 372V330C90 296 150 300 210 306S330 330 390 300V372z", "#EFC9A0") + p("M10 372V356C120 330 260 366 390 340V372z", W[0]) + g("pr", at(130, 348, parasol(R[0]), 0.98, 0.98, -8)) + g("tw", p("M168 340L276 326L300 346L190 362z", B[1]) + p("M196 336L220 333L242 355L217 358z", C[0])) + g("bl", at(336, 336, ball(18, C[0]))) + g("pm", at(70, 320, "")),
    play: (s) => (A(s, ".su", POP, 420, 100), A(s, ".w1", [T(0, 0), T(30, 0), T(0, 0), N], 2200, 0, 0, IO), A(s, ".w2", [T(0, 0), T(-28, 0), T(0, 0), N], 2200, 0, 0, IO), A(s, ".pr", [SC(0.3, 0.8, { opacity: 0 }), SC(1.05, 1.02, { opacity: 1 }), { transform: "none", opacity: 1 }], 620, 450), A(s, ".tw", [SC(0, 1), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 420, 950), A(s, ".bl", [{ transform: "translate(60px,-120px)", opacity: 0 }, { transform: "translate(30px,0)", opacity: 1, offset: 0.4 }, { transform: "translate(14px,-46px)", offset: 0.65 }, { transform: "none", opacity: 1 }], 900, 1150), 2150),
  },
  island: {
    svg: () => g("pm", at(214, 286, palm(200), 0.92)) + g("ld", p("M90 306C120 262 170 258 212 262C262 258 306 276 322 306z", "#EFC9A0") + p("M212 262C262 258 306 276 322 306H236C254 290 244 272 212 262z", W[0])) + g("ht", at(140, 288, p("M-30 0V-34H30V0z", W[1]) + p("M-42 -30L0 -66L42 -30z", W[2]) + rc(-9, -24, 18, 24, W[3]))) + at(6, 296, waterTop(388, 76)) + g("bd", ln("M52 96C60 84 70 86 74 96C78 86 88 84 96 96", M[1], 6)),
    play: (s) => (A(s, ".ld", [T(0, 60), N], 700, 60, 0, "ease-out"), A(s, ".ht", RISE, 420, 650), A(s, ".pm", [SC(1, 0), SC(1, 1.04), N], 620, 600), A(s, ".w1", [T(0, 0), T(30, 0), T(0, 0), N], 2200, 0, 0, IO), A(s, ".w2", [T(0, 0), T(-28, 0), T(0, 0), N], 2200, 0, 0, IO), A(s, ".pm", [N, RO(2), RO(-2), N], 900, 1300), A(s, ".bd", FROM(-40, 16), 900, 900), 2300),
  },
  field: {
    svg: () => p("M6 372V262C90 232 180 246 250 240S350 232 394 250V372z", G[1]) + p("M6 372V330C120 300 260 350 394 316V372z", G[2]) + g("fe", rc(14, 212, 9, 62, W[1], 2) + [86, 158, 230, 302, 374].map((x) => rc(x, 206, 9, 58, W[1], 2)).join("") + ln("M10 230C140 214 260 222 390 222M10 250C140 234 260 242 390 242", W[1], 7)) + g("c1", at(134, 330, cow(), 0.9)) + g("c2", at(312, 312, cow(), 0.52, -0.52)) + g("fl", [[40, 350], [230, 356], [280, 344], [360, 354]].map((q, i) => at(q[0]!, q[1]!, flower(34, i % 2 ? R[0] : C[0]))).join("")),
    play: (s) => (A(s, ".fe", [{ clipPath: "inset(-4px 100% -4px -4px)" }, { clipPath: "inset(-4px)" }], 700, 60, 0, IO), A(s, ".c1", [T(-90, 0, { opacity: 0 }), T(-50, -4, { opacity: 1 }), T(-20, 0), { transform: "none", opacity: 1 }], 1200, 350, 0, IO), A(s, ".c2", [T(80, 0, { opacity: 0 }), T(40, -3, { opacity: 1 }), T(16, 0), { transform: "none", opacity: 1 }], 1200, 650, 0, IO), A(s, ".fl", RISE, 420, 1400), 2000),
  },
};
