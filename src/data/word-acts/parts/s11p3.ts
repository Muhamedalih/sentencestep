/* Stage 11, part 3: how things look and feel */
import { A, at, B, C, ci, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, baby, bear, bolt, boot, bread, bulb, bust, car, catNap, clock, cross, cup, glasses, heart, hill, house, knife, lion, medal, pin, pine, plane, portrait, rays, reach, shades, shoe, span, stamp, sun, thermo, tree } from "../props";

export const PICS: Record<string, Pic> = {
  fun: {
    svg: () => g("a", at(116, 372, portrait({ hair: 0, cut: "long", mouth: "laugh", eyes: "joy", shirt: R[0] }), 0.8)) + g("b", at(294, 372, portrait({ hair: 1, cut: "short", mouth: "laugh", eyes: "joy", shirt: B[1] }), 0.8)) + [["Hi!", 64, 92, R[0], -8], ["Ciao", 160, 52, G[1], 5], ["Hola", 262, 62, B[1], -5], ["Hey", 346, 98, P[1], 9]].map((q) => g("w", `<g transform="translate(${q[1]} ${q[2]}) rotate(${q[4]})">${rc(-42, -30, 84, 56, q[3] as string, 10) + tx(0, 9, q[0] as string, "#FFFAF2", 32)}</g>`)).join(""),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", SHOW, 320, 60), A(s, ".w", [T(0, 90, { opacity: 0 }), T(0, -12, { opacity: 1 }), N], 520, 350, 160), A(s, ".a", [N, RO(-5), RO(3), RO(-4), N].map((k) => ({ ...k, transformOrigin: "30% 100%" })), 1300, 500), A(s, ".b", [N, RO(5), RO(-3), RO(4), N].map((k) => ({ ...k, transformOrigin: "70% 100%" })), 1300, 500), 1900),
  },
  cool: {
    svg: () => g("su", at(338, 74, sun(38))) + g("hs", rc(40, 160, 256, 206, B[2]) + p("M18 166L168 58L318 166z", R[0]) + p("M168 58L318 166H168z", R[1]) + rc(40, 354, 256, 14, W[2])) + g("ac", rc(76, 186, 128, 40, "#FFFAF2", 7) + ln("M90 214H190", M[1], 5) + ci(188, 200, 4, G[0])) + g("ar", ln("M94 240C84 262 104 270 94 292M130 240C120 262 140 270 130 292M166 240C156 262 176 270 166 292", S[0], 9)) + g("a", at(248, 356, man({ f: true, k: "m", cut: "short", hair: 1, top: G[0], a: [-10, 6], c: [-10, 6] }), 0.5)) + g("th", at(360, 366, thermo(0.36, B[0], 170), 1)),
    play: (s) => (A(s, ".hs", RISE, 420, 60), A(s, ".su", POP, 400, 300), A(s, ".ac", SHOW, 300, 550), A(s, ".a", SHOW, 300, 550), A(s, ".ar", [T(0, -30, { opacity: 0 }), T(0, 6, { opacity: 1 }), T(0, -4), N], 900, 750), A(s, ".th", SHOW, 300, 700), A(s, ".lv", [SC(1, 2.4), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 900, 0, IO), 1850),
  },
  bright: {
    svg: () => g("su", ci(306, 92, 66, "#E89B80")) + g("ry", at(306, 92, rays(80, 34, 16, "#E89B80", 11))) + g("bm", p("M260 140L60 250L190 372H330z", "#F3C9A8", 'opacity=".28"')) + g("a", at(134, 372, portrait({ hair: 0, cut: "short", mouth: "calm", eyes: "shut", shirt: B[1] }), 0.98)) + g("gs", at(134, 226, shades(), 1.0)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".su", POP, 440, 250), A(s, ".ry", [SC(0.3, 0.3, { opacity: 0 }), SC(1.15, 1.15, { opacity: 1 }), SC(0.95), { transform: "none", opacity: 1 }], 900, 550), A(s, ".bm", [{ opacity: 0 }, { opacity: 1 }], 460, 750), A(s, ".gs", DROP(110), 480, 1200), 1800),
  },
  sweet: {
    svg: () => g("cp", at(178, 356, cup(R[0], R[1]), 2.1)) + [[128, 118, -12], [184, 92, 14], [236, 130, -6]].map((q) => g("q", `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">${rc(-20, -20, 40, 40, "#FFFAF2", 4) + rc(4, -20, 16, 40, C[1], 4)}</g>`)).join("") + g("pl", [[320, 334], [362, 334], [341, 294]].map((q) => rc(q[0]! - 19, q[1]! - 16, 38, 38, "#FFFAF2", 4) + rc(q[0]! + 4, q[1]! - 16, 15, 38, C[1], 4)).join("")) + g("ht", at(332, 84, heart(24))),
    play: (s) => (A(s, ".cp", POP, 420, 60), A(s, ".pl", SHOW, 300, 350), A(s, ".q", (i) => [T(0, -110, { opacity: 0 }), T(0, -80, { opacity: 1, offset: 0.15 }), T([20, 0, -30][i]!, 60, { opacity: 1, offset: 0.6 }), T([20, 0, -30][i]!, 66, { opacity: 0, offset: 0.66 }), T(0, -60, { opacity: 0, offset: 0.72 }), { transform: "none", opacity: 1 }], 1100, 450, 150), A(s, ".ht", POP, 380, 1500), 1950),
  },
  smart: {
    svg: () => g("a", at(166, 372, portrait({ hair: 1, cut: "long", mouth: "smile", eyes: "open", shirt: R[0] }), 0.98) + at(166, 224, glasses(K, "#ffffff22"), 0.7)) + g("bk", at(334, 372, `<g>${rc(-56, -34, 112, 34, B[1], 4) + rc(-50, -66, 104, 32, G[1], 4) + rc(-54, -98, 100, 32, W[0], 4)}</g>`)) + g("bu", at(320, 118, bulb(42)) + at(320, 96, rays(58, 18, 9, "#F3C9A8", 8, -120, 120))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".bk", DROP(60), 420, 350), A(s, ".bu", POP, 440, 850), A(s, ".on", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 600, 1150), 1800),
  },
  tight: {
    svg: () => g("ft", p("M70 54H138V250H64z", SKIN[0]![0]) + p("M110 54H138V250H110z", SKIN[0]![1])) + g("sh", at(196, 330, shoe(R[0], R[1]), 1.92)) + g("a1", arrow(30, 262, 72, 262, TN, 15)) + g("a2", arrow(392, 288, 350, 288, TN, 15)) + g("ln", at(268, 200, bolt(TN), 0.6) + at(322, 214, bolt(TN), 0.44)),
    play: (s) => (A(s, ".ft", DROP(90), 440, 60), A(s, ".sh", SHOW, 320, 60), A(s, ".a1", FROM(-40, 0), 360, 650), A(s, ".a2", FROM(40, 0), 360, 650), A(s, ".sh", [N, SC(0.95, 1.03), N, SC(0.96, 1.02), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 850), A(s, ".ln", POP, 380, 1250), 1750),
  },
  loose: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: G[1], legs: SKIN[0][0], legs2: SKIN[0][1], a: [-26, 58], c: [-10, 6], shoe: K }), 1.06)) + g("pt", p("M136 214C170 226 246 226 286 206L300 362H222L206 262L190 362H112z", B[1]) + p("M232 220C252 218 272 212 286 206L300 362H222L206 262z", B[2]) + el(211, 212, 76, 15, B[3]) + rc(180, 196, 50, 24, G[1], 3)) + g("sp", span(292, 180, 236, 180, TN, 9)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".pt", [T(0, -14, { opacity: 0 }), T(0, -14, { opacity: 1 }), T(0, 10), T(0, -6), N], 1100, 200), A(s, ".pt", [N, { transform: "skewX(3deg)" }, { transform: "skewX(-2deg)" }, N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 600, 1350), A(s, ".sp", POP, 380, 1300), 1950),
  },
  thick: {
    svg: () => g("bk", rc(44, 130, 260, 170, C[0], 4) + Array.from({ length: 11 }, (_, i) => ln(`M60 ${142 + i * 14}H300`, C[2], 3)).join("") + p("M44 116H308V136H60C52 136 52 294 60 294H308V314H44C24 314 24 116 44 116z", R[0]) + p("M44 116C24 116 24 314 44 314H60C40 306 40 124 60 116z", R[1])) + g("sp", span(346, 120, 346, 310, TN, 11)) + g("mk", rc(230, 290, 18, 56, B[0])),
    play: (s) => (A(s, ".bk", [T(0, -90, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 520, 60), A(s, ".bk", [SC(1, 0.4), SC(1, 1.04), N].map((k) => ({ ...k, transformOrigin: "50% 80%" })), 700, 300, 0, IO), A(s, ".mk", SHOW, 280, 900), A(s, ".sp", [SC(1, 0.1, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 460, 1050), 1650),
  },
  thin: {
    svg: () => rc(20, 330, 360, 16, W[2], 5) + g("lf", at(110, 330, bread(), 1.12)) + [234, 268, 302].map((x) => g("sl", `<g transform="rotate(8 ${x} 330)">${rc(x - 6, 208, 13, 122, "#E3C39A", 6) + rc(x - 6, 208, 5, 122, W[1], 3)}</g>`)).join("") + g("kn", `<g transform="translate(196 190) rotate(4)">${knife(190)}</g>`) + g("sp", arrow(394, 260, 340, 262, TN, 12)),
    play: (s) => (A(s, ".lf", SHOW, 320, 60), A(s, ".kn", [T(0, -70, { opacity: 0 }), T(0, 30, { opacity: 1 }), T(0, -30), T(0, 30), T(0, -30), N], 1300, 250), A(s, ".sl", FROM(-34, 0), 340, 550, 260), A(s, ".sp", FROM(30, 0), 380, 1400), 1800),
  },
  flat: {
    svg: () => rc(10, 250, 380, 116, G[1], 4) + p("M176 250H214L274 366H116z", M[2]) + ln("M195 262V278M195 292V314M195 330V358", C[0], 5) + [30, 64, 98].map((x, i) => ln(`M${x} ${276 + i * 28}H${x + 50}M${300 + i * 8} ${276 + i * 28}H${340 + i * 8}`, G[2], 5)).join("") + g("tr", at(328, 252, tree(120), 0.62) + at(70, 252, house(), 0.34)) + g("su", at(250, 118, ci(0, 0, 32, "#E38C74"))) + g("lv", dr("M14 188H386", TN, 9)) + g("hl", p("M20 250C60 170 130 170 170 250zM230 250C280 150 350 160 386 250z", G[0])),
    play: (s) => (A(s, ".hl", [{ transform: "none", opacity: 1 }, { transform: "none", opacity: 1, offset: 0.3 }, { transform: "scaleY(0)", opacity: 0 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1000, 60, 0, IO), A(s, ".su", SHOW, 300, 60), A(s, ".tr", RISE, 420, 950), A(s, ".lv .dr", DRAW, 620, 1200, 0, IO), 1850),
  },
  dirty: {
    svg: () => g("b1", at(136, 330, boot(G[1], G[2]), 1.24)) + g("b2", at(270, 344, boot(G[1], G[2]), 1.24)) + g("md", p("M20 346C60 322 120 338 170 330S300 336 384 350C372 372 40 374 20 346z", W[3])) + g("sp", [[60, 268, 9], [38, 236, 6], [380, 254, 8], [364, 222, 5], [240, 70, 7], [54, 306, 6]].map((q) => ci(q[0]!, q[1]!, q[2]!, W[3])).join("")),
    play: (s) => (A(s, ".md", [SC(0.4, 0.2, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 440, 60), A(s, ".b1", [T(-30, -80, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 480, 350), A(s, ".b2", [T(-30, -80, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 480, 750), A(s, ".sp", [SC(0.4, 0.4, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1150), 1700),
  },
  ugly: {
    svg: () => g("bd", rc(76, 40, 248, 326, "#8A8478", 2) + rc(236, 40, 88, 326, "#6F6A60", 2) + rc(66, 28, 268, 18, "#5B564E", 2) + [0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => rc(98 + c * 76, 72 + r * 64, 50, 40, (r + c) % 3 ? "#3F434B" : "#2A2D33", 1) + ((r * 3 + c) % 4 === 1 ? ln(`M${102 + c * 76} ${76 + r * 64}L${144 + c * 76} ${108 + r * 64}M${144 + c * 76} ${76 + r * 64}L${102 + c * 76} ${108 + r * 64}`, W[2], 7) : "")).join("")).join("") + rc(170, 322, 60, 44, "#4A3B31", 1)) + g("st", p("M96 46C100 90 92 130 104 170C110 120 104 80 112 46zM220 46C218 100 230 140 226 200C238 150 232 90 238 46zM300 170C296 220 306 250 302 300C314 250 310 210 312 170z", "#57524A") + ln("M160 366L176 316L160 288L186 252M330 120L300 142L310 166", K, 5)) + g("bx", rc(52, 338, 36, 28, "#5B564E", 2) + rc(326, 330, 44, 36, "#5B564E", 2) + ln("M336 330L330 306M352 330L364 300", M[2], 5)),
    play: (s) => (A(s, ".bd", RISE, 620, 60), A(s, ".st", WIPE("t"), 700, 600, 0, IO), A(s, ".bx", DROP(60), 420, 1100), 1650),
  },
  lazy: {
    svg: () => g("cu", rc(36, 300, 328, 62, R[0], 30) + p("M230 300H334a30 30 0 0 1 0 62H230z", R[1])) + g("ct", at(196, 306, catNap(), 1.28)) + g("z", tx(94, 156, "z", TN, 52)) + g("z", tx(134, 112, "z", TN, 68)) + g("z", tx(186, 62, "z", TN, 84)) + g("ck", at(326, 118, clock(44, 2, 0, B[1]))),
    play: (s) => (A(s, ".cu", SHOW, 280, 60), A(s, ".ct", SHOW, 320, 200), A(s, ".ct", [N, SC(1.02, 1.05), N, SC(1.02, 1.05), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1500, 500, 0, IO), A(s, ".z", [T(-18, 24, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 600, 300), A(s, ".ck", SHOW, 300, 400), A(s, ".mh", [RO(-360), N], 1400, 500, 0, "linear"), 2050),
  },
  wide: {
    svg: () => rc(0, 90, 400, 236, B[1], 0) + rc(0, 60, 400, 36, G[1]) + rc(0, 320, 400, 46, G[1]) + g("wv", ln("M40 150H96M150 190H214M270 142H330M60 246H118M230 262H300M326 214H372", B[0], 6)) + g("a", at(76, 352, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [10, 20], c: [-10, 20] }), 0.4)) + g("tr", at(60, 82, pine(), 0.3) + at(120, 80, tree(100), 0.4) + at(330, 82, house(), 0.3)) + g("sp", span(200, 104, 200, 314, "#FFFAF2", 12)),
    play: (s) => (A(s, ".tr", RISE, 360, 60), A(s, ".wv", [T(-30, 0, { opacity: 0 }), T(16, 0, { opacity: 1 }), N], 1200, 200, 0, IO), A(s, ".a", FROM(-40, 0), 420, 300), A(s, ".sp", [SC(1, 0.05, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 700, 850, 0, IO), 1700),
  },
  comfortable: {
    svg: () => g("ch", rc(70, 70, 260, 240, B[1], 56) + rc(36, 188, 76, 160, B[2], 34) + rc(288, 188, 76, 160, B[2], 34) + rc(96, 252, 208, 88, B[0], 26) + rc(70, 336, 24, 34, W[3], 4) + rc(306, 336, 24, 34, W[3], 4) + ci(140, 130, 6, B[2]) + ci(200, 118, 6, B[2]) + ci(260, 130, 6, B[2])) + g("pi", `<g transform="rotate(-14 150 226)">${rc(106, 188, 84, 76, R[0], 14)}</g>`) + g("a", at(206, 208, bust({ cut: "long", hair: 0, top: C[0] }), 1.05) + ln("M190 176C194 181 200 181 204 176M214 176C218 181 224 181 228 176", K, 4)) + g("bl", p("M104 300C104 262 140 252 206 252S308 262 308 300V346C270 356 140 356 104 346z", P[0]) + ln("M120 300H292M120 322H292", P[1], 6)) + g("z", tx(300, 60, "z z", TN, 60)),
    play: (s) => (A(s, ".ch", POP, 460, 60), A(s, ".pi", DROP(50), 380, 400), A(s, ".a", [T(0, -40, { opacity: 0 }), T(0, 8, { opacity: 1 }), N], 520, 650), A(s, ".ch", [N, SC(1.02, 0.97), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 380, 900), A(s, ".bl", FROM(0, 40), 440, 1050), A(s, ".z", [T(-10, 20, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 1450), 2000),
  },
  fresh: {
    svg: () => g("bk", p("M44 262H356L330 366H70z", W[1]) + ln("M60 290H340M66 316H334M72 342H328", W[2], 6) + Array.from({ length: 9 }, (_, i) => ln(`M${78 + i * 31} 266V362`, W[2], 5)).join("") + rc(34, 250, 332, 22, W[2], 9)) + g("b", at(126, 260, bread(), 0.98)) + g("b", at(276, 260, bread(), 0.98)) + g("b", `<g transform="translate(206 226) rotate(-64)">${rc(-26, -120, 52, 200, W[0], 26) + p("M4 -120C20 -118 26 -106 26 -94V54C26 70 16 80 4 80z", W[1]) + ln("M-12 -84L14 -70M-12 -44L14 -30M-12 -4L14 10M-12 34L14 48", W[2], 6)}</g>`) + g("sm", ln("M116 122C102 98 130 78 116 50M200 104C186 80 214 60 200 32M284 122C270 98 298 78 284 50", S[1], 9)),
    play: (s) => (A(s, ".b", DROP(90), 440, 60, 180), A(s, ".bk", SHOW, 300, 60), A(s, ".sm", [T(0, 34, { opacity: 0 }), T(0, -4, { opacity: 1 }), T(0, 4), N], 1000, 850), 1850),
  },
  powerful: {
    svg: () => g("cr", at(226, 330, car(R[0], R[1]), 1.36)) + g("en", at(320, 116, bolt(TN), 1.1)) + g("ln", ln("M10 238H72M24 270H60M6 302H66", TN, 10)) + g("sm", ci(44, 332, 13, M[1]) + ci(24, 324, 10, M[1]) + ci(20, 342, 8, M[1])) + g("hp", tx(158, 124, "500 HP", TN, 56)),
    play: (s) => (A(s, ".cr", SHOW, 280, 60), A(s, ".cr", SHAKE(3), 700, 300), A(s, ".cr", [T(0, 0), T(-26, 0), T(14, 0), N], 800, 950, 0, IO), A(s, ".en", POP, 380, 500), A(s, ".hp", POP, 420, 700), A(s, ".sm", [T(30, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1150), A(s, ".ln", FROM(60, 0), 360, 1300), 1800),
  },
  impossible: {
    svg: () => g("st", [[B[1], 128], [R[0], 116], [G[1], 134], [W[0], 112], [P[0], 126], [B[0], 118], [R[1], 130], [C[1], 110]].map((q, i) => g("b", rc(112 - (q[1] as number) / 2 + (i % 3) * 5, 336 - i * 38, q[1] as number, 36, q[0] as string, 4) + rc(112 - (q[1] as number) / 2 + (i % 3) * 5 + 14, 336 - i * 38, 9, 36, "#00000026"))).join("")) + g("ar", arrow(196, 218, 236, 218, M[1], 12)) + g("dy", rc(250, 150, 130, 136, C[0], 9) + rc(250, 150, 130, 40, B[1], 9) + tx(315, 180, "DAY", "#FFFAF2", 30) + tx(315, 270, "1", K, 84)) + g("xx", cross(315, 222, 62, R[0], 15)),
    play: (s) => (A(s, ".b", DROP(120), 340, 60, 90), A(s, ".ar", FROM(-30, 0), 360, 850), A(s, ".dy", POP, 400, 950), A(s, ".xx", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 340, 1400), 1800),
  },
  opposite: {
    svg: () => rc(0, 236, 400, 110, M[3]) + ln("M8 291H392", C[0], 5, 'stroke-dasharray="26 20"') + g("a1", p("M208 48H318V20L388 74L318 128V100H208z", G[1])) + g("a2", p("M192 48H82V20L12 74L82 128V100H192z", R[0])) + g("c", at(112, 280, car(R[0], R[1]), 0.62, -0.62)) + g("d", at(292, 338, car(G[0], G[1]), 0.62)) + rc(196, 130, 8, 106, M[1]),
    play: (s) => (A(s, ".a1", FROM(-50, 0), 440, 60), A(s, ".a2", FROM(50, 0), 440, 300), A(s, ".d", [T(-240, 0, { opacity: 0 }), T(-200, 0, { opacity: 1, offset: 0.15 }), N], 1100, 600, 0, "ease-out"), A(s, ".c", [T(240, 0, { opacity: 0 }), T(200, 0, { opacity: 1, offset: 0.15 }), N], 1100, 600, 0, "ease-out"), 1800),
  },
  direct: {
    svg: () => g("p1", at(58, 300, pin(1), 0.9)) + g("p2", at(342, 300, pin(1, B[0], B[1]), 0.9)) + tx(58, 346, "Baghdad", C[2], 26) + tx(326, 346, "Istanbul", C[2], 26) + g("ol", ln("M58 270C90 90 160 70 204 128S300 60 342 262", M[2], 6, 'stroke-dasharray="4 16"') + ci(204, 128, 11, M[2])) + g("ln", dr("M84 238H316", TN, 9)) + g("pl", at(206, 212, plane("var(--pw,#FFFAF2)", R[0]), 0.72)),
    play: (s) => (A(s, ".p1", DROP(60), 400, 60), A(s, ".p2", DROP(60), 400, 200), A(s, ".ol", SHOW, 340, 450), A(s, ".ol", [{ opacity: 1 }, { opacity: 0.45 }], 400, 900), A(s, ".ln .dr", DRAW, 900, 850, 0, IO), A(s, ".pl", [T(-130, 0, { opacity: 0 }), T(-120, 0, { opacity: 1, offset: 0.1 }), N], 1000, 850, 0, IO), 1950),
  },
  specific: {
    svg: () => g("ck", at(184, 200, clock(132, 7, 45, B[1]))) + g("me", rc(212, 256, 176, 82, R[0], 12) + p("M236 260L206 232L272 260z", R[0]) + tx(300, 316, "7:45", "#FFFAF2", 58)),
    play: (s) => (A(s, ".ck", POP, 440, 60), A(s, ".mh", [RO(-640), RO(-90, { offset: 0.6 }), RO(24, { offset: 0.85 }), N], 1300, 300, 0, IO), A(s, ".me", POP, 440, 1400), 1900),
  },
  original: {
    svg: () => { const pic = (sky: string, hill: string, hill2: string, su: string) => rc(-66, -84, 132, 168, sky) + ci(28, -42, 17, su) + p("M-66 20C-30 -20 10 -10 66 24V84H-66z", hill) + p("M-66 50C-20 20 30 40 66 56V84H-66z", hill2); return g("a", at(118, 196, rc(-92, -112, 184, 224, W[1], 5) + rc(-82, -102, 164, 204, W[3], 3) + pic(S[0], G[0], G[1], "#E38C74"))) + g("sg", ln("M140 268C146 258 150 272 156 262S166 266 172 262", "#FFFAF2", 4)) + g("b", at(306, 206, rc(-70, -86, 140, 172, M[1], 3) + `<g transform="scale(.94)">${pic(M[0], M[1], M[2], C[1])}</g>`) + at(306, 212, stamp("COPY", M[3], 33, 128))) + g("md", at(196, 96, medal(28, "1", R[0]), 1)); },
    play: (s) => (A(s, ".a", FROM(-40, 0), 440, 60), A(s, ".sg", WIPE("l"), 420, 500), A(s, ".b", [T(-170, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 750, 0, IO), A(s, ".md", DROP(50), 420, 1400), 1900),
  },
  tiny: {
    svg: () => g("bg", p("M20 246C60 228 120 226 180 236H330C356 236 358 262 336 266L256 270C280 272 300 280 298 292C296 304 270 306 246 302C236 322 200 330 160 330H20z", SKIN[1]![0]) + ln("M180 236C170 256 190 268 214 268M246 302C232 304 214 302 204 296", SKIN[1]![1], 5) + rc(0, 232, 44, 112, B[1], 6)) + g("sm", at(190, 214, reach(P[0], 0), 0.56)) + g("rg", ci(236, 214, 62, "none", `stroke="${TN}" stroke-width="8"`)),
    play: (s) => (A(s, ".bg", FROM(-50, 0), 460, 60), A(s, ".sm", [T(110, -20, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, -6), N], 1000, 500), A(s, ".rg", [SC(1.6, 1.6, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 1250), 1750),
  },
  wild: {
    svg: () => p("M0 344H400V366H0z", G[2]) + g("tr", at(44, 346, tree(200), 1) + at(360, 346, pine(), 1.05)) + g("br", at(290, 346, bear(), 0.86)) + g("ln", at(146, 348, lion(), 1.02)) + g("gr", ln("M206 348L198 322M214 348L216 316M222 348L232 324M26 348L18 326M34 348L36 320M330 350L322 330M338 350L342 326", G[0], 6)),
    play: (s) => (A(s, ".tr", RISE, 420, 60), A(s, ".br", FROM(60, 0), 560, 350), A(s, ".ln", FROM(-80, 0), 620, 600), A(s, ".gr", RISE, 340, 900), A(s, ".ln", [N, T(6, -4), N], 460, 1350), 1850),
  },
  gentle: {
    svg: () => g("a", at(196, 210, bust({ cut: "long", hair: 0, top: B[1] }), 1.9)) + g("bb", at(206, 292, baby("#FFFAF2", C[1]), 1.42)) + g("rm", p("M92 372C84 330 106 306 140 318L262 340C300 344 316 326 318 300C340 300 346 330 334 352C322 372 300 384 270 384H92z", B[2]) + p("M318 300C312 286 322 270 334 276C346 282 346 298 340 306z", SKIN[0]![0])) + g("ht", at(334, 96, heart(26))),
    play: (s) => (A(s, ".a", SHOW, 360, 60), A(s, ".bb", [T(0, 24, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 350), A(s, ".rm", SHOW, 360, 500), ["a", "bb", "rm"].forEach((k) => A(s, "." + k, [N, RO(-1.800), RO(1.800), N].map((q) => ({ ...q, transformOrigin: "50% 100%" })), 1100, 900, 0, IO)), A(s, ".ht", POP, 420, 1300), 2050),
  },
};
