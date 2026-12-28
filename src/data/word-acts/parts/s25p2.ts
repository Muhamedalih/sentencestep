/* Stage 25, part 2: the parts of an argument */
import { A, at, B, bend, C, ci, DRAW, el, G, g, HAIR, K, ln, M, man, N, p, POP, R, rc, RO, S, SC, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { briefcase, bubble, bust, cash, cat, clock, cloud, coins, cross, drop, fire, flake, flower, gear, hand, heart, house, leaf, lens, newspaper, star, sun, table, tick, trophy, truck } from "../props";
import { bull, folder, guess, mask, mic, podium, seated, tie, warn } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
const text = (x: number, y: number, n: number, w: number, c: string = M[0], gap = 18) => Array.from({ length: n }, (_, i) => ln(`M${x} ${y + i * gap}H${x + (i === n - 1 ? w * 0.6 : w)}`, c, 6)).join("");
/** A head and shoulders of which nothing is known yet. */
const nobody = (c: string = M[2], c2: string = M[3]) => p("M-50 58C-50 14 -30 4 0 4S50 14 50 58z", c) + ci(0, -30, 32, c) + p("M8 4C34 6 50 18 50 58H26C28 30 22 12 8 4z", c2);
/** A small house by its foot whose colour can be chosen, for the ways a story can go. */
const purse = (full: boolean) => rc(-46, -34, 92, 68, W[2], 9) + rc(-46, -34, 92, 18, W[1], 7) + rc(18, -10, 32, 22, W[3], 5) + ci(30, 1, 5, "#FFFAF2") + (full ? rc(-34, -52, 60, 22, G[0], 2) : ln("M-20 14L-6 26M-6 14L-20 26", "#FFFAF2", 5));

export const PICS: Record<string, Pic> = {
  assertion: {
    svg: () => g("me", at(96, 372, man({ k: "a", top: R[0], top2: R[1], hair: 0, lean: 6, a: [92, -2], c: [20, 30] }), 0.94)) + g("bu", at(204, 170, bubble(160, 128, rc(-14, -50, 28, 60, R[0], 6) + ci(0, 32, 15, R[0]), "#FFFAF2"))) + g("fo", at(300, 366, folder(W[0], W[1]), 1.5)) + g("no", guess("M270 214H332V256H270z", TN, 7) + cross(301, 235, 12, TN, 7)),
    play: (s) => (bend(s, ".aa", [10, 60, 100, 88], 700, 60), A(s, ".bu", [{ transform: "scale(0)" }, { transform: "scale(1.14)" }, N ].map(O("20% 100%")), 520, 500), A(s, ".fo", [T(0, 60, { opacity: 0 }), { opacity: 1 }], 440, 900), A(s, ".no", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 1100), 1950),
  },
  speculation: {
    svg: () => rc(56, 332, 288, 40, B[2], 3) + rc(56, 332, 288, 10, B[1], 3) + at(200, 332, `${p("M-46 -190C-46 -220 46 -220 46 -190V-60H-46z", R[0])}${p("M16 -210C36 -208 46 -200 46 -190V-60H16z", R[1])}${rc(-58, -70, 116, 24, W[1], 5)}${rc(-58, -114, 14, 50, W[2], 4)}${rc(44, -114, 14, 50, W[2], 4)}${rc(-50, -46, 12, 46, W[2])}${rc(38, -46, 12, 46, W[2])}`) + g("n0", at(62, 130, nobody(M[1], M[2]), 0.8) + tx(62, 122, "?", "#FFFAF2", 40)) + g("n1", at(200, 62, nobody(M[1], M[2]), 0.8) + tx(200, 54, "?", "#FFFAF2", 40)) + g("n2", at(338, 130, nobody(M[1], M[2]), 0.8) + tx(338, 122, "?", "#FFFAF2", 40)),
    play: (s) => (["n0", "n1", "n2"].forEach((k, i) => A(s, "." + k, [T(0, 16, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 0, { opacity: 0.25 }), T(0, 0, { opacity: 1 })], 1000, 60 + i * 420)), 1950),
  },
  premise: {
    svg: () => rc(40, 358, 320, 14, W[1], 4) + g("to", at(206, 300, `<g transform="rotate(-13)">${rc(-60, -62, 120, 60, B[1], 4) + rc(-60, -124, 120, 60, B[0], 4) + rc(-60, -186, 120, 60, S[0], 4) + p("M-74 -186L0 -244L74 -186z", B[2]) + [0, 1, 2].map((i) => ln(`M-36 ${-42 - i * 62}H36M-36 ${-24 - i * 62}H12`, i === 0 ? B[0] : "#FFFDF8", 5)).join("")}</g>`)) + g("ba", p("M140 358L150 306L186 298L196 322L212 294L262 300L268 358z", R[0]) + p("M212 294L262 300L268 358H226L206 330z", R[1]) + ln("M196 322L206 340L198 358", K, 6)) + g("cr", cross(320, 322, 26, R[0], 12)),
    play: (s) => (A(s, ".to", [RO(13), RO(13, { offset: 0.35 }), RO(4), RO(-3), N].map(O("20% 100%")), 1500, 60), A(s, ".ba", [N, N, SC(1.03, 0.9), N].map(O("50% 100%")), 1000, 400), A(s, ".cr", POP, 440, 1300), 1850),
  },
  criteria: {
    svg: () => rc(40, 40, 210, 320, W[1], 9) + rc(56, 62, 178, 284, "#FFFDF8", 4) + rc(110, 26, 70, 30, M[1], 7) + [0, 1, 2, 3].map((i) => rc(72, 84 + i * 66, 40, 40, C[0], 6)).join("") + at(92, 104, star(15, R[0])) + ln("M80 170H104M80 170V162M88 170V165M96 170V165M104 170V162", B[1], 5) + at(92, 236, clock(17, 3, 0, B[1])) + at(92, 302, heart(14, R[0])) + [0, 1, 2, 3].map((i) => ln(`M126 ${104 + i * 66}H170`, M[0], 7) + g("t" + i, tick(206, 104 + i * 66, 17, G[1], 9))).join("") + g("cu", at(322, 300, trophy(), 1.04)),
    play: (s) => ([0, 1, 2, 3].forEach((i) => A(s, ".t" + i, DRAW, 260, 200 + i * 300)), A(s, ".cu", [{ transform: "scale(0)" }, { transform: "scale(1.1)" }, N].map(O("50% 100%")), 500, 1350), 1900),
  },
  inference: {
    svg: () => rc(10, 262, 380, 106, W[1], 4) + ln("M10 298H390M10 334H390M120 262V298M280 298V334M90 334V368M250 334V368", W[2], 4) + g("va", at(104, 300, p("M-44 0L-34 -46L-16 -30L-4 -54L14 -26L30 -44L44 0z", B[1]) + p("M-90 0L-76 -18L-58 0zM62 0L70 -22L92 0z", B[2])) + at(132, 280, `<g transform="rotate(64)">${flower(70, R[0])}</g>`)) + g("pw", [[196, 318], [232, 340], [268, 318], [304, 340], [340, 318]].map((q) => el(q[0]!, q[1]!, 9, 7, "#FFFAF2") + [-10, 0, 10].map((d) => ci(q[0]! + d, q[1]! - 12 + Math.abs(d) * 0.3, 4, "#FFFAF2")).join("")).join("")) + g("ca", at(318, 206, cat(M[1], M[2]), 0.62)) + g("ou", guess("M236 160C206 150 214 104 246 108C252 66 306 60 322 88C360 74 392 104 380 138C400 160 388 200 356 206C330 232 262 232 246 208C222 204 220 176 236 160z")),
    play: (s) => (A(s, ".va", [T(0, -40, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, -5), N], 500, 60), A(s, ".pw", WIPE("l"), 800, 450, 0, "linear"), A(s, ".ou", [{ opacity: 0 }, { opacity: 1 }], 400, 1150), A(s, ".ca", [{ opacity: 0 }, { opacity: 1 }], 400, 1350), 1850),
  },
  discourse: {
    svg: () => [[70, "a", R[0], 0, 1], [330, "b", B[1], 1, -1]].map((q) => at(q[0] as number, 372, seated({ k: q[1] as string, top: q[2] as string, hair: q[3] as number, a: [80, 40], c: [40, 60] }, M[1], M[2]), 0.92, 0.92 * (q[4] as number))).join("") + at(200, 372, table(100, 70, W[1], W[2])) + at(174, 302, mic(52)) + at(226, 302, mic(52)) + g("b0", at(108, 130, bubble(116, 72, text(-38, -10, 3, 76, "#FFFAF2", 14), R[0]))) + g("b1", at(292, 130, bubble(116, 72, text(-38, -10, 3, 76, "#FFFAF2", 14), B[1], -1))) + g("b2", at(178, 226, bubble(70, 42, ln("M-18 0H18", "#FFFAF2", 6), G[1]))),
    play: (s) => (A(s, ".b0", POP, 420, 60), bend(s, ".aa", [40, 96, 70, 84], 800, 60), A(s, ".b1", POP, 420, 600), bend(s, ".ba", [40, 96, 70, 84], 800, 600), A(s, ".b2", POP, 380, 1200), 1750),
  },
  scrutiny: {
    svg: () => g("me", at(200, 372, man({ f: true, k: "a", top: B[2], top2: B[3], legs: B[3], legs2: "#26405F", hair: 2, a: [16, 4], c: [-16, 4], chest: tie(R[0]) }), 0.82)) + at(250, 330, briefcase(), 0.5) + g("l0", at(200, 146, lens(62))) + g("l1", at(96, 226, lens(48), 1, -1) + at(96, 232, cash(1, 50), 1)) + g("l2", at(302, 226, lens(48)) + at(302, 230, tx(0, 12, "$", G[1], 44))),
    play: (s) => (A(s, ".l0", [T(70, -120, { opacity: 0 }), T(-6, 6, { opacity: 1 }), T(8, 0), T(-6, 0), N], 1200, 60), A(s, ".l1", [T(-110, 0, { opacity: 0 }), T(8, 0, { opacity: 1 }), T(-4, 0), N], 1100, 360), A(s, ".l2", [T(110, 0, { opacity: 0 }), T(-8, 0, { opacity: 1 }), T(4, 0), N], 1100, 640), bend(s, ".aa", [0, 0, 26, 10], 900, 900), 1850),
  },
  bias: {
    svg: () => rc(182, 356, 36, 16, W[3], 3) + rc(192, 110, 16, 250, W[2], 4) + g("be", `<g transform="rotate(-16 200 112)">` + rc(60, 104, 280, 16, W[1], 6) + `</g>`, [200, 112]) + g("pl", ln("M66 151L30 226M66 151L102 226", M[1], 5) + p("M16 226H116C112 250 88 258 66 258S20 250 16 226z", W[0]) + at(66, 196, bust({ top: R[0], hair: 0, cut: "short" }), 0.6)) + g("pr", ln("M334 74L298 150M334 74L370 150", M[1], 5) + p("M284 150H384C380 174 356 182 334 182S288 174 284 150z", W[0]) + at(334, 122, bust({ top: B[1], hair: 1, cut: "short" }), 0.6)) + ci(200, 112, 13, W[3]) + g("ha", at(66, 112, `<g transform="rotate(90)">${hand(K)}</g>`, 0.72)) + g("np", at(300, 296, newspaper(), 0.5)),
    play: (s) => (A(s, ".np", SHOW, 300, 60), A(s, ".ha", [T(0, -110, { opacity: 0 }), T(0, -44, { opacity: 1 }), N], 800, 200), A(s, ".be", [RO(16), RO(16, { offset: 0.45 }), RO(-2), N], 1100, 200), A(s, ".pl", [T(0, -39), T(0, -39, { offset: 0.45 }), T(0, 5), N], 1100, 200), A(s, ".pr", [T(0, 39), T(0, 39, { offset: 0.45 }), T(0, -5), N], 1100, 200), 1500),
  },
  hypothesis: {
    svg: () => g("pl", ln("M60 40V320H372", M[1], 9)) + g("gu", guess("M72 300C150 290 210 210 350 70", TN, 9)) + [[100, 280], [150, 286], [200, 272], [250, 284], [300, 270], [346, 280]].map((q, i) => g("d" + i, ci(q[0]!, q[1]!, 11, B[0]))).join("") + g("fl", at(126, 152, p("M-16 -76V-26L-52 40C-58 54 -50 62 -38 62H38C50 62 58 54 52 40L16 -26V-76z", S[0]) + p("M-34 8L-52 40C-58 54 -50 62 -38 62H38C50 62 58 54 52 40L34 8z", G[1]) + rc(-24, -84, 48, 13, M[1], 5) + ci(-10, 36, 7, "#FFFDF8") + ci(14, 24, 5, "#FFFDF8"))) + g("cr", cross(328, 176, 28, R[0], 13)),
    play: (s) => (A(s, ".gu", WIPE("l"), 600, 60, 0, "linear"), A(s, ".fl", [N, RO(-6), RO(6), RO(-6), N], 1200, 400), [0, 1, 2, 3, 4, 5].forEach((i) => A(s, ".d" + i, POP, 280, 600 + i * 130)), A(s, ".cr", POP, 440, 1450), 1950),
  },
  likelihood: {
    svg: () => g("ga", `<path d="M60 250A140 140 0 0 1 130 128.800" fill="none" stroke="${R[0]}" stroke-width="42"/><path d="M130 128.800A140 140 0 0 1 270 128.800" fill="none" stroke="#D98055" stroke-width="42"/><path d="M270 128.800A140 140 0 0 1 340 250" fill="none" stroke="${G[1]}" stroke-width="42"/>` + tx(62, 300, "0", TN, 42) + tx(330, 300, "100", TN, 42)) + g("ne", ln("M200 250L118 208", K, 13) + ln("M200 250L118 208", "#FFFAF2", 6), [200, 250]) + ci(200, 250, 20, M[3]) + g("sn", at(200, 60, flake(34, S[1]))) + tx(200, 340, "%", TN, 50),
    play: (s) => (A(s, ".sn", [T(0, -60, { opacity: 0 }), T(0, 0, { opacity: 1 })], 700, 60), A(s, ".ne", [RO(126), RO(30), RO(70), RO(-6), RO(5), N], 1500, 200), 1800),
  },
  inclusion: {
    svg: () => `<circle cx="200" cy="200" r="160" fill="none" stroke="${B[1]}" stroke-width="12"/>` + [[106, 166], [200, 112], [294, 166], [118, 278], [282, 278]].map((q, i) => at(q[0]!, q[1]!, bust({ top: B[1], hair: i % 3, skin: ([0, 1, 0, 2, 0] as const)[i]!, cut: i % 2 ? "bun" : "short" }), 0.66)).join("") + g("ne", at(200, 240, bust({ top: R[0], hair: 0, cut: "bun" }), 0.76)) + g("ar", ln("M200 380V318", TN, 11) + ln("M176 340L200 314L224 340", TN, 11)),
    play: (s) => (A(s, ".ne", [T(0, 130, { opacity: 0 }), T(0, 104, { opacity: 1, offset: 0.2 }), T(0, 104, { opacity: 1, offset: 0.4 }), T(0, -10, { opacity: 1 }), N], 1400, 60), A(s, ".ar", [T(0, 24, { opacity: 0 }), { opacity: 1 }], 440, 500), 1650),
  },
  specification: {
    svg: () => rc(16, 30, 368, 320, B[2], 6) + ln("M16 110H384M16 190H384M16 270H384M96 30V350M176 30V350M256 30V350M336 30V350", B[1], 3) + g("ge", at(190, 196, gear(84, M[0], M[1]))) + g("dm", ln("M84 70V326M296 70V326", "#FFFAF2", 4) + ln("M90 84H290M108 72L88 84L108 96M272 72L292 84L272 96", "#FFFAF2", 6) + ln("M190 280H350M190 112H350", "#FFFAF2", 4) + ln("M338 118V274M326 136L338 116L350 136M326 256L338 276L350 256", "#FFFAF2", 6)) + g("nu", tx(190, 68, "84.00", "#FFFAF2", 32) + `<g transform="translate(372 196) rotate(-90)">${tx(0, 0, "84.00", "#FFFAF2", 30)}</g>`),
    play: (s) => (A(s, ".ge", [{ transform: "rotate(-90deg) scale(.2)", opacity: 0 }, { opacity: 1 }].map(O("50% 50%")), 700, 60), A(s, ".dm", WIPE("l"), 700, 650, 0, "linear"), A(s, ".nu", SHOW, 340, 1300), 1700),
  },
  generalization: {
    svg: () => g("c0", at(70, 176, cat(W[1], W[2]), 0.6) + at(50, 98, drop(13, S[1])) + at(90, 88, drop(13, S[1])) + cross(70, 220, 20, R[0], 10)) + g("ar", ln("M136 170H184", TN, 11) + ln("M164 148L188 170L164 192", TN, 11)) + g("al", Array.from({ length: 12 }, (_, i) => at(224 + (i % 3) * 66, 84 + Math.floor(i / 3) * 84, cat([M[1], C[2], K, W[1]][(i * 5) % 4]!, [M[2], C[1], "#3D3B46", W[2]][(i * 5) % 4]!), 0.34)).join("")) + g("cr", Array.from({ length: 12 }, (_, i) => cross(224 + (i % 3) * 66, 98 + Math.floor(i / 3) * 84, 9, R[0], 6)).join("")),
    play: (s) => (A(s, ".c0", [N, T(-4, 0), T(4, 0), T(-4, 0), N], 500, 60), A(s, ".ar", WIPE("l"), 340, 500), A(s, ".al", WIPE("l"), 500, 800), A(s, ".cr", SHOW, 300, 1400), 1800),
  },
  abstraction: {
    svg: () => g("a0", at(76, 206, `${p("M-60 8C-40 -20 -10 -26 14 -20C8 -50 24 -74 50 -84C52 -56 48 -34 40 -16C54 -20 66 -14 70 -4L84 2L68 8C58 30 20 40 -10 26L-52 34L-40 18z", "#FFFDF8") + p("M14 -20C8 -50 24 -74 50 -84C52 -56 48 -34 40 -16z", S[0]) + ci(58, -4, 3, K)}`, 0.86)) + g("a1", at(206, 206, p("M-56 24L16 -18L44 -6L8 30z", B[0]) + p("M4 -10L30 -86L42 -8z", B[1]) + p("M44 -14L72 0L44 10z", R[0]), 0.9)) + g("a2", at(330, 206, ln("M-48 14C-20 -30 -6 -10 0 6C10 -40 36 -56 58 -46", TN, 11), 1)) + g("ar", ln("M56 300H344", M[1], 9) + ln("M320 278L346 300L320 322", M[1], 9)),
    play: (s) => (A(s, ".a0", SHOW, 340, 60), A(s, ".a1", [{ transform: "translate(-120px,0)", opacity: 0 }, { opacity: 1 }], 520, 460), A(s, ".a2", [{ transform: "translate(-120px,0)", opacity: 0 }, { opacity: 1 }], 520, 1000), A(s, ".ar", WIPE("l"), 1300, 200, 0, "linear"), 1700),
  },
  intuition: {
    svg: () => g("wo", at(96, 372, man({ k: "a", top: G[1], dress: G[1], cut: "bun", hair: 0, a: [36, 120], c: [16, 20] }), 0.96)) + g("gl", at(104, 232, heart(17, TN))) + g("wv", `<path d="M128 198C146 214 146 250 128 266M150 180C180 208 180 258 150 284" fill="none" stroke="${TN}" stroke-width="8" stroke-linecap="round"/>`) + g("ma", at(304, 372, man({ k: "b", top: B[2], top2: B[3], hair: 1, a: [60, 60], c: [-40, -30] }), 0.96, -0.96) + at(284, 116, mask("#FFFDF8"), 0.5)),
    play: (s) => (A(s, ".gl", [SC(0), SC(1.3), SC(0.9), SC(1.3), SC(0.95), SC(1.2), N].map(O("50% 50%")), 1700, 60), A(s, ".wv", [T(-20, 0, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(-16, 0, { opacity: 0.2 }), { opacity: 1 }], 1500, 300), bend(s, ".ba", [30, 74, 50, 66], 1500, 60), 1850),
  },
  conviction: {
    svg: () => p("M0 300H400V372H0z", W[2]) + g("ro", ln("M176 300C170 326 140 330 116 352M190 300C190 330 184 344 176 364M212 300C212 330 222 344 232 364M224 300C232 324 262 330 288 352", W[0], 9)) + g("me", at(200, 304, man({ f: true, k: "a", top: R[0], top2: R[1], hair: 0, a: [-26, 128], c: [-34, 96] }), 0.9)) + g("wi", ln("M14 70H112M4 112H92M20 154H106M8 196H88", S[1], 9) + ln("M300 90H372M312 134H392M300 178H366", S[1], 9)) + g("lf", at(60, 40, leaf(), 0.4) + at(340, 220, leaf(), 0.4)),
    play: (s) => (A(s, ".wi", [T(-60, 0, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(-40, 0, { opacity: 0.2 }), T(0, 0, { opacity: 1 }), T(-20, 0, { opacity: 0.4 }), { opacity: 1 }], 1700, 60), A(s, ".lf", [T(-80, 20), T(60, -10), T(-60, 10), N], 1700, 60), A(s, ".ro", WIPE("t"), 900, 200), A(s, ".me", [N, RO(1.5), N, RO(1), N], 1200, 300), 1850),
  },
  consensus: {
    svg: () => el(200, 214, 116, 96, W[1]) + el(200, 206, 116, 96, W[0]) + [[200, 62, 0], [326, 130, 60], [326, 286, 120], [200, 352, 180], [74, 286, 240], [74, 130, 300]].map((q, i) => at(q[0]!, q[1]!, el(0, 0, 40, 21, [R[0], B[1], W[2], B[2], R[1], M[2]][i]!) + ci(0, 0, 18, HAIR[i % 3]!), 1, 1, q[2])).join("") + [[200, 118, 180], [276, 158, 240], [276, 254, 300], [200, 296, 0], [124, 254, 60], [124, 158, 120]].map((q, i) => g("p" + i, at(q[0]!, q[1]!, rc(-15, -19, 30, 38, "#FFFDF8", 2), 1, 1, q[2]!) + tick(q[0]!, q[1]!, 11, G[1], 6))).join("") + g("ce", ci(200, 206, 34, G[1]) + tick(200, 206, 19, "#FFFAF2", 9)),
    play: (s) => ([0, 1, 2, 3, 4, 5].forEach((i) => A(s, ".p" + i, POP, 320, 60 + i * 190)), A(s, ".ce", POP, 460, 1350), 1850),
  },
  irony: {
    svg: () => rc(30, 128, 340, 230, R[0]) + rc(270, 128, 100, 230, R[1]) + rc(20, 114, 360, 18, C[1], 2) + rc(116, 62, 168, 48, "#FFFDF8", 5) + tx(200, 98, "FIRE", R[0], 42) + rc(54, 220, 180, 138, B[3], 4) + at(142, 358, truck(R[0], R[1]), 0.72) + rc(276, 250, 60, 108, W[2], 3) + rc(276, 160, 60, 50, B[0], 2) + g("f0", at(66, 130, fire(0.78))) + g("f1", at(334, 130, fire(0.84))) + g("f2", at(306, 214, fire(0.7))) + g("f3", at(200, 66, fire(0.44))),
    play: (s) => (["f0", "f1", "f2", "f3"].forEach((k, i) => A(s, "." + k, [SC(0), SC(1.1), SC(0.94, 0.86), SC(1, 1.1), SC(1, 0.94), N].map(O("50% 100%")), 1500, 60 + i * 180)), 1850),
  },
  ambiguity: {
    svg: () => g("me", at(64, 372, man({ k: "a", top: R[0], top2: R[1], hair: 0, head: 10, a: [84, 6], c: [20, 20] }), 0.72) + at(336, 372, man({ k: "b", top: B[1], dress: B[1], cut: "bun", hair: 1, head: 10, a: [84, 6], c: [20, 20] }), 0.72, -0.72)) + rc(140, 268, 120, 14, W[1], 3) + rc(192, 282, 16, 90, W[2]) + g("nu", `<g transform="translate(200 240) rotate(90)">${tx(0, 26, "6", TN, 84)}</g>`) + g("b0", at(80, 118, bubble(92, 84, tx(0, 20, "6", R[0], 60), "#FFFAF2"))) + g("b1", at(320, 118, bubble(92, 84, tx(0, 20, "9", B[1], 60), "#FFFAF2", -1))),
    play: (s) => (A(s, ".nu", [RO(-90), RO(-90), RO(90), RO(90), N].map(O("50% 50%")), 1200, 60), A(s, ".b0", POP, 440, 900), A(s, ".b1", POP, 440, 1250), 1800),
  },
  misconception: {
    svg: () => g("bu", at(120, 366, bull(), 1)) + g("ca", p("M262 190L366 170C372 230 366 290 380 346C346 330 330 356 300 340C282 330 268 344 254 348C268 290 266 240 262 190z", R[0]) + p("M320 178L366 170C372 230 366 290 380 346C356 334 344 340 330 346C340 290 334 230 320 178z", R[1]) + ln("M252 194L378 168", W[2], 8)) + g("eq", ln("M130 88H186M174 72L192 88L174 104", TN, 9) + at(82, 88, ci(0, 0, 34, R[0])) + at(240, 88, warn(28))) + g("cr", cross(160, 88, 74, TN, 14)),
    play: (s) => (A(s, ".ca", [RO(-8), RO(8), RO(-6), RO(6), N].map(O("50% 0%")), 1500, 60), A(s, ".eq", SHOW, 400, 300), A(s, ".bu", [N, T(-8, 0), T(6, 0), N], 900, 500), A(s, ".cr", [{ transform: "scale(2)", opacity: 0 }, { transform: "scale(.94)", opacity: 1 }, N].map(O("50% 50%")), 440, 1250), 1750),
  },
  conception: {
    svg: () => at(92, 312, bust({ top: R[0], hair: 0, cut: "short" }), 1.1) + at(308, 312, bust({ top: G[1], hair: 1, cut: "long" }), 1.1) + g("t0", at(96, 104, p("M-70 40C-104 34 -100 -14 -68 -18C-66 -62 -8 -72 10 -44C40 -66 82 -40 76 -8C106 0 104 44 68 46C40 66 -40 64 -70 40z", "#FFFAF2") + ci(-4, 76, 10, "#FFFAF2") + ci(-2, 96, 6, "#FFFAF2") + at(-34, 40, coins(5, 24), 1) + at(28, 34, cash(3, 66), 1))) + g("t1", at(306, 104, p("M-70 40C-104 34 -100 -14 -68 -18C-66 -62 -8 -72 10 -44C40 -66 82 -40 76 -8C106 0 104 44 68 46C40 66 -40 64 -70 40z", "#FFFAF2") + ci(-4, 76, 10, "#FFFAF2") + ci(-2, 96, 6, "#FFFAF2") + at(0, 46, house(R[0], R[1], B[2]), 0.32) + [[-48, R[0], 0.24, "a"], [44, B[1], 0.26, "b"], [66, G[1], 0.16, "e"]].map((q) => at(q[0] as number, 46, man({ f: true, k: q[3] as string, top: q[1] as string, hair: 0, cut: q[3] === "a" ? "bun" : "short", a: [12, 0], c: [-12, 0] }), q[2] as number)).join(""))) + g("ne", ln("M184 206H216M184 224H216M210 192L190 238", TN, 7)),
    play: (s) => (A(s, ".t0", [{ transform: "scale(0)" }, { transform: "scale(1.06)" }, N].map(O("48% 100%")), 520, 60), A(s, ".t1", [{ transform: "scale(0)" }, { transform: "scale(1.06)" }, N].map(O("48% 100%")), 520, 700), A(s, ".ne", POP, 420, 1300), 1750),
  },
  paradox: {
    svg: () => g("a", p("M154 258.6L292 258.6L177 59.4L223 59.4L361 298.4L131 298.4z", B[2])) + g("b", p("M246 258.6L177 139L62 338.2L39 298.4L177 59.4L292 258.6z", B[1])) + g("c", p("M200 178.9L131 298.4L361 298.4L338 338.2L62 338.2L177 139z", B[0])) + g("ar", ln("M322 60C352 78 366 104 368 134", TN, 9) + ln("M346 118L370 138L386 112", TN, 9) + ln("M78 60C48 78 34 104 32 134", TN, 9) + ln("M54 118L30 138L14 112", TN, 9)),
    play: (s) => (A(s, ".a", [T(0, 60, { opacity: 0 }), { opacity: 1 }], 500, 60), A(s, ".b", [T(60, -30, { opacity: 0 }), { opacity: 1 }], 500, 380), A(s, ".c", [T(-60, -30, { opacity: 0 }), { opacity: 1 }], 500, 700), A(s, ".ar", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 1100), 1950),
  },
  scenario: {
    svg: () => g("st", at(56, 226, purse(true), 0.9)) + g("w0", ln("M108 206C150 190 150 100 206 92", G[0], 10) + ln("M184 76L208 92L188 112", G[0], 10)) + g("w1", ln("M108 236C150 250 150 292 206 300", R[0], 10) + ln("M188 280L208 300L184 316", R[0], 10)) + g("g0", rc(222, 24, 156, 136, "#FFFDF8", 7) + `<rect x="222" y="24" width="156" height="136" rx="7" fill="none" stroke="${G[1]}" stroke-width="8"/>` + at(276, 144, house(R[0], R[1], B[1]), 0.42) + at(342, 142, coins(4, 22), 1) + at(342, 60, sun(14))) + g("g1", rc(222, 228, 156, 136, B[3], 7) + `<rect x="222" y="228" width="156" height="136" rx="7" fill="none" stroke="${R[0]}" stroke-width="8"/>` + at(300, 312, purse(false), 0.8) + at(300, 256, cloud(96, M[1]), 0.8)),
    play: (s) => (A(s, ".w0", WIPE("l"), 400, 200), A(s, ".g0", SHOW, 340, 560), A(s, ".w1", WIPE("l"), 400, 900), A(s, ".g1", [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1.06)", opacity: 1 }, N].map(O("50% 50%")), 500, 1250), 1850),
  },
  nuance: {
    svg: () => [0, 1, 2, 3, 4, 5, 6].map((i) => g("s" + i, `<g transform="rotate(${-45 + i * 15} 200 340)">${rc(170, 90, 60, 250, ["#7A2B30", "#91383B", "#A74344", "#BB4E4B", "#CE6059", "#DB7A71", "#E6968C"][i]!, 8)}${rc(170, 90, 60, 26, "#FFFAF2", 8)}</g>`, [200, 340])).join("") + ci(200, 328, 12, C[1]) + g("le", at(238, 158, lens(46))),
    play: (s) => ([0, 1, 2, 3, 4, 5, 6].forEach((i) => A(s, ".s" + i, [RO((3 - i) * 15), N], 900, 60)), A(s, ".le", [T(-110, 40, { opacity: 0 }), T(-90, 30, { opacity: 1 }), T(40, 10), N], 1000, 900), 1950),
  },
  rhetoric: {
    svg: () => at(108, 372, man({ f: true, k: "a", top: B[2], top2: B[3], legs: B[3], legs2: "#26405F", hair: 2, a: [-84, -40], c: [-60, -90], chest: tie(R[0]) }), 0.84) + at(108, 372, podium(), 1.1) + g("ba", at(268, 150, p("M-104 70L-70 34C-110 20 -112 -96 0 -98S114 20 30 44C0 52 -30 50 -44 46z", R[0]) + p("M0 -98C112 -96 114 20 30 44C60 0 60 -60 0 -98z", R[1]) + ln("M-66 -40C-50 -70 -30 -70 -30 -44S-6 -20 4 -44S36 -66 44 -40M-60 0C-44 -26 -26 -24 -24 -4S4 16 14 -4S40 -20 48 -2", "#FFFAF2", 8))) + g("em", at(268, 150, guess("M-104 70L-70 34C-110 20 -112 -96 0 -98S114 20 30 44C0 52 -30 50 -44 46z"))) + g("cr", [[236, 0], [300, 1], [364, 2]].map((q) => at(q[0]!, 336, bust({ top: [G[1], W[1], M[2]][q[1]!]!, hair: q[1]!, cut: q[1] === 1 ? "bun" : "short" }), 0.62)).join("")),
    play: (s) => (bend(s, ".aa", [20, 90, 60, 90], 1300, 60), A(s, ".ba", [{ transform: "scale(.1)" }, { transform: "scale(.7)" }, { transform: "scale(1.06)", opacity: 1, offset: 0.7 }, { transform: "scale(1.2)", opacity: 0 }].map(O("0% 90%")), 1500, 60), A(s, ".em", [{ opacity: 0 }, { opacity: 1 }], 200, 1500), 1850),
  },
};
