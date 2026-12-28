/* Stage 9, part 1: linking words, ways and places */
import { A, at, B, C, ci, clip, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { apple, arrow, ball, banana, bankHouse, bed, bubble, bulb, bus, car, clock, cloud, coatOn, cross, cup, cutHouse, fridge, globe, gradCap, grapes, heart, leaf, moon, oven, pear, phone, piece, pin, plane, pot, profile, rainFall, rays, snail, star, steps, sun, table, thought, thumb, tick, train, umbrella, waterTop } from "../props";

export const PICS: Record<string, Pic> = {
  maybe: {
    svg: () => g("a", at(200, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: B[1], a: [-46, -96], c: [-46, -96], head: 8 }), 0.94)) + g("y", rc(20, 132, 86, 86, G[1], 14) + tick(63, 177, 24, "#FFFAF2", 13)) + g("n", rc(294, 132, 86, 86, R[0], 14) + cross(337, 175, 20, "#FFFAF2", 13)) + g("q", tx(268, 74, "?", TN, 80)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".aa", [RO(40), N], 480, 200), A(s, ".ac", [RO(-40), N], 480, 200), A(s, ".y", POP, 380, 500), A(s, ".n", POP, 380, 700), A(s, ".y", [N, T(0, -16), N, T(0, -16), N], 1000, 950, 0, IO), A(s, ".n", [T(0, -16), N, T(0, -16), N, N], 1000, 950, 0, IO), A(s, ".q", POP, 400, 1300), 2050),
  },
  probably: {
    svg: () => g("cl", at(214, 96, cloud(250, M[1])) + at(140, 120, cloud(150, M[2]))) + rainFall(110, 168, 200, 116, 3, B[0], 5) + g("pc", tx(200, 366, "80%", TN, 84)),
    play: (s) => (A(s, ".cl", FROM(-60, 0), 520, 60), A(s, ".rn", [T(8, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 500, 130), A(s, ".pc", WIPE("l"), 560, 900, 0, "steps(3)"), A(s, ".pc", [N, SC(1.08), N], 340, 1500), 1900),
  },
  actually: {
    svg: () => g("a", at(296, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: B[0], legs: B[2], a: [-12, -8], c: [-12, -8] }) + coatOn(), 1.04)) + g("th", at(224, 214, thought("", C[0], -1), 1.42)) + g("bd", at(139, 74, `<g>${rc(-52, -34, 104, 66, G[2], 4)}<rect x="-52" y="-34" width="104" height="66" rx="4" fill="none" stroke="${W[1]}" stroke-width="7"/>${tx(0, 10, "2+2", C[0], 32)}</g>`)) + g("no", cross(139, 72, 40, R[0], 14)) + g("ok", at(362, 122, ci(0, 0, 28, G[1]) + tick(0, 1, 15, "#FFFAF2", 9))),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".th", POP, 400, 300), A(s, ".bd", SHOW, 300, 550), A(s, ".no", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 380, 1000), A(s, ".ok", POP, 420, 1450), 1900),
  },
  especially: {
    svg: () => g("o", at(66, 318, banana(), 0.82)) + g("o", at(334, 310, pear(), 0.92)) + g("o", at(330, 172, grapes(), 0.98)) + g("o", at(66, 176, ci(0, 0, 34, "#D98055") + ci(-10, -10, 8, "#ffffff44") + at(0, -32, leaf(), 0.3, 0.3, 40))) + g("me", at(200, 226, apple(86))) + g("ht", at(262, 108, heart(32))),
    play: (s) => (A(s, ".o", POP, 340, 60, 110), A(s, ".me", [SC(0.45, 0.45, { opacity: 0 }), SC(0.45, 0.45, { opacity: 1, offset: 0.25 }), SC(1.06, 1.06, { offset: 0.8 }), { transform: "none", opacity: 1 }], 1000, 450, 0, IO), A(s, ".o", [{ opacity: 1 }, { opacity: 0.5 }], 420, 1250), A(s, ".ht", POP, 420, 1350), 1800),
  },
  exactly: {
    svg: () => g("a", at(128, 138, piece(112, B[1])) + at(240, 138, piece(112, B[0])) + at(128, 250, piece(112, G[1]))) + g("b", at(240, 250, piece(112, R[0]))) + g("tk", at(338, 118, ci(0, 0, 36, G[1]) + tick(0, 2, 19, "#FFFAF2", 11))),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".b", [{ transform: "translate(90px,80px) rotate(24deg)", opacity: 0 }, { transform: "translate(80px,70px) rotate(20deg)", opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }], 1000, 350, 0, IO), A(s, ".b", [N, SC(1.05), N], 260, 1350), A(s, ".tk", POP, 420, 1450), 1900),
  },
  quickly: {
    svg: () => g("bs", at(286, 340, bus(R[0], R[1]), 0.72)) + rc(14, 340, 372, 8, M[3], 4) + g("a", at(104, 340, man({ k: "a", cut: "short", hair: 0, top: B[1], legs: B[3], legs2: B[3], a: [58, 84], c: [-52, 84], l: [58, -52], n: [-40, -56], lean: 16, head: -8 }), 0.82)) + g("sp", ln("M12 176H56M4 224H44M16 272H50", TN, 9)) + g("pf", at(182, 320, cloud(34, M[1]))) + g("ck", at(76, 72, clock(40, 7, 59, B[1]))),
    play: (s) => (A(s, ".bs", [T(-26, 0, { opacity: 0 }), T(-20, 0, { opacity: 1 }), N], 1300, 60, 0, "ease-in"), A(s, ".a", [T(-130, 0, { opacity: 0 }), T(-100, 0, { opacity: 1, offset: 0.1 }), { transform: "none", opacity: 1 }], 1200, 200, 0, "ease-out"), A(s, ".al", [RO(-94), N, RO(-94), N, RO(-94), N], 1200, 200), A(s, ".an", [RO(94), N, RO(94), N, RO(94), N], 1200, 200), A(s, ".aa", [RO(-108), N, RO(-108), N, RO(-108), N], 1200, 200), A(s, ".ac", [RO(108), N, RO(108), N, RO(108), N], 1200, 200), A(s, ".sp", [T(-20, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 300, 700), A(s, ".pf", POP, 320, 900), A(s, ".ck", POP, 360, 60), 1650),
  },
  slowly: {
    svg: () => g("a", at(98, 372, profile("#E6B898", "#D3A07E"), 0.96)) + g("bb", at(250, 212, bubble(196, 116, "", C[0]), 1)) + "Hello".split("").map((c, i) => g("l", tx(224 + i * 35, 156, c, K, 42))).join("") + g("ds", [241, 276, 311, 346].map((x) => ci(x, 180, 4, R[0])).join("")) + g("sn", at(306, 372, snail(), 0.66)),
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".bb", POP, 380, 250), A(s, ".l", SHOW, 200, 550, 300), A(s, ".ds", WIPE("l"), 1200, 650, 0, "steps(4)"), A(s, ".sn", [T(-46, 0, { opacity: 0 }), T(-44, 0, { opacity: 1 }), T(-24, 0), T(-24, 0), N], 1800, 250, 0, IO), 2250),
  },
  suddenly: {
    svg: () => ln("M200 10V84", M[1], 7) + g("bu", `<g transform="rotate(180 200 160)">${at(200, 160, p("M-26 46H26V68H-26z", M[1]) + rc(-20, 68, 40, 13, M[2], 5) + p("M-27 50C-27 26 -64 20 -64 -10A64 61 0 0 1 64 -10C64 20 27 26 27 50z", M[0]) + ln("M-13 46L-20 4L0 16L20 4L13 46", M[2], 5), 1)}</g>`) + g("lt", `<g transform="rotate(180 200 160)">${at(200, 160, p("M-27 50C-27 26 -64 20 -64 -10A64 61 0 0 1 64 -10C64 20 27 26 27 50z", "#F3C9A8"), 1)}</g>` + at(200, 172, rays(82, 26, 9, "#F3C9A8", 9, 60, 300))) + g("bo", p("M286 74L236 152H270L250 214L318 126H282L306 74z", TN)) + g("ex", tx(200, 362, "!", TN, 128)),
    play: (s) => (A(s, ".lt", [{ opacity: 1 }, { opacity: 1, offset: 0.92 }, { opacity: 0 }], 950, 60), A(s, ".bo", [SC(1.5, 1.5, { opacity: 0 }), { transform: "none", opacity: 1 }], 170, 980), A(s, ".bu", SHAKE(5), 400, 1000), A(s, ".ex", POP, 340, 1150), 1700),
  },
  finally: {
    svg: () => rc(10, 340, 380, 8, M[3], 4) + g("st", rc(56, 118, 9, 222, M[2], 3) + rc(24, 104, 74, 46, B[1], 7) + tx(61, 136, "BUS", "#FFFAF2", 26)) + g("bs", at(262, 340, bus(R[0], R[1]), 0.9)) + g("a", at(96, 340, man({ f: true, k: "a", cut: "short", hair: 1, top: G[1], a: [-146, -14], c: [-146, -14], l: [7, 0], n: [7, 0] }), 0.66)) + g("ck", at(290, 78, clock(46, 9, 0, B[1])) + g("dt", tx(366, 92, "2 h", TN, 30))),
    play: (s) => (A(s, ".st", SHOW, 280, 60), A(s, ".a", SHOW, 280, 60), A(s, ".aa", [RO(134), RO(134, { offset: 0.75 }), N], 1500, 60, 0, IO), A(s, ".ac", [RO(-134), RO(-134, { offset: 0.75 }), N], 1500, 60, 0, IO), A(s, ".ck", SHOW, 260, 60), A(s, ".ck .mh", [RO(-720), N], 900, 150, 0, IO), A(s, ".dt", SHOW, 260, 850), A(s, ".bs", [T(240, 0, { opacity: 0 }), T(200, 0, { opacity: 1, offset: 0.1 }), { transform: "none", opacity: 1 }], 800, 750, 0, "ease-out"), A(s, ".a", [N, T(0, -18), N, T(0, -18), N], 600, 1500), 2150),
  },
  immediately: {
    svg: () => g("ph", at(144, 212, phone(`${rc(-60, -128, 120, 256, B[3], 8) + ci(0, -44, 44, "#FFFAF2") + rc(-9, -72, 18, 56, R[0], 2) + rc(-28, -53, 56, 18, R[0], 2) + ci(0, 78, 26, G[1]) + p("M-13 70C-13 66 -8 64 -5 66L-3 74L-6 78C-4 82 0 86 4 88L8 85L15 87C17 90 15 95 11 95C-2 94 -13 82 -13 70z", "#FFFAF2")}`, 150, 300))) + g("rg", ln("M44 132C30 156 30 186 44 210M22 116C2 150 2 192 22 226", TN, 10)) + g("sw", at(312, 236, rc(-9, -98, 18, 20, M[2], 3) + rc(-20, -106, 40, 13, M[1], 5) + ci(0, 0, 76, R[0]) + ci(0, 0, 61, "#FFFAF2") + tx(0, 14, "0:01", K, 40))),
    play: (s) => (A(s, ".ph", [SC(0.8, 0.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 240, 60), A(s, ".ph", SHAKE(6), 700, 300), A(s, ".rg", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 600, 300), A(s, ".sw", [SC(0.3, 0.3, { opacity: 0 }), SC(1.1, 1.1, { opacity: 1 }), { transform: "none", opacity: 1 }], 320, 650), 1250),
  },
  instead: {
    svg: () => g("t", at(104, 192, cup(B[0], B[1]), 1.12) + ln("M118 122C128 140 140 146 150 142", C[0], 4) + rc(136, 140, 30, 34, C[0], 4) + tx(151, 164, "TEA", R[0], 13)) + g("no", cross(104, 138, 50, R[0], 15)) + g("ar", `<path d="M112 230C112 300 150 318 196 318" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + ln("M176 296L200 318L176 340", TN, 13)) + g("c", at(296, 368, cup(R[0], R[1]), 1.3) + [[250, 176, 30], [284, 156, -20], [320, 180, 50]].map((q) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})">${el(0, 0, 13, 18, W[2]) + ln("M0 -14C-5 -4 5 4 0 14", W[3], 3)}</g>`).join("")),
    play: (s) => (A(s, ".t", POP, 380, 60), A(s, ".no", [SC(1.6, 1.6, { opacity: 0 }), { transform: "none", opacity: 1 }], 360, 550), A(s, ".t", [{ opacity: 1 }, { opacity: 0.8 }], 340, 800), A(s, ".ar", WIPE("t"), 480, 850), A(s, ".c", POP, 480, 1200), 1750),
  },
  anyway: {
    svg: () => g("cl", at(76, 62, cloud(150, M[1])) + at(338, 54, cloud(160, M[2]))) + rainFall(30, 104, 350, 250, 5, B[0], 7) + g("w", at(160, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [64, 74], c: [-24, 20], l: [24, -8], n: [-22, -14] }), 0.84) + at(262, 372, man({ k: "b", cut: "short", hair: 1, top: G[1], a: [22, 20], c: [-20, 20], l: [24, -8], n: [-22, -14] }), 0.84)) + g("um", at(224, 186, umbrella(P[1], "#A9635F"), 1.2)),
    play: (s) => (A(s, ".cl", SHOW, 280, 60), A(s, ".rn", [T(10, -46, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 150, 100), walk(s, "a", -170, 1500, 300, 6), walk(s, "b", -170, 1500, 300, 6), A(s, ".um", [T(-170, 0, { opacity: 0 }), T(-160, 0, { opacity: 1, offset: 0.06 }), N], 1500, 300, 0, "cubic-bezier(.3,.1,.5,1)"), A(s, ".rn", [N, T(-6, 18), N, T(-6, 18), N], 1200, 900, 60, "linear"), 2100),
  },
  perhaps: {
    svg: () => g("pg", rc(44, 62, 312, 288, C[0], 14) + p("M44 118V76a14 14 0 0 1 14 -14H342a14 14 0 0 1 14 14V118z", B[1]) + [110, 290].map((x) => rc(x - 6, 44, 12, 34, M[1], 6)).join("")) + [0, 1, 2].map((r) => g("d", Array.from({ length: 6 }, (_, i) => rc(64 + i * 47, 138 + r * 68, 36, 48, C[1], 6)).join(""))).join("") + g("me", rc(196, 190, 60, 80, P[0], 9)) + g("q", tx(226, 256, "?", R[1], 70)),
    play: (s) => (A(s, ".pg", DROP(40), 400, 60), A(s, ".d", SHOW, 260, 380, 110), A(s, ".me", [T(-94, -68, { opacity: 0 }), T(-94, -68, { opacity: 1, offset: 0.15 }), T(-47, 0, { offset: 0.4 }), T(47, 0, { offset: 0.7 }), { transform: "none", opacity: 1 }], 1000, 650, 0, IO), A(s, ".q", POP, 420, 1600), 2050),
  },
  certainly: {
    svg: () => g("ev", rc(56, 176, 288, 186, C[1], 9) + p("M56 184L200 86L344 184z", C[2])) + g("cd", rc(82, 60, 236, 200, "#FFFAF2", 8) + tx(200, 116, "PARTY", M[2], 34) + rc(110, 134, 180, 84, G[1], 12) + tx(168, 192, "YES", "#FFFAF2", 48) + tick(256, 176, 20, "#FFFAF2", 11)) + p("M56 184L200 290L344 184V353a9 9 0 0 1 -9 9H65a9 9 0 0 1 -9 -9z", C[0]) + p("M65 362L186 262H214L335 362z", C[1]),
    play: (s) => (A(s, ".ev", SHOW, 200, 60), A(s, ".cd", [T(0, 150), T(0, 150, { offset: 0.2 }), T(0, -8, { offset: 0.85 }), N], 900, 200, 0, IO), A(s, ".cd .dr", DRAW, 360, 1100), 1600),
  },
  almost: {
    svg: () => ci(190, 206, 158, B[1]) + ci(190, 206, 137, B[3]) + Array.from({ length: 12 }, (_, i) => `<path d="M190 82V${i % 3 ? 94 : 102}" stroke="${C[0]}" stroke-width="${i % 3 ? 5 : 9}" stroke-linecap="round" transform="rotate(${i * 30} 190 206)"/>`).join("") + g("wd", p("M190 206L190 84A122 122 0 0 0 126.500 101.800z", TN)) + g("hr", ln("M190 206V132", C[0], 12), [190, 206], 'style="transform-box:view-box;transform-origin:190px 206px;transform:rotate(-3deg)"') + g("mi", ln("M190 206V96", C[0], 8), [190, 206], 'style="transform-box:view-box;transform-origin:190px 206px;transform:rotate(-31deg)"') + ci(190, 206, 11, R[0]) + g("mo", at(262, 262, moon(24)) + at(130, 268, star(8, C[0])) + at(160, 298, star(6, C[0]))),
    play: (s) => (A(s, ".mo", SHOW, 300, 60), A(s, ".mi", [RO(-150), RO(-31)], 1200, 150, 0, IO), A(s, ".hr", [RO(-13), RO(-3)], 1200, 150, 0, IO), A(s, ".wd", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], 700, 1300), 2000),
  },
  outside: {
    svg: () => p("M0 336H400V372H0z", G[1]) + at(92, 340, `<g>${rc(-86, -180, 172, 180, C[0]) + p("M-104 -176L0 -262L104 -176z", R[0]) + p("M0 -262L104 -176H64z", R[1]) + rc(-66, -146, 46, 46, S[0], 3) + rc(-2, -112, 62, 112, W[3], 3)}</g>`) + g("dw", rc(92, 230, 60, 110, B[1], 2) + ci(142, 288, 4, C[0])) + g("a", at(226, 352, man({ k: "a", cut: "long", hair: 0, top: R[0], child: true, a: [120, 20], c: [70, 10], l: [28, -30], n: [-22, -20] }), 0.56)) + g("b", at(356, 352, man({ k: "b", cut: "short", hair: 1, top: B[0], child: true, a: [120, 20], c: [70, 10], l: [20, -10], n: [-24, -20] }), 0.56, -0.56)) + g("fb", at(290, 176, ci(0, 0, 21, R[0]) + ln("M-19 -8C-6 0 6 0 19 -8M-19 8C-6 0 6 0 19 8", C[0], 4))) + g("su", at(330, 62, sun(28))),
    play: (s) => (A(s, ".su", POP, 360, 60), A(s, ".dw", [N, { transform: "scaleX(.24)" }].map((k) => ({ ...k, transformOrigin: "0 50%" })), 360, 250), walk(s, "a", -110, 800, 500, 5, 1), walk(s, "b", 60, 700, 400, 4, 1), A(s, ".fb", [T(-50, 60, { opacity: 0 }), T(-40, 40, { opacity: 1, offset: 0.2 }), T(0, -30, { offset: 0.5 }), T(34, 20, { offset: 0.75 }), N], 1100, 1100, 0, IO), 2250),
  },
  abroad: {
    svg: () => at(52, 0, g("gl", at(200, 228, globe(140))) + g("a", at(286, 226, pin(0.5, B[1], B[2]))) + g("b", at(122, 168, pin(0.62))) + g("pa", `<path d="M286 222C290 60 150 30 122 160" fill="none" stroke="${TN}" stroke-width="9" stroke-dasharray="3 17" stroke-linecap="round"/>`) + g("pl", at(208, 74, plane(), 0.66, -0.66, 8)) + g("cp", at(52, 78, gradCap(), 0.62))),
    play: (s) => (A(s, ".gl", POP, 480, 60), A(s, ".a", DROP(40), 380, 450), A(s, ".pa", WIPE("r"), 1000, 750, 0, "linear"), A(s, ".pl", [T(84, 110, { opacity: 0 }), T(74, 60, { opacity: 1, offset: 0.2 }), T(40, 8, { offset: 0.6 }), N], 1000, 750, 0, "linear"), A(s, ".b", DROP(40), 380, 1500), A(s, ".cp", POP, 380, 1700), 2150),
  },
  upstairs: {
    svg: () => g("st", at(20, 372, steps(7, 32, 27)) + rc(244, 183, 146, 16, W[1], 3) + rc(376, 199, 12, 173, W[2])) + ln("M24 260L232 84M24 260V330M128 172V250", W[3], 7) + g("bd", at(326, 184, bed(R[0], R[1]), 0.4)) + g("a", at(224, 184, man({ k: "a", cut: "short", hair: 0, top: B[1], a: [60, 10], c: [-20, 20], l: [20, -10], n: [-16, -10] }), 0.46)) + g("ar", p("M318 338V282H296L330 238L364 282H342V338z", TN)),
    play: (s) => (A(s, ".st", SHOW, 280, 60), A(s, ".bd", SHOW, 300, 300), A(s, ".a", [T(-192, 188, { opacity: 0 }), T(-192, 188, { opacity: 1, offset: 0.08 }), T(-128, 126, { offset: 0.35 }), T(-64, 62, { offset: 0.65 }), N], 1500, 300, 0, "linear"), A(s, ".al", [RO(20), RO(-30), RO(20), RO(-30), N], 1500, 300), A(s, ".an", [RO(-24), RO(26), RO(-24), RO(26), N], 1500, 300), A(s, ".ar", [T(0, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 1600), 2100),
  },
  downstairs: {
    svg: () => g("hs", at(176, 372, cutHouse(at(-34, 0, bed(M[1], M[2]), 0.42), "", "#5B6373", "#F6D9BC", B[1]))) + g("kt", at(100, 364, oven(), 0.34) + at(176, 364, table(110, 40), 0.9) + at(162, 328, pot(R[0], R[1]), 0.24) + at(254, 364, fridge(), 0.3)) + g("ar", p("M340 178V262H318L352 312L386 262H364V178z", TN)),
    play: (s) => (A(s, ".hs", RISE, 460, 60), A(s, ".kt", POP, 420, 650), A(s, ".ar", [T(0, -70, { opacity: 0 }), T(0, 10, { opacity: 1 }), N], 560, 1050), 1700),
  },
  nearby: {
    svg: () => g("mp", at(104, 372, bankHouse(), 1.12)) + g("me", at(356, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: G[1], a: [-10, -6], c: [-10, -6] }), 0.66)) + g("pn", at(104, 190, pin(0.96))) + g("ln", ln("M218 330H318", TN, 9, 'stroke-dasharray="2 16"')) + g("no", rc(212, 246, 100, 48, C[0], 9) + tx(262, 281, "50 m", K, 31)),
    play: (s) => (A(s, ".me", SHOW, 300, 60), A(s, ".mp", RISE, 460, 250), A(s, ".pn", DROP(60), 440, 650), A(s, ".ln", WIPE("r"), 400, 1000), A(s, ".no", POP, 400, 1250), 1700),
  },
  besides: {
    svg: () => g("a", rc(28, 118, 148, 164, C[0], 14) + clip("M28 118H176V282H28z", at(108, 196, `<g transform="rotate(180)">${thumb(R[0])}</g>`, 0.72, -0.72))) + g("pl", tx(200, 230, "+", TN, 92)) + g("b", rc(224, 118, 148, 164, B[3], 14) + at(298, 206, clock(48, 11, 0, B[0])) + at(346, 146, moon(15))),
    play: (s) => (A(s, ".a", POP, 420, 60), A(s, ".pl", [{ transform: "rotate(-90deg) scale(0)", opacity: 0 }, { transform: "none", opacity: 1 }], 460, 700), A(s, ".b", FROM(50, 0), 460, 1000), 1550),
  },
  therefore: {
    svg: () => g("l", clip("M14 120H172V372H14z", rainFall(14, 122, 160, 100, 2, B[0], 4) + at(94, 330, car(R[0], R[1]), 0.52) + g("w1", at(-30, 296, waterTop(240, 80))))) + g("cl", at(94, 92, cloud(140, M[1]))) + g("ar", arrow(180, 268, 226, 268, TN, 14)) + g("r", at(314, 372, rc(-70, -150, 140, 150, C[0], 3) + p("M-84 -146L0 -204L84 -146z", M[2]) + rc(-54, -120, 32, 34, S[0], 2) + rc(22, -120, 32, 34, S[0], 2) + rc(-20, -66, 40, 66, W[2], 2) + tx(0, -156, "SCHOOL", "#FFFAF2", 20))) + g("cs", `<g transform="rotate(-9 314 300)">${rc(246, 276, 136, 46, R[0], 7) + tx(314, 310, "CLOSED", "#FFFAF2", 29)}</g>`),
    play: (s) => (A(s, ".cl", SHOW, 300, 60), A(s, ".rn", [T(8, -30, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 200, 120), A(s, ".w1", [T(0, 80), N], 800, 350, 0, IO), A(s, ".ar", WIPE("l"), 380, 1000), A(s, ".r", SHOW, 320, 1200), A(s, ".cs", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 380, 1550), 2050),
  },
  otherwise: {
    svg: () => g("ck", at(74, 206, clock(56, 8, 0, B[1]))) + g("p1", `<path d="M142 188C176 188 160 100 206 100" fill="none" stroke="${G[1]}" stroke-width="12" stroke-linecap="round"/>`) + g("p2", `<path d="M142 226C176 226 160 306 206 306" fill="none" stroke="${R[0]}" stroke-width="12" stroke-linecap="round"/>`) + g("u", at(300, 138, train(G[1], G[2]), 0.6) + at(300, 56, ci(0, 0, 21, G[1]) + tick(0, 1, 11, "#FFFAF2", 7))) + g("d", rc(212, 336, 176, 7, M[2], 3) + [222, 252, 282, 312, 342, 372].map((x) => rc(x, 343, 10, 9, W[3], 2)).join("") + at(300, 296, cross(0, 0, 25, R[0], 14))),
    play: (s) => (A(s, ".ck", POP, 400, 60), A(s, ".p1", WIPE("l"), 380, 450), A(s, ".u", FROM(-40, 0), 420, 750), A(s, ".p2", WIPE("l"), 380, 1100), A(s, ".d", FROM(-30, 0), 420, 1400), 1900),
  },
  indeed: {
    svg: () => g("bu", at(176, 150, bulb(92))) + g("rr", at(176, 150, rays(116, 26, 9, "#F3C9A8", 9, -110, 110))) + g("tk", at(302, 284, ci(0, 0, 60, G[1]) + tick(-12, 2, 27, "#FFFAF2", 13) + tick(16, 2, 27, "#FFFAF2", 13))),
    play: (s) => (A(s, ".bu", RISE, 420, 60), A(s, ".on", [{ opacity: 0 }, { opacity: 1 }], 300, 550), A(s, ".rr", POP, 380, 650), A(s, ".tk", POP, 420, 1000), A(s, ".tk .dr", DRAW, 360, 1300, 160), 1900),
  },
  despite: {
    svg: () => p("M0 344H400V372H0z", G[2]) + g("cl", at(110, 58, cloud(190, M[2])) + at(290, 52, cloud(190, M[1]))) + rainFall(20, 98, 370, 240, 5, B[0], 8) + g("zz", p("M206 84L172 140H196L182 184L232 122H206L222 84z", TN)) + g("a", at(96, 350, man({ k: "a", cut: "short", hair: 0, top: R[0], bare: true, legs: SKIN[0][0], legs2: SKIN[0][1], a: [-44, 40], c: [48, 40], l: [54, -8], n: [-22, -14], lean: -8 }) + p("M-22 -158H22L30 -114H-28z", "#FFFAF2"), 0.72)) + g("b", at(326, 350, man({ k: "b", cut: "short", hair: 1, top: B[1], bare: true, legs: SKIN[1][0], legs2: SKIN[1][1], a: [40, 60], c: [-40, 60], l: [36, -40], n: [-30, -40], lean: 14 }) + p("M-22 -158H22L30 -114H-28z", B[3]), 0.72, -0.72)) + g("fb", at(208, 324, ball(22))),
    play: (s) => (A(s, ".cl", SHOW, 280, 60), A(s, ".rn", [T(10, -50, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 150, 80), A(s, ".zz", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }], 500, 650), A(s, ".a", FROM(-60, 0), 700, 500), A(s, ".b", FROM(60, 0), 800, 600), A(s, ".al", [RO(-80), RO(-80, { offset: 0.5 }), RO(14), N], 900, 900), A(s, ".fb", [{ transform: "translateX(-70px) rotate(-200deg)" }, { transform: "translateX(-70px) rotate(-200deg)", offset: 0.55 }, { transform: "none" }], 1000, 900, 0, "ease-out"), A(s, ".rn", [N, T(-6, 18), N, T(-6, 18), N], 1000, 1000, 40, "linear"), 2200),
  },
};
