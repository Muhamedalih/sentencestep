/* Stage 17, part 4: how important, how sensible, how clear */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, FROM, G, g, IO, K, ln, M, man, N, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { armchair, arrow, bed, boot, bricks, camera, car, cat, chair, clock, coins, cross, desk, deskLamp, drip, firework, fish, frame, gear, glint, heart, heelShoe, house, openBook, palm, plant, portrait, priceTag, profile, star, steam, sun, teaGlass, tick, txl, warn, win } from "../props";

/** A word block of a sentence, by its middle. */
const block = (x: number, y: number, t: string, c: string, r = 0) => at(x, y, rc(-24, -22, 48, 44, c, 8) + tx(0, 12, t, "#FFFAF2", 34), 1, 1, r);

export const PICS: Record<string, Pic> = {
  crucial: {
    svg: () => g("ck", at(200, 146, clock(118, 12, 0, B[1]))) + g("wd", p("M200 146V48A98 98 0 0 1 249 61z", R[0])) + g("t", rc(268, 18, 118, 50, R[0], 8) + tx(327, 54, "5 MIN", "#FFFAF2", 34)) + g("a", at(76, 420, man({ k: "a", cut: "short", hair: 2, top: B[2], a: [66, 24], c: [50, 30], l: [88, -88], n: [84, -84] }), 0.62)) + g("b", at(324, 420, man({ k: "b", cut: "long", hair: 0, top: R[0], a: [60, 34], c: [50, 30], l: [88, -88], n: [84, -84] }), 0.62, -0.62)) + g("tb", rc(150, 304, 100, 9, W[1], 3) + rc(194, 313, 12, 59, W[2])),
    play: (s) => (A(s, ".ck", POP, 420, 60), ["a", "b", "tb"].forEach((k) => A(s, "." + k, SHOW, 340, 300)), A(s, ".wd", [{ opacity: 0 }, { opacity: 1 }], 300, 900), A(s, ".wd", [SC(1), SC(1.12), N].map((k) => ({ ...k, transformOrigin: "0% 100%" })), 420, 1150), A(s, ".t", POP, 420, 1350), 1820),
  },
  vital: {
    svg: () => g("dp", p("M200 18C232 74 262 104 262 142A62 62 0 0 1 138 142C138 104 168 74 200 18z", B[0]) + p("M200 18C232 74 262 104 262 142A62 62 0 0 1 200 204z", B[1])) + g("pl", dr("M146 144H176L188 116L206 172L218 144H254", "#FFFAF2", 9)) + g("a", at(58, 372, plant(G[0], G[1], W[1]), 0.72)) + g("b", at(146, 372, man({ f: true, k: "b", cut: "short", hair: 0, top: R[0], a: [-14, 8], c: [-14, 8] }), 0.44)) + g("c", at(230, 372, cat(M[1], M[2]), 0.54)) + g("d", at(346, 340, fish(R[0], R[1]), 0.54)) + g("a0", arrow(152, 214, 112, 236, TN, 8) + arrow(248, 214, 288, 236, TN, 8)),
    play: (s) => (A(s, ".dp", DROP(80), 480, 60), A(s, ".pl .dr", DRAW, 640, 500), A(s, ".a0", SHOW, 320, 950), ["a", "b", "c", "d"].forEach((k, i) => A(s, "." + k, RISE, 380, 1050 + i * 130)), 1920),
  },
  fundamental: {
    svg: () => g("a", at(92, 300, house(B[1], B[2]), 0.82)) + g("b", at(308, 300, house(B[1], B[2]), 0.82)) + g("f1", rc(16, 302, 152, 34, R[0], 2) + rc(16, 338, 152, 34, R[0], 2) + ln("M54 302V336M92 302V336M130 302V336M34 338V372M72 338V372M110 338V372M148 338V372M16 337H168", R[2], 4)) + g("f2", p("M232 372C238 330 252 306 272 302H344C364 306 378 330 384 372z", C[2]) + [[262, 350], [270, 326], [300, 354], [326, 330], [350, 354], [286, 340]].map((q) => ci(q[0]!, q[1]!, 3.5, W[1])).join("")) + g("ne", tx(200, 360, "≠", TN, 62)),
    play: (s) => (["a", "b"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".f1", WIPE("t"), 420, 550), A(s, ".f2", WIPE("t"), 420, 850), A(s, ".ne", POP, 420, 1300), A(s, ".b", [RO(0), RO(4), RO(2.4), RO(4), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 800, 1200, 0, IO), 2050),
  },
  adequate: {
    svg: () => g("rm", rc(66, 104, 268, 268, W[1], 5) + rc(80, 118, 240, 240, C[0]) + rc(80, 340, 240, 18, W[2])) + g("wn", win(150, 176, 54, 60)) + g("bd", at(226, 340, bed(B[1], B[2]), 0.54)) + g("a", at(108, 340, man({ f: true, k: "a", cut: "short", hair: 0, top: R[0], a: [-14, 8], c: [-14, 8] }), 0.5)) + g("ok", ci(320, 104, 36, G[0]) + tick(320, 104, 17, "#FFFAF2", 13)) + g("pc", at(248, 176, frame("", 70, 54), 1)),
    play: (s) => (A(s, ".rm", [SC(0.7, 0.7, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 440, 60), A(s, ".wn", SHOW, 320, 400), A(s, ".pc", SHOW, 320, 500), A(s, ".bd", DROP(50), 400, 600), A(s, ".a", FROM(-24, 0), 420, 950), A(s, ".ok", POP, 440, 1400), 1880),
  },
  inadequate: {
    svg: () => g("bd", at(146, 372, bed(S[1], S[2]), 0.78)) + g("dr", at(250, 372, drip(), 0.74)) + [0, 1, 2, 3].map((i) => g("p", at(278 + i * 33, 372, man({ k: "h" + i, cut: i % 2 ? "long" : "short", hair: ([1, 0, 2, 0] as const)[i], top: [R[0], G[1], M[2], B[1]][i], a: [20, 70], c: [-6, 10], head: 14 }), 0.56, -0.56))).join("") + g("no", cross(320, 142, 27, R[0], 13)) + g("t", rc(76, 118, 112, 70, R[0], 8) + tx(132, 170, "1 / 5", "#FFFAF2", 44)),
    play: (s) => (A(s, ".bd", SHOW, 320, 60), A(s, ".dr", SHOW, 320, 200), A(s, ".p", FROM(60, 0), 400, 400, 160), A(s, ".t", POP, 400, 1250), A(s, ".no", POP, 400, 1500), 1950),
  },
  sensible: {
    svg: () => g("a", at(112, 356, boot(W[1], W[2], false), 1.02)) + g("ok", ci(112, 92, 36, G[0]) + tick(112, 92, 17, "#FFFAF2", 13)) + g("b", at(306, 372, heelShoe(R[0], R[1]), 0.98)) + g("no", cross(300, 232, 24, R[0], 12)),
    play: (s) => (A(s, ".b", SHOW, 340, 60), A(s, ".b", [N, RO(-9), RO(6), RO(-5), N].map((k) => ({ ...k, transformOrigin: "60% 100%" })), 640, 350), A(s, ".no", POP, 380, 900), A(s, ".a", [T(-60, 0, { opacity: 0 }), T(-30, -24, { opacity: 1 }), T(0, 0), T(0, -8), N], 720, 1050), A(s, ".ok", POP, 420, 1600), 2060),
  },
  ridiculous: {
    svg: () => g("a", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "firm", eyes: "open", brows: "calm", shirt: B[1] }), 1.02)) + g("ht", at(206, 124, rc(-34, -8, 68, 10, K, 4) + rc(-20, -50, 40, 44, K, 3) + rc(-20, -20, 40, 10, R[0]), 1, 1, 9), [206, 124]) + g("ha", tx(76, 128, "HA", TN, 46) + tx(334, 152, "HA", TN, 38) + tx(60, 220, "HA", TN, 32)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".ht", DROP(100), 520, 450), A(s, ".ht", [N, RO(9), RO(-7), RO(4), N], 520, 1000), A(s, ".ha", [{ opacity: 0 }, { opacity: 1 }], 200, 1450), A(s, ".ha", [N, T(0, -8), N], 380, 1500), 1920),
  },
  absurd: {
    svg: () => g("t", at(116, 340, teaGlass(), 1.36)) + g("st", steam(98, 142, 2, 32)) + g("tg", at(196, 222, priceTag("$10", R[0], 146), 1.2)) + g("ex", tx(300, 128, "?!", TN, 92)) + g("cs", at(300, 372, coins(5, 34), 1)),
    play: (s) => (A(s, ".t", SHOW, 340, 60), A(s, ".st", [T(0, 12, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 300), A(s, ".tg", [{ transform: "translate(-40px,-30px) rotate(-20deg)", opacity: 0 }, { transform: "translate(0,0) rotate(6deg)", opacity: 1 }, N], 560, 700), A(s, ".cs", DROP(60), 420, 1000), A(s, ".ex", POP, 440, 1350), 1850),
  },
  bizarre: {
    svg: () => g("bd", at(166, 372, bed(B[1], B[2]), 0.92)) + g("d", ci(92, 246, 8, C[0]) + ci(112, 222, 11, C[0])) + g("th", ci(238, 104, 90, B[3]) + ci(152, 124, 54, B[3]) + ci(322, 128, 54, B[3])) + g("fs", at(196, 128, fish(R[0], R[1]), 1.02)) + g("sy", rc(262, 42, 112, 58, C[0], 18) + p("M270 88L250 116L292 98z", C[0]) + tx(318, 82, "Hello", K, 34)),
    play: (s) => (A(s, ".bd", SHOW, 340, 60), A(s, ".d", POP, 320, 400), A(s, ".th", [SC(0.2, 0.2, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "0% 100%" })), 480, 600), A(s, ".fs", [T(-70, 0, { opacity: 0 }), T(-40, -8, { opacity: 1 }), N], 640, 950), A(s, ".sy", POP, 420, 1500), 1980),
  },
  odd: {
    svg: () => g("cr", at(170, 372, car(B[1], B[2]), 1.3)) + g("ns", ln("M306 262L326 238L334 264L356 236L364 262", TN, 10) + ln("M296 216L300 188M330 206L342 180M362 214L382 194", TN, 9)) + g("q", tx(186, 178, "?", TN, 86)),
    play: (s) => (A(s, ".cr", FROM(-120, 0), 640, 60), A(s, ".ns", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], 640, 750), A(s, ".cr", SHAKE(3), 480, 800), A(s, ".q", POP, 440, 1400), 1880),
  },
  weird: {
    svg: () => g("a", at(200, 372, portrait({ hair: 1, cut: "short", mouth: "oh", eyes: "side", brows: "up", shirt: G[1] }), 1.0)) + g("q", tx(66, 150, "?", TN, 82) + tx(342, 116, "?", TN, 56)),
    play: (s) => (A(s, ".a", FROM(-60, 0), 520, 60), A(s, ".a", [N, RO(-5), RO(-5), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 650), A(s, ".q", POP, 420, 1250), 1750),
  },
  rational: {
    svg: () => g("hd", at(120, 372, profile(B[1], B[2]), 1.24)) + g("gr", at(94, 176, gear(34, C[0], C[2]), 1)) + g("gs", at(146, 142, gear(23, R[0], R[1]), 1)) + g("c1", rc(258, 60, 122, 132, C[0], 8) + tx(319, 98, "A", K, 36) + tick(284, 126, 9, G[0], 8) + tick(319, 126, 9, G[0], 8) + tick(354, 126, 9, G[0], 8) + tick(319, 160, 9, G[0], 8)) + g("c2", rc(258, 222, 122, 132, C[0], 8) + tx(319, 260, "B", K, 36) + tick(292, 290, 9, G[0], 8) + cross(319, 324, 9, R[0], 7) + cross(346, 290, 9, R[0], 7)) + g("ch", `<rect x="250" y="52" width="138" height="148" rx="13" fill="none" stroke="${TN}" stroke-width="8"/>`),
    play: (s) => (A(s, ".hd", SHOW, 340, 60), A(s, ".gr", SHOW, 300, 300), A(s, ".gs", SHOW, 300, 300), A(s, ".gr", [RO(0), RO(180)].map((k) => ({ ...k, transformOrigin: "50% 50%", transformBox: "fill-box" }) as Keyframe), 1400, 350, 0, "linear"), A(s, ".gs", [RO(0), RO(-240)].map((k) => ({ ...k, transformOrigin: "50% 50%", transformBox: "fill-box" }) as Keyframe), 1400, 350, 0, "linear"), A(s, ".c1", FROM(30, 0), 400, 550), A(s, ".c2", FROM(30, 0), 400, 750), A(s, ".c2", [{ opacity: 1 }, { opacity: 0.45 }], 320, 1500), A(s, ".ch", POP, 420, 1450), 1920),
  },
  coherent: {
    svg: () => g("bb", rc(16, 74, 368, 192, C[0], 30) + p("M80 250L56 318L144 262z", C[0])) + g("lk", ln("M62 170H338", M[2], 9)) + g("b0", block(62, 170, "1", B[1])) + g("b1", block(154, 170, "2", R[0])) + g("b2", block(246, 170, "3", G[1])) + g("b3", block(338, 170, "4", B[0])),
    play: (s) => (A(s, ".bb", POP, 440, 60), [[180, -50, 40], [-90, 46, -30], [70, 50, 24], [-200, -46, -44]].forEach((q, i) => A(s, ".b" + i, [{ transform: `translate(${q[0]}px,${q[1]}px) rotate(${q[2]}deg)`, opacity: 0 }, { transform: `translate(${q[0]}px,${q[1]}px) rotate(${q[2]}deg)`, opacity: 1 }, { transform: `translate(${q[0]}px,${q[1]}px) rotate(${q[2]}deg)`, opacity: 1 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: `${62 + i * 92}px 170px`, transformBox: "view-box" }) as Keyframe), 1300, 350, 0, IO)), A(s, ".lk", WIPE("l"), 460, 1650), 2150),
  },
  misleading: {
    svg: () => g("ph", rc(14, 60, 218, 160, "#FFFAF2", 3) + rc(26, 72, 194, 136, S[0]) + rc(26, 176, 194, 32, W[0]) + at(82, 196, bed(R[0], R[1]), 0.36) + win(138, 88, 44, 40) + at(196, 196, plant(G[1], G[2], W[2]), 0.3)) + g("rl", rc(258, 208, 128, 164, W[1], 4) + rc(268, 218, 108, 144, S[0]) + rc(268, 344, 108, 18, W[0]) + at(322, 354, bed(R[0], R[1]), 0.36)) + g("ar", arrow(196, 246, 234, 284, TN, 12)) + g("no", cross(48, 54, 24, R[0], 13)),
    play: (s) => (A(s, ".ph", SHOW, 340, 60), A(s, ".ph", [N, SC(1.05), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 360, 400), A(s, ".ar", FROM(-22, -22), 340, 850), A(s, ".rl", [SC(1.9, 1.2, { opacity: 0 }), SC(1.8, 1.15, { opacity: 1 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "100% 100%" })), 700, 1000), A(s, ".no", POP, 400, 1650), 2080),
  },
  precise: {
    svg: () => g("tm", rc(40, 40, 320, 104, K, 12) + rc(52, 52, 296, 80, "#3A3944", 6) + tx(200, 114, "14:07:32", "#FFFAF2", 60)) + g("a", at(112, 372, car(R[0], R[1]), 0.86)) + g("b", at(290, 372, car(B[1], B[2]), 0.86, -0.86)) + g("im", at(202, 270, firework(34, TN, 8))) + g("ul", ln("M250 160H330", TN, 9)),
    play: (s) => (A(s, ".a", [T(-120, 0, { opacity: 0 }), T(-90, 0, { opacity: 1 }), N], 560, 60, 0, "ease-in"), A(s, ".b", [T(120, 0, { opacity: 0 }), T(90, 0, { opacity: 1 }), N], 560, 60, 0, "ease-in"), A(s, ".im", POP, 340, 600), A(s, ".tm", POP, 440, 950), A(s, ".ul", WIPE("l"), 360, 1400), 1800),
  },
  vague: {
    svg: () => g("a", at(76, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [56, 40], c: [-6, 12] }), 0.88)) + g("b", at(316, 372, man({ f: true, k: "b", cut: "short", hair: 1, top: B[1], a: [-42, -110], c: [-42, -110], head: 8 }), 0.88)) + g("s1", rc(22, 20, 132, 62, C[0], 18) + p("M70 72L86 104L108 76z", C[0]) + tx(88, 64, "When?", K, 35)) + g("s2", rc(182, 14, 202, 78, C[0], 26) + p("M286 82L306 108L324 84z", C[0])) + g("fd", [["s", 0.95], ["o", 0.8], ["m", 0.62], ["e", 0.46], ["d", 0.32], ["a", 0.22], ["y", 0.14]].map((q, i) => txl(204 + [0, 22, 46, 84, 107, 130, 153][i]!, 66, q[0] as string, K, 38).replace("<text", `<text opacity="${q[1]}"`)).join("")),
    play: (s) => (["a", "b"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".s1", POP, 400, 350), A(s, ".s2", POP, 420, 850), bend(s, ".ba", [0, 42], 420, 900), A(s, ".fd", WIPE("l"), 760, 1150, 0, "linear"), 1980),
  },
  worthwhile: {
    svg: () => g("rd", ln("M34 352C150 352 150 292 84 282S36 220 130 216S196 164 180 150", M[2], 20) + ln("M34 352C150 352 150 292 84 282S36 220 130 216S196 164 180 150", "#FFFAF2", 4, 'stroke-dasharray="9 14"')) + g("vw", rc(214, 40, 170, 150, S[0], 8) + clip("M214 48a8 8 0 0 1 8 -8H376a8 8 0 0 1 8 8V190H214z", at(330, 96, sun(24)) + rc(214, 126, 170, 64, B[0]) + p("M214 166C260 150 320 158 384 176V190H214z", C[2]) + at(250, 172, palm(110), 0.9))) + g("ht", at(214, 44, heart(25, TN))) + g("km", tx(96, 126, "500 km", M[1], 32)),
    play: (s) => (A(s, ".rd", WIPE("b"), 1000, 60, 0, "linear"), A(s, ".km", SHOW, 320, 800), A(s, ".vw", [SC(0.4, 0.4, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "0% 80%" })), 520, 1050), A(s, ".ht", POP, 420, 1550), 2020),
  },
  pointless: {
    svg: () => at(-57, 0, g("a", at(94, 372, man({ k: "a", cut: "short", hair: 0, top: R[0], a: [84, 34], c: [70, 50], lean: 5 }), 1.0)) + g("wl", at(306, 372, bricks(4, 12, 36, 27), 1)) + g("b0", rc(146, 66, 80, 60, C[0], 16) + p("M158 116L136 134L176 122z", C[0]) + ln("M162 88H210M162 106H194", C[2], 6)) + g("wv", ln("M222 156C190 160 178 184 186 212", TN, 9) + p("M170 206L190 232L204 202z", TN))),
    play: (s) => (A(s, ".wl", SHOW, 340, 60), A(s, ".a", SHOW, 340, 60), A(s, ".wv", WIPE("t"), 420, 1500), A(s, ".b0", [T(-30, 30, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(4, 0), T(-34, 40), T(0, 0)], 1300, 600, 0, IO), bend(s, ".aa", [60, 84, 64, 84], 1100, 500), 1980),
  },
  beneficial: {
    svg: () => g("ch", at(150, 372, armchair(G[1], G[2]), 1.32)) + g("a", at(134, 442, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [44, 50], c: [36, 50], l: [84, -76], n: [80, -72], head: -16, lean: -8 }), 1.0)) + g("z", tx(204, 100, "z", M[1], 34) + tx(232, 68, "z", M[1], 46)) + g("ck", at(318, 74, clock(44, 2, 20, R[0]))) + g("bt", rc(292, 200, 72, 132, M[1], 10) + rc(314, 188, 28, 14, M[1], 3) + rc(301, 209, 54, 114, "#23262E", 5)) + [0, 1, 2, 3].map((i) => g("br", rc(306, 294 - i * 27, 44, 22, G[0], 3))).join(""),
    play: (s) => (["ch", "a"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".z", [T(-8, 12, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 400), A(s, ".ck", POP, 400, 500), A(s, ".ck .mh", [RO(-120), N], 1000, 700, 0, "linear"), A(s, ".bt", SHOW, 320, 500), A(s, ".br", SHOW, 220, 850, 250), 2000),
  },
  harmful: {
    svg: () => g("sn", at(92, 92, sun(52))) + g("a", at(262, 372, man({ f: true, k: "a", cut: "short", hair: 0, bare: true, top: "#D98A72", skin: 0, legs: B[1], legs2: B[2], a: [-14, 8], c: [-14, 8] }), 1.0)) + g("ry", ln("M156 122L198 146M146 154L200 186M124 178L190 230", TN, 9)) + g("wn", at(76, 316, warn(54, R[0]))) + g("pn", ln("M322 150L342 138M328 178H352M322 206L342 216", TN, 8)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".sn", POP, 420, 300), A(s, ".ry", [T(-24, -20, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 700), A(s, ".pn", SHOW, 320, 1150), A(s, ".wn", POP, 420, 1350), 1820),
  },
  ideal: {
    svg: () => g("tb", at(246, 372, desk(W[1], W[2]), 0.92)) + g("a", at(92, 440, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [54, 34], c: [44, 40], l: [88, -88], n: [84, -84], head: 14 }), 0.98)) + g("ch", rc(48, 300, 84, 10, W[2], 3) + rc(52, 310, 9, 62, W[3]) + rc(118, 310, 9, 62, W[3])) + g("lp", at(318, 284, deskLamp(B[1]), 0.56, -0.56)) + g("bk", at(226, 284, openBook(G[1], 3), 0.46)) + g("mt", p("M168 60H186L210 40V110L186 90H168z", M[1]) + ln("M226 60L254 90M254 60L226 90", R[0], 9)) + g("st", at(336, 92, star(38, TN))),
    play: (s) => (["tb", "a", "ch"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".bk", DROP(40), 380, 400), A(s, ".lp", DROP(40), 380, 600), A(s, ".mt", POP, 400, 950), A(s, ".st", POP, 460, 1350), 1850),
  },
  superior: {
    svg: () => g("l", rc(40, 320, 134, 52, M[2], 4) + rc(140, 320, 34, 52, M[3], 4)) + g("o", at(107, 268, camera(), 0.62)) + g("h", rc(214, 212, 150, 160, R[0], 4) + rc(326, 212, 38, 160, R[1], 4) + at(270, 300, star(32, "#FFFAF2"))) + g("n", at(289, 144, camera(), 0.94)) + g("ar", arrow(120, 196, 176, 128, TN, 13)) + g("gl", at(368, 78, glint(15)) + at(214, 82, glint(11))),
    play: (s) => (A(s, ".l", RISE, 340, 60), A(s, ".o", SHOW, 320, 250), A(s, ".h", RISE, 520, 550), A(s, ".n", DROP(90), 460, 950), A(s, ".ar", FROM(-22, 26), 380, 1300), A(s, ".gl", POP, 360, 1500), 1900),
  },
  objective: {
    svg: () => g("po", rc(194, 78, 12, 260, W[2], 5) + rc(200, 78, 6, 260, W[3], 3)) + g("bs", p("M136 372C138 354 160 346 186 344H214C240 346 262 354 264 372z", W[3]) + rc(180, 330, 40, 16, W[2], 4)) + g("bm", rc(64, 100, 272, 12, W[1], 6) + rc(64, 106, 272, 6, W[2], 3) + ci(74, 106, 8, W[3]) + ci(326, 106, 8, W[3]) + ci(200, 106, 15, W[3]) + ci(200, 106, 7, W[0]), [200, 106]) + ([[74, B[1], B[3], "na"], [326, R[0], R[2], "nb"]] as const).map(([x, c, d, k]) => g(k, ln(`M${x} 108L${x - 52} 252M${x} 108L${x + 52} 252`, M[1], 3) + rc(x - 27, 198, 54, 54, c, 4) + rc(x + 7, 198, 20, 54, d, 4) + p(`M${x - 62} 252H${x + 62}C${x + 54} 280 ${x + 30} 286 ${x} 286S${x - 54} 280 ${x - 62} 252z`, W[1]) + p(`M${x + 20} 252H${x + 62}C${x + 54} 280 ${x + 30} 286 ${x} 286C${x + 14} 278 ${x + 20} 266 ${x + 20} 252z`, W[2]))).join("") + g("eq", tx(200, 56, "=", TN, 72)),
    play: (s) => { const a = [-13, -13, 10, -6, 3, -1, 0], o = [0, 0.12, 0.36, 0.56, 0.74, 0.88, 1], y = (v: number) => 126 * Math.sin((v * Math.PI) / 180); A(s, ".bs", FROM(0, 40), 340, 60); A(s, ".po", RISE, 360, 120); A(s, ".bm", a.map((v, i) => RO(v, { opacity: i ? 1 : 0, offset: o[i] })), 1700, 350, 0, IO); A(s, ".na", a.map((v, i) => T(0, -y(v), { opacity: i ? 1 : 0, offset: o[i] })), 1700, 350, 0, IO); A(s, ".nb", a.map((v, i) => T(0, y(v), { opacity: i ? 1 : 0, offset: o[i] })), 1700, 350, 0, IO); A(s, ".eq", POP, 380, 2000); return 2420; },
  },
  straightforward: {
    svg: () => [0, 1, 2].map((i) => g("c" + i, rc(14 + i * 128, 118, 116, 158, C[0], 8) + ci(14 + i * 128 + 58, 118, 23, B[1]) + tx(72 + i * 128, 129, String(i + 1), "#FFFAF2", 30))).join("") + g("i0", rc(38, 172, 68, 14, W[1], 3) + rc(38, 200, 68, 14, W[1], 3) + [0, 1, 2, 3].map((i) => rc(42 + i * 17, 226, 8, 36, W[2], 2)).join("")) + g("i1", rc(166, 210, 68, 14, W[1], 3) + rc(170, 224, 8, 36, W[2]) + rc(222, 224, 8, 36, W[2])) + g("i2", at(328, 262, chair(W[1], W[2]), 0.56)) + g("ar", arrow(40, 328, 358, 328, TN, 13)) + g("ok", ci(352, 72, 30, G[0]) + tick(352, 72, 14, "#FFFAF2", 11)),
    play: (s) => ([0, 1, 2].forEach((i) => (A(s, ".c" + i, POP, 360, 60 + i * 380), A(s, ".i" + i, SHOW, 300, 260 + i * 380))), A(s, ".ar", WIPE("l"), 1100, 300, 0, "linear"), A(s, ".ok", POP, 420, 1450), 1920),
  },
  inevitable: {
    svg: () => g("sl", p("M10 190C90 196 160 330 270 348H390V372H10z", M[3])) + g("wl", at(346, 348, bricks(2, 9, 42, 24), 1)) + g("cr", at(104, 236, car(R[0], R[1]), 0.62, 0.62, 40)) + g("wy", ln("M168 262C196 300 226 318 286 326", TN, 7, 'stroke-dasharray="2 15"')) + g("wn", at(196, 108, warn(56, R[0]))),
    play: (s) => (["sl", "wl"].forEach((k) => A(s, "." + k, SHOW, 340, 60)), A(s, ".cr", [T(-90, -40, { opacity: 0 }), T(-70, -36, { opacity: 1 }), N], 900, 300, 0, "ease-in"), A(s, ".wy", WIPE("l"), 480, 1150, 0, "linear"), A(s, ".wn", POP, 420, 1450), A(s, ".wn", [N, SC(1.1), N].map((k) => ({ ...k, transformOrigin: "50% 60%" })), 320, 1870), 2200),
  },
};
