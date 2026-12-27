/* Stage 1, part 2: time, people, life, home */
import { A, B, C, DRAW, DROP, FROM, G, HAIR, IO, K, M, N, NO, P, POP, R, RISE, RO, S, SC, SHOW, SKIN, T, TN, W, WIPE, at, bend, ci, clip, el, g, ln, man, p, rc, tx, walk, type Pic } from "../kit";
import { bush, clock, flower, glass, house, moon, page, sun, tree, win } from "../props";

/** A child: a person drawn smaller, with a bigger head. */
const kid = (o: Parameters<typeof man>[0], s = 0.62) => man({ bare: true, legs: B[2], legs2: B[3], ...o, k: o?.k ?? "c" }).replace(/^/, `<g transform="scale(${s})">`) + "</g>";
const days = ["S", "M", "T", "W", "T", "F", "S"];
/** One of the four seasons' trees. */
const season = (crown: string, extra = "") => ln("M0 0V-58M0 -36L-20 -60M0 -44L18 -66", "#8A5A44", 9) + crown + extra;
const crown = (a: string, b: string) => ci(-20, -76, 24, a) + ci(20, -78, 24, b) + ci(0, -98, 27, a);
export const PICS: Record<string, Pic> = {
  time: {
    svg: () => g("cl", at(200, 200, clock(168, 5, 0))),
    play: (s) => (A(s, ".cl", POP, 460), A(s, ".mh", [RO(-720), RO(0)], 1700, 420, 0, IO), A(s, ".hh", [RO(90), RO(150)], 1700, 420, 0, IO), A(s, ".cl", [N, RO(-3), RO(3), RO(-2), N], 420, 2120), 2550),
  },
  year: {
    svg: () => ln("M200 60A140 140 0 1 1 199.900 60", "var(--pc2,#CDB8A0)", 7, 'pathLength="1" class="_dr"') + g("t1", at(200, 142, season(crown(G[0], G[1]), [[-22, -80], [6, -104], [22, -74]].map((q) => ci(q[0]!, q[1]!, 7, P[0])).join("")), 1)) + g("t2", at(330, 262, season(crown(G[1], G[2])), 1)) + g("t3", at(200, 382, season(crown("#C97A4E", R[0])), 1)) + g("t4", at(70, 262, season(ln("M0 -58V-96M0 -66L-26 -92M0 -70L24 -98M-12 -78L-14 -98M12 -84L10 -102", "#8A5A44", 6) + [[-26, -96], [0, -100], [24, -102]].map((q) => el(q[0]!, q[1]!, 13, 6, "var(--pflake,#C4DBE8)")).join("")), 1)),
    play: (s) => (A(s, ".dr", DRAW, 2000, 200, 0, "linear"), A(s, ".t1", RISE, 420, 200), A(s, ".t2", RISE, 420, 700), A(s, ".t3", RISE, 420, 1200), A(s, ".t4", RISE, 420, 1700), 2300),
  },
  day: {
    svg: () => p("M30 372A170 170 0 0 1 200 202V372z", S[0]) + p("M200 202A170 170 0 0 1 370 372H200z", B[3]) + g("su", at(116, 158, sun(38))) + at(286, 158, moon(38)) + [[250, 108, 4], [336, 120, 5], [330, 206, 4], [246, 220, 4]].map((q) => g("st", ci(q[0]!, q[1]!, q[2]!, C[1]))).join("") + clip("M30 60H200V372H30z", at(200, 372, house(), 0.86)) + clip("M200 60H370V372H200z", at(200, 372, house(R[1], R[2], B[2]).replace(/opacity="0"/g, 'opacity="1"').replace(/#F5EBDD|#EADCC8/g, "#B7A89C"), 0.86)),
    play: (s) => (A(s, ".su", [T(-10, 190), N], 900, 150, 0, "ease-out"), A(s, ".st", POP, 320, 1300, 130), 2100),
  },
  week: {
    svg: () => g("pg", at(200, 330, page("", 372, 210))) + days.map((d, i) => g("dy", rc(27 + i * 50, 196, 44, 104, i % 6 ? C[1] : P[0], 8) + tx(49 + i * 50, 238, d, K, 26) + tx(49 + i * 50, 280, String(i + 1), i % 6 ? R[1] : K, 24))).join(""),
    play: (s) => (A(s, ".pg", FROM(0, 40), 420), A(s, ".dy", DROP(50), 380, 420, 190), 2150),
  },
  month: {
    svg: () => g("pg", at(200, 372, page("", 320, 320)) + tx(200, 88, "JANUARY", "#FFFAF2", 27)) + Array.from({ length: 31 }, (_, i) => g("dy", rc(56 + (i % 7) * 42, 112 + Math.floor(i / 7) * 50, 36, 42, i % 7 === 6 ? P[0] : C[1], 6) + tx(74 + (i % 7) * 42, 140 + Math.floor(i / 7) * 50, String(i + 1), K, 17))).join(""),
    play: (s) => (A(s, ".pg", FROM(0, 40), 420), A(s, ".dy", POP, 240, 420, 48), 2200),
  },
  person: {
    svg: () => at(200, 372, man({ f: true, top: G[1], legs: B[2], cut: "curly", skin: 1, hair: 1, a: [-9, 6], c: [-9, 6] }), 1.18),
    play: (s) => (A(s, ".m", FROM(0, 40), 460), bend(s, ".ma", [9, -128, -128, -128, -128, 9].map((x) => -x), 1900, 500), bend(s, ".mb", [0, -10, -50, -10, -50, 0].map((x) => -x), 1900, 500), A(s, ".mh", [N, RO(5), RO(5), N], 1500, 700), 2450),
  },
  people: {
    svg: () => [
      [58, 0.86, { top: R[0], cut: "long", hair: 1, legs: "#56607A" }], [152, 0.98, { top: G[1], cut: "short", skin: 1, hair: 1 }], [248, 0.92, { top: P[1], cut: "scarf", hair: undefined, legs: B[3] }], [342, 0.98, { top: B[1], cut: "bald", skin: 0 }],
    ].map((q) => g("pp", at(q[0] as number, 352, man({ f: true, ...(q[2] as object) }), q[1] as number))).join("") + [
      [104, 0.94, { top: "#E0D3C0", cut: "bun", hair: 2, legs: M[2] }], [200, 1.02, { top: B[0], cut: "curly", skin: 2, hair: 1 }], [298, 0.96, { top: R[1], cut: "cap", hair: undefined, legs: "#56607A" }],
    ].map((q) => g("pq", at(q[0] as number, 372, man({ f: true, ...(q[2] as object) }), q[1] as number))).join(""),
    play: (s) => (A(s, ".pq", FROM(0, 50), 420, 100, 220), A(s, ".pp", FROM(0, 50), 420, 800, 200), 2050),
  },
  man: {
    svg: () => at(200, 372, man({ f: true, top: B[1], legs: "#56607A", cut: "short", hair: 0, a: [-10, 8], c: [-10, 8] }), 1.18) + g("br", at(200, 43, p("M-22 2C-22 34 22 34 22 2C18 12 10 13 0 13S-18 12 -22 2z", HAIR[0]), 1.18)),
    play: (s) => (A(s, ".m", RISE, 520, 100), A(s, ".br", SHOW, 300, 640), A(s, ".mh", [N, RO(-5), RO(5), N], 1000, 950), 2000),
  },
  woman: {
    svg: () => at(200, 372, man({ f: true, dress: R[0], top: R[0], cut: "long", hair: 0, a: [-12, 10], c: [-12, 10] }), 1.18),
    play: (s) => (A(s, ".m", RISE, 520, 100), A(s, ".mh", [N, RO(-5), RO(5), N], 1000, 850), 1950),
  },
  child: {
    svg: () => g("bl", ln("M261 208C268 176 256 160 266 136", C[2], 3) + el(268, 82, 44, 54, R[0]) + p("M262 134L274 134L268 144z", R[1]) + el(252, 64, 8, 15, "#ffffff55", 'transform="rotate(20 252 64)"')) + at(180, 372, kid({ f: true, top: G[1], a: [-112, -24], c: [-10, 8], cut: "short", hair: 3 }, 0.8)),
    play: (s) => (A(s, ".c", [N, T(0, -30, { offset: 0.2 }), NO(0.4), T(0, -30, { offset: 0.6 }), NO(0.8), N], 1700, 300), A(s, ".bl", [N, T(0, -34, { offset: 0.23 }), T(0, 4, { offset: 0.43 }), T(0, -34, { offset: 0.63 }), T(0, 4, { offset: 0.83 }), N], 1700, 300), 2100),
  },
  friend: {
    svg: () => at(138, 372, man({ f: true, k: "a", top: R[0], cut: "long", hair: 1, a: [-78, -14], c: [-10, 8] }), 1.05) + at(262, 372, man({ f: true, k: "b", top: G[1], cut: "bun", hair: 0, a: [-10, 8], c: [-78, -14], legs: B[2] }), 1.05),
    play: (s) => (A(s, ".a", [T(-110, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 800, 100), A(s, ".b", [T(110, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 800, 100), bend(s, ".aa", [10, 10, 60], 1300, 300), bend(s, ".bc", [-10, -10, -60], 1300, 300), A(s, ".ah", [N, RO(8), N, RO(8), N], 1000, 1500), A(s, ".bh", [N, RO(-8), N, RO(-8), N], 1000, 1500), 2500),
  },
  family: {
    svg: () => g("p1", at(98, 372, man({ f: true, k: "a", top: B[1], cut: "short", a: [-12, 6], c: [-10, 8] }), 1.08)) + g("p2", at(302, 372, man({ f: true, k: "b", dress: R[0], top: R[0], cut: "long", hair: 1 }), 1.02)) + g("p3", at(172, 372, kid({ f: true, k: "c", top: G[1], cut: "short" }, 0.68))) + g("p3", at(236, 372, kid({ f: true, k: "d", top: P[0], dress: P[0], cut: "bun", hair: 1 }, 0.52))) + g("hr", at(204, 96, p("M0 26C-34 2 -30 -26 -10 -26C-4 -26 0 -20 0 -16C0 -20 4 -26 10 -26C30 -26 34 2 0 26z", TN), 1.2)),
    play: (s) => (A(s, ".p1", FROM(-60, 0), 460, 100), A(s, ".p2", FROM(60, 0), 460, 350), A(s, ".p3", DROP(40), 460, 800, 250), A(s, ".hr", POP, 420, 1600), 2100),
  },
  mother: {
    svg: () => at(150, 372, man({ k: "w", dress: R[0], top: R[0], cut: "long", hair: 0, a: [48, 26], c: [40, 24], head: 14 }), 1.14) + at(262, 372, kid({ k: "c", top: G[1], cut: "bun", hair: 0, a: [104, 24], c: [92, 24], head: -18 }, 0.62).replace("scale(0.62)", "scale(-.62 .62)")),
    play: (s) => (A(s, ".w", FROM(0, 30), 420), walk(s, "c", -190, 1100, 350, 4), A(s, ".c", SHOW, 150, 350), bend(s, ".wa", [6, 6, 66, 48], 1300, 700), bend(s, ".wc", [6, 6, 58, 40], 1300, 740), A(s, ".wh", [RO(-14), RO(-14, { offset: 0.4 }), N], 1200, 700), 2200),
  },
  father: {
    svg: () => {
      const kd = (h: string) => g("kd", at(200, 100, `<g transform="scale(.54)">${h}</g>`));
      return kd(p("M-32 -84C-30 -98 30 -98 32 -84C32 -50 28 -20 28 6H-28C-28 -20 -32 -50 -32 -84z", R[0]) + ln("M-30 -78L-76 -122M30 -78L76 -122", R[0], 17) + ci(-80, -127, 10, SKIN[0][0]) + ci(80, -127, 10, SKIN[0][0]) + rc(-8, -108, 16, 20, SKIN[0][1]) + el(0, -128, 22, 26, SKIN[0][0]) + p("M-23 -130C-28 -166 28 -166 23 -130C16 -144 -12 -146 -23 -130z", HAIR[3])) +
        at(200, 372, man({ k: "f", f: true, top: B[1], cut: "short", a: [-40, 165], c: [-40, 165] }), 0.92) + g("br", at(200, 115, p("M-22 2C-22 34 22 34 22 2C18 12 10 13 0 13S-18 12 -22 2z", HAIR[0]), 0.92)) + kd(ln("M-32 -2C-60 20 -56 64 -40 100M32 -2C60 20 56 64 40 100", G[1], 24) + ln("M-37 108L-34 118M37 108L34 118", W[3], 24)) + g("hn", ci(180, 160, 9, SKIN[0][0]) + ci(220, 160, 9, SKIN[0][0]));
    },
    play: (s) => (A(s, ".f", FROM(0, 40), 420), A(s, ".br", FROM(0, 40), 420), bend(s, ".fa", [10, 10, 40], 700, 420), bend(s, ".fb", [-6, -6, -165], 700, 420), bend(s, ".fc", [-10, -10, -40], 700, 420), bend(s, ".fd", [6, 6, 165], 700, 420), A(s, ".kd", [T(0, -70, { opacity: 0 }), T(0, 6, { opacity: 1, offset: 0.75 }), { transform: "none", opacity: 1 }], 640, 700), A(s, ".hn", SHOW, 120, 1150), A(s, ".kd", [N, T(0, -8), N, T(0, -8), N], 900, 1400), 2350),
  },
  name: {
    svg: () => g("cd", ln("M130 128L200 20L270 128", R[0], 12) + rc(60, 124, 280, 200, C[0], 20) + p("M60 184V144a20 20 0 0 1 20 -20H320a20 20 0 0 1 20 20V184z", R[0]) + tx(200, 165, "MY NAME", "#FFFAF2", 27) + rc(182, 112, 36, 14, M[1], 6)) + g("nm", tx(200, 272, "Omar", K, 70)),
    play: (s) => (A(s, ".cd", [RO(-10, { opacity: 0 }), RO(7, { opacity: 1, offset: 0.4 }), RO(-3, { offset: 0.7 }), N], 1000, 60), A(s, ".nm", WIPE("l"), 900, 900, 0, "linear"), A(s, ".nm", [N, SC(1.07), N], 380, 1850), 2250),
  },
  life: {
    svg: () => g("q1", at(48, 372, p("M-30 0C-34 -34 34 -34 30 0z", C[0]) + p("M-26 -8C-30 -44 24 -48 26 -10z", S[1]) + ci(-8, -44, 17, SKIN[0][0]) + p("M-20 -54C-14 -68 2 -66 4 -56C-4 -60 -12 -58 -20 -54z", HAIR[0]))) + g("q2", at(116, 372, kid({ f: true, k: "a", top: R[0], cut: "short" }, 0.5))) + g("q3", at(196, 372, man({ f: true, k: "b", top: G[1], cut: "short", legs: B[2] }), 0.86)) + g("q4", at(278, 372, man({ f: true, k: "c", top: B[1], cut: "short" }), 0.98)) + g("q5", at(356, 372, man({ k: "e", top: M[1], top2: M[2], cut: "short", hair: 2, lean: 14, a: [44, 6], c: [4, 10], hold: `<g transform="rotate(36)">${ln("M0 0V112", W[2], 8) + ln("M0 0C0 -14 -16 -14 -18 -4", W[2], 8)}</g>` }), 0.88)),
    play: (s) => (["q1", "q2", "q3", "q4", "q5"].forEach((q, i) => A(s, "." + q, FROM(-26, 0), 420, 150 + i * 400)), 2200),
  },
  world: {
    svg: () => {
      const land = (dx: number) => at(dx, 0, p("M-116 -58C-92 -96 -52 -108 -34 -92C-40 -72 -62 -62 -58 -44C-72 -28 -84 -34 -96 -30C-110 -38 -122 -46 -116 -58z", G[0]) + p("M-66 -10C-40 -16 -20 2 -22 24C-34 50 -44 78 -54 92C-68 70 -72 34 -76 14z", G[1]) + p("M22 -92C54 -104 96 -92 118 -66C128 -40 104 -22 84 -26C70 -14 60 -30 44 -34C28 -42 8 -66 22 -92z", G[0]) + p("M18 -22C44 -30 72 -14 74 10C66 40 56 66 42 78C28 58 30 34 18 18C6 6 6 -14 18 -22z", G[1]) + p("M98 44C116 36 134 48 130 64C116 74 98 66 98 44z", G[0]));
      return g("wo", ci(200, 200, 160, B[1]) + clip("M200 40a160 160 0 1 0 .1 0z", `<g transform="translate(200 200) scale(1.22)">${g("ld", land(0) + land(-270) + land(270), [0, 0])}</g>` + p("M262 52A160 160 0 0 1 262 348A190 190 0 0 0 262 52z", "#00000024")));
    },
    play: (s) => (A(s, ".wo", POP, 460), A(s, ".ld", [T(-270, 0), N], 2000, 300, 0, "cubic-bezier(.3,0,.2,1)"), 2400),
  },
  way: {
    svg: () => {
      const d = "M60 372C60 300 330 316 330 246S110 214 130 156S250 116 262 92";
      return g("rd", ln(d, M[2], 44, 'pathLength="1" class="_dr"')) + ln(d, C[0], 5, 'stroke-dasharray="14 16" class="_ds"') + g("fg", rc(262, 14, 8, 82, W[3], 3) + g("fl", p("M270 18L338 40L270 62z", R[0]))) + g("tr", at(330, 176, tree(110)) + at(46, 268, tree(100)) + at(220, 306, bush(60)));
    },
    play: (s) => (A(s, ".dr", DRAW, 1500, 100, 0, IO), A(s, ".ds", SHOW, 400, 1450), A(s, ".tr", RISE, 420, 700), A(s, ".fg", DROP(60), 460, 1600), A(s, ".fl", [SC(1), SC(0.86, 1), SC(1.05, 1), N], 700, 2000), 2650),
  },
  thing: {
    svg: () => g("bx", p("M84 236L118 200H282L316 236z", W[3])) + g("th", at(200, 214, `<g>` + rc(-34, -96, 68, 96, B[1], 10) + rc(-22, -84, 44, 30, S[0], 4) + ci(0, -28, 14, C[0]) + ln("M0 -28L8 -35", R[0], 4) + ln("M20 -96V-130", M[1], 5) + ci(20, -132, 6, R[0]) + "</g>", 1.15)) + g("bx", p("M84 236H316V372H84z", W[0]) + rc(240, 236, 76, 136, W[1])) + g("fp", p("M84 236L30 190H168L200 236z", W[1]) + p("M316 236L370 190H232L200 236z", W[2])),
    play: (s) => (A(s, ".bx", FROM(0, 40), 420), A(s, ".fp", [SC(1, 0.02), SC(1, 1.15, { offset: 0.7 }), N], 420, 420), A(s, ".th", [T(0, 130, { opacity: 0 }), T(0, 100, { opacity: 1, offset: 0.1 }), T(0, -34, { offset: 0.65 }), N], 900, 800), A(s, ".th", [N, RO(-6), RO(6), N], 560, 1750), 2350),
  },
  part: {
    svg: () => {
      const slice = (i: number, r: number, f: string) => { const a = (i * Math.PI) / 3, b = ((i + 1) * Math.PI) / 3; return `M0 0L${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(r * Math.cos(b)).toFixed(1)} ${(r * Math.sin(b)).toFixed(1)}z" fill="${f}`; };
      const pc = (i: number) => `<path d="${slice(i, 150, W[0])}"/><path d="${slice(i, 128, "#E3A98C")}"/>` + [[70, 0.3], [102, 0.72], [44, 0.6]].map((q) => { const a = ((i + q[1]!) * Math.PI) / 3; return ci(+(q[0]! * Math.cos(a)).toFixed(1), +(q[0]! * Math.sin(a)).toFixed(1), 12, R[0]); }).join("") + (() => { const a = ((i + 0.5) * Math.PI) / 3; return ci(+(84 * Math.cos(a)).toFixed(1), +(84 * Math.sin(a)).toFixed(1), 6, G[2]); })();
      return at(186, 214, [0, 1, 2, 3, 4].map(pc).join("") + g("sl", `<g transform="translate(34 -58)">${pc(5)}</g>`) + ln([0, 1, 2, 3, 4].map((i) => `M0 0L${(150 * Math.cos((i * Math.PI) / 3)).toFixed(1)} ${(150 * Math.sin((i * Math.PI) / 3)).toFixed(1)}`).join(""), W[2], 4));
    },
    play: (s) => (A(s, ".sl", [T(-34, 58), T(-34, 58, { offset: 0.35 }), T(10, -16, { offset: 0.75 }), N], 1500, 200), A(s, ".sl", [N, SC(1.08), N], 460, 1750), 2250),
  },
  home: {
    svg: () => at(228, 372, house().replace(/opacity="0"/g, 'opacity="1"'), 1.36) + at(66, 372, man({ top: G[1], top2: G[2], a: [20, 24], c: [-14, 12], l: [16, 4], n: [-16, 12] }), 0.62) + g("hr", at(228, 62, p("M0 26C-34 2 -30 -26 -10 -26C-4 -26 0 -20 0 -16C0 -20 4 -26 10 -26C30 -26 34 2 0 26z", TN), 0.9)),
    play: (s) => (A(s, ".lit", SHOW, 300, 1100), walk(s, "m", -70, 1300, 100, 5), A(s, ".m", SHOW, 160, 100), A(s, ".hr", POP, 420, 1600), 2100),
  },
  house: {
    svg: () => at(56, 372, tree(210)) + g("hs", rc(88, 176, 236, 196, C[0]) + rc(244, 176, 80, 196, C[1]) + p("M206 40L66 180L84 198L206 78L328 198L346 180z", R[0]) + p("M206 78L324 192H88z", C[0]) + p("M244 115L324 192H244z", C[1]) + rc(270, 60, 30, 62, R[2]) + rc(88, 362, 236, 10, C[2])) + g("ww", win(134, 234, 46, 46)) + g("ww", win(278, 234, 46, 46)) + g("ww", win(206, 146, 38, 38)) + g("dr2", rc(180, 268, 52, 104, B[1], 4) + ci(222, 322, 4, C[0]) + rc(190, 280, 32, 30, S[0], 3)) + g("ww", win(134, 316, 46, 46) + win(278, 316, 46, 46)) + g("bs", at(338, 372, bush(76)) + at(368, 372, flower(56, R[0]))),
    play: (s) => (A(s, ".hs", RISE, 560, 100), A(s, ".dr2", RISE, 320, 700), A(s, ".ww", POP, 320, 850, 130), A(s, ".bs", RISE, 380, 1500), 2000),
  },
  room: {
    svg: () => p("M30 40H370V300H30z", C[1]) + p("M30 300H370L392 372H8z", W[0]) + g("wn", rc(214, 74, 130, 130, "var(--pw,#FFFAF2)", 4) + rc(222, 82, 114, 114, S[0]) + at(302, 116, sun(15)) + p("M222 196V166C246 140 270 160 290 156S330 150 336 160V196z", G[0]) + rc(277, 82, 5, 114, "var(--pw,#FFFAF2)") + rc(222, 136, 114, 5, "var(--pw,#FFFAF2)")) + g("bd", rc(36, 190, 14, 160, W[3], 4) + rc(44, 268, 196, 62, B[1], 12) + rc(44, 300, 200, 40, B[2], 8) + rc(52, 244, 62, 34, C[0], 12) + rc(232, 262, 12, 88, W[3], 4)) + g("lm", rc(300, 274, 66, 66, W[1], 4) + rc(300, 300, 66, 5, W[2]) + rc(329, 238, 8, 36, M[1]) + p("M314 240L322 204H344L352 240z", P[0])) + g("pc", rc(94, 90, 76, 58, R[1], 3) + rc(101, 97, 62, 44, C[0]) + p("M101 141L122 114L136 128L146 118L163 141z", B[0])),
    play: (s) => (A(s, ".wn", FROM(0, -30), 420, 200), A(s, ".pc", DROP(30), 380, 550), A(s, ".bd", FROM(-90, 0), 520, 850), A(s, ".lm", FROM(60, 0), 460, 1250), 1900),
  },
  door: {
    svg: () => rc(108, 36, 184, 336, W[2], 6) + rc(122, 50, 156, 322, B[3]) + rc(122, 50, 156, 322, "#FFDCC2") + rc(122, 332, 156, 40, "#EFC6A8") + g("dd", rc(122, 50, 156, 322, R[0]) + rc(262, 50, 16, 322, R[1]) + [[142, 74], [208, 74], [142, 214], [208, 214]].map((q, i) => rc(q[0]!, q[1]!, 48, i < 2 ? 112 : 128, R[1], 4)).join("") + ci(262, 206, 9, W[0]) + ci(259, 203, 3, "#F5EBDD"), [122, 210]),
    play: (s) => (A(s, ".dd", [N, SC(0.25, 1, { offset: 0.35 }), SC(0.25, 1, { offset: 0.6 }), N], 2000, 200), 2250),
  },
  water: {
    svg: () => at(200, 372, glass(236, 0.74)) + g("jg", at(52, 66, `<g transform="rotate(110)">${p("M-26 0V-64C-26 -82 -9 -86 -9 -102V-120H9V-102C9 -86 26 -82 26 -64V0z", S[1])}${p("M-20 -6V-60C-20 -72 -6 -84 -4 -96L20 -58V-6z", B[0])}</g>`) + p("M164 102C176 104 182 116 183 136L186 206H172C172 160 172 128 162 112z", B[0])) + [[158, 262, 7], [232, 282, 9], [200, 324, 6], [174, 306, 5]].map((q) => g("bb", ci(q[0]!, q[1]!, q[2]!, S[0]))).join(""),
    play: (s) => (A(s, ".jg", [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.86 }, { opacity: 0 }], 1700, 100), A(s, ".wa", [SC(0.9, 0.02), N], 1400, 260, 0, "linear"), A(s, ".bb", [T(0, 40, { opacity: 0 }), { transform: "none", opacity: 1 }], 700, 1300, 120), 2350),
  },
};
