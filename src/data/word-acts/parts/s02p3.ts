/* Stage 2, part 3: people around us */
import { A, at, B, bend, C, ci, clip, DRAW, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, NO, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, type Pic } from "../kit";
import { apple, ball, book, bust, clock, cloud, dog, drop, flower, heart, house, star, thumb } from "../props";

const kid = (o: Parameters<typeof man>[0], s = 0.62) => `<g transform="scale(${s})">${man({ child: true, bare: true, legs: B[2], legs2: B[3], ...o })}</g>`;
/** A small family tree: father, mother, their son and daughter; only `on` is in colour. */
const kin = (who: "p" | "s" | "d", on = (x: string) => who.includes(x) || (who === "p" && "fm".includes(x))) =>
  ln("M118 128H282M200 128V218M110 248V218H290V248", C[2], 8, 'pathLength="1" class="_dr"') +
  g(on("f") ? "on" : "of", at(94, 118, bust({ cut: "beard", top: B[1], grey: !on("f") }), on("f") ? 1.12 : 0.92)) +
  g(on("m") ? "on" : "of", at(306, 118, bust({ cut: "long", top: R[0], hair: 1, grey: !on("m") }), on("m") ? 1.12 : 0.92)) +
  g(on("s") ? "on" : "of", at(110, 318, bust({ cut: "short", top: G[1], grey: !on("s") }), on("s") ? 1.06 : 0.82)) +
  g(on("d") ? "on" : "of", at(290, 318, bust({ cut: "bun", top: P[1], grey: !on("d") }), on("d") ? 1.06 : 0.82));
const kinPlay = (s: Element) => (A(s, ".of", SHOW, 300, 60, 160), A(s, ".dr", DRAW, 800, 350, 0, IO), A(s, ".on", POP, 480, 1050, 120), A(s, ".on", [N, SC(1.06), N], 420, 1600), 2100);
/** Two children of the same house: «me» in grey, and the other one. */
const sibling = (other: string) =>
  ln("M112 142V104H288V142M200 104V74", C[2], 8, 'pathLength="1" class="_dr"') + g("ho", at(200, 84, `<g transform="scale(.36)">${house()}</g>`)) + g("of", at(112, 372, kid({ k: "a", f: true, top: M[1], legs: M[2], hair: 2, skin: 0 }, 0.68))) + g("on", other);
const siblingPlay = (s: Element) => (A(s, ".ho", RISE, 400, 60), A(s, ".of", SHOW, 320, 350), A(s, ".dr", DRAW, 700, 450, 0, IO), A(s, ".on", DROP(50), 480, 1050), A(s, ".on", [N, T(0, -14), N], 420, 1650), 2150);
const suit = (y: number, s: number) => `<g transform="translate(0 ${y}) scale(${s})">` + p("M-12 0L0 34L12 0z", "#FFFAF2") + p("M-4 4H4L6 26L0 34L-6 26z", R[0]) + "</g>";
const couple = (him: boolean) =>
  g(him ? "of" : "on", at(272, 372, man({ f: true, k: "b", dress: him ? M[0] : C[0], top: him ? M[0] : C[0], cut: "long", hair: him ? 2 : 0, a: [-10, 8], c: [-14, 10] }), 1.04) + (him ? "" : at(272, 80, p("M-20 -8C-10 -30 10 -30 20 -8L16 -4C8 -16 -8 -16 -16 -4z", "#FFFAF2")))) +
  g(him ? "on" : "of", at(140, 372, man({ f: true, k: "a", top: him ? B[3] : M[1], legs: him ? "#253C5C" : M[2], cut: "short", hair: him ? 0 : 2, a: [-14, 10], c: [-10, 8] }), 1.12) + (him ? at(140, 94, suit(0, 1.1)) : "")) +
  g("rg", at(206, 60, `<circle cx="0" cy="8" r="21" fill="none" stroke="${W[0]}" stroke-width="8"/>` + p("M-10 -14L0 -28L10 -14L0 -6z", S[0])));
