/* Stage 4, part 2: what we do with our hands and feet */
import { A, at, B, bend, C, ci, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, R, rc, RISE, RO, S, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, ball, bike, box, bricks, cat, dog, drop, duck, glass, hand, heart, knife, pin, plane, pot, steam, steps, table, tick } from "../props";

const playing = (t: string, c: string) => rc(-44, -150, 88, 128, "var(--pw,#FFFAF2)", 9) + rc(-44, -150, 88, 128, "none", 9, `stroke="${C[2]}" stroke-width="3"`) + tx(-24, -116, t, c, 30) + at(0, -76, heart(24, c));
const ruler = (n: number) => Array.from({ length: n }, (_, i) => i);

export const PICS: Record<string, Pic> = {
  bring: {
    svg: () => rc(258, 262, 126, 14, W[1], 5) + rc(272, 276, 12, 96, W[2]) + rc(360, 276, 12, 96, W[2]) + g("bk", at(268, 262, `<g transform="rotate(-6)">${rc(-48, -34, 96, 32, R[0], 4) + rc(-44, -28, 92, 18, C[0], 2) + rc(-48, -10, 96, 8, R[1], 3)}</g>`, 0.94)) + at(128, 372, man({ k: "a", top: B[1], a: [84, 12], c: [76, 20], l: [16, 6], n: [-18, 10], back: rc(-54, -84, 36, 68, G[1], 12) }), 1.06) + g("ar", arrow(150, 26, 300, 26, TN, 12)),
    play: (s) => (walk(s, "a", -170, 1400, 60, 5), A(s, ".bk", [T(-170, 0), N], 1400, 60, 0, "cubic-bezier(.3,.1,.5,1)"), A(s, ".ar", FROM(-90, 0), 500, 1350), 1950),
  },
  carry: {
    svg: () => at(170, 372, man({ k: "a", top: G[1], top2: G[2], a: [34, 62], c: [44, 56], l: [22, 6], n: [-22, 18], lean: -8, head: 0 }), 1.12) + g("bx", at(258, 246, box(W[0], W[1], 130, 80)) + at(254, 158, box(W[1], W[2], 100, 60))),
    play: (s) => (walk(s, "a", -170, 1900, 60, 7), A(s, ".bx", [T(-170, 0), N], 1900, 60, 0, "cubic-bezier(.3,.1,.5,1)"), 2050),
  },
  hold: {
    svg: () => at(140, 372, man({ f: true, k: "a", top: B[1], a: [-24, -6], c: [-10, 6] }), 1.1) + at(270, 372, man({ f: true, k: "b", child: true, cut: "long", hair: 0, top: P[1], dress: P[1], a: [-10, 6], c: [-92, -30] }), 0.74) + g("ht", at(212, 238, ci(0, 0, 32, "none", `stroke="${TN}" stroke-width="7"`))),
    play: (s) => (A(s, ".a", FROM(-40, 0), 420, 60), A(s, ".b", FROM(60, 0), 520, 300), bend(s, ".aa", [7, 7, 24], 700, 500), bend(s, ".bc", [-7, -7, -92], 700, 500), A(s, ".ht", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 460, 1200), 1850),
  },
  drop: {
    svg: () => at(51, 0, g("hn", at(150, 78, hand(B[1]), 1.24)) + g("ar", ln("M196 134V210", TN, 9, 'stroke-dasharray="4 18"')) + g("pc", [["M150 372L136 312L172 326L180 372z", S[0]], ["M184 372L190 320L214 336L226 372z", B[0]], ["M230 372L236 314L268 310L256 372z", S[1]]].map((q) => p(q[0]!, q[1]!)).join("") + g("sh", p("M96 330L118 318L112 346z", S[0]) + p("M296 332L320 312L316 344z", S[1]) + p("M74 366L96 356L104 372H76z", B[0]) + p("M300 372L318 358L334 372z", S[0]) + at(120, 286, drop(9)) + at(286, 280, drop(9)))) + g("gs", at(196, 372, glass(96, 0.7)), undefined, 'opacity="0"')),
    play: (s) => (A(s, ".hn", FROM(-60, 0), 360, 60), A(s, ".gs", [{ transform: "translateY(-218px)", opacity: 0 }, { transform: "translateY(-218px)", opacity: 1, offset: 0.2 }, { transform: "translateY(-218px)", opacity: 1, offset: 0.55, easing: "ease-in" }, { transform: "none", opacity: 1, offset: 0.97 }, { transform: "none", opacity: 0 }], 1300, 100, 0, "linear"), A(s, ".pc", [SC(0.5, 0.2, { opacity: 0 }), { transform: "none", opacity: 1 }], 260, 1380), A(s, ".ar", SHOW, 240, 1500), 1850),
  },
  pick: {
    svg: () => at(-71, 0, [-32, -16, 0, 16, 32].map((a, i) => g(i === 3 ? "up" : "cd", at(190, 384, (i === 3 ? playing("A", R[0]) : rc(-44, -150, 88, 128, B[1], 9) + rc(-36, -142, 72, 112, B[2], 6) + rc(-26, -132, 52, 92, B[1], 4)), 1.2, 1.2, a).replace("translate(190 384)", i === 3 ? "translate(222 286)" : "translate(190 384)"))).join("") + g("hn", at(326, 122, hand(G[1]), 1.1, -1.1, -10))),
    play: (s) => (A(s, ".cd", FROM(0, 80), 420, 60, 70), A(s, ".up", [T(-32, 104, { opacity: 0 }), T(-32, 104, { opacity: 1, offset: 0.2 }), T(-32, 104, { opacity: 1, offset: 0.6 }), { transform: "none", opacity: 1 }], 1700, 60, 0, IO), A(s, ".hn", [T(120, 90, { opacity: 0 }), T(-32, 104, { opacity: 1, offset: 0.55 }), T(-32, 104, { offset: 0.6 }), N], 1700, 60, 0, IO), 2000),
  },
  push: {
    svg: () => at(108, 372, man({ k: "a", top: R[0], top2: R[1], a: [70, 8], c: [62, 14], l: [-2, 0], n: [-40, 6], lean: 28, head: -14 }), 1.06) + g("bx", at(296, 372, box(W[0], W[1], 160, 170))) + g("ar", arrow(230, 146, 368, 146, TN, 15)),
    play: (s) => (A(s, ".a", [T(-70, 0), T(-70, 0, { offset: 0.2 }), T(-50, 0, { offset: 0.45 }), T(-30, 0, { offset: 0.6 }), N], 1900, 60, 0, IO), A(s, ".bx", [T(-70, 0), T(-70, 0, { offset: 0.2 }), T(-50, 0, { offset: 0.45 }), T(-30, 0, { offset: 0.6 }), N], 1900, 60, 0, IO), A(s, ".al", [RO(-30), RO(0), RO(-26), RO(0), N], 1700, 250), A(s, ".ar", FROM(-60, 0), 700, 700), 2050),
  },
  pull: {
    svg: () => g("kn", ln("M176 88L396 118", W[0], 11) + ln("M318 100L316 114M340 103L338 117", W[2], 7)) + at(118, 372, man({ k: "a", top: B[1], a: [86, 2], c: [80, 6], l: [44, -10], n: [2, -26], lean: -26, head: 10 }), 1.1) + g("ar", arrow(370, 210, 240, 210, TN, 16)),
    play: (s) => (A(s, ".a", [T(50, 0), T(30, 0), T(38, 0), T(14, 0), T(20, 0), N], 1900, 60, 0, IO), A(s, ".kn", [T(50, 0), T(30, 0), T(38, 0), T(14, 0), T(20, 0), N], 1900, 60, 0, IO), A(s, ".at", [RO(16), RO(0), RO(10), RO(-2), RO(6), N], 1900, 60, 0, IO), A(s, ".ar", FROM(60, 0), 600, 700), 2050),
  },
  throw: {
    svg: () => at(100, 372, man({ k: "a", top: R[0], top2: R[1], a: [104, 6], c: [-30, 20], l: [26, 0], n: [-26, 8], lean: 12 }), 1.02) + g("tr", ln("M190 128C236 66 296 62 336 110", TN, 8, 'stroke-dasharray="4 18"')) + g("bl", at(346, 146, ball(34))),
    play: (s) => (A(s, ".at", [RO(-22), RO(-22), RO(4), N], 900, 150, 0, IO), bend(s, ".aa", [200, 200, 150, 104], 900, 150), bend(s, ".ab", [70, 70, 20, 6], 900, 150), A(s, ".bl", [{ transform: "translate(-276px,-60px)", offset: 0 }, { transform: "translate(-276px,-60px)", offset: 0.35 }, { transform: "translate(-160px,-36px) rotate(120deg)", offset: 0.55 }, { transform: "translate(-80px,-74px) rotate(220deg)", offset: 0.76 }, { transform: "rotate(360deg)", offset: 1 }], 1700, 100, 0, "linear"), A(s, ".tr", WIPE("l"), 700, 1000, 0, "linear"), 1900),
  },
  catch: {
    svg: () => g("dg", at(168, 306, `<g transform="rotate(-34)">${dog()}</g>`, 1.5)) + g("bl", at(250, 112, ball(23, R[0]))) + g("tr", ln("M392 14C350 20 312 40 284 76", TN, 8, 'stroke-dasharray="4 16"')) + g("sh", ln("M112 366H196M128 348H176", C[2], 7)),
    play: (s) => (A(s, ".dg", [{ transform: "translate(-60px,96px) rotate(34deg)" }, { transform: "translate(-60px,96px) rotate(34deg)", offset: 0.3 }, { transform: "translate(-20px,20px) rotate(4deg)", offset: 0.6 }, N], 1500, 60, 0, IO), A(s, ".bl", [T(150, -110), T(150, -110, { offset: 0.3 }), N], 1500, 60, 0, "linear"), A(s, ".tr", SHOW, 240, 1200), A(s, ".sh", SHOW, 240, 1100), 1850),
  },
  hit: {
    svg: () => at(130, 372, man({ k: "a", cut: "cap", hair: 0, top: B[1], a: [92, 0], c: [84, 6], l: [26, -6], n: [-24, 10], lean: 6 }), 1.04) + g("bt", at(228, 152, `<g transform="rotate(58)">${p("M-6 20L-15 -112C-15 -134 15 -134 15 -112L6 20z", W[0]) + p("M3 20L8 -128C15 -124 15 -118 15 -112L6 20z", W[1]) + rc(-9, 16, 18, 9, W[2], 3)}</g>`), [214, 160]) + g("bl", at(362, 60, ball(22))) + g("bu", ln("M340 100L322 88M352 116L346 136M374 104L388 118M330 60L312 52", TN, 9)),
    play: (s) => (A(s, ".bt", [RO(-130), RO(-130, { offset: 0.4 }), RO(26, { offset: 0.75 }), N], 1100, 100, 0, IO), bend(s, ".aa", [130, 130, 92], 900, 100), bend(s, ".ac", [120, 120, 84], 900, 100), A(s, ".at", [RO(-10), RO(-10), RO(6), N], 1000, 100), A(s, ".bl", [T(60, 130), T(-20, 60, { offset: 0.62, easing: "linear" }), N], 1200, 100, 0, "linear"), A(s, ".bu", SHOW, 160, 850), A(s, ".bu", [N, SC(1.3), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 300, 900), 1700),
  },
  enter: {
    svg: () => rc(212, 60, 166, 312, W[2], 5) + rc(226, 74, 138, 298, "#F3C9A8") + g("dw", p("M226 74L176 60V372H226z", B[1]) + ci(188, 244, 6, W[0])) + at(268, 372, man({ k: "a", top: G[1], top2: G[2], a: [22, 24], c: [-20, 10], l: [24, 0], n: [-22, 16] }), 0.92) + g("ar", arrow(30, 220, 150, 220, TN, 16)),
    play: (s) => (A(s, ".dw", [SC(-2.8, 0.92), N].map((k) => ({ ...k, transformOrigin: "100% 50%" })), 700, 100, 0, IO), walk(s, "a", -210, 1400, 600, 5), A(s, ".a", SHOW, 260, 600), A(s, ".ar", FROM(-60, 0), 460, 1300), 2100),
  },
  arrive: {
    svg: () => g("rw", rc(16, 346, 368, 20, M[3], 6) + ln("M36 356H368", C[0], 4, 'stroke-dasharray="24 18"')) + g("pl", at(196, 270, plane(), 1.34)) + [150, 236].map((x) => ci(x, 334, 12, K)).join("").replace(/^/, '<g class="_wh">') + "</g>" + g("pn", at(334, 180, pin(1.15, R[0], R[1]))),
    play: (s) => (A(s, ".pl", [{ transform: "translate(-330px,-190px) rotate(16deg)" }, { transform: "translate(-120px,-40px) rotate(8deg)", offset: 0.5 }, { transform: "translate(-40px,0) rotate(-3deg)", offset: 0.75 }, N], 1700, 60, 0, "ease-out"), A(s, ".wh", [T(-40, -10, { opacity: 0 }), T(-40, 0, { opacity: 0, offset: 0.6 }), T(-30, 0, { opacity: 1, offset: 0.76 }), { transform: "none", opacity: 1 }], 1700, 60, 0, "ease-out"), A(s, ".pn", DROP(80), 480, 1500), 2150),
  },
  return: {
    svg: () => rc(176, 60, 204, 312, W[2], 5) + rc(190, 74, 176, 284, W[3]) + [170, 264].map((y) => rc(190, y, 176, 12, W[1])).join("") + [[196, 100, 26, 70, B[1]], [224, 90, 22, 80, G[1]], [250, 104, 30, 66, W[0]], [330, 94, 30, 76, B[0]], [200, 194, 30, 70, P[1]], [234, 186, 24, 78, B[1]], [262, 200, 34, 64, G[0]], [310, 190, 26, 74, C[1]], [200, 288, 28, 70, G[1]], [232, 280, 30, 78, R[1]], [300, 290, 54, 68, B[0]]].map((q) => rc(q[0] as number, q[1] as number, q[2] as number, q[3] as number, q[4] as string, 3)).join("") + g("bk", rc(286, 88, 38, 82, R[0], 3) + rc(292, 100, 26, 8, C[0], 2) + rc(292, 150, 26, 6, C[0], 2)) + g("ar", ln("M34 120C20 260 60 320 138 282", TN, 15) + ln("M108 262L142 280L128 314", TN, 15).replace("M108 262L142 280L128 314", "M104 268L140 281L122 316")) + g("hn", at(96, 128, hand(G[1]), 1)),
    play: (s) => (A(s, ".bk", [T(-190, 0), T(-190, 0, { offset: 0.25 }), T(-20, -4, { offset: 0.8 }), N], 1500, 100, 0, IO), A(s, ".hn", [T(0, 0, { opacity: 0 }), T(0, 0, { opacity: 1, offset: 0.2 }), T(150, 0, { opacity: 1, offset: 0.72 }), { transform: "none", opacity: 1 }], 1700, 100, 0, IO), A(s, ".ar", SHOW, 380, 1500), 2000),
  },
  follow: {
    svg: () => g("dk", at(300, 372, duck(C[0], C[1]), 1.3)) + [[186, 0.62], [112, 0.62], [38, 0.62]].map((q) => g("dl", at(q[0]!, 372, duck(W[0], W[1]), q[1]!))).join("") + g("ar", ln("M30 268H176", TN, 9, 'stroke-dasharray="4 18"') + arrow(186, 268, 214, 268, TN, 11)),
    play: (s) => (A(s, ".dk", [T(-200, 0), T(-150, -8), T(-100, 0), T(-50, -8), N], 1700, 60, 0, "linear"), A(s, ".dl", [T(-260, 0), T(-200, -10), T(-130, 0), T(-60, -10), N], 1700, 160, 130, "linear"), A(s, ".ar", SHOW, 300, 1700), 2250),
  },
  reach: {
    svg: () => at(-64, 0, rc(236, 70, 150, 13, W[1], 4) + ln("M368 83V116M256 83V116", W[2], 8) + g("jr", at(296, 70, rc(-24, -48, 48, 48, S[0], 8) + rc(-22, -26, 44, 24, R[0], 6) + rc(-19, -58, 38, 12, W[2], 4))) + at(164, 366, man({ k: "a", top: B[1], a: [152, 4], c: [20, 10], l: [0, 0], n: [-10, 24], lean: 4, head: -28 }), 1.02) + g("gp", ln("M252 98V136M240 98H264M240 136H264", TN, 7))),
    play: (s) => (A(s, ".a", [T(0, 8), T(0, 8), T(0, -10), T(0, 4), T(0, -12), N], 1700, 150, 0, IO), bend(s, ".aa", [10, 150, 146, 152], 700, 100), A(s, ".gp", SHOW, 260, 1550), 2050),
  },
  stand: {
    svg: () => [[60, 0.86, M[1], "short"], [320, 0.86, M[1], "long"], [386, 0.86, M[1], "short"]].map((q) => g("gr", at((q[0] as number) - (q[0] === 386 ? 0 : 0), 372, man({ k: "g", cut: q[3] as "short", hair: 2, top: M[1], top2: M[2], legs: M[2], legs2: M[3], shoe: M[3], skin: 0 }), 0.86).replace(/#E6B898/g, M[0]).replace(/#D3A07E/g, M[1]))).join("") + at(188, 372, man({ k: "a", top: R[0], top2: R[1], a: [4, 10], c: [-4, 14], l: [3, 0], n: [-4, 0] }), 1.16) + g("ar", arrow(258, 220, 258, 96, TN, 14)),
    play: (s) => (A(s, ".gr", SHOW, 380, 60, 100), A(s, ".a", [T(-24, 82), T(-24, 82, { offset: 0.2 }), N], 1000, 300, 0, IO), bend(s, ".al", [88, 88, 3], 1000, 300), bend(s, ".am", [-88, -88, 0], 1000, 300), bend(s, ".an", [82, 82, -4], 1000, 300), bend(s, ".ao", [-82, -82, 0], 1000, 300), A(s, ".ar", FROM(0, 50), 460, 1050), 1700),
  },
  fall: {
    svg: () => at(-101, 0, at(20, 372, `<g transform="translate(360 0) scale(-1 1)">${steps(6, 46, 40, M[1], M[2])}</g>`) + g("mn", at(268, 236, `<g transform="rotate(104)">${man({ k: "a", top: R[0], top2: R[1], a: [140, 30], c: [100, -30], l: [40, -40], n: [-30, -30], head: -20 })}</g>`, 0.74)) + g("ln", ln("M150 60L184 82M126 96L160 112", TN, 9))),
    play: (s) => (A(s, ".mn", [{ transform: "translate(-150px,-122px) rotate(-104deg)" }, { transform: "translate(-150px,-122px) rotate(-104deg)", offset: 0.2 }, { transform: "translate(-110px,-128px) rotate(-60deg)", offset: 0.45 }, { transform: "translate(-40px,-60px) rotate(-10deg)", offset: 0.75 }, N], 1500, 60, 0, "ease-in"), bend(s, ".aa", [0, 0, 160, 100, 140], 1500, 60), bend(s, ".ac", [0, 0, -60, 160, 100], 1500, 60), A(s, ".ln", SHOW, 240, 1300), 1800),
  },
  jump: {
    svg: () => at(286, 372, table(200, 150)) + g("ct", at(196, 176, `<g transform="rotate(-24)">${cat()}</g>`, 1.14)) + dr("M44 350C50 250 74 190 116 160", TN, 9),
    play: (s) => (A(s, ".ct", [{ transform: "translate(-110px,190px) rotate(24deg)" }, { transform: "translate(-110px,196px) rotate(24deg) scale(1.06,.86)", offset: 0.3 }, { transform: "translate(-80px,90px) rotate(-14deg)", offset: 0.55 }, { transform: "translate(-20px,10px)", offset: 0.85 }, N], 1500, 60, 0, "ease-out"), A(s, ".dr", DRAW, 600, 900), 1750),
  },
  climb: {
    svg: () => at(-55, 0, p("M286 372C296 260 290 150 292 40H346C346 150 344 260 364 372z", W[2]) + p("M326 40H346C346 150 344 260 364 372H338C330 260 328 150 326 40z", W[3]) + ln("M300 230L226 196M334 170L386 142M300 120L236 92", W[2], 17) + [[318, 26, 62], [250, 60, 42], [380, 74, 40], [216, 176, 34]].map((q) => ci(q[0]!, q[1]!, q[2]!, G[1])).join("") + ci(336, 40, 44, G[2]) + at(232, 340, man({ k: "a", top: R[0], top2: R[1], a: [156, 10], c: [120, 30], l: [74, -60], n: [16, -30], lean: 6, head: -24 }), 0.88) + g("ar", arrow(116, 300, 116, 150, TN, 15))),
    play: (s) => (A(s, ".a", [T(-10, 100), T(-6, 66), T(-6, 66), T(-3, 32), T(-3, 32), N], 1800, 60, 0, IO), bend(s, ".aa", [120, 160, 120, 160, 130, 156], 1800, 60), bend(s, ".ac", [160, 120, 160, 120, 150, 120], 1800, 60), bend(s, ".al", [20, 74, 20, 74, 30, 74], 1800, 60), bend(s, ".an", [74, 16, 74, 16, 60, 16], 1800, 60), A(s, ".ar", FROM(0, 70), 700, 700), 1950),
  },
  touch: {
    svg: () => g("st", rc(196, 210, 190, 162, M[3], 10) + rc(210, 258, 162, 100, M[1], 8) + rc(224, 274, 134, 68, "#2A2F38", 5) + rc(232, 312, 118, 24, "#D98055", 4, 'opacity=".75"') + [230, 262, 294, 326, 356].map((x) => ci(x, 234, 8, M[0])).join("") + rc(186, 200, 210, 14, M[2], 5)) + g("ht", el(290, 198, 66, 9, R[0])) + g("wv", steam(268, 172, 3, 24, TN)) + g("hn", at(140, 186, `<g transform="rotate(14)">${p("M-130 -20H-40C-20 -34 6 -34 24 -28L108 -16C122 -14 122 6 108 6L40 2C46 14 34 26 20 24C-10 34 -30 24 -40 18H-130z", SKIN[0][0]) + ln("M40 2H12", SKIN[0][1], 5) + rc(-140, -26, 66, 50, B[1], 6) + rc(-84, -28, 16, 54, C[0], 4)}</g>`)),
    play: (s) => (A(s, ".st", FROM(0, 30), 360, 60), A(s, ".ht", SHOW, 300, 300), A(s, ".hn", [T(-120, -40, { opacity: 0 }), T(-60, -26, { opacity: 1, offset: 0.3 }), T(0, 0, { offset: 0.7 }), T(0, 0, { offset: 0.8 }), T(-14, -10, { offset: 0.88 }), N], 1500, 250, 0, IO), A(s, ".st ~ .wv", SHOW, 300, 600), 1950),
  },
  build: {
    svg: () => at(56, 372, bricks(5, 7, 46, 26)) + g("rf", p("M36 192L172 96L308 192z", B[1]) + p("M172 96L308 192H220z", B[2])) + g("dd", rc(146, 268, 50, 104, W[2], 4) + ci(186, 322, 4, W[0])) + at(348, 372, man({ k: "a", cut: "cap", hair: 3, top: G[1], top2: G[2], a: [78, 20], c: [30, 40] }), 0.82, -0.82) + g("tr", at(284, 224, p("M-34 0L6 -14V14z", M[1]) + ln("M6 0H26", M[2], 6) + rc(24, -5, 24, 10, W[2], 4))),
    play: (s) => (A(s, ".bk", DROP(40), 240, 100, 32), A(s, ".tr", [T(0, 90), T(-10, 60), T(0, 60), T(-10, 20), T(0, 20), N], 1500, 100), A(s, ".dd", RISE, 340, 1350), A(s, ".rf", DROP(90), 480, 1550), 2150),
  },
  break: {
    svg: () => rc(70, 40, 260, 332, W[1], 6) + rc(86, 56, 228, 300, S[0]) + p("M86 56H200L160 130L186 176L130 210L150 260L86 300zM314 56H236L250 120L230 150L276 190L250 250L290 300L240 356H314zM86 356H180L200 300L160 290z", "#ffffff55") + p("M200 128L228 158L264 152L244 188L268 220L228 218L214 256L192 220L150 232L168 196L140 166L180 164z", "#1D2330") + ln("M200 128L190 56M264 152L314 110M268 220L314 250M214 256L226 356M150 232L86 280M140 166L86 140", "#FFFDF8", 4) + rc(193, 56, 0, 300, W[1]) + g("bl", at(200, 192, ball(28))) + g("sh", p("M110 372L122 346L140 372z", S[0]) + p("M250 372L270 350L282 372z", S[1]) + p("M176 372L190 356L200 372z", B[0]) + p("M330 372L342 340L360 372z", S[0]) + p("M36 372L56 350L62 372z", S[1])) + g("ok", rc(86, 56, 228, 300, S[0]) + p("M120 56H170L110 160H86V116z", "#ffffff66"), undefined, 'opacity="0"'),
    play: (s) => (A(s, ".ok", [{ opacity: 1 }, { opacity: 1, offset: 0.97 }, { opacity: 0 }], 900, 0, 0, "linear"), A(s, ".bl", [{ transform: "translate(-150px,150px) scale(2.4)", opacity: 0 }, { transform: "translate(-130px,120px) scale(2.2)", opacity: 1, offset: 0.2 }, { transform: "none", opacity: 1 }], 840, 60, 0, "ease-in"), A(s, ".sh", FROM(0, -130), 460, 880, 0, "ease-in"), 1650),
  },
  fix: {
    svg: () => g("bk", at(190, 372, bike(B[1]), 1.36)) + g("wr", at(204, 292, `<g transform="rotate(-124)">${rc(-8, -10, 16, 120, M[0], 6) + p("M-26 -54C-32 -28 -16 -6 0 -6S32 -28 26 -54L11 -36H-11z", M[0])}</g>`, 1), [179, 309]) + g("ok", tick(352, 96, 28, G[1], 15)),
    play: (s) => (A(s, ".bk", FROM(-40, 0), 380, 60), A(s, ".cn", [RO(26, { opacity: 0.8 }), RO(26, { offset: 0.6 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "0 50%" })), 1300, 60), A(s, ".wr", [RO(-24), RO(14), RO(-24), RO(14), RO(-10), N], 1300, 300), A(s, ".w1", [RO(0), RO(0, { offset: 0.1 }), RO(360)], 800, 1450, 0, "ease-out"), A(s, ".ok .dr", DRAW, 320, 1750), 2300),
  },
  cut: {
    svg: () => rc(16, 340, 368, 24, W[2], 8) + g("bd", at(140, 340, p("M-104 0C-120 -20 -118 -70 -100 -82C-106 -110 -50 -118 0 -118H70V0z", W[0]) + ln("M-66 -112L-50 -82M-28 -116L-12 -86M12 -118L28 -88", W[2], 6))) + p("M210 340V222C236 214 244 236 238 256C246 280 246 324 236 340z", "#EFC9A0").replace("<path", '<path transform="translate(0 0)"') + [[276, 12], [328, 24]].map((q) => g("sl", at(q[0]!, 340, `<g transform="rotate(${q[1]})">${p("M-16 0V-104C-8 -120 20 -118 18 -88C24 -60 24 -20 16 0z", W[0]) + p("M-16 0V-98C-10 -108 10 -106 8 -84C14 -58 14 -20 8 0z", "#EFC9A0")}</g>`))).join("") + g("kn", at(252, 176, `<g transform="rotate(180)">${knife(230)}</g>`)),
    play: (s) => (A(s, ".bd", FROM(-40, 0), 360, 60), A(s, ".kn", [T(0, -70, { opacity: 0 }), T(0, -60, { opacity: 1, offset: 0.15 }), T(0, 46, { offset: 0.35 }), T(0, -40, { offset: 0.5 }), T(0, 46, { offset: 0.7 }), N], 1900, 250, 0, IO), A(s, ".sl", (i) => [{ transform: `translateX(${i ? -90 : -40}px) rotate(${i ? -24 : -12}deg)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: "none", opacity: 1 }], 480, 950, 680), 2250),
  },
  cover: {
    svg: () => g("pt", at(200, 372, pot(R[0], R[1], false), 1.6)) + g("so", el(200, 238, 128, 12, "#D98055")) + g("lid", at(200, 372, p("M-90 -84C-84 -116 84 -116 90 -84z", M[1]) + rc(-94, -90, 188, 10, M[2], 5) + rc(-13, -124, 26, 16, M[3], 6), 1.6)) + g("s1", steam(200, 172, 3, 46, C[2]), undefined, 'opacity="0"') + g("hn", at(200, 142, `<g transform="rotate(90)">${hand(B[1])}</g>`, 1)),
    play: (s) => (A(s, ".pt", FROM(0, 30), 360, 60), A(s, ".s1", [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 1100, 300, 0, "linear"), A(s, ".lid", [T(0, -190, { opacity: 0 }), T(0, -150, { opacity: 1, offset: 0.3 }), T(0, 0, { offset: 0.9 }), N], 1200, 600, 0, IO), A(s, ".hn", [T(0, -190, { opacity: 0 }), T(0, -150, { opacity: 1, offset: 0.3 }), T(0, 0, { offset: 0.9 }), N], 1200, 600, 0, IO), 2000),
  },
};
