/* Stage 11, part 2: things around the house */
import { A, at, B, C, ci, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHOW, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, ball, bed, boat, bottle, bowl, bust, car, chainLinks, chickenLeg, clock, clothes, cup, drop, fish, gear, glint, key, leaf, log, pen, plant, shoe, sock, teapot, vase } from "../props";

export const PICS: Record<string, Pic> = {
  picture: {
    svg: () => g("pp", `<g transform="rotate(-3 190 190)">${rc(36, 40, 308, 290, "#FFFAF2", 4)}</g>`) + g("hs", ln("M216 170V122L262 82L308 122V170zM204 130L262 76L320 130M250 170V142H276V170", R[0], 8)) + g("f", [[92, 1, B[1]], [152, 1.1, R[0]], [206, 0.68, G[1]]].map((q) => at(q[0] as number, 304, ci(0, -118, 19, "none", `stroke="${q[2]}" stroke-width="8"`) + ln("M0 -98V-44M0 -86L-26 -58M0 -86L26 -58M0 -44L-18 0M0 -44L18 0", q[2] as string, 8), q[1] as number)).join("")) + g("sn", ci(92, 96, 22, "none", 'stroke="#E38C74" stroke-width="8"') + ln("M92 60V54M92 132V138M56 96H50M128 96H134M66 70L62 66M118 122L122 126M118 70L122 66M66 122L62 126", "#E38C74", 7)) + g("pn", at(286, 262, pen(R[0], R[1]), 1.16)),
    play: (s) => (A(s, ".pp", FROM(0, 40), 380, 60), A(s, ".sn", WIPE("l"), 320, 450), A(s, ".hs", WIPE("l"), 420, 750), A(s, ".f", WIPE("l"), 640, 1100, 0, "linear"), A(s, ".pn", [T(-190, -170, { opacity: 0 }), T(-190, -170, { opacity: 1 }), T(-20, -150), T(-190, -30), T(-60, -30), N], 1500, 350, 0, IO), 2000),
  },
  item: {
    svg: () => rc(20, 184, 360, 14, W[2], 4) + rc(20, 356, 360, 14, W[2], 4) + g("i", at(82, 184, cup(R[0], R[1]), 0.86)) + g("i", at(206, 148, clock(38, 10, 9, B[1]), 0.94)) + g("i", at(322, 184, plant(), 0.66)) + g("i", at(82, 318, ball(38))) + g("i", at(206, 356, shoe(B[0], B[1]), 0.6)) + g("i", at(322, 356, teapot(G[1], G[2]), 0.66)) + [[118, 58], [246, 62], [362, 66], [122, 254], [246, 262], [366, 262]].map((q) => g("t", at(q[0]!, q[1]!, ci(0, 0, 23, TN) + tx(0, 9, "$1", "#fff", 25)))).join(""),
    play: (s) => (A(s, ".i", DROP(50), 380, 60, 120), A(s, ".t", POP, 320, 850, 110), 1800),
  },
  clock: {
    svg: () => g("ck", at(200, 200, clock(152, 9, 50, B[1]))),
    play: (s) => (A(s, ".ck", POP, 480, 60), A(s, ".mh", [RO(-300), N], 1300, 500, 0, IO), A(s, ".ck", [N, RO(-2), RO(2), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 420, 1750), 2200),
  },
  hole: {
    svg: () => g("sk", at(166, 362, sock(B[1], B[2], true), 1.44)) + g("rg", ci(254, 318, 50, "none", `stroke="${TN}" stroke-width="9"`)) + g("ar", arrow(352, 196, 296, 270, TN, 13)),
    play: (s) => (A(s, ".sk", DROP(60), 460, 60), A(s, ".rg", [SC(1.7, 1.7, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 700), A(s, ".ar", FROM(40, -50), 420, 1050), 1600),
  },
  row: {
    svg: () => g("cu", rc(34, 24, 332, 116, B[3], 3) + p("M34 24H120C116 70 96 112 74 140H34z", R[1]) + p("M366 24H280C284 70 304 112 326 140H366z", R[1]) + rc(26, 14, 348, 18, R[0], 4) + rc(44, 140, 312, 12, W[2], 2)) + [0, 1].map((r) => g("o", Array.from({ length: 6 }, (_, i) => rc(40 + i * 54, 252 + r * 58, 46, 52, M[r ? 3 : 2], 10)).join(""))).join("") + g("me", Array.from({ length: 6 }, (_, i) => rc(40 + i * 54, 180, 46, 62, R[0], 10) + rc(40 + i * 54, 220, 46, 22, R[1], 6)).join("")) + g("hd", [0, 1, 2, 3, 4, 5].map((i) => ci(63 + i * 54, 178, 16, HAIR[[1, 0, 3, 2, 1, 0][i]!]!)).join("")),
    play: (s) => (A(s, ".cu", SHOW, 320, 60), A(s, ".o", FROM(0, 30), 340, 300, 130), A(s, ".me", WIPE("l"), 620, 700, 0, IO), A(s, ".hd", FROM(0, 16), 360, 1250), 1700),
  },
  circle: {
    svg: () => g("rg", `<ellipse cx="200" cy="214" rx="150" ry="118" fill="none" stroke="${TN}" stroke-width="7" stroke-dasharray="2 17" stroke-linecap="round"/>`) + g("te", at(200, 226, bust({ cut: "long", hair: 1, top: B[1] }), 1.1)) + Array.from({ length: 10 }, (_, i) => { const a = ((i * 36 - 90) * Math.PI) / 180; return { x: 200 + Math.cos(a) * 150, y: 222 + Math.sin(a) * 118, i }; }).sort((a, b) => a.y - b.y).map((q) => g("k", at(+q.x.toFixed(0), +q.y.toFixed(0), bust({ cut: (["short", "long", "bun"] as const)[q.i % 3]!, hair: [1, 0, 3, 1][q.i % 4]!, skin: (q.i % 3) as 0, top: [R[0], G[1], P[0], C[0], B[0]][q.i % 5]! }), 0.56))).join(""),
    play: (s) => (A(s, ".te", POP, 400, 60), A(s, ".k", POP, 320, 400, 100), A(s, ".rg", SHOW, 400, 1450), 1850),
  },
  shape: {
    svg: () => { const st = (r: number, k: number) => "M" + Array.from({ length: 10 }, (_, i) => { const a = ((i * 36 - 90) * Math.PI) / 180, q = i % 2 ? r * k : r; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join("L") + "z"; const ck = (r: number, c: string, c2: string) => p(st(r, 0.56), c2, `stroke="${c2}" stroke-width="${r * 0.3}" stroke-linejoin="round"`) + p(st(r * 0.94, 0.56), c, `stroke="${c}" stroke-width="${r * 0.16}" stroke-linejoin="round"`); return g("dg", el(200, 250, 178, 104, "#EFD9B8")) + g("cu", at(136, 214, p(st(74, 0.56), "none", `stroke="${M[1]}" stroke-width="13" stroke-linejoin="round"`))) + g("c1", at(136, 214, ck(60, W[0], W[1]))) + g("c2", at(280, 200, ck(50, W[0], W[1]) + ci(-12, -8, 5, W[3]) + ci(12, 2, 5, W[3]) + ci(-4, 18, 5, W[3]))) + g("c2", at(232, 300, ck(50, W[0], W[1]) + ci(-12, -8, 5, W[3]) + ci(12, 2, 5, W[3]) + ci(-4, 18, 5, W[3]))); },
    play: (s) => (A(s, ".dg", POP, 420, 60), A(s, ".cu", [T(0, -110, { opacity: 0 }), T(0, -100, { opacity: 1, offset: 0.25 }), T(0, 4, { offset: 0.7 }), N], 800, 400), A(s, ".c1", SHOW, 260, 1050), A(s, ".c2", POP, 380, 1250, 180), 1850),
  },
  bottom: {
    svg: () => g("bg", `<path d="M136 128C136 30 264 30 264 128" fill="none" stroke="${W[3]}" stroke-width="15"/>` + p("M72 122H328L346 366H54z", W[1]) + p("M92 142H308L322 346H78z", W[3])) + g("st", `<g opacity=".5">${rc(120, 160, 72, 92, B[1], 5)}${rc(206, 150, 64, 100, G[1], 5)}</g>`) + g("ky", at(196, 322, `<g transform="rotate(8)">${key(C[1], C[2])}</g>`, 1.0)) + g("ar", arrow(200, 172, 200, 268, TN, 15)),
    play: (s) => (A(s, ".bg", POP, 420, 60), A(s, ".st", SHOW, 300, 400), A(s, ".ky", DROP(190), 620, 650), A(s, ".ar", FROM(0, -50), 420, 1250), 1750),
  },
  surface: {
    svg: () => rc(20, 190, 360, 176, B[2], 6) + rc(20, 190, 360, 62, B[1], 0) + g("sf", rc(20, 184, 360, 14, S[0], 3)) + g("bt", at(130, 192, boat(R[0]), 0.62)) + g("fs", at(272, 304, fish(R[0], R[1]), 0.6) + at(120, 326, fish(C[1], C[2]), 0.44, -0.44)) + g("ar", arrow(300, 84, 300, 168, TN, 15)) + g("gl", ln("M206 191H352", "#fff", 4)),
    play: (s) => (A(s, ".bt", [T(-60, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 60), A(s, ".fs", [T(40, 0, { opacity: 0 }), { transform: "none", opacity: 1 }], 900, 300), A(s, ".gl", WIPE("l"), 600, 900, 0, IO), A(s, ".ar", FROM(0, -40), 420, 1250), 1750),
  },
  cake: {
    svg: () => g("ck", rc(40, 344, 320, 14, M[1], 7) + rc(66, 230, 268, 116, "#FFFAF2", 10) + p("M260 230H324a10 10 0 0 1 10 10V336a10 10 0 0 1 -10 10H260z", C[1]) + rc(66, 282, 268, 14, P[0]) + p("M66 240a10 10 0 0 1 10 -10H324a10 10 0 0 1 10 10V258C324 278 304 278 298 260C290 284 262 284 256 260C248 288 222 288 214 260C206 284 180 284 172 260C164 288 138 288 130 260C122 280 78 284 66 258z", R[0])) + Array.from({ length: 10 }, (_, i) => { const x = 86 + i * 25.300, b = i % 2; return g("cn", rc(x - 5, 172 + b * 8, 10, 60 - b * 8, [B[0], P[0], G[0]][i % 3]!, 2) + ln(`M${x} ${172 + b * 8}V${166 + b * 8}`, K, 2)) + g("fl", p(`M${x} ${134 + b * 8}C${x + 13} ${150 + b * 8} ${x + 9} ${166 + b * 8} ${x} ${166 + b * 8}C${x - 9} ${166 + b * 8} ${x - 13} ${150 + b * 8} ${x} ${134 + b * 8}z`, "#E89B80") + p(`M${x} ${148 + b * 8}C${x + 6} ${156 + b * 8} ${x + 4} ${164 + b * 8} ${x} ${164 + b * 8}C${x - 4} ${164 + b * 8} ${x - 6} ${156 + b * 8} ${x} ${148 + b * 8}z`, "#F3C9A8"), [x, 166]); }).join(""),
    play: (s) => (A(s, ".ck", RISE, 460, 60), A(s, ".cn", DROP(40), 300, 450, 50), A(s, ".fl", POP, 300, 950, 60), A(s, ".fl", [N, SC(0.86, 1.12), SC(1.08, 0.94), N], 600, 1650, 20), 2300),
  },
  toy: {
    svg: () => g("cr", p("M54 252C54 220 78 214 112 212L146 158C152 148 160 144 172 144H246C258 144 266 150 272 160L296 212C334 214 352 224 352 252V284C352 294 344 300 336 300H70C60 300 54 292 54 284z", R[0]) + p("M206 144H246C258 144 266 150 272 160L296 212C334 214 352 224 352 252V284C352 294 344 300 336 300H206z", R[1]) + p("M134 212L160 168C162 164 166 162 170 162H198V212z", S[0]) + p("M212 162H242C248 162 252 164 254 168L274 212H212z", S[1]) + ci(340, 250, 11, C[0]) + rc(48, 258, 18, 14, C[0], 4)) + [[122, 300], [286, 300]].map((q) => g("wh", ci(q[0]!, q[1]!, 42, K) + ci(q[0]!, q[1]!, 24, C[0]) + rc(q[0]! - 24, q[1]! - 5, 48, 10, R[0], 3) + rc(q[0]! - 5, q[1]! - 24, 10, 48, R[0], 3), [q[0]!, q[1]!])).join("") + g("ky", rc(198, 104, 9, 42, M[1], 3) + ci(184, 92, 15, "none", `stroke="${M[1]}" stroke-width="10"`) + ci(220, 92, 15, "none", `stroke="${M[1]}" stroke-width="10"`), [202, 92]),
    play: (s) => (["cr", "ky", "wh"].forEach((k) => A(s, "." + k, SHOW, 240, 60)), A(s, ".ky", [SC(1, 1), SC(0.2, 1), SC(1, 1), SC(0.2, 1), SC(1, 1), SC(0.2, 1), N], 1500, 300), A(s, ".cr", [T(0, 0), T(-14, 0), T(8, 0), N], 1100, 700, 0, IO), A(s, ".wh", [RO(0), RO(-60), RO(30), N], 1100, 700, 0, IO), 1900),
  },
  bottle: {
    svg: () => g("bt", at(200, 366, bottle(0.82, B[1]), 1.36)) + g("dw", at(92, 224, drop(17)) + at(308, 268, drop(14)) + at(312, 170, drop(10))),
    play: (s) => (A(s, ".bt", DROP(80), 520, 60), A(s, ".bt", [RO(0), RO(6), RO(-5), RO(3), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 650, 0, IO), A(s, ".dw", POP, 420, 1200), 1700),
  },
  bowl: {
    svg: () => g("bw", el(196, 246, 108, 17, "#E0A184") + [[150, 238], [196, 235], [242, 239], [176, 241]].map((q, i) => ci(q[0]!, q[1]!, 7, [G[0], C[0], G[1], R[0]][i]!)).join("") + at(196, 350, bowl("", R[0], R[1]), 1.02)) + g("sp", `<g transform="translate(258 244) rotate(34)">${rc(-7, -150, 14, 170, M[1], 6)}</g>`) + g("sm", ln("M134 180C120 156 148 136 134 110M190 172C176 148 204 128 190 102M246 180C232 156 260 136 246 110", S[1], 9)),
    play: (s) => (A(s, ".bw", DROP(50), 460, 60), A(s, ".sp", [T(50, -70, { opacity: 0 }), { transform: "none", opacity: 1 }], 420, 550), A(s, ".sm", [T(0, 30, { opacity: 0 }), T(0, -4, { opacity: 1 }), N], 800, 850), 1700),
  },
  dish: {
    svg: () => g("pl", el(200, 278, 178, 62, C[1]) + el(200, 270, 178, 60, "#FFFAF2") + el(200, 268, 132, 40, C[0])) + g("rc", p("M86 268C92 196 140 158 200 160C262 162 304 200 312 268C290 292 110 292 86 268z", "#FFFAF2") + p("M200 160C262 162 304 200 312 268C300 280 260 286 220 286C270 250 262 188 200 160z", C[1]) + [[134, 226], [156, 198], [184, 182], [210, 204], [170, 232], [120, 252], [240, 232], [200, 246], [262, 210], [150, 254], [226, 262], [278, 246]].map((q, i) => ln(`M${q[0]} ${q[1]}l${i % 2 ? 9 : 7} ${i % 3 ? 5 : -5}`, i % 3 ? C[2] : W[0], 4)).join("")) + g("ch", at(204, 196, chickenLeg(), 1.2, 1.2, -70)) + g("pr", [[128, 246], [276, 262], [306, 276], [104, 272]].map((q) => at(q[0]!, q[1]!, leaf(G[0], G[1]), 0.24, 0.24, q[0]! % 50)).join("")) + g("sm", ln("M120 128C108 108 132 92 120 70M292 128C280 108 304 92 292 70", S[1], 8)),
    play: (s) => (A(s, ".pl", POP, 400, 60), A(s, ".rc", RISE, 440, 400), A(s, ".ch", DROP(80), 440, 800), A(s, ".pr", POP, 340, 1150), A(s, ".sm", [T(0, 24, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 1250), 1800),
  },
  wood: {
    svg: () => g("l", at(136, 336, log(220, 34))) + g("l", at(280, 336, log(200, 34))) + g("l", at(206, 272, log(220, 34))) + g("ax", `<g transform="translate(232 224) rotate(28)">${rc(-7, -190, 14, 190, W[1], 6) + p("M-8 -186C-40 -196 -64 -184 -74 -160C-56 -152 -30 -142 -8 -140z", M[1]) + p("M-74 -160C-56 -152 -30 -142 -8 -140V-150C-34 -154 -54 -164 -70 -170z", M[0])}</g>`),
    play: (s) => (A(s, ".l", DROP(120), 460, 60, 260), A(s, ".ax", [{ transform: "translate(40px,-60px) rotate(40deg)", opacity: 0 }, { transform: "translate(0,0) rotate(-6deg)", opacity: 1 }, N], 560, 1050, 0, "ease-in"), 1750),
  },
  metal: {
    svg: () => { const bar = (c: string, c2: string, c3: string) => p("M-62 0L-44 -46H44L62 0z", c) + p("M-44 -46L-30 -62H58L44 -46z", c3) + p("M44 -46L58 -62L78 -16L62 0z", c2) + rc(-24, -30, 48, 14, c2, 3); return g("b", at(116, 356, bar(W[0], W[1], "#E3B791"))) + g("b", at(266, 356, bar(M[1], M[2], M[0]))) + g("b", at(190, 292, bar(W[0], W[1], "#E3B791"))) + g("nt", at(82, 170, p("M-40 0L-20 -35H20L40 0L20 35H-20z", M[1]) + ci(0, 0, 18, M[3]) + ci(0, 0, 18, "none", `stroke="${M[2]}" stroke-width="5"`))) + g("nt", at(306, 150, gear(44, M[0], M[2]))) + g("gl", at(222, 206, glint(24)) + at(262, 236, glint(13))); },
    play: (s) => (A(s, ".b", DROP(110), 460, 60, 240), A(s, ".nt", POP, 380, 850, 150), A(s, ".gl", [SC(0, 0), SC(1.4), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 460, 1300), 1850),
  },
  dust: {
    svg: () => rc(24, 326, 352, 18, W[2], 4) + g("tv", rc(48, 176, 168, 136, W[3], 8) + rc(62, 190, 104, 92, B[3], 6) + ci(192, 208, 10, M[1]) + ci(192, 238, 10, M[1]) + rc(64, 312, 20, 14, K) + rc(180, 312, 20, 14, K) + ln("M132 176L100 122M132 176L168 116", M[2], 5)) + g("vs", at(306, 326, vase(M[1], M[2]), 0.8)) + g("ds", p("M46 180C60 166 84 172 100 170S140 164 160 170S206 164 218 180z", C[2]) + p("M24 330C60 316 120 324 170 318S300 322 376 330z", C[2], 'opacity=".9"') + ln("M74 210L120 200M78 262L150 256M260 256C280 246 330 246 350 258", C[2], 5, 'opacity=".6"')) + g("wb", ln("M376 20L300 20M376 20L376 96M376 20L322 74M352 20C352 36 362 44 376 44M328 20C330 50 348 68 376 68", M[1], 3)) + g("mt", [[92, 96], [150, 70], [226, 118], [262, 74], [60, 140], [246, 168], [190, 44]].map((q, i) => ci(q[0]!, q[1]!, 4 + (i % 3), C[2])).join("")),
    play: (s) => (A(s, ".tv", SHOW, 320, 60), A(s, ".vs", SHOW, 320, 60), A(s, ".mt", [T(0, -40, { opacity: 0 }), T(8, 20, { opacity: 1 }), T(-4, 8), N], 1500, 300, 0, IO), A(s, ".ds", [SC(1, 0, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 900, 650, 0, IO), A(s, ".wb", WIPE("r"), 520, 1200), 1850),
  },
  chain: {
    svg: () => g("c1", `<g transform="translate(26 116) rotate(18)">${chainLinks(4, 50)}</g>`) + g("bk", `<g transform="translate(206 186) rotate(24)">${`<path d="M6 -19H-12A19 19 0 0 0 -12 19H4M26 -19H30A19 19 0 0 1 34 14" fill="none" stroke="${R[0]}" stroke-width="13" stroke-linecap="round"/>`}</g>`) + g("c2", `<g transform="translate(262 236) rotate(26)">${chainLinks(3, 50)}</g>`) + g("sp", ln("M214 128L222 100M244 142L268 122M176 220L156 244M200 238L194 266", TN, 10)),
    play: (s) => (A(s, ".c1", FROM(-60, -20), 440, 60), A(s, ".c2", FROM(60, 20), 440, 60), A(s, ".bk", SHOW, 260, 350), ["c1", "c2"].forEach((k, i) => A(s, "." + k, [N, T(i ? -10 : 10, i ? -5 : 5), N, T(i ? -10 : 10, i ? -5 : 5), T(i ? 10 : -10, i ? 5 : -5), N], 900, 500)), A(s, ".bk", [RO(-24), RO(-24, { offset: 0.8 }), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 700, 650), A(s, ".sp", POP, 340, 1300), 1750),
  },
  string: {
    svg: () => g("bx", rc(56, 190, 238, 166, W[0], 4) + p("M230 190H294V356H230z", W[1]) + rc(46, 168, 258, 32, W[1], 4)) + g("s1", ln("M175 168V356", C[0], 7) + ln("M56 276H294", C[0], 7)) + g("bo", ln("M175 166C140 118 112 132 124 154C134 170 160 168 175 166C210 118 238 132 226 154C216 170 190 168 175 166M175 166C164 184 154 196 142 204M175 166C188 184 198 196 210 202", C[0], 7)) + g("sl", rc(312, 226, 68, 14, W[2], 4) + rc(312, 342, 68, 14, W[2], 4) + rc(322, 240, 48, 102, C[1]) + ln("M322 252H370M322 266H370M322 280H370M322 294H370M322 308H370M322 322H370", C[2], 4)) + g("th", ln("M322 330C306 350 300 360 294 356", C[0], 5)),
    play: (s) => (A(s, ".bx", SHOW, 320, 60), A(s, ".sl", SHOW, 320, 60), A(s, ".th", SHOW, 260, 300), A(s, ".s1", WIPE("b"), 700, 450, 0, IO), A(s, ".bo", POP, 480, 1150), 1750),
  },
  pile: {
    svg: () => g("bd", at(200, 366, bed(M[1], M[2]), 0.96)) + g("cl", at(218, 268, clothes(), 1.32)),
    play: (s) => (A(s, ".bd", SHOW, 340, 60), A(s, ".cl", [T(0, -150, { opacity: 0 }), T(0, 6, { opacity: 1 }), N], 620, 350), A(s, ".cl", [N, SC(1.04, 0.95), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 400, 980), 1600),
  },
  rope: {
    svg: () => { const rp = (d: string, w = 22) => ln(d, W[1], w) + ln(d, W[0], w * 0.62, `stroke-dasharray="${w * 0.42} ${w * 0.5}" style="stroke-linecap:butt"`); return rc(0, 344, 400, 8, M[3]) + g("c1", at(318, 344, car(B[0], B[1]), 0.72)) + g("c2", at(82, 344, car(R[0], R[1]), 0.72)) + g("rp", rp("M146 306C180 312 220 312 254 306", 12)) + g("co", at(200, 128, rp("M0 -76A76 62 0 1 0 0.100 -76", 24) + rp("M0 -46A50 38 0 1 0 0.100 -46", 24) + rp("M66 40C96 62 120 50 140 66", 24))); },
    play: (s) => (A(s, ".co", POP, 520, 60), A(s, ".co", [RO(0), RO(-10), RO(6), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 700, 600, 0, IO), A(s, ".c1", FROM(40, 0), 420, 500), A(s, ".c2", FROM(-40, 0), 420, 500), A(s, ".rp", WIPE("r"), 420, 950), ["c1", "c2", "rp"].forEach((k) => A(s, "." + k, [T(-16, 0), N], 520, 1400)), 1950),
  },
  stone: {
    svg: () => g("w", rc(14, 268, 372, 98, B[1], 5) + ln("M40 330H110M280 344H350M60 300H96", B[0], 6)) + g("rp", [44, 78, 112].map((r) => `<ellipse cx="254" cy="284" rx="${r}" ry="${r * 0.2}" fill="none" stroke="${S[0]}" stroke-width="5"/>`).join("")) + g("sp", ln("M236 268C228 244 218 236 206 232M254 262V226M272 268C280 244 290 236 302 232", S[0], 9) + at(210, 214, drop(8)) + at(300, 212, drop(8)) + at(254, 204, drop(8))) + g("s1", at(118, 128, p("M-74 34C-90 4 -62 -38 -22 -46C16 -56 62 -36 74 -2C84 28 60 50 20 52C-22 56 -62 56 -74 34z", M[1]) + p("M18 -47C50 -40 68 -20 74 -2C84 28 60 50 20 52C40 26 40 -20 18 -47z", M[2]) + p("M-50 -10C-40 -28 -20 -34 -4 -34", "none", `stroke="${M[0]}" stroke-width="7" stroke-linecap="round"`))) + g("wy", ln("M200 116C234 128 252 156 256 188", TN, 7, 'stroke-dasharray="2 16"')),
    play: (s) => (A(s, ".s1", POP, 420, 60), A(s, ".wy", WIPE("l"), 420, 550), A(s, ".sp", [{ transform: "scale(.4,.1)", opacity: 0 }, { transform: "scale(1.1,1.2)", opacity: 1 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 440, 950), A(s, ".rp", [{ transform: "scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 620, 1050), 1700),
  },
  smoke: {
    svg: () => g("hs", rc(60, 176, 220, 190, C[0]) + rc(200, 176, 80, 190, C[1]) + p("M40 182L170 84L300 182z", R[0]) + p("M170 84L300 182H170z", R[1]) + rc(92, 214, 80, 72, K, 3) + rc(92, 214, 80, 72, "none", 3, `stroke="#FFFAF2" stroke-width="8"`) + rc(204, 262, 50, 104, B[1], 2) + g("fg", p("M104 282C100 258 116 252 114 236C132 246 134 262 130 268C140 262 142 252 140 246C156 260 158 276 154 282z", "#E38C74"))) + [[128, 206, 26, M[2]], [158, 172, 34, M[3]], [204, 132, 44, M[2]], [262, 96, 50, M[3]], [326, 62, 46, M[2]]].map((q) => g("s", ci(q[0] as number, q[1] as number, q[2] as number, q[3] as string) + ci((q[0] as number) + (q[2] as number) * 0.6, (q[1] as number) + 6, (q[2] as number) * 0.7, q[3] as string))).join(""),
    play: (s) => (A(s, ".hs", RISE, 420, 60), A(s, ".fg", [SC(1, 0.6), SC(1, 1.1), SC(1, 0.8), SC(1, 1.1), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1500, 300), A(s, ".s", (i) => [{ transform: `translate(${-30 - i * 6}px,${40 + i * 6}px) scale(.2)`, opacity: 0 }, { transform: "none", opacity: 1 }], 620, 450, 220), 1950),
  },
  cloud: {
    svg: () => g("cl", p("M92 276C30 276 22 196 82 188C82 118 170 92 210 142C250 104 324 130 318 192C384 200 378 276 318 276z", "#FFFAF2") + p("M210 142C250 104 324 130 318 192C384 200 378 276 318 276H226C300 262 292 176 210 142z", S[0])),
    play: (s) => (A(s, ".cl", [T(-160, 0, { opacity: 0 }), T(8, 0, { opacity: 1 }), N], 1300, 60, 0, "ease-out"), A(s, ".cl", [N, T(0, -8), N], 700, 1360, 0, IO), 2050),
  },
  shadow: {
    svg: () => rc(0, 330, 400, 42, W[0], 0) + g("su", ci(326, 236, 44, "#E38C74")) + g("sh", p("M208 336L122 350C104 343 88 344 78 351C60 344 34 350 34 359C36 367 62 370 78 364C92 371 114 369 128 363L244 340z", W[3])) + g("a", at(226, 334, man({ f: true, k: "a", cut: "short", hair: 1, top: B[1], a: [-10, 6], c: [-10, 6] }), 0.84)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".su", [T(-60, -170), N], 1500, 200, 0, IO), A(s, ".sh", [SC(0.25, 1, { opacity: 0 }), SC(0.3, 1, { opacity: 1, offset: 0.2 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "100% 100%" })), 1500, 200, 0, IO), 1800),
  },
};