const couplePlay = (s: Element) => (A(s, ".of", SHOW, 380, 60), A(s, ".on", FROM(0, 40), 480, 450), A(s, ".rg", DROP(50), 480, 950), A(s, ".on", [N, SC(1.04), N], 420, 1500), 2000);

export const PICS: Record<string, Pic> = {
  brother: { svg: () => sibling(at(288, 372, kid({ k: "b", f: true, top: G[1], cut: "short", a: [-12, 8], c: [-12, 8] }, 0.8))), play: siblingPlay },
  sister: { svg: () => sibling(at(288, 372, kid({ k: "b", f: true, top: R[0], dress: R[0], cut: "long", a: [-12, 8], c: [-12, 8] }, 0.8))), play: siblingPlay },
  son: { svg: () => kin("s"), play: kinPlay },
  daughter: { svg: () => kin("d"), play: kinPlay },
  parent: { svg: () => kin("p"), play: kinPlay },
  boy: {
    svg: () => at(134, 372, kid({ f: true, top: R[0], cut: "cap", hair: undefined, a: [-54, 12], c: [-10, 8] }, 1)) + g("dg", at(290, 372, dog(), 1.16, -1.16)),
    play: (s) => (A(s, ".m", FROM(0, 40), 420, 60), A(s, ".dg", [T(130, 0, { opacity: 0 }), T(60, -16, { opacity: 1 }), T(30, 0), T(12, -10), N], 1100, 450), A(s, ".dg", [N, T(0, -22), N, T(0, -22), N], 800, 1550), 2400),
  },
  girl: {
    svg: () => at(196, 372, man({ child: true, f: true, bare: true, dress: P[0], top: P[0], cut: "long", hair: 0, a: [-96, -58], c: [-12, 8] }), 1.02) + g("fl", at(292, 176, flower(86, R[0]))),
    play: (s) => (A(s, ".m", FROM(0, 40), 420, 60), bend(s, ".ma", [12, 96], 520, 450), bend(s, ".mb", [0, 58], 520, 450), A(s, ".fl", POP, 420, 900), A(s, ".mh", [N, RO(7), RO(-7), N], 1000, 1200), 2250),
  },
  baby: {
    svg: () => g("bb", p("M66 286C66 214 144 184 222 196C308 206 362 250 356 306C350 356 290 372 222 372C130 372 66 348 66 286z", B[0]) + p("M150 200C230 190 340 214 356 300C350 356 290 372 222 372C190 330 160 260 150 200z", B[1]) + p("M172 196L302 366M232 196L350 330", "none", `stroke="${S[0]}" stroke-width="7"`) + ci(126, 226, 66, SKIN[0][0]) + p("M78 184C88 150 150 146 170 180C150 172 138 176 126 166C122 178 100 176 78 184z", HAIR[0]) + ln("M96 226C100 232 108 232 112 226M140 226C144 232 152 232 156 226", W[3], 5) + ci(126, 252, 16, R[0]) + ci(126, 252, 8, C[0]) + ci(88, 246, 9, P[0], 'opacity=".55"') + ci(164, 246, 9, P[0], 'opacity=".55"')) + [[214, 150, 28], [252, 106, 38], [302, 58, 50]].map((q) => g("zz", tx(q[0]!, q[1]!, "z", TN, q[2]!))).join(""),
    play: (s) => (A(s, ".bb", FROM(0, 40), 460, 60), A(s, ".bb", [N, RO(-3), RO(3), RO(-3), N], 1800, 550), A(s, ".zz", [T(-12, 22, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 700, 380), 2450),
  },
  kid: {
    svg: () => at(184, 372, kid({ f: true, top: B[0], cut: "curly", skin: 1, hair: 1, a: [-14, 92], c: [-54, -76] }, 1.06)) + g("bk", at(196, 230, book(R[0], R[1], 66, 82), 1)) + [[328, 146, 30], [290, 100, 15], [356, 206, 13]].map((q) => g("st", at(q[0]!, q[1]!, star(q[2]!, TN)))).join(""),
    play: (s) => (A(s, ".m", [N, T(0, -30, { offset: 0.25 }), NO(0.5), T(0, -30, { offset: 0.75 }), N], 1400, 200), A(s, ".bk", [N, T(0, -30, { offset: 0.25 }), NO(0.5), T(0, -30, { offset: 0.75 }), N], 1400, 200), bend(s, ".mc", [10, 54], 500, 300), bend(s, ".md", [0, 76], 500, 300), A(s, ".st", POP, 380, 1400, 130), 2150),
  },
  adult: {
    svg: () => g("of", at(116, 372, kid({ k: "a", f: true, top: M[1], legs: M[2], hair: 2 }, 0.62))) + g("on", at(228, 372, man({ f: true, k: "b", top: G[1], legs: "#56607A", cut: "short" }), 1.16)) + g("rl", rc(312, 32, 9, 340, W[2], 3) + Array.from({ length: 9 }, (_, i) => rc(312, 38 + i * 40, i % 2 ? 16 : 26, 6, W[2], 3)).join("")) + g("ln", ln("M262 38H338", TN, 8) + tx(364, 48, "18+", TN, 25)),
    play: (s) => (A(s, ".rl", RISE, 460, 60), A(s, ".of", SHOW, 320, 400), A(s, ".on", RISE, 620, 750), A(s, ".ln", FROM(40, 0), 420, 1450), 2000),
  },
  husband: { svg: () => couple(true), play: couplePlay },
  wife: { svg: () => couple(false), play: couplePlay },
  boss: {
    svg: () => g("ch", p("M142 262V108C142 78 258 78 258 108V262z", M[3]) + p("M216 90C240 92 258 98 258 108V262H226C236 200 236 130 216 90z", "#39404E")) + clip("M0 0H400V290H0z", at(200, 424, man({ f: true, top: B[3], cut: "short", hair: 2, a: [-34, 100], c: [-34, 100] }), 1.1)) + at(200, 154, suit(0, 1.2)) + g("ds", rc(30, 266, 340, 20, W[1], 5) + rc(48, 286, 304, 86, W[2]) + rc(66, 300, 268, 58, W[3], 4) + rc(146, 314, 108, 32, W[0], 4) + tx(200, 339, "BOSS", K, 25)) + g("it", rc(60, 250, 72, 16, C[0], 2) + rc(66, 236, 60, 14, C[1], 2) + rc(292, 236, 40, 30, M[1], 4) + ln("M302 236L298 212M316 236V206M326 236L332 214", R[0], 5)),
    play: (s) => (A(s, ".ch", FROM(0, 40), 420, 60), A(s, ".ds", RISE, 440, 150), A(s, ".it", DROP(50), 420, 600), A(s, ".mh", [N, RO(6), RO(6), RO(-6), RO(-6), N], 1300, 900), 2250),
  },
  teacher: {
    svg: () => g("bd", rc(130, 40, 262, 196, W[2], 8) + rc(142, 52, 238, 172, G[2], 4) + rc(210, 236, 14, 10, W[3]) + tx(260, 130, "A B C", C[0], 62) + ln("M176 172H346M176 196H290", C[0], 6)) + at(84, 372, man({ k: "w", cut: "bun", hair: 1, top: R[0], dress: B[3], a: [104, 10], c: [30, 80], hold: ln("M0 0V62", W[0], 6), hold2: at(4, 10, rc(-24, -14, 48, 32, B[0], 3)) }), 1.06),
    play: (s) => (A(s, ".bd", FROM(0, -30), 420, 60), bend(s, ".wa", [10, 104, 92, 108, 92, 104], 1900, 350), A(s, ".wh", [RO(0), RO(-6), RO(-6), RO(5), N], 1600, 500), 2300),
  },
  student: {
    svg: () => at(182, 372, man({ k: "m", top: G[1], top2: G[2], cut: "short", hair: 1, legs: B[2], legs2: B[3], a: [26, 92], c: [12, 14], l: [14, 4], n: [-12, 10], back: rc(-66, -98, 48, 74, R[0], 14) + rc(-62, -62, 34, 34, R[1], 8), chest: g("bk", at(30, -38, rc(-14, -46, 22, 72, R[0], 3) + rc(4, -42, 20, 68, B[1], 3) + rc(-10, -34, 14, 5, C[0]) + rc(8, -30, 12, 5, C[0]))) }), 1.14) + g("cp", at(310, 116, p("M0 -34L70 -4L0 26L-70 -4z", M[3]) + p("M-38 12V38C-20 54 20 54 38 38V12L0 28z", "#39404E") + ln("M0 -4L54 10V44", W[0], 4) + rc(48, 42, 12, 20, W[0], 3))),
    play: (s) => (walk(s, "m", -120, 1300, 100, 5), A(s, ".m", SHOW, 200, 100), A(s, ".cp", DROP(80), 520, 1300), A(s, ".cp", [N, RO(-6), RO(6), N], 460, 1850), 2350),
  },
  doctor: {
    svg: () => at(196, 372, man({ f: true, top: "#FFFDF8", legs: B[2], cut: "short", hair: 0, a: [-20, 104], c: [-10, 8] }), 1.18) + at(196, 372, p("M-25 -148H25C28 -120 30 -96 32 -70H-32C-30 -96 -28 -120 -25 -148z", "#FFFDF8") + p("M-10 -248L0 -214L10 -248z", B[0]) + ln("M0 -214V-72", C[2], 2.5) + rc(10, -196, 14, 4, R[0], 2), 1.18) + g("sc", at(196, 372, ln("M-14 -246C-20 -214 -8 -196 0 -190C8 -196 20 -214 14 -246M0 -190V-172", M[3], 4.5) + ci(0, -166, 7.5, M[0]) + ci(0, -166, 3.5, M[2]), 1.18)) + g("cb", at(244, 190, rc(-6, -32, 54, 72, W[1], 4) + rc(0, -24, 42, 58, C[0], 2) + rc(10, -38, 22, 11, M[1], 3) + ln("M6 -8H36M6 4H36M6 16H26", C[2], 4))) + g("cr", at(332, 78, rc(-34, -34, 68, 68, R[0], 14) + rc(-7, -22, 14, 44, "#FFFAF2", 2) + rc(-22, -7, 44, 14, "#FFFAF2", 2))),
    play: (s) => (A(s, ".cr", POP, 420, 900), A(s, ".sc", DROP(40), 420, 350), A(s, ".cb", FROM(50, 0), 420, 600), A(s, ".mh", [N, RO(6), RO(6), N], 900, 1200), 2150),
  },
  police: {
    svg: () => g("lt", rc(166, 184, 26, 20, R[0], 6) + rc(196, 184, 26, 20, B[0], 6)) + g("l1", at(172, 176, [-50, -20, 10].map((a) => `<path d="M0 -18V-44" stroke="${R[0]}" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/>`).join(""))) + g("l2", at(216, 176, [-10, 20, 50].map((a) => `<path d="M0 -18V-44" stroke="${B[0]}" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/>`).join(""))) + g("cr", at(200, 372, p("M-172 -40C-176 -92 -164 -106 -122 -110C-98 -152 -74 -168 -26 -168H30C68 -168 88 -148 114 -112C158 -106 174 -92 174 -58V-40C174 -30 168 -26 158 -26H-156C-168 -26 -172 -30 -172 -40z", B[3]) + p("M-104 -26V-108L112 -112L118 -26z", "#FFFDF8") + p("M-104 -112C-82 -142 -64 -154 -28 -154H-8V-112z", S[0]) + p("M8 -154H28C58 -154 76 -138 98 -112H8z", S[0]) + tx(8, -62, "POLICE", B[3], 42) + [-100, 104].map((x) => ci(x, -34, 35, "#39404E") + ci(x, -34, 19, M[0]) + ci(x, -34, 6, M[2])).join("") + rc(158, -84, 16, 18, C[0], 4))),
    play: (s) => (["cr", "lt"].forEach((q) => A(s, "." + q, [T(-330, 0), T(8, 0, { offset: 0.8 }), N], 1100, 80, 0, "cubic-bezier(.2,.6,.3,1)")), A(s, ".l1", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 1300, 1050), A(s, ".l2", [{ opacity: 0 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 1 }], 1300, 1050), 2450),
  },
  team: {
    svg: () => [[70, "short", 0], [156, "curly", 1], [244, "bun", 0], [330, "short", 2]].map((q, i) => g("pp", at(q[0] as number, 372, man({ k: "abde"[i], f: true, bare: true, top: R[0], legs: C[0], cut: q[1] as "short", skin: q[2] as 0, hair: i % 2, a: [-142, -8], c: [-142, -8] }), 0.86) + tx(q[0] as number, 214, String(i + 7), "#FFFAF2", 34))).join("") + g("bl", at(200, 340, ball(32))),
    play: (s) => (A(s, ".pp", FROM(0, 50), 420, 60, 130), A(s, ".pp", [N, T(0, -20), N, T(0, -20), N], 1100, 950), A(s, ".bl", DROP(200), 620, 700), 2200),
  },
  group: {
    svg: () => [[104, "long", 1, R[0]], [296, "short", 0, G[1]]].map((q, i) => g("pp", at(q[0] as number, 210, bust({ cut: q[1] as "long", hair: q[2] as 0, top: q[3] as string, skin: i as 0 }), 1.12))).join("") + g("tb", el(200, 286, 168, 52, W[1]) + p("M32 286C32 330 368 330 368 286V300C368 346 32 346 32 300z", W[2])) + g("pr", rc(150, 262, 46, 30, C[0], 2) + rc(206, 270, 50, 30, C[0], 2) + ln("M158 272H188M158 281H180M214 281H246M214 290H236", C[2], 4)) + [[110, "bun", 0, B[1]], [290, "short", 1, P[1]]].map((q) => g("pp", at(q[0] as number, 372, p("M-64 0C-64 -58 -24 -54 -14 -60H14C24 -54 64 -58 64 0z", q[3] as string) + rc(-11, -74, 22, 22, SKIN[0][1]) + el(0, -98, 29, 34, HAIR[q[2] as number]!) + (q[1] === "bun" ? ci(0, -128, 13, HAIR[0]) : "")))).join("") + g("rg", `<ellipse cx="200" cy="232" rx="196" ry="150" fill="none" stroke="${TN}" stroke-width="7" pathLength="1" class="_dr"/>`),
    play: (s) => (A(s, ".tb", POP, 420, 60), A(s, ".pp", POP, 380, 350, 200), A(s, ".pr", SHOW, 300, 1100), A(s, ".dr", DRAW, 800, 1250, 0, IO), 2200),
  },
  neighbor: {
    svg: () => g("h1", at(96, 372, house(R[0], R[1], B[1]), 0.86)) + g("h2", at(306, 372, house(B[1], B[2], R[1]), 0.86)) + [180, 200, 220].map((x) => p(`M${x - 8} 372V300L${x} 290L${x + 8} 300V372z`, C[0])).join("") + rc(168, 318, 66, 9, C[1], 2) + rc(168, 346, 66, 9, C[1], 2) + g("p1", at(150, 372, man({ f: true, k: "a", top: G[1], a: [-128, -20], c: [-10, 8] }), 0.46)) + g("p2", at(252, 372, man({ f: true, k: "b", top: P[1], cut: "long", hair: 1, a: [-10, 8], c: [-128, -20] }), 0.46)),
    play: (s) => (A(s, ".h1", RISE, 460, 60), A(s, ".h2", RISE, 460, 260), A(s, ".p1", FROM(-30, 0), 420, 750), A(s, ".p2", FROM(30, 0), 420, 850), bend(s, ".aa", [10, 128, 106, 128, 106, 128], 1200, 1150), bend(s, ".bc", [-10, -128, -106, -128, -106, -128], 1200, 1250), 2500),
  },
  love: {
    svg: () => g("ht", at(200, 208, heart(150, R[0]) + p("M58 -112C122 -122 186 -70 142 26C110 84 46 126 0 150C82 60 104 -20 58 -112z", R[1]) + ln("M-104 -34C-108 -76 -84 -98 -58 -98", "#ffffff66", 15))) + g("h2", at(346, 88, heart(24, TN))) + g("h2", at(54, 70, heart(18, TN))) + g("h2", at(362, 310, heart(16, TN))),
    play: (s) => (A(s, ".ht", POP, 520, 100), A(s, ".ht", [N, SC(1.09), N, SC(1.09), N, SC(1.09), N], 1600, 680), A(s, ".h2", [T(0, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 500, 1000, 200), 2400),
  },
  like: {
    svg: () => g("ap", at(150, 372, apple(100), 1)) + g("th", at(318, 226, thumb(B[1]), 0.86, 0.86)),
    play: (s) => (A(s, ".ap", DROP(120), 520, 60), A(s, ".th", [{ transform: "translate(70px,90px) rotate(-30deg)", opacity: 0 }, { transform: "translate(0,-10px) rotate(6deg)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 560, 700, 0, "ease-out"), A(s, ".th", [N, RO(-6), N, RO(-6), N], 800, 1350), 2200),
  },
  hate: {
    svg: () => g("cl", at(226, 82, cloud(210, M[1]))) + [[156, 150], [196, 168], [236, 150], [276, 168], [316, 150]].map((q) => g("dp", at(q[0]!, q[1]!, drop(9)))).join("") + g("th", at(228, 270, thumb(R[0]), 1.2, 1.2).replace(/scale\([^)]*\)/, "scale(1.2 -1.2)")),
    play: (s) => (A(s, ".cl", FROM(0, -40), 460, 60), A(s, ".dp", [T(0, -30, { opacity: 0 }), T(0, 0, { opacity: 1 }), T(0, 30, { opacity: 0 }), T(0, -30, { opacity: 0 }), { transform: "none", opacity: 1 }], 1700, 350, 110), A(s, ".th", [{ transform: "translate(-60px,-60px) rotate(30deg)", opacity: 0 }, { transform: "translate(0,10px) rotate(-6deg)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], 560, 600, 0, "ease-out"), A(s, ".th", [N, RO(5), N, RO(5), N], 800, 1300), 2300),
  },
  meet: {
    svg: () => at(104, 372, man({ k: "a", top: B[1], a: [50, 34], c: [-6, 14], l: [10, 4], n: [-10, 8] }), 1.06) + at(296, 372, man({ k: "b", cut: "long", hair: 1, top: R[0], a: [50, 34], c: [-6, 14], l: [10, 4], n: [-10, 8] }), 1.04, -1.04),
    play: (s) => (walk(s, "a", -90, 1000, 100, 4), walk(s, "b", -90, 1000, 100, 4), A(s, ".a", SHOW, 160, 100), A(s, ".b", SHOW, 160, 100), A(s, ".ab", [RO(-34), RO(-46), RO(-26), RO(-46), RO(-34)], 1000, 1150), A(s, ".bb", [RO(-34), RO(-46), RO(-26), RO(-46), RO(-34)], 1000, 1150), 2250),
  },
  wait: {
    svg: () => rc(262, 34, 12, 338, M[1], 4) + g("sg", rc(220, 30, 96, 82, B[1], 10) + tx(268, 66, "BUS", "#FFFAF2", 27) + rc(236, 78, 64, 18, C[0], 4)) + rc(24, 296, 108, 12, W[1], 4) + rc(34, 308, 10, 64, W[3]) + rc(112, 308, 10, 64, W[3]) + at(176, 372, man({ top: G[1], top2: G[2], a: [20, 122], c: [4, 12], l: [6, 2], n: [-6, 8], head: 14 }), 1.02) + g("ck", at(352, 190, clock(42, 8, 10))),
    play: (s) => (A(s, ".mh", [RO(-14), RO(-14), RO(6), RO(6), N], 2200, 100), A(s, ".mm", [RO(0), RO(0)], 10), bend(s, ".ma", [6, 6, 20], 700, 500), bend(s, ".mb", [14, 14, 122], 700, 500), A(s, ".ck .mh", [RO(-360), RO(60)], 2000, 150, 0, "linear"), 2400),
  },
};
