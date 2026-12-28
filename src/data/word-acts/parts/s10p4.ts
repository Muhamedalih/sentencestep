/* Stage 10, part 4: big and small, fair and strange, here and abroad */
import { A, at, B, C, ci, dr, DRAW, DROP, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { arrow, bankHouse, bolt, brain, briefcase, bust, capsule, car, cash, castle, clock, cross, firework, gear, globe, heart, hourglass, iraq, jeans, leaf, moon, openBook, pin, pine, plane, plug, popcorn, portrait, priceTag, ship, shoe, star, store, suit, tick, tower, tv, washer } from "../props";

const slice = (w: number) => p(`M${-w} 0V${-w * 0.62}H${w}V0z`, "#FFFAF2") + rc(-w, -w * 0.4, w * 2, w * 0.14, P[0]) + p(`M${-w} ${-w * 0.62}C${-w * 0.6} ${-w * 0.9} ${w * 0.7} ${-w * 0.9} ${w} ${-w * 0.62}V${-w * 0.5}H${-w}z`, R[0]) + ci(0, -w * 0.92, w * 0.17, R[2]);
const tri = (a: string, b: string, c: string) => rc(-3, -92, 6, 92, W[1], 2) + rc(3, -90, 62, 14, a) + rc(3, -76, 62, 14, b) + rc(3, -62, 62, 14, c);
const scar = (x: number, y: number, s = 1) => ln(`M${x} ${y}L${x + 20 * s} ${y + 34 * s}M${x + 1 * s} ${y + 14 * s}L${x + 14 * s} ${y + 7 * s}M${x + 7 * s} ${y + 27 * s}L${x + 21 * s} ${y + 19 * s}`, R[1], 4.5 * s);

export const PICS: Record<string, Pic> = {
  significant: {
    svg: () => rc(24, 350, 250, 12, M[2], 3) + g("b1", rc(48, 62, 86, 288, B[1], 5) + tx(91, 112, "90", "#FFFAF2", 48)) + g("b2", rc(162, 286, 86, 64, R[0], 5) + tx(205, 336, "20", "#FFFAF2", 48)) + g("ar", p("M286 66H342V214H380L314 300L248 214H286z", TN)),
    play: (s) => (A(s, ".b1", RISE, 480, 60), A(s, ".b2", [SC(1, 4.5, { opacity: 0 }), SC(1, 4.5, { opacity: 1 }), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 450, 0, IO), A(s, ".ar", [T(0, -90, { opacity: 0 }), T(0, 10, { opacity: 1 }), N], 560, 1050), 1750),
  },
  essential: {
    svg: () => g("dp", p("M200 18C252 100 312 168 312 244A112 112 0 0 1 88 244C88 168 148 100 200 18z", B[0]) + p("M200 18C252 100 312 168 312 244A112 112 0 0 1 200 356C262 330 268 236 200 18z", B[1])) + g("pl", p("M136 300C160 282 240 282 264 300C250 328 226 342 200 342S150 328 136 300z", W[3]) + ln("M200 296V214", G[2], 9) + at(200, 236, leaf(G[0], G[1]), 0.92, 0.92, 54) + at(200, 256, leaf(G[0], G[1]), 0.8, 0.8, -56)) + g("ht", at(334, 96, heart(30))),
    play: (s) => (A(s, ".dp", DROP(120), 560, 60), A(s, ".pl", RISE, 760, 650), A(s, ".ht", POP, 400, 1300), A(s, ".ht", [N, SC(1.16), N], 340, 1650), 2050),
  },
  efficient: {
    svg: () => g("ws", at(112, 344, washer(), 1.16)) + [["A", 60, G[1]], ["B", 84, G[0]], ["C", 108, P[0]], ["D", 132, R[0]]].map((q, i) => g("r", p(`M222 ${66 + i * 50}h${q[1]}l18 19l-18 19h-${q[1]}z`, q[2] as string) + tx(238, 96 + i * 50, q[0] as string, "#FFFAF2", 29))).join("") + g("me", p("M390 60H336L314 85L336 110H390z", K) + tx(360, 97, "A", "#FFFAF2", 35)) + g("bo", at(258, 316, plug(M[1]), 0.8) + at(340, 316, bolt(G[0]), 0.6)),
    play: (s) => (A(s, ".ws", RISE, 420, 60), A(s, ".wt", [RO(0), RO(360)], 1500, 400, 0, "linear"), A(s, ".r", WIPE("l"), 320, 450, 120), A(s, ".me", FROM(50, 0), 420, 1100), A(s, ".bo", POP, 400, 1450), 1950),
  },
  effective: {
    svg: () => g("a", at(94, 372, portrait({ hair: 0, cut: "short", mouth: "sad", eyes: "shut", brows: "sad", shirt: M[2] }), 0.68) + ln("M30 178L14 160M58 156L50 134M150 168L168 152", TN, 9) + at(150, 200, bolt(R[0]), 0.34)) + g("pi", at(200, 122, `<g transform="rotate(-32)">${capsule()}</g>`, 1.05)) + g("ar", arrow(160, 230, 240, 230, TN, 14)) + g("b", at(306, 372, portrait({ hair: 0, cut: "short", mouth: "smile", eyes: "open", shirt: G[1] }), 0.68)) + g("tk", ci(362, 172, 25, G[1]) + tick(362, 172, 12, "#FFFAF2", 8)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".pi", DROP(70), 460, 450), A(s, ".ar", FROM(-40, 0), 400, 850), A(s, ".b", FROM(-40, 0), 440, 1100), A(s, ".tk", POP, 380, 1450), 1850),
  },
  appropriate: {
    svg: () => rc(20, 34, 360, 10, M[1], 5) + g("a", at(112, 74, suit(B[2], B[3], R[0]), 1.0)) + g("b", at(296, 78, ln("M-46 0H46M0 0V-14C0 -20 9 -20 9 -28C9 -36 -4 -38 -8 -31", M[1], 6) + jeans(B[0], B[1]), 1.0)) + g("tk", ci(112, 330, 38, G[1]) + tick(112, 330, 19, "#FFFAF2", 12)) + g("xx", ci(296, 330, 38, R[0]) + cross(296, 330, 14, "#FFFAF2", 11)),
    play: (s) => (A(s, ".a", DROP(60), 440, 60), A(s, ".b", DROP(60), 440, 250), A(s, ".a", [RO(0), RO(4), RO(-3), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 600, 500), A(s, ".b", [RO(0), RO(4), RO(-3), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 600, 690), A(s, ".tk", POP, 400, 1050), A(s, ".xx", POP, 400, 1350), 1800),
  },
  suitable: {
    svg: () => g("tv", at(232, 190, tv(rc(-84, -48, 168, 92, R[0], 4) + tx(0, 24, "18+", "#FFFAF2", 70), K), 1.3)) + g("k", at(52, 372, man({ k: "a", cut: "short", hair: 0, top: G[1], a: [30, 60], c: [20, 40], child: true }), 0.8)) + g("no", ci(318, 306, 54, R[0]) + rc(284, 296, 68, 20, "#FFFAF2", 4)),
    play: (s) => (A(s, ".tv", SHOW, 340, 60), walk(s, "k", -90, 700, 250, 3), A(s, ".no", [SC(1.8, 1.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 400, 1050), 1700),
  },
  reasonable: {
    svg: () => g("sh", at(176, 344, shoe(), 2.0)) + g("tg", at(196, 108, priceTag("$20", G[1], 112), 1.42)) + g("ol", at(40, 60, priceTag("$90", M[1], 96), 0.9) + ln("M44 78L138 44", R[0], 9)),
    play: (s) => (A(s, ".sh", POP, 420, 60), A(s, ".ol", SHOW, 340, 450), A(s, ".tg", DROP(80), 460, 900), A(s, ".tg", [RO(0), RO(6), RO(-4), N].map((k) => ({ ...k, transformOrigin: "0 50%" })), 460, 1350), 1850),
  },
  fair: {
    svg: () => rc(192, 74, 16, 270, W[1], 4) + rc(120, 340, 160, 24, W[2], 5) + g("bm", rc(52, 78, 296, 14, W[1], 6) + ci(200, 84, 18, W[2]) + g("pn", ln("M72 88L22 222M72 88L122 222", M[1], 5) + p("M12 222H132C128 250 100 262 72 262S16 250 12 222z", M[2]) + at(72, 222, slice(42))) + g("pn", ln("M328 88L278 222M328 88L378 222", M[1], 5) + p("M268 222H388C384 250 356 262 328 262S272 250 268 222z", M[2]) + at(328, 222, slice(42))), [200, 84]) + g("tk", tick(200, 34, 22, G[0], 13)),
    play: (s) => (A(s, ".bm", [RO(-12, { opacity: 0 }), RO(-12, { opacity: 1 }), RO(9), RO(-5), RO(2), { transform: "none", opacity: 1 }], 1500, 60, 0, IO), A(s, ".tk", POP, 420, 1400), 1850),
  },
  equal: {
    svg: () => g("a", at(76, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: B[1], a: [-14, 8], c: [-14, 8] }), 0.94)) + g("b", at(324, 372, man({ f: true, k: "b", cut: "long", hair: 0, top: R[0], a: [-14, 8], c: [-14, 8] }), 0.94)) + g("m1", at(164, 366, cash(5, 78), 0.9)) + g("m2", at(236, 366, cash(5, 78), 0.9)) + g("eq", rc(156, 172, 88, 18, TN, 7) + rc(156, 208, 88, 18, TN, 7)),
    play: (s) => (A(s, ".a", FROM(-40, 0), 420, 60), A(s, ".b", FROM(40, 0), 420, 60), A(s, ".m1", DROP(90), 460, 500), A(s, ".m2", DROP(90), 460, 750), A(s, ".eq", POP, 440, 1200), 1700),
  },
  legal: {
    svg: () => rc(0, 336, 400, 30, M[3], 3) + g("sg", rc(80, 120, 10, 220, M[1], 3) + rc(28, 26, 114, 114, B[1], 14) + tx(85, 116, "P", "#FFFAF2", 94)) + g("cr", at(258, 346, car(R[0], R[1]), 1.12)) + g("gv", ci(306, 104, 52, G[1]) + tick(306, 104, 25, "#FFFAF2", 15)),
    play: (s) => (A(s, ".sg", RISE, 420, 60), A(s, ".cr", [T(240, 0, { opacity: 0 }), T(180, 0, { opacity: 1, offset: 0.15 }), N], 1000, 350, 0, "ease-out"), A(s, ".gv", POP, 440, 1300), 1750),
  },
  complex: {
    svg: () => g("br", at(200, 186, brain(), 2.4)) + g("ge", at(130, 156, gear(27, B[0], B[1]))) + g("gf", at(196, 214, gear(34, C[0], C[2]))) + g("gd", at(272, 158, gear(24, R[0], R[1]))) + g("ln", ln("M130 156L196 214L272 158M196 214V278M130 156L106 206M272 158L304 206", B[3], 5) + [[196, 278], [106, 206], [304, 206]].map((q) => ci(q[0]!, q[1]!, 9, B[3])).join("")),
    play: (s) => (A(s, ".br", POP, 480, 60), A(s, ".ln", WIPE("l"), 600, 450), A(s, ".ge", POP, 380, 700), A(s, ".gf", POP, 380, 850), A(s, ".gd", POP, 380, 1000), A(s, ".br", [N, SC(1.03), N], 500, 1300), 1850),
  },
  confusing: {
    svg: () => g("pp", rc(44, 24, 190, 256, C[0], 5) + tx(139, 62, "1  2  3 ?", K, 28) + `<path d="M74 100C200 80 210 150 110 140S70 210 170 200S220 120 150 176S60 190 96 240S200 250 196 216" fill="none" stroke="${B[1]}" stroke-width="7" stroke-linecap="round"/>` + p("M182 226L198 200L210 230z", B[1])) + g("a", at(296, 372, portrait({ hair: 1, cut: "short", mouth: "sad", eyes: "side", brows: "sad", shirt: G[1] }), 0.82)) + [[250, 128, 52], [306, 86, 70], [364, 126, 52]].map((q) => g("q", tx(q[0]!, q[1]!, "?", TN, q[2]!))).join(""),
    play: (s) => (A(s, ".pp", FROM(-40, 0), 420, 60), A(s, ".a", SHOW, 340, 350), A(s, ".a", [N, RO(5), RO(-5), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 750, 0, IO), A(s, ".q", POP, 360, 900, 180), 1850),
  },
  surprising: {
    svg: () => g("sc", rc(24, 18, 352, 150, K, 6) + rc(34, 28, 332, 130, B[3], 4) + tx(200, 92, "THE END", "#FFFAF2", 56)) + g("a", at(200, 372, portrait({ hair: 0, cut: "long", mouth: "oh", eyes: "wide", brows: "up", shirt: R[0] }), 0.88)) + g("ln", ln("M86 230L60 216M80 272H50M314 230L340 216M320 272H350", TN, 10)) + g("pc", at(330, 372, popcorn(), 0.6)),
    play: (s) => (A(s, ".sc", SHOW, 340, 60), A(s, ".pc", SHOW, 300, 200), A(s, ".a", [T(0, 40, { opacity: 0 }), T(0, 0, { opacity: 1, offset: 0.35 }), T(0, 0, { offset: 0.6 }), T(0, -20, { offset: 0.75 }), N], 1300, 250), A(s, ".pc", [N, T(0, -30), N], 460, 1050), A(s, ".ln", POP, 360, 1200), 1750),
  },
  impressive: {
    svg: () => g("a", at(88, 316, bust({ cut: "long", hair: 1, top: R[0] }), 1.12)) + g("bb", rc(28, 38, 188, 142, C[0], 14) + p("M84 176L78 212L122 176z", C[0]) + tx(122, 84, "Hello!", B[1], 41) + rc(50, 100, 144, 11, C[2], 5) + rc(50, 122, 144, 11, C[2], 5) + rc(50, 144, 96, 11, C[2], 5)) + g("b", at(306, 372, portrait({ hair: 0, cut: "short", mouth: "oh", eyes: "wide", brows: "up", shirt: B[1] }), 0.74)) + [0, 1, 2].map((i) => g("s", at(258 + i * 46, 108 - (i === 1 ? 14 : 0), star(i === 1 ? 24 : 18, TN)))).join(""),
    play: (s) => (A(s, ".a", FROM(-30, 0), 400, 60), A(s, ".bb", POP, 440, 400), A(s, ".b", FROM(40, 0), 420, 750), A(s, ".b", [N, T(0, -12), N], 360, 1200), A(s, ".s", POP, 340, 1200, 130), 1850),
  },
  interesting: {
    svg: () => g("gw", p("M88 268L40 60H360L312 268z", "#F3C9A8", 'opacity=".2"')) + g("bk", at(200, 372, openBook(R[0]), 1.5)) + g("w", at(116, 230, castle(M[1], M[2]), 0.5) + at(292, 214, ship(), 0.42) + at(200, 100, moon(30)) + at(262, 88, star(13, TN)) + at(140, 78, star(10, TN)) + at(206, 236, pine(), 0.44)),
    play: (s) => (A(s, ".bk", POP, 420, 60), A(s, ".gw", [{ opacity: 0, transform: "scaleY(.2)" }, { opacity: 1, transform: "none" }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 600, 400), A(s, ".w", [{ transform: "translateY(120px) scale(.2)", opacity: 0 }, { transform: "translateY(-8px) scale(1.04)", opacity: 1 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 650, 0, IO), A(s, ".w", [N, T(0, -8), N], 500, 1550), 2100),
  },
  sudden: {
    svg: () => g("bm", p("M214 10L236 56L288 26L278 78L336 74L300 112L348 146L290 150L296 200L250 168L214 208L196 162L142 186L158 140L104 126L156 104L132 56L184 70z", TN) + tx(226, 130, "BANG!", "#FFFAF2", 48, 'transform="rotate(-6 226 130)"')) + g("bb", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "cry", eyes: "shut", brows: "sad", tears: true, shirt: S[1] }), 0.56)) + g("cr", rc(66, 250, 268, 10, W[1], 4) + [76, 112, 148, 184, 216, 252, 288, 324].map((x) => rc(x - 5, 256, 10, 96, W[1], 3)).join("") + rc(60, 344, 280, 14, W[2], 4) + rc(66, 240, 12, 132, W[2], 3) + rc(322, 240, 12, 132, W[2], 3)),
    play: (s) => (A(s, ".cr", SHOW, 300, 60), A(s, ".bb", [T(0, 60, { opacity: 0 }), T(0, 60, { opacity: 0, offset: 0.5 }), T(0, -8, { opacity: 1, offset: 0.8 }), { transform: "none", opacity: 1 }], 1500, 60), A(s, ".bm", [SC(0, 0, { opacity: 0 }), SC(1.25, 1.25, { opacity: 1 }), { transform: "none", opacity: 1 }], 320, 700), A(s, ".bb", SHAKE(4), 460, 1560), 2050),
  },
  constant: {
    svg: () => g("wd", rc(36, 20, 190, 168, C[0], 5) + rc(48, 32, 166, 144, B[3], 2) + at(98, 170, tower(44, 92, B[2], B[2], 2, 26)) + at(94, 176, car(R[0], R[1]), 0.36) + at(172, 176, car(C[0], C[2]), 0.36) + rc(126, 32, 10, 144, C[0])) + g("wv", ln("M14 224L34 224L46 200L64 248L82 200L100 248L118 200L136 248L154 200L172 248L190 200L208 248L226 200L244 248L262 200L280 248L298 200L316 248L334 200L346 224H386", TN, 9)) + g("a", rc(56, 316, 288, 52, "#FFFAF2", 24) + at(200, 372, portrait({ hair: 1, cut: "short", mouth: "sad", eyes: "open", brows: "sad", shirt: B[1] }), 0.46)) + g("cl", at(310, 104, clock(58, 3, 0, B[1]))),
    play: (s) => (A(s, ".wd", SHOW, 320, 60), A(s, ".a", SHOW, 320, 200), A(s, ".wv", WIPE("l"), 800, 450, 0, "linear"), A(s, ".wv", [T(0, 0), T(-36, 0), T(0, 0), T(-36, 0), N], 1100, 1200, 0, "linear"), A(s, ".cl", POP, 380, 600), A(s, ".mh", [RO(0), RO(360)], 1200, 1000, 0, "linear"), 2300),
  },
  temporary: {
    svg: () => g("bc", at(122, 252, briefcase(), 1.36)) + g("hg", at(312, 150, hourglass(0.3), 0.7)) + g("br", rc(30, 292, 340, 20, M[3], 8)) + g("fi", rc(30, 292, 256, 20, TN, 8)) + g("e", rc(280, 272, 12, 60, R[0], 3) + tx(66, 356, "JUN", M[1], 32) + tx(288, 366, "SEP", TN, 38)),
    play: (s) => (A(s, ".bc", DROP(50), 420, 60), A(s, ".hg", POP, 420, 300), A(s, ".br", SHOW, 280, 450), A(s, ".fi", WIPE("l"), 900, 600, 0, "linear"), A(s, ".e", POP, 380, 1400), 1800),
  },
  permanent: {
    svg: () => g("a", at(96, 340, portrait({ hair: 1, cut: "short", mouth: "calm", eyes: "open", shirt: B[1] }), 0.74) + scar(118, 218, 1)) + g("ar", arrow(180, 200, 224, 200, TN, 13)) + g("b", at(306, 340, portrait({ hair: 2, cut: "short", mouth: "calm", eyes: "open", shirt: G[1] }), 0.74) + ln("M262 184H282M326 184H348M270 240C266 250 268 256 270 260M342 240C346 250 344 256 342 260", "#B98A66", 3) + scar(328, 218, 1)) + tx(96, 384, "20", M[1], 38) + tx(306, 384, "70", M[1], 38),
    play: (s) => (A(s, ".a", SHOW, 380, 60), A(s, ".ar", FROM(-30, 0), 400, 600), A(s, ".b", [T(-210, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 850, 0, IO), 1700),
  },
  previous: {
    svg: () => g("ol", rc(20, 122, 168, 176, M[2], 8) + at(104, 270, bankHouse(), 0.66)) + g("nw", rc(218, 84, 164, 214, C[0], 8) + at(300, 276, store("SHOP", R[0], "", 260, 230, 50), 0.54)) + g("ar", `<path d="M292 330C270 372 150 372 116 326" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + p("M92 340L104 302L138 322z", TN)) + g("w", at(300, 58, briefcase(W[2], W[3]), 0.36)),
    play: (s) => (A(s, ".nw", POP, 420, 60), A(s, ".w", SHOW, 300, 400), A(s, ".ar", WIPE("r"), 560, 650, 0, IO), A(s, ".ol", [T(60, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 1100), 1700),
  },
  global: {
    svg: () => g("gl", at(200, 200, globe(112))) + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => g("w", `<g transform="translate(200 200) rotate(${a}) translate(0 -152)">${ln("M-10 18C-22 6 2 -4 -8 -18M12 18C0 6 24 -4 14 -18", TN, 8)}</g>`)).join(""),
    play: (s) => (A(s, ".gl", POP, 480, 60), A(s, ".gl", [RO(0), RO(-8), RO(6), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 1100, 550, 0, IO), A(s, ".w", SHOW, 280, 600, 110), 1800),
  },
  international: {
    svg: () => g("sc", at(200, 268, rc(-104, -118, 208, 118, C[0]) + p("M10 -118H104V0H10z", C[1]) + p("M-118 -114L0 -172L118 -114z", B[1]) + p("M0 -172L118 -114H0z", B[2]) + rc(-20, -56, 40, 56, B[2], 2) + [-84, -50, 32, 66].map((x) => rc(x, -92, 22, 30, B[0], 2)).join(""), 1)) + [[24, 176, G[1], "#FFFAF2", B[0]], [64, 128, R[0], "#FFFAF2", K], [270, 116, B[1], "#FFFAF2", R[0]], [322, 168, "#FFFAF2", R[0], "#FFFAF2"]].map((q) => g("f", at(q[0] as number, q[1] as number, tri(q[2] as string, q[3] as string, q[4] as string), 1))).join("") + [0, 1, 2, 3, 4].map((i) => g("k", at(56 + i * 72, 314, bust({ cut: (["long", "short", "bun", "short", "long"] as const)[i]!, hair: [3, 1, 1, 0, 1][i]!, skin: ([0, 2, 1, 0, 2] as const)[i]!, top: [R[0], G[1], P[0], B[0], W[0]][i]! }), 0.92))).join(""),
    play: (s) => (A(s, ".sc", RISE, 480, 60), A(s, ".f", FROM(0, 60), 400, 500, 110), A(s, ".k", FROM(0, 40), 380, 850, 110), 1850),
  },
  national: {
    svg: () => g("dy", rc(50, 128, 196, 214, C[0], 10) + rc(50, 128, 196, 54, R[0], 10) + tx(148, 166, "HOLIDAY", "#FFFAF2", 35) + at(140, 316, tri(R[0], M[0], K), 1.24) + ln("M92 120V142M204 120V142", M[1], 9)) + g("f1", at(306, 104, firework(58, TN))) + g("f2", at(120, 62, firework(40, B[0]))) + g("f3", at(328, 254, firework(40, P[0]))),
    play: (s) => (A(s, ".dy", DROP(50), 440, 60), A(s, ".f1", POP, 440, 550), A(s, ".f2", POP, 420, 850), A(s, ".f3", POP, 420, 1100), A(s, ".f1", [N, SC(1.1), N], 460, 1350), 1900),
  },
  foreign: {
    svg: () => g("a", at(196, 372, portrait({ hair: 0, cut: "long", mouth: "smile", eyes: "open", shirt: B[1] }), 0.8)) + g("b", rc(14, 122, 138, 58, R[0], 12) + p("M108 176L138 206L134 170z", R[0]) + tx(83, 162, "Bonjour", "#FFFAF2", 31)) + g("b", rc(134, 24, 118, 60, G[1], 12) + p("M178 80L194 108L210 80z", G[1]) + tx(193, 66, "Hola", "#FFFAF2", 38)) + g("b", rc(240, 122, 154, 58, P[1], 12) + p("M292 176L262 206L266 170z", P[1]) + tx(318, 162, "Merhaba", "#FFFAF2", 29)),
    play: (s) => (A(s, ".a", SHOW, 380, 60), A(s, ".b", POP, 440, 500, 330), 1800),
  },
  domestic: {
    svg: () => g("mp", at(196, 200, iraq(340, G[0]))) + g("wy", dr("M226 190C288 190 318 240 330 296", "#FFFAF2", 7)) + g("p1", at(223, 192, pin(1), 0.62) + rc(76, 146, 124, 40, C[0], 7) + tx(138, 175, "Baghdad", K, 26)) + g("p2", at(332, 300, pin(1), 0.62) + rc(212, 312, 96, 42, R[0], 7) + tx(260, 342, "Basra", "#FFFAF2", 28)) + g("pl", at(288, 214, `<g transform="rotate(46)">${plane("var(--pw,#FFFAF2)", R[0])}</g>`, 0.36)),
    play: (s) => (A(s, ".mp", POP, 460, 60), A(s, ".p1", DROP(60), 420, 500), A(s, ".p2", DROP(60), 420, 700), A(s, ".wy .dr", DRAW, 700, 1000, 0, IO), A(s, ".pl", [T(-74, -34, { opacity: 0 }), T(-60, -34, { opacity: 1, offset: 0.2 }), N], 800, 1000, 0, IO), 1950),
  },
};
