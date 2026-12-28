/* Stage 23, part 2: hands and faces */
import { A, at, B, bend, C, ci, clip, el, G, g, HAIR, K, ln, M, man, N, P, p, POP, R, rc, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { bag, car, cat, clock, coat, drop, face, fish, glint, hand, openHand, star, waves } from "../props";
import { behind, fist, forearm, seated, tyre } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });

export const PICS: Record<string, Pic> = {
  grab: {
    svg: () => at(10, 22, rc(286, 30, 100, 342, W[1], 3) + rc(296, 60, 80, 14, W[2], 3) + ln("M344 74V88", M[1], 7) + g("co", at(332, 214, coat(), 0.98)) + g("me", at(136, 372, man({ k: "a", top: "#FFFAF2", top2: "#EADCC8", hair: 0, lean: 12, a: [86, 8], c: [-50, 70], l: [48, -40], n: [-34, -40] }), 0.98)) + g("sp", ln("M8 170h40M0 200h36M8 230h40", TN, 7)), 0.94),
    play: (s) => (walk(s, "a", -90, 620, 60, 3, 1), bend(s, ".aa", [-40, 0, 110], 900, 60), A(s, ".co", [N, N, { transform: "translate(8px,-6px) rotate(6deg)" }, { transform: "translate(-34px,8px) rotate(-8deg)" }, { transform: "translate(-10px,0) rotate(3deg)" }, N ].map(O("50% 0%")), 1100, 500), A(s, ".sp", SHOW, 300, 700), 1700),
  },
  grasp: {
    svg: () => at(24, 40, g("ro", ln("M0 200H400", W[0], 36) + Array.from({ length: 17 }, (_, i) => ln(`M${i * 25 - 6} 214L${i * 25 + 12} 186`, W[2], 5)).join("")) + g("h1", at(132, 286, `<g transform="translate(0 0)">${fist(R[0], R[1])}</g>`, 1.34)) + g("h2", at(268, 286, fist(R[0], R[1]), 1.34, -1.34)) + g("mk", ln("M84 150L66 128M200 142V112M316 150L334 128", TN, 9)), 0.88),
    play: (s) => (A(s, ".h1", [T(0, 130), T(0, -12), N], 640, 60), A(s, ".h2", [T(0, 130), T(0, -12), N], 640, 240), A(s, ".ro", [N, T(6, 0), T(-6, 0), T(4, 0), N], 700, 900), A(s, ".mk", POP, 380, 960), 1700),
  },
  grip: {
    svg: () => p("M0 300H400V372H0z", M[3]) + el(120, 336, 92, 10, B[1]) + el(330, 350, 60, 8, B[1]) + g("ty", at(214, 186, tyre(122), 1)) + g("sp", [[62, 292, -1], [78, 262, -1], [40, 270, -1]].map((q) => at(q[0]!, q[1]!, drop(11, S[0]), 1, 1, -60)).join("")) + g("ln", ln("M136 318H292", TN, 9) + ln("M150 334L136 318L150 302M278 334L292 318L278 302", TN, 8)) + g("rn", [[60, 40], [120, 18], [330, 30], [370, 90], [30, 120]].map((q) => ln(`M${q[0]} ${q[1]}l-9 26`, S[1], 6)).join("")),
    play: (s) => (A(s, ".ty", [{ transform: "translate(-130px,0) rotate(-150deg)" }, N].map(O("50% 50%")), 1000, 60, 0, "cubic-bezier(.1,.7,.3,1)"), A(s, ".sp", POP, 400, 500), A(s, ".rn", [T(20, -40), T(0, 0), T(20, -40), N], 1500, 60, 0, "linear"), A(s, ".ln", SHOW, 340, 1100), 1650),
  },
  squeeze: {
    svg: () => at(32, 0, g("hd", at(236, 128, `<g transform="rotate(-116)">${fist(R[0], R[1])}</g>`, 1.26)) + g("le", p("M92 150C100 104 160 96 192 122C204 132 206 150 196 160C166 190 104 192 92 150z", G[0]) + el(110, 152, 16, 28, "#FFFAF2") + ln("M110 126V178M98 138L122 166M122 138L98 166", G[0], 3)) + g("dr", at(104, 214, drop(13, "#FFFAF2")) + at(118, 254, drop(11, "#FFFAF2")) + at(98, 282, drop(9, "#FFFAF2"))) + at(168, 346, el(0, 8, 168, 20, "#FFFDF8") + el(0, 8, 126, 13, "#EADCC8")) + at(172, 322, fish(), 1.2)),
    play: (s) => (A(s, ".le", [SC(1, 1.18), SC(1.02, 0.9), SC(1, 1.08), SC(1, 0.88), N].map(O("50% 50%")), 1500, 60), A(s, ".hd", [T(6, -8), T(-6, 4), T(3, -4), T(-6, 4), N], 1500, 60), A(s, ".dr", [T(0, -40, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 40, { opacity: 0 }), T(0, -40, { opacity: 0 }), { opacity: 1 }], 1500, 200), 1800),
  },
  seize: {
    svg: () => at(-10, 7, g("gu", at(90, 372, man({ k: "a", top: B[3], top2: "#263C61", legs: "#2F3A52", legs2: "#263043", cut: "cap", hair: 1, lean: -10, a: [98, 0], c: [80, 24], l: [44, -20], n: [-22, -8] }), 0.98)) + g("vi", at(318, 372, man({ k: "b", top: G[1], top2: G[2], hair: 0, lean: -4, a: [70, 20], c: [84, 10], l: [30, -30], n: [-30, -8] }), 0.98, -0.98)) + g("baz", at(204, 246, bag(W[1], W[2]), 1)) + g("mk", ln("M168 128L150 106M204 120V92M240 128L258 106", TN, 9)), 0.98),
    play: (s) => (A(s, ".baz", [T(50, 0), T(50, 0), T(20, -6), T(34, 0), T(-10, -4), N], 1500, 60), A(s, ".gu", [T(-80, 0), T(0, 0), T(16, 0), T(-6, 0), N], 1500, 60), A(s, ".vi", [T(20, 0), T(20, 0), T(-6, 0), T(10, 0), T(-14, 0), N], 1500, 60), A(s, ".mk", POP, 380, 700), 1750),
  },
  clap: {
    svg: () => at(0, -24, g("h1", at(142, 238, hand(R[0]), 1.25, 1.25, -52)) + g("h2", at(258, 238, hand(R[0]), 1.25, -1.25, 52)) + g("mk", ln("M200 104V54M146 118L116 80M254 118L284 80M108 160L64 142M292 160L336 142", TN, 10))),
    play: (s) => (A(s, ".h1", [RO(-24), RO(3), RO(-20), RO(3), RO(-18), RO(3), N].map(O("10% 100%")), 1700, 60), A(s, ".h2", [RO(24), RO(-3), RO(20), RO(-3), RO(18), RO(-3), N].map(O("90% 100%")), 1700, 60), A(s, ".mk", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], 1600, 60), 1850),
  },
  scratch: {
    svg: () => at(36, 0, rc(0, 268, 74, 98, B[1], 6) + at(250, 318, forearm(), 1) + g("ca", at(96, 210, cat("#D98055", "#B9683F"), 1.3)) + g("pw", ln("M160 158C204 154 236 170 240 214", "#D98055", 26) + ln("M230 218L226 236M242 222V240M254 218L258 234", M[2], 6), [160, 158]) + g("sc", ln("M214 264L204 312M236 262L228 316M258 264L252 312", R[0], 8))),
    play: (s) => (A(s, ".pw", [RO(-70), RO(-84), RO(12), RO(20), N], 1000, 60), A(s, ".sc", WIPE("t"), 420, 440), A(s, ".ca", [N, T(-4, 0), T(4, 2), N], 800, 200), 1300),
  },
  rub: {
    svg: () => g("h2", at(170, 268, hand(B[1]), 1.5, -1.5, 5)) + g("h1", at(230, 224, hand(B[1]), 1.5, 1.5, 5)) + g("ar", ln("M96 336H304", TN, 9) + ln("M118 314L94 336L118 358M282 314L306 336L282 358", TN, 9)) + g("wa", at(200, 134, ln("M-46 0C-64 -30 -28 -50 -46 -84M0 0C-18 -30 18 -50 0 -84M46 0C28 -30 64 -50 46 -84", TN, 9))),
    play: (s) => (A(s, ".h1", [T(24, 0), T(-24, 0), T(24, 0), T(-24, 0), T(18, 0), N], 1800, 60), A(s, ".h2", [T(-24, 0), T(24, 0), T(-24, 0), T(24, 0), T(-18, 0), N], 1800, 60), A(s, ".ar", SHOW, 300, 300), A(s, ".wa", [T(0, 20, { opacity: 0 }), { opacity: 1 }], 700, 1000), 1950),
  },
  wipe: {
    svg: () => at(6, 19, rc(0, 244, 400, 26, W[1], 4) + rc(30, 270, 24, 102, W[2]) + rc(346, 270, 24, 102, W[2]) + g("di", el(52, 241, 22, 5, W[3]) + el(110, 241, 30, 5, R[1]) + el(196, 241, 26, 5, W[3]) + ci(152, 238, 5, R[0]) + ci(250, 239, 4, W[3]) + ci(82, 239, 4, W[3])) + g("ha", at(296, 236, p("M-104 6C-108 -14 -84 -22 -60 -20L34 -24C48 -22 50 6 40 8z", R[0]) + p("M-104 6C-98 -4 -60 -2 -30 -6S30 -8 46 -6C46 2 44 8 40 8z", R[1])) + at(262, 208, hand(G[1]), 1, -1, -24)) + g("gl", at(66, 206, glint(18)) + at(130, 188, glint(13)) + at(34, 172, glint(11))), 0.95),
    play: (s) => (A(s, ".ha", [T(-180, 0), T(-120, 0), T(-160, 0), T(-60, 0), T(-130, 0), N], 1500, 60), A(s, ".di", [{ clipPath: "inset(-20% 0 -20% 20%)" }, { clipPath: "inset(-20% 0 -20% 100%)" }], 1300, 160, 0, "linear"), A(s, ".gl", POP, 420, 1350), 1850),
  },
  slap: {
    svg: () => at(26, 330, `<g transform="rotate(0)">${rc(0, -34, 374, 78, SKIN[0]![0], 38) + p("M0 14H374C366 34 350 44 336 44H38C18 44 6 32 0 14z", SKIN[0]![1]) + rc(-26, -44, 90, 98, B[1], 6)}</g>`) + g("mo", at(214, 282, ln("M-14 14L-24 -8L-30 14M0 14V-6M14 14L22 -8L30 14", K, 4) + el(0, -4, 22, 7, K) + ci(24, -8, 7, K) + ln("M30 -4L42 14", K, 3) + p("M4 -8C-14 -34 -40 -34 -38 -24C-34 -14 -14 -8 4 -8z", S[0]))) + g("ha", at(206, 206, hand(B[1]), 1.2, -1.2, -22)) + g("mk", ln("M118 216L88 192M108 254L70 250M330 270L366 262", TN, 9)),
    play: (s) => (A(s, ".ha", [{ transform: "translate(20px,-70px) rotate(-30deg)" }, { transform: "translate(24px,-80px) rotate(-36deg)", offset: 0.45 }, { transform: "translate(6px,44px) rotate(4deg)", offset: 0.6 }, { transform: "translate(6px,44px) rotate(4deg)", offset: 0.76 }, N].map(O("90% 80%")), 1400, 60), A(s, ".mo", [T(90, -120), T(40, -60), T(0, 0), T(0, 0)], 560, 60), A(s, ".mk", POP, 360, 900), 1550),
  },
  punch: {
    svg: () => at(2, 15, g("me", at(104, 372, man({ k: "a", top: SKIN[0]![0], top2: SKIN[0]![1], legs: R[0], legs2: R[1], hair: 0, lean: 16, a: [92, 0], c: [40, 110], l: [40, -20], n: [-34, -10] }), 0.98) + at(224, 176, ci(0, 0, 25, R[0]) + ci(-4, 12, 10, R[1]) + rc(-34, -14, 14, 28, "#FFFAF2", 3))) + g("vi", at(236, 372, man({ k: "b", top: SKIN[1]![0], top2: SKIN[1]![1], legs: B[1], legs2: B[2], hair: 2, skin: 1, lean: -8, head: -24, a: [70, 40], c: [110, 30], l: [16, -10], n: [44, -30] }), 0.84, -0.84, 34)) + g("mk", at(262, 116, star(26, TN)) + ln("M258 74L254 48M292 88L312 68", TN, 9)), 0.96),
    play: (s) => (bend(s, ".aa", [30, 20, 92], 620, 60), bend(s, ".ab", [120, 126, 0], 620, 60), A(s, ".vi", [{ transform: "translate(52px,0) rotate(-34deg)" }, { transform: "translate(52px,0) rotate(-34deg)", offset: 0.5 }, N].map(O("40% 100%")), 1100, 60), A(s, ".me", [T(-16, 0), T(-22, 0), T(6, 0), N], 800, 60), A(s, ".mk", POP, 360, 560), 1300),
  },
  nod: {
    svg: () => g("he", at(186, 206, face({ hair: 0, cut: "long", top: R[0], mouth: "smile", eyes: "open", brows: "calm" }), 1.02)) + g("ar", ln("M338 110V262", TN, 11) + ln("M316 238L338 264L360 238M316 134L338 108L360 134", TN, 11)),
    play: (s) => (A(s, ".he", [N, T(0, 20), T(0, -6), T(0, 20), T(0, -4), N], 1700, 60), A(s, ".te", [N, SC(1, 0.94), N, SC(1, 0.94), N].map(O("50% 100%")), 1600, 60), A(s, ".ar", SHOW, 300, 500), 1850),
  },
  wink: {
    svg: () => at(190, 206, face({ hair: 1, cut: "short", top: B[1], mouth: "smile", eyes: "open", brows: "calm" }), 0.98) + g("wi", at(190, 206, ci(38, -14, 23, SKIN[0]![0]) + ln("M16 -8C28 -24 48 -24 60 -8", K, 6) + ln("M60 -8L70 -14M54 -16L64 -24", K, 4), 0.98)) + g("gl", at(326, 160, glint(26)) + at(354, 118, glint(14))),
    play: (s) => (A(s, ".wi", [{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1, offset: 0.4 }, { opacity: 1, offset: 0.62 }, { opacity: 0, offset: 0.68 }, { opacity: 0, offset: 0.8 }, { opacity: 1, offset: 0.86 }, { opacity: 1 }], 1700, 60, 0, "linear"), A(s, ".gl", POP, 460, 1300), 1850),
  },
  blink: {
    svg: () => rc(18, 82, 364, 220, SKIN[0]![0], 20) + ln("M52 118C82 98 126 100 160 120M240 120C274 100 318 98 348 118", HAIR[0], 14) + p("M56 196C80 156 138 156 164 196C138 232 80 232 56 196zM236 196C262 156 320 156 344 196C320 232 262 232 236 196z", "#FFFDF8") + ci(110, 194, 25, B[1]) + ci(290, 194, 25, B[1]) + ci(110, 194, 12, K) + ci(290, 194, 12, K) + ci(118, 186, 5, "#FFFDF8") + ci(298, 186, 5, "#FFFDF8") + ln("M56 196C80 156 138 156 164 196M236 196C262 156 320 156 344 196", K, 7) + g("li", p("M50 200C76 146 144 146 170 200C144 238 76 238 50 200zM230 200C256 146 324 146 350 200C324 238 256 238 230 200z", SKIN[0]![1]) + ln("M56 202C80 228 138 228 164 202M236 202C262 228 320 228 344 202", K, 7) + ln("M70 218L62 230M94 226L90 240M124 226L128 240M150 218L158 230M250 218L242 230M276 226L272 240M306 226L310 240M330 218L338 230", K, 5)),
    play: (s) => (A(s, ".li", [{ opacity: 0 }, { opacity: 0, offset: 0.18 }, { opacity: 1, offset: 0.22 }, { opacity: 1, offset: 0.34 }, { opacity: 0, offset: 0.38 }, { opacity: 0, offset: 0.56 }, { opacity: 1, offset: 0.6 }, { opacity: 1, offset: 0.7 }, { opacity: 0, offset: 0.74 }, { opacity: 0, offset: 0.9 }, { opacity: 1 }], 1800, 60, 0, "linear"), 1900),
  },
  stare: {
    svg: () => at(118, 222, face({ hair: 1, cut: "short", top: G[1], mouth: "firm", eyes: "wide", brows: "up" }), 0.92) + g("be", ln("M194 192H290M194 212H290", TN, 9, 'stroke-dasharray="14 10"')) + g("wo", at(330, 372, man({ k: "b", top: R[0], top2: R[1], dress: R[0], cut: "long", hair: 0, a: [30, 100], c: [20, 90], head: 14 }), 0.72, 0.72)),
    play: (s) => (A(s, ".be", [T(-20, 0, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(-14, 0, { opacity: 1 }), N], 1500, 200), A(s, ".wo", [N, T(6, 0), T(6, 0), T(12, 0), N], 1700, 60), A(s, ".bh", [RO(-14), RO(-14), RO(0), N], 1100, 400), 1850),
  },
  glance: {
    svg: () => at(292, 112, clock(76, 300, 60, "#FFFAF2"), 1) + g("he", at(112, 372, man({ k: "a", top: B[1], top2: B[2], hair: 0, head: -20, a: [-20, 40], c: [30, 60], l: [28, -14], n: [-24, -10] }), 1)) + g("lo", ln("M146 118L200 116", TN, 9, 'stroke-dasharray="16 11"')) + g("ss", rc(262, 246, 112, 62, B[1], 10) + tx(318, 289, "1 s", "#FFFAF2", 38)),
    play: (s) => (A(s, ".ah", [RO(20), RO(20), RO(-4), RO(0), RO(0), RO(18), N], 1700, 60), A(s, ".lo", [{ opacity: 0 }, { opacity: 0, offset: 0.25 }, { opacity: 1, offset: 0.35 }, { opacity: 1, offset: 0.6 }, { opacity: 0, offset: 0.68 }, { opacity: 0, offset: 0.85 }, { opacity: 1 }], 1700, 60), bend(s, ".al", [-20, 28, -20], 1500, 60), bend(s, ".an", [24, -24, 24], 1500, 60), A(s, ".ss", POP, 420, 900), 1850),
  },
  glimpse: {
    svg: () => rc(0, 116, 400, 256, C[0], 0) + rc(0, 104, 400, 16, W[2]) + clip("M150 140H250V372H150z", rc(150, 140, 100, 232, B[0]) + rc(150, 330, 100, 42, M[2]) + g("cr", at(206, 344, car(K, "#3D3B46"), 0.9) + ln("M286 262V214", M[1], 4) + p("M286 214H318V234H286z", R[0]))) + rc(140, 132, 12, 240, W[2]) + rc(248, 132, 12, 240, W[2]) + g("pe", [66, 334].map((x, i) => at(x, 372, behind(i ? R[0] : G[1], i ? 0 : 1), 0.9)).join("")) + g("mk", ln("M200 90V60M160 94L144 68M240 94L256 68", TN, 9)),
    play: (s) => (A(s, ".cr", [T(-240, 0), T(-240, 0, { offset: 0.2 }), T(260, 0, { offset: 0.55 }), T(260, 0, { offset: 0.6 }), T(-240, 0, { offset: 0.601 }), N], 1700, 60, 0, "linear"), A(s, ".mk", POP, 360, 1400), 1850),
  },
  gaze: {
    svg: () => p("M0 40H400V372H0z", "#1F2B45") + g("st", [[60, 80], [130, 60], [210, 90], [300, 70], [350, 130], [270, 150], [90, 150], [170, 140], [36, 200], [330, 210]].map((q, i) => at(q[0]!, q[1]!, glint(i % 3 ? 9 : 15))).join("")) + g("sh", ln("M322 84L262 122", "#FFFAF2", 5)) + p("M0 330C100 290 260 290 400 336V372H0z", G[2]) + at(140, 446, man({ k: "a", top: R[0], top2: R[1], cut: "bun", hair: 0, lean: -26, head: -14, a: [-22, 6], c: [-30, 6], l: [96, -10], n: [116, -70] }), 0.98),
    play: (s) => (A(s, ".st", [{ opacity: 0.35 }, { opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], 1800, 60), A(s, ".sh", [T(60, -38, { opacity: 0 }), T(20, -12, { opacity: 1 }), N], 900, 700), A(s, ".ah", [RO(10), RO(-4), N], 1700, 60), 1900),
  },
  grin: {
    svg: () => at(200, 206, face({ hair: 0, cut: "short", top: G[1], mouth: "calm", eyes: "joy", brows: "up" }), 0.98) + g("pt", at(200, 206, el(0, 50, 34, 16, SKIN[0]![0]), 0.98)) + g("gr", at(200, 206, p("M-52 26C-24 38 24 38 52 26C50 62 28 78 0 78S-50 62 -52 26z", R[1]) + p("M-46 32C-20 41 20 41 46 32C44 46 38 56 30 61C12 68 -12 68 -30 61C-38 56 -44 46 -46 32z", "#FFFDF8") + ln("M-24 39V62M-8 41V65M8 41V65M24 39V62", C[1], 2) + ln("M-60 18C-62 26 -58 32 -52 34M60 18C62 26 58 32 52 34", SKIN[0]![1], 5), 0.98)) + g("ck", ln("M66 236C54 220 50 200 54 184M334 236C346 220 350 200 346 184", TN, 9)),
    play: (s) => (A(s, ".gr", [SC(0.3, 0.16), SC(0.5, 0.2, { offset: 0.2 }), SC(1.04, 1.04, { offset: 0.7 }), N].map(O("50% 20%")), 1200, 60), A(s, ".ck", SHOW, 340, 1000), 1450),
  },
  giggle: {
    svg: () => g("g1", at(118, 372, man({ k: "a", child: true, top: R[0], top2: R[1], dress: R[0], cut: "long", hair: 0, lean: 6, head: 10, a: [44, 108], c: [40, 40] }), 1)) + g("g2", at(284, 372, man({ k: "b", child: true, top: B[1], top2: B[2], dress: B[1], cut: "bun", hair: 1, lean: 8, head: 12, a: [44, 108], c: [40, 40] }), 1, -1)) + g("ha", tx(74, 60, "hi", TN, 40) + tx(200, 44, "hi", TN, 46) + tx(326, 62, "hi", TN, 38)),
    play: (s) => (["g1", "g2"].forEach((k, i) => A(s, "." + k, [T(0, 0), T(0, -5), T(0, 1), T(0, -5), T(0, 1), T(0, -5), T(0, 1), N], 1700, 60 + i * 80)), A(s, ".ah", [RO(0), RO(8), RO(-2), RO(8), N], 1700, 60), A(s, ".bh", [RO(6), RO(-2), RO(8), RO(0), N], 1700, 60), A(s, ".ha", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], 1700, 60), 1850),
  },
  sigh: {
    svg: () => at(108, 372, seated({ k: "a", top: M[1], top2: M[2], legs: B[2], legs2: B[3], cut: "bun", hair: 0, lean: 16, head: 20, a: [30, 40], c: [36, 44] }, W[1], W[2]), 1.06) + g("br", ln("M196 168C240 160 262 180 300 168S352 176 366 166", S[1], 10) + ln("M194 192C228 188 250 206 290 198", S[1], 9) + ln("M200 144C226 136 252 148 276 140", S[1], 8)),
    play: (s) => (A(s, ".at", [RO(-10), RO(-14), RO(0), RO(4), N], 1700, 60), A(s, ".ah", [RO(-14), RO(-18), RO(0), RO(4), N], 1700, 60), A(s, ".br", WIPE("l"), 900, 700), 1850),
  },
  yawn: {
    svg: () => g("he", at(174, 212, face({ hair: 1, cut: "short", top: B[1], mouth: "oh", eyes: "shut", brows: "up" }), 0.96)) + g("mo", at(174, 285, el(0, 0, 34, 42, R[1]) + el(0, 16, 22, 20, P[1]) + p("M-28 -22C-16 -34 16 -34 28 -22L26 -14C12 -20 -12 -20 -26 -14z", "#FFFDF8"), 0.8)) + g("ha", at(290, 340, `<g transform="rotate(-38)">${openHand(B[1])}</g>`, 0.66)) + g("zz", tx(302, 112, "z", TN, 44) + tx(342, 72, "Z", TN, 56)),
    play: (s) => (A(s, ".mo", [SC(0.7, 0.2), SC(0.8, 0.3), SC(1.05, 1.15), SC(1, 1.1), N].map(O("50% 30%")), 1500, 60), A(s, ".ha", [T(50, 60, { opacity: 0 }), T(50, 60, { opacity: 0 }), T(-4, 0, { opacity: 1 }), N], 1300, 200), A(s, ".zz", SHOW, 400, 1100), 1750),
  },
  gasp: {
    svg: () => at(82, 270, face({ hair: 0, cut: "long", top: R[0], mouth: "oh", eyes: "wide", brows: "up" }), 0.6) + at(318, 270, face({ hair: 2, cut: "short", top: B[1], mouth: "oh", eyes: "wide", brows: "up" }), 0.6) + g("mi", at(200, 236, face({ hair: 1, cut: "short", top: G[1], mouth: "oh", eyes: "wide", brows: "up", skin: 1 }), 0.8)) + g("in", ln("M120 40C130 70 150 84 168 92M280 40C270 70 250 84 232 92M200 22V72", TN, 10) + ln("M184 58L200 76L216 58", TN, 10)),
    play: (s) => (A(s, ".mi", [T(0, 10), T(0, 10), T(0, -10), N], 900, 60), A(s, ".te", [SC(1), SC(0.96), SC(1.02), N], 900, 60), A(s, ".in", [T(0, -30, { opacity: 0 }), T(0, -30, { opacity: 0 }), T(0, 0, { opacity: 1 })], 900, 100), 1500),
  },
  sob: {
    svg: () => rc(36, 40, 176, 332, W[1], 3) + rc(56, 62, 136, 126, W[2], 3) + rc(56, 212, 136, 140, W[2], 3) + ci(190, 206, 9, M[1]) + g("wa", at(212, 130, waves(3, 20, 20, TN, 8))) + g("me", at(296, 372 + 76, man({ k: "a", top: G[1], top2: G[2], cut: "long", hair: 0, lean: 30, head: 30, a: [92, 96], c: [90, 98], l: [112, -134], n: [108, -128] }), 0.98, -0.98)) + g("te", at(238, 286, drop(9, S[1])) + at(226, 322, drop(8, S[1]))),
    play: (s) => (A(s, ".me", [N, T(0, -6), T(0, 2), T(0, -6), T(0, 2), T(0, -4), N], 1700, 60), A(s, ".te", [T(0, -20, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 20, { opacity: 0 }), T(0, -20, { opacity: 0 }), { opacity: 1 }], 1700, 60), A(s, ".wa", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 1600, 200), 1850),
  },
  gesture: {
    svg: () => rc(286, 70, 110, 302, W[3], 2) + p("M286 70L346 88V372L286 372z", W[1]) + ci(334, 232, 6, M[1]) + g("me", at(126, 372, man({ k: "a", top: B[1], top2: B[2], hair: 1, lean: 6, a: [94, -4], c: [-34, 96], l: [18, -4], n: [-14, -4] }), 1.04)) + g("mk", ln("M76 60L58 40M106 48L100 22M50 88L26 80", TN, 9)) + g("ar", ln("M232 130H270", TN, 9) + ln("M254 112L274 130L254 148", TN, 9)),
    play: (s) => (bend(s, ".aa", [10, 110, 86, 100], 1100, 60), bend(s, ".ab", [80, 40, 10], 900, 60), A(s, ".mk", POP, 380, 700), A(s, ".ar", [T(-14, 0, { opacity: 0 }), T(6, 0, { opacity: 1 }), T(-8, 0), N], 900, 800), 1750),
  },
};
