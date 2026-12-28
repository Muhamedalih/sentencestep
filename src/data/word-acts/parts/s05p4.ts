/* Stage 5, part 4: the house and what is in it */
import { A, at, B, bend, C, ci, clip, DROP, el, FROM, G, g, IO, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { apple, arrow, ball, bed, bread, bricks, bush, bust, chickenLeg, clock, desk, deskLamp, dog, duck, flake, floorLamp, fork, frame, fridge, gate, glass, glint, house, knife, lift, milk, mirror, monitor, moon, mountain, note, oven, page, plant, plate, shoe, sofa, steps, sun, table, tap, tomatoes, towel, tower, tree, win, words } from "../props";

const tiles = (n: number, y: number, w: number, h: number, a: string, b: string) => Array.from({ length: n }, (_, i) => rc(24 + i * w, y, w, h, i % 2 ? a : b)).join("");

export const PICS: Record<string, Pic> = {
  wall: {
    svg: () => at(28, 356, bricks(8, 10, 43, 31, R[0], R[1])) + g("ck", at(200, 178, clock(66, 10, 10, C[0]))),
    play: (s) => (A(s, ".bk", [T(0, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 220, 60, 15), A(s, ".ck", POP, 460, 1450), 1950),
  },
  floor: {
    svg: () => g("fl", [0, 1, 2, 3, 4].map((r) => { const y = 236 + r * 28, a = 104 - r * 22; return p(`M${a} ${y}H${400 - a}L${422 - a} ${y + 28}H${a - 22}z`, r % 2 ? W[1] : W[0]) + ln(`M${200 - (r % 2 ? 60 : 20)} ${y}l-6 28M${200 + (r % 2 ? 50 : 90)} ${y}l8 28`, W[2], 3); }).join("")) + g("s1", at(150, 316, shoe(B[1], B[2]), 0.62)) + g("s2", at(252, 332, shoe(B[1], B[2]), 0.62, -0.62)) + g("ar", arrow(200, 120, 200, 206, TN, 15)),
    play: (s) => (A(s, ".fl", WIPE("t"), 620, 60), A(s, ".s1", DROP(120), 440, 650), A(s, ".s2", DROP(120), 440, 850), A(s, ".ar", FROM(0, -40), 440, 1300), 1850),
  },
  stairs: {
    svg: () => at(74, 372, steps(6, 46, 42, W[1], W[2])) + ln("M84 246L350 6", W[3], 11) + [[108, 330], [200, 246], [292, 162]].map((q) => ln(`M${q[0]} ${q[1]}V${q[1]! - 106}`, W[3], 7)).join("") + g("m", at(236, 204, man({ k: "a", top: R[0], a: [20, 30], c: [-20, 20], l: [26, -50], n: [-6, 8] }), 0.52)),
    play: (s) => (A(s, ".m", [T(-140, 126), T(-94, 84), T(-92, 84), T(-46, 42), T(-44, 42), N], 1500, 150, 0, "linear"), A(s, ".al", [RO(20), RO(-20), RO(20), RO(-20), RO(20), RO(-20), N], 1500, 150), A(s, ".an", [RO(-20), RO(20), RO(-20), RO(20), RO(-20), RO(20), N], 1500, 150), 1800),
  },
  roof: {
    svg: () => rc(82, 226, 236, 146, C[1]) + rc(236, 226, 82, 146, C[2]) + win(112, 262, 54, 58) + win(232, 262, 54, 58) + g("rf", p("M40 232L200 96L360 232z", R[0]) + p("M200 96L360 232H262z", R[1]) + [0, 1, 2, 3].map((r) => ln(`M${74 + 0 * r + (3 - r) * 34} ${222 - (3 - r) * 27}H${326 - (3 - r) * 34}`, R[2], 4)).join("") + rc(272, 104, 30, 66, R[2]) + rc(266, 98, 42, 12, W[2], 3)) + [[70, 60], [118, 34], [166, 54], [226, 30], [282, 50], [336, 40], [48, 126], [340, 120], [96, 104]].map((q) => g("dp", ln(`M${q[0]} ${q[1]}l-9 34`, B[0], 8))).join("") + g("sp", ln("M112 156L100 140M150 122L144 104M256 126L268 108M318 180L334 168", S[1], 6)),
    play: (s) => (A(s, ".rf", DROP(110), 560, 60), A(s, ".dp", [T(12, -60, { opacity: 0 }), T(-14, 40, { opacity: 1 }), T(-20, 60, { opacity: 0 }), T(12, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 1300, 600, 60, "linear"), A(s, ".sp", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 1000, 950), 2350),
  },
  garden: {
    svg: () => g("fc", [30, 80, 130, 180, 230, 280, 330].map((x) => p(`M${x} 330V214l20 -20l20 20V330z`, C[0])).join("") + rc(20, 240, 360, 13, C[1]) + rc(20, 296, 360, 13, C[1])) + rc(20, 330, 360, 42, "#6B4A35", 8) + g("pl", at(92, 340, tomatoes(), 1.06)) + g("pl", at(206, 340, tomatoes(), 1.2)) + g("pl", at(318, 340, tomatoes(), 1.06)) + g("su", at(332, 70, sun(30))),
    play: (s) => (A(s, ".fc", SHOW, 300, 60), A(s, ".su", POP, 420, 200), A(s, ".pl", [SC(0.4, 0), SC(1, 1.05), N], 780, 400, 260), 1850),
  },
  sofa: {
    svg: () => g("sf", at(200, 372, sofa(G[1], G[2]), 1.72)) + g("cu", at(110, 300, `<g transform="rotate(-10)">${rc(-34, -34, 68, 68, C[0], 12)}</g>`) + at(292, 300, `<g transform="rotate(8)">${rc(-34, -34, 68, 68, R[0], 12)}</g>`)),
    play: (s) => (A(s, ".sf", [SC(0.7, 0.7, { opacity: 0 }), SC(1.04, 0.96, { opacity: 1 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 620, 60), A(s, ".cu", DROP(120), 480, 650), A(s, ".sf", [N, SC(1.015, 0.97), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 320, 1050), 1600),
  },
  lamp: {
    svg: () => g("lp", at(200, 372, floorLamp(R[0]), 1.36)) + ln("M236 126V176", M[1], 4) + g("sw", ci(236, 182, 8, W[0])),
    play: (s) => (A(s, ".lp", SHOW, 320, 60), A(s, ".lt", [{ opacity: 0 }, { opacity: 0, offset: 0.62 }, { opacity: 1, offset: 0.68 }, { opacity: 0.4, offset: 0.76 }, { opacity: 1 }], 1400, 0, 0, "linear"), A(s, ".sw", [N, T(0, 16), N], 420, 620), 1600),
  },
  desk: {
    svg: () => at(200, 372, desk(), 1.46) + g("mo", at(176, 226, monitor(words(3, 120, B[1])), 0.72)) + g("lp", at(330, 226, deskLamp(R[0]), 0.96, -0.96)) + g("bk", rc(50, 212, 66, 14, G[1], 2) + rc(54, 198, 58, 14, R[0], 2)),
    play: (s) => (A(s, ".mo", DROP(90), 480, 200), A(s, ".lp", DROP(90), 440, 550), A(s, ".bk", DROP(90), 420, 850), 1450),
  },
  mirror: {
    svg: () => g("mr", at(236, 150, mirror(at(0, 40, bust({ cut: "long", hair: 0, top: R[0] }), 1.3), 92, 122)) + rc(228, 282, 16, 78, W[2]) + rc(186, 358, 100, 14, W[2], 5)) + g("w", at(94, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [40, 118], c: [6, 12] }), 0.98)),
    play: (s) => (A(s, ".mr", SHOW, 380, 60), A(s, ".w", FROM(-50, 0), 520, 250), bend(s, ".aa", [10, 10, 40], 520, 800), bend(s, ".ab", [10, 10, 158, 146, 158], 900, 800), A(s, ".mr", [N, N], 10, 0), 1900),
  },
  shelf: {
    svg: () => [150, 296].map((y) => rc(26, y, 348, 17, W[1], 4) + p(`M64 ${y + 17}h16v34zM336 ${y + 17}h-16v34z`, W[2])).join("") + [[46, 34, 96, R[0]], [84, 28, 80, B[1]], [116, 38, 104, G[1]], [158, 26, 74, C[1]]].map((q) => g("b", rc(q[0] as number, 150 - (q[2] as number), q[1] as number, q[2] as number, q[3] as string, 3) + rc((q[0] as number) + 5, 164 - (q[2] as number), (q[1] as number) - 10, 7, C[0], 2))).join("") + g("pl", at(300, 150, plant(), 0.56)) + [[220, 34, 98, B[0]], [258, 28, 80, P[0]], [290, 36, 92, W[2]]].map((q) => g("b", rc(q[0] as number, 296 - (q[2] as number), q[1] as number, q[2] as number, q[3] as string, 3) + rc((q[0] as number) + 5, 310 - (q[2] as number), (q[1] as number) - 10, 7, C[0], 2))).join("") + g("ck", at(110, 246, clock(48, 4, 30, M[1]))),
    play: (s) => (A(s, ".b", FROM(0, -50), 340, 200, 130), A(s, ".pl", FROM(0, -40), 380, 900), A(s, ".ck", POP, 420, 1200), 1700),
  },
  fridge: {
    svg: () => at(220, 372, fridge(at(-28, -106, milk(), 0.46) + rc(-56, -106, 112, 5, S[1]) + rc(-56, -58, 112, 5, S[1]) + at(26, -106, glass(48)) + at(-26, -58, apple(15), 1) + ci(14, -72, 13, "#D98055") + at(-20, -14, rc(-26, -24, 52, 24, G[0], 5)) + rc(16, -40, 28, 28, R[0], 4)), 1.26).replace('class="dw"', 'class="dw"') + g("cd", at(62, 84, flake(30)) + at(112, 130, flake(19))),
    play: (s) => (A(s, ".dw", [N, SC(-0.5, 1)], 900, 300, 0, IO), A(s, ".cd", [T(60, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 1150, 0), 1900),
  },
  oven: {
    svg: () => at(200, 372, oven(at(0, 0, bread(), 0.9)), 1.56) + [120, 160, 240, 280].map((x) => g("st", ln(`M${x} 34C${x - 9} 24 ${x + 9} 14 ${x} 2`, C[2], 6))).join(""),
    play: (s) => (A(s, ".ht", [{ opacity: 0.1 }, { opacity: 1 }, { opacity: 0.75 }, { opacity: 1 }], 1300, 300), A(s, ".st", [T(0, 16, { opacity: 0 }), T(0, -4, { opacity: 1 }), T(0, 12, { opacity: 0 }), { transform: "none", opacity: 1 }], 1300, 900, 90), 2450),
  },
  sink: {
    svg: () => rc(24, 214, 352, 18, M[0], 5) + g("tp", at(150, 214, tap(96), 1.3)) + g("pl", [0, 1, 2].map((i) => at(214 + i * 18, 214, el(0, 0, 0.1, 0.1, C[0])))[0]! + [[236, 200, -14], [262, 196, 0], [288, 202, 14]].map((q) => `<g transform="rotate(${q[2]} ${q[0]} ${q[1]})">${rc(q[0]! - 7, q[1]! - 62, 14, 90, "var(--pw,#FFFAF2)", 7) + rc(q[0]! - 7, q[1]! - 62, 6, 90, C[2], 6)}</g>`).join("")) + p("M46 230H354V300C354 326 336 340 312 340H88C64 340 46 326 46 300z", S[1]) + p("M300 230H354V300C354 326 336 340 312 340H278C294 330 300 316 300 300z", S[2]) + rc(184, 340, 32, 32, M[2]) + [[120, 224, 15], [150, 218, 18], [184, 224, 14], [330, 224, 13]].map((q) => g("sp", ci(q[0]!, q[1]!, q[2]!, "var(--pw,#FFFAF2)"))).join(""),
    play: (s) => (A(s, ".wt", [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }], 380, 300, 0, "ease-in"), A(s, ".pl", DROP(80), 440, 600), A(s, ".sp", POP, 360, 950, 120), 1800),
  },
  plate: {
    svg: () => g("pl", at(200, 206, plate(132))) + g("fd", at(182, 190, chickenLeg(), 0.92) + at(246, 238, [0, 1, 2, 3].map((i) => ci(-18 + (i % 2) * 24, -16 + Math.floor(i / 2) * 22, 14, G[i % 2]!)).join("")) + el(158, 252, 28, 18, W[0])) + g("fk", at(36, 206, fork(230))) + g("kn", at(364, 206, knife(230))),
    play: (s) => (A(s, ".pl", POP, 440, 60), A(s, ".fk", FROM(-40, 0), 400, 400), A(s, ".kn", FROM(40, 0), 400, 400), A(s, ".fd", DROP(90), 460, 850), 1500),
  },
  glass: {
    svg: () => at(200, 200, p("M-150 -8L-96 -62H96L150 -8z", S[0], 'opacity=".75"') + rc(-150, -8, 300, 14, S[1], 4) + p("M-60 -52L-90 -18H-40L-10 -52zM20 -52L-6 -18H14L40 -52z", "#ffffff66") + ln("M-120 6L-132 172M120 6L132 172M-84 -8L-88 120M84 -8L88 120", M[1], 9)) + g("vs", at(200, 176, p("M-30 -110C-30 -70 -42 -50 -42 -26C-42 -6 -28 0 0 0S42 -6 42 -26C42 -50 30 -70 30 -110z", S[0], 'opacity=".62"') + p("M-40 -34H40C44 -8 28 0 0 0S-44 -8 -40 -34z", B[0], 'opacity=".7"') + ln("M0 -10C2 -70 -4 -110 -10 -140M4 -12C8 -70 16 -100 22 -128", G[1], 6) + ci(-11, -146, 17, R[0]) + ci(24, -134, 15, P[0]) + ln("M-22 -96V-60", "#ffffffaa", 5))) + g("gl", at(300, 126, glint(22, "#FFFAF2")) + at(92, 150, glint(15, "#FFFAF2"))),
    play: (s) => (A(s, ".vs", FROM(0, -60), 560, 100), A(s, ".gl", [SC(0, 0), SC(1.2), SC(0.4), N], 900, 700, 200), 1850),
  },
  apartment: {
    svg: () => rc(60, 34, 280, 338, C[1]) + rc(270, 34, 70, 338, C[2]) + rc(48, 24, 304, 18, W[2], 3) + [66, 146, 306].map((y) => [96, 172, 246].map((x) => win(x, y, 56, 50, B[1])).join("")).join("") + g("ap", rc(74, 218, 252, 84, R[0], 4) + rc(84, 226, 232, 68, "#F3C9A8", 3) + at(150, 292, sofa(G[1], G[2]), 0.36) + at(226, 292, floorLamp(R[0]), 0.24) + at(280, 292, table(52, 26)) + at(280, 266, plant(), 0.14)),
    play: (s) => (A(s, ".ap", [{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "scale(1.12)" }, { opacity: 1, transform: "scale(1.12)" }, { opacity: 1, transform: "none" }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1300, 400, 0, IO), 1800),
  },
  rent: {
    svg: () => g("hs", at(120, 372, house(B[1], B[2], R[0]), 1.36)) + g("pg", at(306, 214, page([0, 1, 2, 3, 4, 5].map((i) => rc(-62 + (i % 3) * 44, -122 + Math.floor(i / 3) * 44, 34, 34, C[1], 5)).join("") + g("dy", rc(-62, -122, 34, 34, R[0], 5) + tx(-45, -97, "1", "#FFFAF2", 24)), 150, 190))) + g("mo", at(306, 334, note(120)) + at(306, 318, note(120, G[0]))) + g("ar", arrow(238, 326, 206, 326, TN, 11)),
    play: (s) => (A(s, ".hs", RISE, 460, 60), A(s, ".pg", FROM(0, -30), 420, 400), A(s, ".dy", POP, 360, 800), A(s, ".mo", FROM(50, 0), 480, 1100), A(s, ".ar", FROM(40, 0), 420, 1400), 1900),
  },
  building: {
    svg: () => g("b2", at(82, 372, tower(100, 200, M[1], M[2]))) + g("b3", at(326, 372, tower(96, 230, M[1], M[2]))) + g("b1", at(204, 372, tower(136, 344, B[1], B[2], 4, 34))) + g("ar", arrow(336, 74, 286, 74, TN, 13)),
    play: (s) => (A(s, ".b2", RISE, 520, 60), A(s, ".b3", RISE, 520, 160), A(s, ".b1", RISE, 900, 350), A(s, ".ar", FROM(40, 0), 400, 1300), 1800),
  },
  elevator: {
    svg: () => at(186, 372, lift(at(0, 0, man({ f: true, k: "a", top: R[0], a: [-10, -8], c: [-10, -8] }), 0.72), "10"), 1.24) + rc(346, 190, 38, 84, M[3], 7) + g("up", p("M365 202L378 222H352z", TN)) + p("M365 262L378 242H352z", M[1]),
    play: (s) => (A(s, ".up", [{ opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 60), A(s, ".no", [T(0, 14, { opacity: 0 }), { transform: "none", opacity: 1 }], 300, 700), A(s, ".d1", [N, T(-84, 0)], 900, 950, 0, IO), A(s, ".d2", [N, T(84, 0)], 900, 950, 0, IO), 2000),
  },
  gate: {
    svg: () => at(20, 372, "") + g("bs", at(20, 372, "") + at(28, 372, bush(56)) + at(372, 372, bush(56))) + at(200, 372, gate(), 1.36) + g("dg", at(200, 372, dog(), 0.96)),
    play: (s) => (A(s, ".gl", [SC(0.2, 1), SC(0.2, 1, { offset: 0.35 }), SC(1.04, 1, { offset: 0.85 }), N], 1500, 60, 0, IO), A(s, ".gr", [SC(0.2, 1), SC(0.2, 1, { offset: 0.35 }), SC(1.04, 1, { offset: 0.85 }), N], 1500, 60, 0, IO), A(s, ".dg", FROM(-30, 0), 420, 200), A(s, ".dg", [N, T(0, -10), N, T(0, -8), N], 620, 1300), 2050),
  },
  bathroom: {
    svg: () => tiles(8, 40, 44, 44, S[0], S[1]) + tiles(8, 84, 44, 44, S[1], S[0]) + tiles(8, 128, 44, 44, S[0], S[1]) + tiles(8, 172, 44, 44, S[1], S[0]) + g("sh", ln("M84 372V96C84 66 150 66 150 96V108", M[2], 9) + p("M120 122L132 104H168L180 122z", M[2])) + [[132, 146], [150, 156], [168, 146], [140, 186], [160, 190]].map((q) => g("dp", ln(`M${q[0]} ${q[1]}v20`, B[1], 6))).join("") + g("tb", p("M50 262H306V286C306 330 286 346 262 346H94C70 346 50 330 50 286z", "var(--pw,#FFFAF2)") + p("M262 262H306V286C306 330 286 346 262 346H230C254 334 262 312 262 286z", C[1]) + rc(38, 252, 280, 16, "var(--pw,#FFFAF2)", 8) + rc(84, 346, 18, 26, M[1], 5) + rc(254, 346, 18, 26, M[1], 5)) + [[96, 248, 17], [124, 242, 21], [156, 248, 17], [188, 244, 15]].map((q) => g("sp", ci(q[0]!, q[1]!, q[2]!, S[0]))).join("") + g("dk", at(238, 254, duck("#D98055", "#C26A42"), 0.6)),
    play: (s) => (A(s, ".tb", FROM(0, 40), 440, 60), A(s, ".sh", SHOW, 300, 250), A(s, ".dp", [T(0, -14, { opacity: 0 }), T(0, 40, { opacity: 1 }), T(0, 60, { opacity: 0 }), T(0, -14, { opacity: 0 }), { transform: "none", opacity: 1 }], 1000, 550, 70, "linear"), A(s, ".sp", POP, 340, 850, 120), A(s, ".dk", DROP(70), 440, 1350), 2000),
  },
  bedroom: {
    svg: () => g("wn", win(246, 96, 104, 116, B[3], "") + at(270, 74, moon(14))) + g("bd", at(178, 372, bed(B[1], B[2]), 1.12)) + rc(338, 292, 48, 80, W[2], 4) + ci(362, 330, 5, W[0]) + g("lp", at(362, 292, rc(-3, -26, 6, 26, M[2]) + p("M-12 -58H12L24 -26H-24z", R[0]))) + g("lt", p("M340 266L322 292H400L386 266z", "#F3C9A8", 'opacity=".4"')) + g("zz", at(98, 116, frame(at(0, 26, mountain(60, 44)), 104, 80))),
    play: (s) => (A(s, ".wn", SHOW, 380, 60), A(s, ".bd", FROM(-60, 0), 480, 250), A(s, ".lp", DROP(60), 420, 650), A(s, ".lt", [{ opacity: 0 }, { opacity: 1 }], 220, 1100), A(s, ".zz", POP, 420, 1200), 1750),
  },
  blanket: {
    svg: () => { const plaid = (w: number, h: number) => rc(0, 0, w, h, R[0], 6) + [30, 90, 150, 210].filter((x) => x < w - 14).map((x) => rc(x, 0, 13, h, R[2], 0, 'opacity=".55"')).join("") + [22, 78, 134].filter((y) => y < h - 14).map((y) => rc(0, y, w, 13, C[0], 0, 'opacity=".7"')).join(""); return g("ps", at(200, 252, bust({ cut: "long", hair: 0, top: B[1] }), 1.6)) + g("bl", p("M44 372C40 292 78 238 134 214L172 262L200 276L228 262L266 214C322 238 360 292 356 372z", R[0]) + clip("M44 372C40 292 78 238 134 214L172 262L200 276L228 262L266 214C322 238 360 292 356 372z", at(44, 210, plaid(312, 170))) + ln("M200 276V372", R[2], 5)) + g("fr", Array.from({ length: 0 }, () => "").join("")) + g("sn", at(66, 90, flake(26)) + at(340, 110, flake(20)) + at(36, 180, flake(15))); },
    play: (s) => (A(s, ".sn", [T(0, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 800, 60), A(s, ".ps", SHOW, 320, 60), A(s, ".ps", SHAKE(5), 560, 400), A(s, ".bl", [T(0, 150, { opacity: 0 }), T(0, 100, { opacity: 1, offset: 0.25 }), T(0, -8, { opacity: 1, offset: 0.8 }), { transform: "none", opacity: 1 }], 900, 850, 0, IO), 1950),
  },
  yard: {
    svg: () => at(306, 330, house(R[0], R[1], B[1]), 1.02) + rc(14, 330, 372, 42, G[1], 12) + g("tr", at(66, 334, tree(210), 0.98)) + g("rp", ln("M78 196V286M116 196V286", W[2], 5) + rc(68, 284, 58, 9, W[1], 3)) + at(186, 356, man({ k: "a", child: true, cut: "short", top: B[1], a: [150, 20], c: [140, 20], l: [20, 10], n: [-20, 10] }), 0.46) + at(128, 364, "") + g("bl", at(230, 236, ball(18, R[0]))),
    play: (s) => (A(s, ".tr", RISE, 420, 60), A(s, ".rp", [RO(-14), RO(12), RO(-9), RO(6), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 1900, 200, 0, IO), A(s, ".a", [N, T(0, -16), N, T(0, -16), N], 1500, 400), A(s, ".bl", [T(0, 90), T(6, -40), T(0, 60), T(6, -30), N], 1500, 400), 2200),
  },
  towel: {
    svg: () => g("tl", at(200, 70, towel(B[0], B[1], 176, 250), 1)),
    play: (s) => (A(s, ".tl", SHOW, 200, 60), A(s, ".tw", [{ transform: "scaleY(.1)" }, { transform: "scaleY(1.06)", offset: 0.5 }, { transform: "scaleY(.97) skewX(3deg)", offset: 0.7 }, { transform: "skewX(-2deg)", offset: 0.85 }, N], 1500, 200, 0, IO), 1850),
  },
};
