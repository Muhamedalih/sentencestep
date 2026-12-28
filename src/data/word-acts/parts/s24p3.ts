/* Stage 24, part 3: how big, how clear */
import { A, at, B, bend, C, ci, clip, DROP, el, G, g, HAIR, K, ln, M, man, N, p, POP, R, rc, RO, S, SC, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { boat, bust, clock, cup, eye, face, fish, gem, gift, glint, globe, hand, heart, house, lens, openBook, paper, shirt, sun, table, tick, tree, win } from "../props";
import { bouquet, cooker, eiffel, iceberg, seated, smoke } from "../props-late";

const O = (o: string) => (k: Keyframe) => ({ ...k, transformOrigin: o });
/** A small person seen from the front: head and shoulders, 40 wide, on the foot of the bust. */
const head = (c: string, skin = 0, hair = 0) => p("M-22 0C-22 -20 -12 -26 0 -26S22 -20 22 0z", c) + rc(-5, -34, 10, 12, SKIN[skin]![1]) + el(0, -44, 13, 15, SKIN[skin]![0]) + p("M-14 -46C-16 -66 16 -66 14 -46C8 -54 -8 -54 -14 -46z", HAIR[hair]!);

/** The picture on the jigsaw. */
const scene = () => rc(40, 60, 320, 260, S[0]) + ci(110, 118, 26, "#E38C74") + p("M40 260L140 160L200 220L270 130L360 240V320H40z", B[1]) + p("M40 280C140 256 260 268 360 262V320H40z", G[1]) + at(150, 300, house(R[0], R[1], W[2]), 0.46) + at(300, 304, tree(90), 1);
const PIECE = "M200 60H280V92C296 84 312 92 312 106S296 128 280 120V147H254C262 163 254 179 240 179S218 163 226 147H200z";

/** A musical note, 40 x 60, by its middle. */
const tune8 = (c: string) => el(-9, 22, 13, 10, c) + rc(0, -32, 6, 56, c) + p("M0 -32C18 -26 26 -12 18 6C18 -8 10 -14 0 -16z", c);

export const PICS: Record<string, Pic> = {
  enormous: {
    svg: () => g("wa", p("M0 372V210C10 90 120 10 250 30C320 42 350 96 330 130C300 96 236 100 216 160C200 220 260 300 400 322V372z", B[1]) + p("M250 30C320 42 350 96 330 130C324 100 290 78 250 82C170 90 120 160 130 240C80 190 60 130 110 80C150 44 200 24 250 30z", B[0]) + p("M250 30C330 34 366 90 340 146C330 132 326 140 318 120C308 128 300 108 290 112C282 96 268 104 260 90C240 92 232 80 214 88C196 84 190 70 170 78C190 46 220 30 250 30z", "#FFFDF8")) + p("M0 350C100 330 240 326 400 330V372H0z", B[2]) + g("bo", at(290, 330, boat(R[0]), 0.36)),
    play: (s) => (A(s, ".wa", [SC(1, 0.3), SC(1, 1.03), N ].map(O("0% 100%")), 1400, 60, 0, "ease-out"), A(s, ".bo", [RO(-6), RO(8), RO(-12), RO(6), N], 1700, 60), 1850),
  },
  tremendous: {
    svg: () => p("M0 40H130V372H0z", M[2]) + p("M270 40H400V372H270z", M[2]) + p("M96 40H130V372H110L84 240zM270 40H304L316 220L290 372H270z", M[3]) + p("M0 40C40 26 90 34 130 40V56H0zM270 40C310 30 360 28 400 40V56H270z", G[1]) + rc(126, 40, 148, 332, S[0]) + clip("M126 40H274V372H126z", g("st", [140, 164, 186, 210, 232, 256].map((x, i) => ln(`M${x} ${-60 + (i % 3) * 30}V${60 + (i % 3) * 30}M${x} ${120 + (i % 2) * 30}V${230}M${x} ${270 + (i % 3) * 14}V400`, i % 2 ? "#FFFDF8" : B[0], 9)).join(""))) + g("fo", [110, 146, 182, 218, 254, 290].map((x, i) => ci(x, 342 - (i % 2) * 10, 28, "#FFFDF8")).join("")) + rc(0, 356, 400, 16, B[1]) + g("me", at(352, 356, man({ k: "a", top: R[0], top2: R[1], hair: 0, a: [30, 20], c: [150, 10] }), 0.24, -0.24)),
    play: (s) => (A(s, ".st", [T(0, -120), N], 1800, 60, 0, "linear"), A(s, ".fo", [SC(1, 0.8), SC(1, 1.15), SC(1, 0.85), SC(1, 1.1), N].map(O("50% 100%")), 1800, 60), bend(s, ".ac", [60, 60, 156], 900, 300), 1900),
  },
  intense: {
    svg: () => g("su", at(200, 138, sun(78, R[0]) + ci(0, 0, 64, "#D98055") + ci(0, 0, 42, "#F3C9A8"))) + p("M0 300C80 270 150 290 220 306S340 280 400 296V372H0z", W[0]) + p("M0 336C100 316 220 340 400 322V372H0z", W[1]) + g("he", [40, 100, 300, 360].map((x) => ln(`M${x} 280C${x - 14} 262 ${x + 14} 246 ${x} 228S${x + 14} 194 ${x} 176`, "#D98055", 9)).join("")) + ln("M66 348V292M66 328H46V310M66 320H86V302", G[1], 12),
    play: (s) => (A(s, ".su", [SC(0.7), SC(1.1), SC(0.98), SC(1.08), N], 1700, 60), A(s, ".he", [T(0, 16, { opacity: 0 }), T(0, -6, { opacity: 1 }), T(0, 10, { opacity: 0.4 }), { opacity: 1 }], 1700, 60), 1850),
  },
  intensive: {
    svg: () => rc(30, 40, 210, 220, "#FFFDF8", 8) + p("M30 48A8 8 0 0 1 38 40H232A8 8 0 0 1 240 48V80H30z", R[0]) + ln("M76 28V54M194 28V54", M[2], 9) + g("ce", [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5].map((c) => rc(44 + c * 31, 94 + r * 40, 25, 32, [B[1], G[1], R[0], "#D98055"][(r + c) % 4]!, 4)).join("")).join("")) + g("bk", [0, 1, 2, 3, 4].map((i) => rc(262 + (i % 2) * 8, 332 - i * 34, 120, 30, [B[1], R[0], G[1], W[1], B[2]][i]!, 4) + rc(270 + (i % 2) * 8, 338 - i * 34, 104, 5, "#FFFAF2", 2)).join("")) + g("ck", at(320, 110, clock(52, 0, 0, "#FFFAF2"))) + rc(20, 362, 366, 10, W[1], 3) + g("nb", at(134, 360, openBook(B[2], 1), 0.7)),
    play: (s) => (A(s, ".ce", WIPE("t"), 1400, 60, 0, "linear"), A(s, ".mh", [RO(-1440), N], 1800, 60, 0, "linear"), A(s, ".hh", [RO(-120), N], 1800, 60, 0, "linear"), A(s, ".bk", WIPE("b"), 1200, 300, 0, "linear"), 1900),
  },
  extensive: {
    svg: () => rc(40, 200, 320, 172, C[0]) + rc(260, 200, 100, 172, C[1]) + rc(170, 268, 60, 104, W[2], 3) + at(100, 300, win(0, 0, 54, 60)) + at(308, 300, win(0, 0, 54, 60)) + p("M10 206L80 60H320L390 206z", R[0]) + [90, 120, 150, 180].map((y, i) => ln(`M${66 - i * 15} ${y}H${334 + i * 15}`, R[1], 5)).join("") + g("ho", p("M96 190L104 150L84 128L118 110L126 80L168 88L196 66L226 84L268 76L282 112L318 126L304 156L316 188L270 200L230 190L190 204L150 192z", K) + ln("M130 88V192M180 80V198M232 86V188M280 112V196", W[3], 9) + ln("M104 140H302", W[3], 9)) + g("sm", at(150, 60, smoke(48, M[1])) + at(250, 60, smoke(48, M[2]))) + g("br", ln("M70 232H330", TN, 9) + ln("M88 218L68 232L88 246M312 218L332 232L312 246", TN, 9)),
    play: (s) => (A(s, ".ho", [SC(0.1), SC(0.4), SC(0.7), SC(1.02), N].map(O("50% 50%")), 1100, 60), A(s, ".sm", [T(0, 24, { opacity: 0 }), { opacity: 1 }], 700, 400), A(s, ".br", [SC(0, 1), N].map(O("50% 50%")), 600, 1100), 1750),
  },
  excessive: {
    svg: () => rc(40, 352, 320, 20, W[1], 4) + at(190, 352, cup("#FFFDF8", C[1]), 2) + [5, 4, 3, 2, 1].map((n, r) => g("q" + r, Array.from({ length: n }, (_, k) => rc(190 - n * 17 + k * 34, 170 - r * 32 + (k % 2) * 2, 31, 31, (k + r) % 2 ? "#FFFDF8" : S[0], 4)).join(""))).join("") + [[56, 326], [92, 326], [322, 326], [300, 326]].map((q) => rc(q[0]!, q[1]!, 26, 26, "#FFFDF8", 4)).join("") + g("mk", tx(44, 130, "!", TN, 120)),
    play: (s) => ([0, 1, 2, 3, 4].forEach((i) => A(s, ".q" + i, DROP(110), 340, 60 + i * 260)), A(s, ".mk", POP, 420, 1350), 1850),
  },
  abundant: {
    svg: () => p("M0 60C120 30 260 90 400 50V330C260 370 120 310 0 340z", B[1]) + p("M0 60C120 30 260 90 400 50V66C260 106 120 46 0 76z", B[0]) + clip("M0 30H400V350H0z", ["a0", "a1", "a2"].map((k, r) => g(k, [0, 1, 2, 3].map((i) => at(62 + i * 92 + (r % 2) * 14, 128 + r * 76 + ((i * 7) % 3) * 6, fish([R[0], "#D98055", C[0], G[0]][(i + r) % 4]!, [R[1], "#B9683F", C[2], G[1]][(i + r) % 4]!), 0.4)).join(""))).join("")) + g("ju", at(200, 38, fish("#D98055", "#B9683F"), 0.42, 0.42, -24)),
    play: (s) => (["a0", "a1", "a2"].forEach((k, i) => A(s, "." + k, [T(-60 - i * 14, 0, { opacity: 0.3 }), T(0, 0, { opacity: 1 }), T(8, 0), N], 1700, 60 + i * 60)), A(s, ".ju", [{ transform: "translate(-90px,70px) rotate(-20deg)", opacity: 0 }, { transform: "translate(-40px,-10px) rotate(-10deg)", opacity: 1 }, { opacity: 1 }], 900, 600), 1900),
  },
  ultimate: {
    svg: () => at(-10, 7, [0, 1, 2, 3, 4].map((i) => g("s" + i, rc(20 + i * 62, 332 - i * 48, 62, 40 + i * 48, i === 4 ? G[1] : [M[0], M[1]][i % 2]!))).join("") + g("me", at(176, 236, man({ k: "a", top: R[0], top2: R[1], hair: 0, a: [120, 10], c: [-24, 20], l: [44, -44], n: [-14, -12] }), 0.44)) + g("do", at(296, 98, p("M-60 8C-40 -20 -10 -26 14 -20C8 -50 24 -74 50 -84C52 -56 48 -34 40 -16C54 -20 66 -14 70 -4L84 2L68 8C58 30 20 40 -10 26L-52 34L-40 18z", "#FFFDF8") + p("M14 -20C8 -50 24 -74 50 -84C52 -56 48 -34 40 -16z", S[0]) + ci(58, -4, 3, K) + ln("M84 2C92 8 96 14 98 22", G[1], 5) + p("M94 12C104 8 110 12 110 18C102 20 96 18 94 12z", G[1]))) + g("ra", ln("M220 62L198 50M248 24L236 4M370 40L388 24", TN, 9)), 0.98),
    play: (s) => ([0, 1, 2, 3, 4].forEach((i) => A(s, ".s" + i, [SC(1, 0), N].map(O("50% 100%")), 360, 60 + i * 180)), A(s, ".me", [T(-124, 96), T(-124, 96), T(-62, 48), N], 1200, 100), A(s, ".do", [T(0, -60, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 600, 1150), A(s, ".ra", POP, 340, 1500), 1900),
  },
  overwhelming: {
    svg: () => g("h0", [[84, 84, 40], [84, 204, 0], [84, 320, -36]].map((q) => at(q[0]!, q[1]!, `<g transform="rotate(${q[2]})">${hand([B[1], G[1], R[0]][Math.floor(q[1]! / 130)]!)}</g>`, 0.5)).join("") + at(138, 116, heart(20, R[0])) + at(142, 210, gift(B[1], B[2], "#FFFAF2"), 0.3) + at(140, 290, heart(18, "#E38C74"))) + g("h1", [[316, 84, -40], [316, 204, 0], [316, 320, 36]].map((q) => at(q[0]!, q[1]!, `<g transform="rotate(${-q[2]!})">${hand([W[1], B[2], G[1]][Math.floor(q[1]! / 130)]!)}</g>`, 0.5, -0.5)).join("") + at(262, 116, heart(20, "#E38C74")) + at(258, 210, gift(R[0], R[1], "#FFFAF2"), 0.3) + at(260, 290, heart(18, R[0]))) + g("tp", at(200, 78, bouquet(), 0.9)) + g("me", at(200, 330, man({ f: true, k: "a", top: "#FFFAF2", top2: "#EADCC8", cut: "bun", hair: 0, a: [-128, -130], c: [-128, -130] }), 0.62)),
    play: (s) => (A(s, ".h0", [T(-120, 0, { opacity: 0 }), T(8, 0, { opacity: 1 }), N], 800, 60), A(s, ".h1", [T(120, 0, { opacity: 0 }), T(-8, 0, { opacity: 1 }), N], 800, 360), A(s, ".tp", [T(0, -90, { opacity: 0 }), T(0, 0, { opacity: 1 })], 500, 760), bend(s, ".aa", [30, 30, 100, 0], 900, 600), bend(s, ".ac", [-30, -30, -100, 0], 900, 600), 1650),
  },
  striking: {
    svg: () => g("l", at(98, 216, face({ cut: "long", hair: 0, top: R[0], mouth: "smile" }), 0.8)) + g("r", at(302, 216, face({ cut: "long", hair: 0, top: B[1], mouth: "smile" }), 0.8)) + g("eq", ln("M176 30H224M176 50H224", TN, 12)) + g("ln", ln("M150 184H250M150 234H250", TN, 6, 'stroke-dasharray="10 8"')),
    play: (s) => (A(s, ".l", [T(-90, 0, { opacity: 0 }), N], 700, 60), A(s, ".r", [T(90, 0, { opacity: 0 }), N], 700, 60), A(s, ".ln", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 900, 700), A(s, ".eq", POP, 440, 1200), 1750),
  },
  exceptional: {
    svg: () => [[40, 350], [96, 356], [154, 350], [212, 356], [270, 350], [330, 354], [66, 312], [124, 308], [184, 312], [244, 308], [304, 312], [94, 270], [274, 270], [366, 326]].map((q, i) => at(q[0]!, q[1]!, p("M-34 14C-40 -8 -18 -26 4 -24C28 -22 40 -2 32 14C20 24 -20 24 -34 14z", M[(i % 3)]!) + p("M4 -24C28 -22 40 -2 32 14C24 20 14 22 4 22C22 10 20 -10 4 -24z", M[(i % 3) + 1]!))).join("") + g("ge", at(186, 186, gem(74))) + g("gl", at(110, 100, glint(18)) + at(272, 90, glint(22)) + at(290, 176, glint(14))),
    play: (s) => (A(s, ".ge", [T(0, 110, { opacity: 0 }), T(0, -12, { opacity: 1 }), N], 900, 60), A(s, ".gl", [{ transform: "scale(0)" }, { transform: "scale(1.2)" }, { transform: "scale(.6)" }, N].map(O("50% 50%")), 1000, 800), 1850),
  },
  incredible: {
    svg: () => g("sh", at(214, 118, p("M-200 10C-150 -50 -40 -70 60 -56C100 -50 140 -30 164 0C140 14 120 24 96 30L70 14L78 34C20 54 -80 50 -150 24L-196 50L-184 14L-204 -36z", M[2]) + p("M-150 24C-60 30 40 26 96 6L164 0C140 14 120 24 96 30L78 34C20 54 -80 50 -150 24z", "#FFFDF8") + p("M-20 -62L-6 -108C16 -98 34 -80 40 -58z", M[3]) + ci(112, -22, 6, K) + ln("M40 -20C34 -6 34 6 40 18M26 -20C20 -6 20 6 26 18", M[3], 5) + p("M164 0L120 -2L126 8L112 2L112 12L98 6L96 18C122 16 146 10 164 0z", K))) + g("me", at(200, 372, man({ f: true, k: "a", top: G[1], top2: G[2], hair: 1, a: [-84, -8], c: [-84, -8] }), 0.62)) + g("fr", at(70, 372, man({ k: "b", top: R[0], top2: R[1], hair: 0, head: -10, a: [30, 128], c: [20, 20] }), 0.56) + at(330, 372, man({ k: "e", top: B[1], dress: B[1], cut: "bun", hair: 0, head: -10, a: [30, 128], c: [20, 20] }), 0.56, -0.56)),
    play: (s) => (bend(s, ".aa", [60, 60, 0], 900, 60), bend(s, ".ac", [-60, -60, 0], 900, 60), A(s, ".sh", [SC(0.1, 0.1, { opacity: 0 }), SC(0.3, 0.3, { opacity: 1 }), SC(1.05, 1.05), N].map(O("50% 100%")), 1100, 200), bend(s, ".ba", [0, 0, 24, 30], 900, 700), bend(s, ".ea", [0, 0, 24, 30], 900, 700), 1750),
  },
  unbelievable: {
    svg: () => at(-10, 4, at(118, 340, house(G[1], G[2], W[2]), 0.72) + g("ta", at(16, 66, rc(0, -44, 222, 70, R[0], 10) + ci(18, -9, 7, "#FFFAF2") + tx(122, 2, "$9,000,000", "#FFFAF2", 30))) + g("me", at(312, 250, face({ hair: 1, cut: "short", top: B[1], mouth: "oh", eyes: "wide", brows: "up" }), 0.74)) + g("mk", ln("M264 132L246 112M312 112V84M362 132L380 112", TN, 10)), 0.99),
    play: (s) => (A(s, ".ta", [{ transform: "scale(0)" }, { transform: "scale(1.12)" }, N].map(O("40% 100%")), 600, 60), A(s, ".me", [N, N, T(0, -12), T(4, 0), T(-4, 0), N], 900, 500), A(s, ".ey", [SC(1, 0.7), SC(1, 0.7), SC(1, 1.1), N], 800, 400), A(s, ".mk", POP, 380, 1050), 1550),
  },
  noticeable: {
    svg: () => at(300, 372, cooker(), 1.15) + g("ga", [262, 300, 338].map((x) => ln(`M${x} 150C${x - 18} 130 ${x + 18} 112 ${x} 92S${x + 14} 58 ${x} 40`, G[0], 9)).join("") + ln("M228 126C200 112 214 90 186 82S160 74 146 84", G[0], 9)) + g("me", at(76, 372, man({ k: "a", top: R[0], top2: R[1], hair: 0, lean: 8, head: -8, a: [48, 124], c: [-20, 20] }), 0.92)) + g("mk", tx(36, 70, "!", TN, 80)),
    play: (s) => (A(s, ".ga", [T(0, 24, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(-6, -6, { opacity: 0.6 }), { opacity: 1 }], 1600, 60), bend(s, ".aa", [20, 20, 44, 48], 900, 500), bend(s, ".ab", [20, 20, 118, 124], 900, 500), A(s, ".ah", [N, N, RO(-10), N, RO(-8), N], 1200, 600), A(s, ".mk", POP, 400, 1300), 1850),
  },
  evident: {
    svg: () => g("fa", at(200, 214, face({ hair: 0, cut: "short", top: B[1], mouth: "firm", eyes: "open", brows: "angry" }), 1.02)) + g("rd", at(200, 214, el(-40, 28, 24, 15, R[0], 'opacity=".38"') + el(40, 28, 24, 15, R[0], 'opacity=".38"'), 1.02)) + g("st", ln("M108 206C92 190 82 214 64 198S36 206 22 190M292 206C308 190 318 214 336 198S364 206 378 190M104 176C92 158 80 176 66 156M296 176C308 158 320 176 334 156", "var(--pw,#FFFAF2)", 11)),
    play: (s) => (A(s, ".rd", [{ opacity: 0 }, { opacity: 1 }], 900, 60), A(s, ".fa", [N, T(-3, 0), T(3, 0), T(-3, 0), T(3, 0), T(-2, 0), N], 1000, 600), A(s, ".st", [SC(0.3, 0.3, { opacity: 0 }), SC(1.06, 1.06, { opacity: 1 }), SC(0.96), SC(1.04), N].map(O("50% 80%")), 1100, 700), 1900),
  },
  apparent: {
    svg: () => g("be", p("M88 150L68 210L96 268L150 320L196 366L252 322L306 268L334 206L312 150z", B[1]) + p("M200 150L334 150L312 150L334 206L306 268L252 322L196 366L230 260z", B[2])) + g("wa", rc(0, 146, 400, 226, B[2], 0, 'opacity=".78"')) + ln("M0 146C30 134 50 158 80 146S140 134 170 146S240 158 270 146S350 134 400 146", B[0], 8) + g("ti", at(200, 146, iceberg(), 1.24)) + g("ey", at(64, 60, eye(84, B[1]))) + g("ln", ln("M108 64L146 74", TN, 8, 'stroke-dasharray="12 9"')),
    play: (s) => (A(s, ".ti", [T(0, 30, { opacity: 0 }), T(0, -4, { opacity: 1 }), N], 800, 60), A(s, ".be", [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }], 1500, 60), A(s, ".ey", POP, 420, 700), A(s, ".ln", WIPE("l"), 420, 1100), 1650),
  },
  visible: {
    svg: () => at(200, 372, eiffel(360, W[2])) + g("e0", at(56, 132, eye(82, B[1]))) + g("e1", at(344, 132, eye(82, G[1]))) + g("e2", at(52, 300, eye(82, G[1]))) + g("e3", at(348, 300, eye(82, B[1]))) + g("l0", ln("M104 124L164 92M296 124L236 92M100 280L154 220M300 280L246 220", TN, 8, 'stroke-dasharray="13 10"')),
    play: (s) => (["e0", "e1", "e2", "e3"].forEach((k, i) => A(s, "." + k, POP, 420, 60 + i * 200)), A(s, ".l0", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 900, 800), 1750),
  },
  invisible: {
    svg: () => g("me", `<g transform="translate(200 206) scale(1.12)" fill="none" stroke="${TN}" stroke-width="5" stroke-dasharray="11 9" stroke-linecap="round"><circle cx="0" cy="-116" r="34"/><path d="M-74 40V66M74 40V66"/></g>` + at(200, 92, `${rc(-54, -4, 108, 10, K, 5)}${rc(-32, -46, 64, 44, K, 4)}${rc(-32, -16, 64, 10, R[0])}`) + at(200, 252, shirt(B[1], B[2]), 1.12) + p("M150 254H250L258 356H214L200 290L186 356H142z", M[2]) + p("M204 254H250L258 356H214L204 300z", M[3]) + p("M136 356H188V372H122C122 362 128 358 136 356zM212 356H264C272 358 278 362 278 372H212z", W[2])),
    play: (s) => (A(s, ".me", [{ transform: "translate(-80px,0)" }, { transform: "translate(-54px,-8px) rotate(-2deg)" }, { transform: "translate(-28px,0) rotate(2deg)" }, { transform: "translate(-8px,-8px) rotate(-2deg)" }, N].map(O("50% 100%")), 1700, 60), 1800),
  },
  external: {
    svg: () => rc(30, 70, 260, 302, "#F0D8C0") + p("M10 74L160 -4L310 74z", R[0]) + g("pa", rc(30, 74, 260, 298, B[0])) + at(100, 150, win(0, 0, 50, 58, S[0])) + at(220, 150, win(0, 0, 50, 58, S[0])) + at(100, 270, win(0, 0, 50, 58, S[0])) + rc(194, 270, 54, 102, W[2], 3) + g("me", at(346, 372, man({ k: "a", top: "#FFFAF2", top2: "#EADCC8", legs: B[2], legs2: B[3], cut: "cap", hair: 0, a: [128, 20], c: [40, 40] }), 0.8, -0.8) + ln("M296 158L284 118H262", M[2], 6) + rc(224, 104, 44, 24, B[1], 8)),
    play: (s) => (A(s, ".pa", WIPE("r"), 1500, 100, 0, "linear"), bend(s, ".aa", [70, 130, 70, 130, 80], 1600, 60), 1750),
  },
  internal: {
    svg: () => rc(30, 54, 340, 318, C[1]) + rc(46, 70, 308, 134, "#F3E4D2") + rc(46, 220, 308, 152, "#F3E4D2") + ln("M200 70V204M200 220V372", C[2], 10) + [[112, 204], [284, 204], [112, 372], [284, 372]].map((q, i) => at(q[0]! - 22, q[1]!, seated({ k: ["a", "b", "e", "h"][i]!, top: [R[0], G[1], B[1], W[2]][i]!, top2: [R[1], G[2], B[2], W[3]][i]!, hair: i % 3, cut: i % 2 ? "bun" : "short", a: [60, 40], c: [50, 50] }, M[1], M[2]), 0.46) + at(q[0]! + 34, q[1]!, table(64, 50, W[1], W[2]) + at(6, -50, paper(26, 34, 3), 0.8))).join("") + p("M10 58L200 -4L390 58z", R[1]) + g("fr", rc(30, 54, 340, 318, R[0]) + [90, 200, 310].map((x) => [120, 210].map((y) => rc(x - 24, y - 28, 48, 56, B[0], 2)).join("")).join("") + rc(90 - 24, 272, 48, 56, B[0], 2) + rc(310 - 24, 272, 48, 56, B[0], 2) + rc(172, 286, 56, 86, W[2], 3)),
    play: (s) => (A(s, ".fr", [SC(1, 1, { opacity: 1 }), SC(1, 1, { opacity: 1, offset: 0.25 }), SC(0.04, 1, { opacity: 1, offset: 0.98 }), SC(0, 1, { opacity: 0 })].map(O("0% 50%")), 1100, 60), bend(s, ".ab", [50, 30, 50, 30], 900, 900), bend(s, ".hb", [30, 50, 30, 50], 900, 900), 1850),
  },
  comprehensive: {
    svg: () => scene() + g("gp", p(PIECE, "#1F2B45")) + g("pc", clip(PIECE, scene()) + `<path d="${PIECE}" fill="none" stroke="#FFFAF2" stroke-width="4"/>`) + ln("M120 60V320M200 147V320M280 147V320M280 60V120M40 147H200M280 147H360M40 233H360", "#FFFAF2", 4) + `<rect x="40" y="60" width="320" height="260" fill="none" stroke="${W[2]}" stroke-width="12"/>` + g("tk", at(330, 330, tick(0, 0, 40, G[0], 16))),
    play: (s) => (A(s, ".pc", [{ transform: "translate(60px,-90px) rotate(24deg)" }, { transform: "translate(60px,-90px) rotate(24deg)" }, T(0, -6), N].map(O("50% 50%")), 1100, 60), A(s, ".gp", [{ opacity: 1 }, { opacity: 0 }], 100, 1160), A(s, ".tk", POP, 440, 1250), 1750),
  },
  universal: {
    svg: () => g("gl", at(200, 210, globe(112))) + g("hp", `<path d="M82 200C82 40 318 40 318 200" fill="none" stroke="${K}" stroke-width="16"/><path d="M82 200C82 40 318 40 318 200" fill="none" stroke="${M[2]}" stroke-width="7"/>` + rc(60, 178, 40, 82, R[0], 16) + rc(300, 178, 40, 82, R[0], 16)) + g("no", at(44, 90, tune8(R[0]), 1.2) + at(352, 80, tune8(B[1]), 1.2) + at(364, 320, tune8(G[1]), 1.2) + at(40, 324, tune8("#D98055"), 1.2)),
    play: (s) => (A(s, ".hp", [T(0, -90, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 700, 60), A(s, ".gl", [RO(0), RO(-4), RO(4), RO(-4), RO(4), N], 1200, 700), A(s, ".no", [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1.1)", opacity: 1 }, { transform: "scale(.98)", opacity: 1 }, { transform: "scale(1.04)", opacity: 1 }, N].map(O("50% 55%")), 1100, 700), 1900),
  },
  diverse: {
    svg: () => [[70, 130, 0, 0, "short", R[0]], [200, 130, 2, 1, "bun", G[1]], [330, 130, 1, 0, "beard", B[1]], [70, 310, 1, 1, "long", B[2]], [200, 310, 0, 3, "short", W[1]], [330, 310, 2, 1, "short", R[0]]].map((q, i) => g("h" + i, at(q[0] as number, q[1] as number, bust({ top: q[5] as string, skin: q[2] as 0, hair: q[3] as number, cut: q[4] as "short" }), 1.06))).join(""),
    play: (s) => ([0, 1, 2, 3, 4, 5].forEach((i) => A(s, ".h" + i, POP, 460, 60 + i * 210)), 1700),
  },
  widespread: {
    svg: () => [0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((c) => at(50 + c * 60, 72 + r * 72, head(M[1], 0, 0), 0.94)).join("")).join("") + [0, 1, 2, 3].map((k) => g("w" + k, [0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4, 5].map((c) => (Math.max(Math.abs(r - 2), Math.abs(c - 2)) === k ? at(50 + c * 60, 72 + r * 72, head(R[0], 0, 0), 0.94) : "")).join("")).join(""))).join(""),
    play: (s) => (A(s, ".w0", [{ opacity: 0 }, { opacity: 1 }], 260, 60), [1, 2, 3].forEach((k) => A(s, ".w" + k, [{ opacity: 0 }, { opacity: 1 }], 380, 60 + k * 420)), 1800),
  },
  subtle: {
    svg: () => rc(40, 40, 160, 260, B[1]) + rc(200, 40, 160, 260, "#476D9F") + g("le", at(200, 170, lens(66), 1)) + g("mk", tx(200, 372, "≈", TN, 84)),
    play: (s) => (A(s, ".le", [T(-96, -50), T(96, -50), T(-60, 0), N], 1500, 60), A(s, ".mk", POP, 420, 1300), 1800),
  },
};
