/* Stage 7, part 1: technology */
import { A, at, B, C, ci, clip, DROP, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, bin, bolt, box, bulb, bust, camera, coat, cup, ear, engine, gear, hammer, hand, heart, laptop, lens, lock, mast, monitor, moon, phone, photo, pizza, plug, rays, router, screwdriver, solar, spanner, sun, tick, tower, tv, wifi } from "../props";

const app = (x: number, y: number, c: string, inn = "") => g("ic", at(x, y, rc(-21, -21, 42, 42, c, 11) + inn));

export const PICS: Record<string, Pic> = {
  internet: {
    svg: () => g("ln", ln("M200 196L82 98M200 196L322 92M200 196L78 306M200 196L322 306", TN, 7, 'stroke-dasharray="1 15"')) + g("gb", ci(200, 196, 74, B[1]) + `<g fill="none" stroke="${S[0]}" stroke-width="5"><ellipse cx="200" cy="196" rx="32" ry="74"/><path d="M200 122V270M126 196H274M138 156H262M138 236H262"/></g>`) + g("d", at(74, 130, laptop(), 0.5)) + g("d", at(334, 100, phone(), 0.68)) + g("d", at(72, 372, monitor(), 0.52)) + g("d", at(334, 372, tv(), 0.44)),
    play: (s) => (A(s, ".gb", POP, 460, 60), A(s, ".d", POP, 380, 420, 160), A(s, ".ln", SHOW, 300, 1000), A(s, ".ln", [{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 900, 1300), 2250),
  },
  screen: {
    svg: () => g("ph", at(200, 204, phone("", 164, 336))) + g("sc", rc(128, 62, 144, 268, S[0], 5) + p("M128 330L214 210L272 268V330z", B[0])) + g("ck", ln("M232 134L206 96L214 62M232 134L272 104M232 134L262 178L272 222M232 134L222 196L244 250L228 330M232 134L178 160L128 152M178 160L160 214L128 236M222 196L178 214M206 96L160 84", "#FFFDF8", 5) + ln("M232 134L250 156M232 134L216 150", "#FFFDF8", 9)) + g("fl", ln("M286 58L306 40M298 92H322M118 58L98 40", TN, 9)),
    play: (s) => (A(s, ".ph", DROP(120), 460, 60), A(s, ".sc", DROP(120), 460, 60), A(s, ".ck", [SC(0.2, 0.2, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "76% 28%" })), 300, 620), A(s, ".fl", POP, 340, 700), A(s, ".ph", SHAKE(5), 380, 620), A(s, ".sc", SHAKE(5), 380, 620), 1400),
  },
  button: {
    svg: () => g("ct", at(132, 330, coat(B[1], B[2]), 1.9) + ci(136, 172, 8, C[0]) + ci(136, 282, 8, C[0]) + ln("M130 226L142 234M142 224L128 236", C[0], 3)) + g("th", ln("M136 230C190 210 220 180 262 196", R[0], 5)) + g("bt", ci(302, 262, 66, R[0]) + ci(302, 262, 50, R[1]) + ci(302, 262, 46, R[0]) + [[-15, -15], [15, -15], [-15, 15], [15, 15]].map((q) => ci(302 + q[0]!, 262 + q[1]!, 8, "var(--bg,#2B2F38)")).join("") + ln("M287 247L317 277", C[0], 4), [302, 262]),
    play: (s) => (A(s, ".ct", FROM(-30, 0), 400, 60), A(s, ".bt", [{ transform: "translate(-166px,-34px) scale(.12)", opacity: 1 }, { transform: "translate(-166px,-34px) scale(.12)", offset: 0.25 }, { transform: "translate(-60px,-70px) scale(.6) rotate(-120deg)", offset: 0.6 }, { transform: "translate(0,20px) rotate(10deg)", offset: 0.88 }, { transform: "none", opacity: 1 }], 1300, 250, 0, "linear"), A(s, ".th", WIPE("l"), 500, 700), 1700),
  },
  app: {
    svg: () => at(200, 200, phone("", 172, 344)) + rc(126, 60, 148, 264, B[3], 6) + [[158, 96, R[0]], [200, 96, S[1]], [242, 96, G[1]], [158, 274, P[0]], [200, 274, W[0]], [242, 274, B[0]]].map((q) => at(q[0] as number, q[1] as number, `<g transform="scale(.76)">${rc(-21, -21, 42, 42, q[2] as string, 11)}</g>`)).join("") + app(200, 185, C[0]) + g("bg", rc(142, 128, 116, 116, C[0], 26) + tx(200, 188, "ABC", R[0], 40) + rc(166, 204, 68, 9, C[2], 4) + rc(166, 220, 46, 9, C[2], 4)) + g("fg", at(272, 250, hand(R[0]), 0.62, 0.62, -34)),
    play: (s) => (A(s, ".fg", [T(70, 90, { opacity: 0 }), T(-6, -8, { opacity: 1, offset: 0.55 }), T(4, 6, { offset: 0.75 }), { transform: "none", opacity: 1 }], 900, 150), A(s, ".bg", [SC(0.36, 0.36), SC(0.36, 0.36, { offset: 0.5 }), SC(0.3, 0.3, { offset: 0.6 }), SC(1.06, 1.06, { offset: 0.88 }), N], 1500, 100, 0, IO), 1700),
  },
  password: {
    svg: () => g("lk", at(200, 214, lock(W[0], W[1]), 1.34)) + g("fd", rc(40, 246, 320, 78, C[0], 14) + `<rect x="40" y="246" width="320" height="78" rx="14" fill="none" stroke="${C[2]}" stroke-width="6"/>`) + [84, 130, 176, 222, 268].map((x) => g("st", ln(`M${x} 270V300M${x - 13} 277L${x + 13} 293M${x + 13} 277L${x - 13} 293`, K, 7))).join("") + g("cu", rc(304, 264, 6, 42, TN)),
    play: (s) => (A(s, ".fd", FROM(0, 24), 380, 60), A(s, ".st", POP, 240, 420, 170), A(s, ".cu", [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 1300, 420), A(s, ".lk", DROP(70), 480, 1300), 1850),
  },
  camera: {
    svg: () => g("cm", at(196, 206, camera(), 1.62)) + g("fl", at(290, 74, rays(16, 26, 8, TN, 9)) + ci(290, 74, 11, "#FFFAF2")) + g("ph", at(286, 316, photo(136, 104), 1, 1, 8)),
    play: (s) => (A(s, ".cm", FROM(0, 30), 420, 60), A(s, ".cm", [N, SC(0.96), N], 260, 650), A(s, ".fl", [SC(0, 0, { opacity: 0 }), SC(1.4, 1.4, { opacity: 1 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 380, 720), A(s, ".ph", [T(-90, -90, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 1050), 1750),
  },
  battery: {
    svg: () => g("bt", at(200, 206, `<g transform="rotate(-90)">${rc(-92, -150, 184, 300, M[1], 24) + rc(-76, -134, 152, 268, "var(--bg,#1B1F27)", 13) + rc(-34, -174, 68, 26, M[1], 8)}</g>`)) + g("lv", rc(70, 134, 42, 144, R[0], 7)) + g("tx", tx(226, 228, "5%", TN, 62)),
    play: (s) => (A(s, ".bt", FROM(0, 24), 380, 60), A(s, ".lv", [SC(5.8, 1), SC(5.8, 1, { offset: 0.2 }), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 1100, 200, 0, "linear"), A(s, ".tx", SHOW, 260, 1250), A(s, ".lv", [{ opacity: 1 }, { opacity: 0.15 }, { opacity: 1 }, { opacity: 0.15 }, { opacity: 1 }], 1000, 1350), 2350),
  },
  charge: {
    svg: () => at(150, 184, phone("", 148, 292)) + rc(86, 66, 128, 216, B[3], 5) + clip("M86 66H214V282H86z", g("lv", rc(86, 92, 128, 190, G[1]) + rc(86, 92, 128, 8, G[0]))) + g("bo", at(150, 178, bolt("#FFFAF2"), 0.95)) + g("cb", ln("M150 338C150 374 206 372 236 362C290 344 296 300 296 262", K, 9) + ln("M150 338C150 374 206 372 236 362C290 344 296 300 296 262", M[2], 5) + rc(138, 326, 24, 18, M[2], 4)) + rc(246, 92, 100, 124, C[0], 10) + rc(262, 108, 68, 68, C[1], 8) + rc(280, 128, 8, 20, K, 2) + rc(304, 128, 8, 20, K, 2) + g("pg", at(296, 206, plug(M[2]), 1.1)),
    play: (s) => (A(s, ".pg", [T(0, 90, { opacity: 0 }), T(0, 60, { opacity: 1 }), { transform: "none", opacity: 1 }], 520, 60), A(s, ".cb", SHOW, 300, 250), A(s, ".lv", [T(0, 170), T(0, 170, { offset: 0.15 }), N], 1500, 450, 0, "linear"), A(s, ".bo", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 1500, 550), 2150),
  },
  connect: {
    svg: () => g("rt", at(102, 330, router(), 1.02)) + g("wf", at(102, 206, wifi(74))) + g("ph", at(306, 219, phone("", 128, 250)) + rc(252, 120, 108, 178, S[0], 5)) + g("wp", at(306, 238, wifi(44, B[1]))) + g("ln", ln("M164 214C196 226 212 220 238 212", TN, 9, 'stroke-dasharray="1 16"')) + g("ok", ci(306, 268, 18, G[1]) + tick(306, 268, 8, "#FFFAF2", 6)),
    play: (s) => (A(s, ".rt", FROM(-24, 0), 360, 60), A(s, ".ph", FROM(24, 0), 360, 60), A(s, ".wf .wi", [{ opacity: 0 }, { opacity: 1 }], 220, 450, 150), A(s, ".ln", WIPE("l"), 420, 950, 0, "linear"), A(s, ".wp", [{ opacity: 0.0 }, { opacity: 1 }], 200, 1300), A(s, ".wp .wi", [{ opacity: 0.1 }, { opacity: 1 }], 200, 1320, 120), A(s, ".ok", POP, 380, 1700), 2150),
  },
  save: {
    svg: () => g("lp", at(200, 366, laptop(), 1.52)) + g("ds", at(200, 142, p("M-62 -62H44L62 -44V62H-62z", B[1]) + rc(-34, -62, 68, 42, M[0], 3) + rc(8, -56, 16, 30, B[3], 2) + rc(-42, 4, 84, 58, "#FFFAF2", 3) + ln("M-28 22H28M-28 40H14", C[2], 6))) + g("ok", ci(278, 190, 27, G[1]) + tick(278, 190, 12, "#FFFAF2", 8)),
    play: (s) => (A(s, ".lp", FROM(0, 24), 380, 60), A(s, ".ds", [T(0, 110, { opacity: 0, scale: "0.5" }), { transform: "none", opacity: 1, scale: "1" }], 700, 450), A(s, ".ds", [N, SC(0.94), N], 300, 1200), A(s, ".ok", POP, 420, 1350), 1850),
  },
  data: {
    svg: () => g("wt", rc(48, 62, 74, 276, M[3], 16) + rc(28, 128, 114, 144, K, 24) + rc(38, 138, 94, 124, B[3], 16) + at(85, 184, moon(20)) + ln("M50 226H68L76 208L88 244L96 226H120", TN, 5)) + g("fl", ["7h 20", "6h 45", "8h 10"].map((t, i) => tx(192, 110 + i * 34, t, C[2], 24)).join("")) + g("ch", ln("M176 212V348H376", M[1], 7)) + [[202, 78], [234, 52], [266, 94], [298, 66], [330, 110], [360, 86]].map((q, i) => g("br", rc(q[0]! - 11, 344 - q[1]!, 22, q[1]!, i === 4 ? R[0] : B[0], 3))).join(""),
    play: (s) => (A(s, ".wt", FROM(-24, 0), 380, 60), A(s, ".fl", FROM(-40, 0), 480, 420), A(s, ".ch", SHOW, 280, 780), A(s, ".br", RISE, 340, 900, 110), 1950),
  },
  file: {
    svg: () => g("pp", p("M88 36H252L322 106V356H88z", C[0]) + p("M252 36L322 106H252z", C[2]) + [198, 232, 266].map((y, i) => rc(122, y, i === 2 ? 110 : 166, 13, C[2], 6)).join("") + rc(122, 112, 92, 54, S[1], 4) + p("M122 166L154 130L176 152L190 140L214 166z", G[1])) + g("lb", rc(56, 288, 150, 56, R[0], 8) + tx(131, 328, "PDF", "#FFFAF2", 40)) + g("cp", `<path d="M282 86V176A22 22 0 0 0 326 176V72A32 32 0 0 0 262 72V168" fill="none" stroke="${M[1]}" stroke-width="10" stroke-linecap="round"/>`),
    play: (s) => (A(s, ".pp", FROM(0, 40), 460, 60), A(s, ".lb", FROM(-40, 0), 420, 550), A(s, ".cp", DROP(80), 480, 950), 1600),
  },
  system: {
    svg: () => g("a", at(142, 164, gear(72, B[1], B[2])), [142, 164]) + g("b", at(270, 132, gear(50, R[0], R[1])), [270, 132]) + g("c", at(244, 256, gear(58, G[1], G[2])), [244, 256]) + rc(20, 336, 360, 20, M[3], 10) + [40, 90, 140, 190, 240, 290, 340].map((x) => ci(x + 10, 346, 6, M[1])).join("") + g("bx", [56, 176, 296].map((x) => at(x, 336, box(W[0], W[1], 50, 38), 1)).join("")),
    play: (s) => (A(s, ".a", POP, 380, 60), A(s, ".b", POP, 380, 220), A(s, ".c", POP, 380, 380), A(s, ".a", [RO(-150), N], 1400, 800, 0, "linear"), A(s, ".b", [RO(214), N], 1400, 800, 0, "linear"), A(s, ".c", [RO(186), N], 1400, 800, 0, "linear"), A(s, ".bx", [T(-120, 0, { opacity: 0 }), T(-100, 0, { opacity: 1, offset: 0.1 }), { transform: "none", opacity: 1 }], 1700, 500, 0, "linear"), 2250),
  },
  program: {
    svg: () => rc(24, 46, 352, 246, K, 12) + rc(172, 292, 56, 46, M[2]) + rc(126, 334, 148, 14, M[1], 6) + rc(36, 58, 328, 222, C[0], 4) + rc(36, 58, 328, 26, B[1], 4) + [52, 70, 88].map((x, i) => ci(x, 71, 5, [R[0], C[1], G[0]][i]!)).join("") + g("im", at(144, 184, photo(184, 156))) + g("wb", rc(60, 114, 168, 140, "#8A93A3", 2, 'opacity=".72"')) + g("sl", [120, 164, 208, 252].map((y) => rc(258, y - 3, 88, 7, C[2], 3)).join("")) + [[326, 120], [286, 164], [312, 208], [334, 252]].map((q) => g("kn", ci(q[0]!, q[1]!, 10, R[0]))).join(""),
    play: (s) => (A(s, ".im", SHOW, 300, 60), A(s, ".sl", SHOW, 300, 200), A(s, ".kn", (i) => [T([-54, 40, -40, -60][i]!, 0), N], 520, 500, 180, IO), A(s, ".wb", [{ opacity: 0.85 }, { opacity: 0.85, offset: 0.3 }, { opacity: 0 }], 1300, 200, 0, "linear"), 1750),
  },
  technology: {
    svg: () => g("tr", [96, 148, 200, 252, 304].map((x, i) => ln(`M${x} 110V${[52, 34, 44, 34, 52][i]}`, TN, 7) + ci(x, [44, 26, 36, 26, 44][i]!, 9, TN) + ln(`M${x} 292V${[350, 366, 356, 366, 350][i]}`, TN, 7) + ci(x, [356, 372, 362, 372, 356][i]!, 9, TN)).join("") + [148, 200, 252].map((y, i) => ln(`M110 ${y}H${[50, 34, 50][i]}M290 ${y}H${[350, 366, 350][i]}`, TN, 7) + ci([42, 26, 42][i]!, y, 9, TN) + ci([358, 374, 358][i]!, y, 9, TN)).join("")) + g("cp", rc(92, 98, 216, 206, M[3], 16) + rc(118, 124, 164, 154, B[2], 10) + rc(118, 124, 164, 154, "none") + tx(200, 224, "AI", S[0], 78) + ci(134, 140, 6, S[1])),
    play: (s) => (A(s, ".cp", POP, 520, 60), A(s, ".tr", [SC(0.55, 0.55, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 620, 480), A(s, ".tr", [{ opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }, { opacity: 0.25 }, { opacity: 1 }], 1000, 1100), 2150),
  },
  search: {
    svg: () => g("br", rc(20, 62, 360, 80, C[0], 40) + `<rect x="20" y="62" width="360" height="80" rx="40" fill="none" stroke="${C[2]}" stroke-width="6"/>`) + g("tx", tx(172, 116, "cheap hotel", K, 38)) + g("rs", [[186, "$90", M[1]], [246, "$35", G[1]], [306, "$70", M[1]]].map((q) => rc(44, q[0] as number, 220, 48, C[0], 8) + at(76, (q[0] as number) + 40, tower(20, 30, B[1], B[2], 2, 11), 1) + rc(104, (q[0] as number) + 20, 70, 9, C[2], 4) + tx(222, (q[0] as number) + 34, q[1] as string, q[2] as string, 28)).join("")) + g("ok", `<rect x="40" y="242" width="228" height="56" rx="10" fill="none" stroke="${TN}" stroke-width="7"/>`) + g("ln", at(334, 262, lens(50))),
    play: (s) => (A(s, ".br", [SC(0.3, 1, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 60), A(s, ".tx", WIPE("l"), 700, 420, 0, "steps(11)"), A(s, ".rs", FROM(0, 30), 420, 1100), A(s, ".ln", [T(60, -120, { opacity: 0 }), T(10, -76, { opacity: 1, offset: 0.35 }), T(0, 40, { offset: 0.7 }), { transform: "none", opacity: 1 }], 1000, 1200, 0, IO), A(s, ".ok", SHOW, 240, 2000), 2350),
  },
  sound: {
    svg: () => g("er", at(306, 204, ear(), 1.4)) + [40, 66, 92, 118, 144, 170, 196, 222].map((x, i) => g("br", rc(x - 7, 204 - [22, 46, 84, 52, 104, 64, 36, 18][i]!, 14, [22, 46, 84, 52, 104, 64, 36, 18][i]! * 2, TN, 7))).join(""),
    play: (s) => (A(s, ".er", FROM(24, 0), 380, 60), A(s, ".br", [SC(1, 0.1, { opacity: 0 }), SC(1, 1, { opacity: 1 }), SC(1, 0.35), SC(1, 0.9), SC(1, 0.4), SC(1, 1.1), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1500, 300, 70, IO), 2300),
  },
  delete: {
    svg: () => g("ph", at(200, 154, photo(150, 118), 1, 1, -8)) + g("rx", ln("M156 112L244 196M244 112L156 196", R[0], 17)) + g("bn", at(200, 372, bin(M[2], M[3], false), 1.32)) + g("ar", ln("M116 118C92 150 92 180 108 206", TN, 9) + p("M90 200L122 198L112 226z", TN)),
    play: (s) => (A(s, ".bn", FROM(0, 24), 360, 60), A(s, ".ph", DROP(40), 420, 250), A(s, ".rx", POP, 380, 750), A(s, ".ar", WIPE("t"), 380, 1100), A(s, ".ph", [N, T(0, 10), N], 420, 1350), A(s, ".rx", [N, T(0, 10), N], 420, 1350), 1850),
  },
  share: {
    svg: () => g("a", at(62, 372, man({ k: "a", top: B[1], a: [70, 20], c: [16, 14], hair: 1 }), 0.86)) + g("b", at(338, 372, man({ k: "b", cut: "long", hair: 0, top: R[0], a: [70, 20], c: [16, 14] }), 0.86, -0.86)) + g("pz", at(200, 88, pizza(72, 8, 2), 1)) + g("s1", at(138, 218, p("M0 0L-26 -58C-10 -68 10 -68 26 -58z", W[0]) + p("M-26 -58C-10 -68 10 -68 26 -58L30 -66C12 -78 -12 -78 -30 -66z", W[2]) + ci(-4, -42, 7, R[0]) + ci(5, -22, 5, R[0]), 0.92)) + g("s2", at(262, 218, p("M0 0L-26 -58C-10 -68 10 -68 26 -58z", W[0]) + p("M-26 -58C-10 -68 10 -68 26 -58L30 -66C12 -78 -12 -78 -30 -66z", W[2]) + ci(-4, -42, 7, R[0]) + ci(5, -22, 5, R[0]), 0.92)),
    play: (s) => (A(s, ".pz", POP, 460, 60), A(s, ".a", FROM(-30, 0), 380, 300), A(s, ".b", FROM(30, 0), 380, 300), A(s, ".s1", [T(56, -70, { opacity: 0 }), T(40, -60, { opacity: 1, offset: 0.2 }), { transform: "none", opacity: 1 }], 700, 750), A(s, ".s2", [T(-56, -70, { opacity: 0 }), T(-40, -60, { opacity: 1, offset: 0.2 }), { transform: "none", opacity: 1 }], 700, 1050), 1900),
  },
  post: {
    svg: () => at(134, 214, phone("", 156, 316)) + rc(66, 86, 136, 240, B[3], 5) + g("ph", at(134, 178, photo(124, 118))) + g("ht", at(88, 268, heart(13)) + rc(108, 262, 74, 10, M[1], 5) + rc(80, 290, 90, 10, M[2], 5)) + g("ar", arrow(232, 220, 262, 180, TN, 12)) + [[320, 66, R[0], 0], [352, 164, B[0], 1], [296, 250, G[0], 2]].map((q) => g("p", at(q[0] as number, q[1] as number, ci(0, 0, 38, q[2] as string) + clip("M-38 0A38 38 0 0 1 38 0A38 38 0 0 1 -38 0z", at(0, 14, bust({ hair: q[3] as number, cut: (["long", "short", "bun"] as const)[q[3] as number]!, top: C[0] }), 0.62))) + at((q[0] as number) + 32, (q[1] as number) + 30, heart(14)))).join(""),
    play: (s) => (A(s, ".ph", FROM(0, 40), 420, 60), A(s, ".ht", SHOW, 280, 400), A(s, ".ph", [N, SC(0.95), N], 260, 650), A(s, ".ar", FROM(-20, 24), 320, 800), A(s, ".p", POP, 420, 1050, 200), 1950),
  },
  machine: {
    svg: () => rc(86, 332, 228, 30, M[2], 7) + rc(86, 46, 74, 296, M[3], 8) + rc(86, 46, 228, 116, M[1], 12) + rc(86, 46, 228, 36, M[2], 12) + ci(270, 122, 15, R[0]) + ci(224, 122, 11, C[0]) + rc(176, 162, 58, 24, M[3], 4) + rc(192, 186, 10, 14, M[3]) + rc(208, 186, 10, 14, M[3]) + g("co", rc(194, 198, 6, 74, W[3]) + rc(210, 198, 6, 74, W[3])) + g("cp", at(205, 332, cup(C[0], C[1]), 0.86)) + g("st", ln("M262 262C254 246 270 236 262 220M288 262C280 246 296 236 288 220", C[2], 7)) + g("bl", ci(116, 118, 14, B[0])),
    play: (s) => (A(s, ".cp", FROM(60, 0), 420, 60), A(s, ".co", [SC(1, 0, { opacity: 1 }), SC(1, 1, { opacity: 1, offset: 0.2 }), SC(1, 1, { offset: 0.9 }), SC(1, 1, { opacity: 1 })].map((k) => ({ ...k, transformOrigin: "50% 0" })), 1200, 560), A(s, ".bl", [{ opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1000, 500), A(s, ".st", [T(0, 14, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 1350), 1950),
  },
  tool: {
    svg: () => g("t", at(108, 196, hammer(), 1.28, 1.28, -16)) + g("t", at(216, 206, spanner(), 1.5, 1.5, 6)) + g("t", at(316, 218, screwdriver(), 1.42, 1.42, 18)),
    play: (s) => (A(s, ".t", DROP(80), 480, 60, 260), A(s, ".t", (i) => (i ? [N] : [N, RO(-24), RO(10), RO(-14), N]), 700, 1150), 1950),
  },
  engine: {
    svg: () => g("en", at(188, 220, engine(), 1.34)) + g("g1", at(132, 292, gear(38, R[0], R[1])), [132, 292]) + g("g2", at(244, 292, gear(38, B[1], B[3])), [244, 292]) + g("wv", ln("M60 60C40 78 40 100 60 118M330 60C350 78 350 100 330 118", TN, 9)),
    play: (s) => (A(s, ".en", FROM(0, 30), 420, 60), A(s, ".g1", POP, 360, 420), A(s, ".g2", POP, 360, 540), A(s, ".g1", [RO(-300), N], 1300, 900, 0, "linear"), A(s, ".g2", [RO(300), N], 1300, 900, 0, "linear"), A(s, ".en", SHAKE(3), 1300, 900), A(s, ".wv", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 900, 1000), 2250),
  },
  energy: {
    svg: () => g("su", at(66, 68, sun(30))) + g("ry", ln("M112 118L136 148M80 130L92 164M128 88L166 112", "#E38C74", 9, 'stroke-dasharray="14 14"')) + g("pn", at(140, 340, solar(), 1.14)) + g("wr", ln("M160 336H300C332 336 336 310 336 280", TN, 8, 'stroke-dasharray="1 16"')) + g("bu", at(336, 192, bulb(42))) + g("gl", at(336, 186, rays(58, 18, 7, "#F3C9A8", 9, -110, 110))),
    play: (s) => (A(s, ".pn", FROM(0, 24), 380, 60), A(s, ".su", POP, 440, 250), A(s, ".ry", [T(-20, -20, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 620), A(s, ".wr", WIPE("l"), 620, 1050, 0, "linear"), A(s, ".bu", [{ opacity: 0.25 }, { opacity: 0.25, offset: 0.85 }, { opacity: 1 }], 1700, 60), A(s, ".gl", SHOW, 280, 1650), 2050),
  },
  electricity: {
    svg: () => g("wr", ln("M-10 120C60 160 90 160 126 148M274 148C320 168 370 160 410 130M-10 84C60 120 100 122 142 114M258 114C310 128 370 118 410 92", M[2], 5)) + g("ms", at(200, 372, mast(), 1.18)) + g("bo", at(318, 262, bolt(), 1.24)) + g("sp", at(82, 260, bolt(), 0.82)),
    play: (s) => (A(s, ".ms", RISE, 460, 60), A(s, ".wr", SHOW, 300, 450), A(s, ".bo", [SC(0.3, 0.3, { opacity: 0 }), SC(1.2, 1.2, { opacity: 1 }), SC(1, 1, { opacity: 0.1 }), SC(1, 1, { opacity: 1 }), SC(1, 1, { opacity: 0.2 }), { transform: "none", opacity: 1 }], 900, 750), A(s, ".sp", [SC(0.3, 0.3, { opacity: 0 }), SC(1.2, 1.2, { opacity: 1 }), SC(1, 1, { opacity: 0.1 }), { transform: "none", opacity: 1 }], 700, 1050), 1900),
  },
};
