/* Stage 5, part 3: clothes and shopping */
import { A, at, B, bend, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, SC, SHOW, SKIN, T, TN, tx, W, walk, WIPE, type Pic } from "../kit";
import { bag, box, bust, cake, car, clock, coat, coin, door, dress, flake, gift, glint, hanger, heart, key, note, phone, plate, priceTag, receipt, shirt, shoe, star, store, tick, ticket, wallet } from "../props";

const food = (x: number, y: number, c: string) => el(x, y, 26, 7, "var(--pw,#FFFAF2)") + p(`M${x - 17} ${y - 2}C${x - 17} ${y - 24} ${x + 17} ${y - 24} ${x + 17} ${y - 2}z`, c);

export const PICS: Record<string, Pic> = {
  clothes: {
    svg: () => rc(30, 62, 340, 11, M[1], 5) + rc(38, 62, 11, 310, M[2], 4) + rc(351, 62, 11, 310, M[2], 4) + rc(20, 362, 48, 10, M[2], 4) + rc(332, 362, 48, 10, M[2], 4) + [[96, 0, shirt(R[0], R[1])], [178, 1, dress(P[0], P[1])], [262, 2, coat(B[1], B[2])], [326, 3, shirt(G[1], G[2])]].map((q) => g("cl", at(q[0] as number, 122, hanger(), 0.4) + at(q[0] as number, [246, 296, 296, 246][q[1] as number]!, q[2] as string, 0.82), [q[0] as number, 66])).join(""),
    play: (s) => (A(s, ".cl", [{ transform: "translateX(90px) rotate(-14deg)", opacity: 0 }, { transform: "rotate(8deg)", opacity: 1, offset: 0.5 }, { transform: "rotate(-4deg)", offset: 0.75 }, { transform: "none", opacity: 1 }], 900, 100, 230), 1850),
  },
  shirt: {
    svg: () => g("hg", at(200, 92, hanger(), 0.86)) + g("sh", at(200, 356, shirt(B[1], B[2]), 1.86)),
    play: (s) => (A(s, ".hg", SHOW, 300, 60), A(s, ".sh", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 250), A(s, ".sh", [RO(0), RO(3), RO(-2), N].map((k) => ({ ...k, transformOrigin: "50% 0" })), 900, 900, 0, IO), 1850),
  },
  shoe: {
    svg: () => g("a", at(190, 268, shoe(R[0], R[1]), 2.1)) + g("b", at(300, 372, shoe(R[0], R[1]), 0.92), undefined, 'opacity=".28"') + g("q", tx(300, 372, "?", TN, 74)),
    play: (s) => (A(s, ".a", [T(-120, 0, { opacity: 0 }), T(-60, -40, { opacity: 1 }), { transform: "none", opacity: 1 }], 620, 60), A(s, ".b", [{ opacity: 0 }, { opacity: 0.28 }], 400, 800), A(s, ".q", POP, 420, 1200), 1750),
  },
  dress: {
    svg: () => g("dr", at(200, 372, dress(B[1], B[2]), 1.42)) + g("gl", at(316, 90, glint(19, TN)) + at(80, 220, glint(15, TN)) + at(330, 260, glint(12, TN))),
    play: (s) => (A(s, ".dr", [{ transform: "scaleX(.1)", opacity: 0 }, { transform: "scaleX(-1)", opacity: 1, offset: 0.35 }, { transform: "scaleX(.2)", offset: 0.6 }, { transform: "scaleX(1.05)", offset: 0.85 }, N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1300, 60, 0, IO), A(s, ".gl", POP, 420, 1350), 1850),
  },
  coat: {
    svg: () => g("ct", at(176, 372, coat(R[0], R[1]), 1.72)) + g("sc", p("M132 96C158 122 196 122 220 96L228 124C196 146 156 146 126 124z", C[1]) + rc(188, 118, 30, 92, C[0], 5) + ln("M192 214V206M202 214V206M212 214V206", C[2], 4)) + [[320, 70, 24], [360, 150, 17], [306, 190, 15], [364, 250, 22], [52, 60, 18], [36, 190, 15]].map((q) => g("fk", at(q[0]!, q[1]!, flake(q[2]!)))).join(""),
    play: (s) => (A(s, ".fk", [T(-10, -70, { opacity: 0 }), { transform: "none", opacity: 1 }], 1100, 60, 110, "linear"), A(s, ".ct", FROM(0, 40), 480, 350), A(s, ".sc", DROP(40), 420, 900), 1850),
  },
  wear: {
    svg: () => rc(284, 60, 96, 11, M[1], 5) + g("hk", at(332, 108, hanger(), 0.5)) + at(142, 372, man({ f: true, k: "a", top: C[0], cut: "short", hair: 1, a: [-30, -26], c: [-30, -26] }), 1.12) + g("jk", at(142, 372, `<g transform="scale(1.12)">${p("M-46 -212C-34 -224 -20 -226 -14 -226L-8 -132H-44C-46 -160 -46 -190 -46 -212z", B[1]) + p("M46 -212C34 -224 20 -226 14 -226L8 -132H44C46 -160 46 -190 46 -212z", B[2])}</g>`)) + g("ar", ln("M322 172C318 226 286 252 236 250", TN, 11, 'stroke-dasharray="1 20"') + p("M242 230V270L210 250z", TN)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".jk", [T(190, -66, { opacity: 0 }), T(190, -66, { opacity: 1, offset: 0.2 }), T(20, -20, { offset: 0.75 }), { transform: "none", opacity: 1 }], 1200, 200, 0, IO), A(s, ".ar", SHOW, 300, 700), bend(s, ".ab", [7, 60, 90, 30], 1100, 400), bend(s, ".ad", [-7, -60, -90, -30], 1100, 400), 1750),
  },
  size: {
    svg: () => [["S", 74, 0.62], ["M", 178, 0.9], ["L", 312, 1.24]].map((q) => g("s", at(q[1] as number, 300, shirt(B[1], B[2]), q[2] as number) + tx(q[1] as number, 300 - 62 * (q[2] as number), q[0] as string, "#FFFAF2", 52 * (q[2] as number)))).join("") + g("rl", rc(24, 322, 352, 40, W[0], 5) + Array.from({ length: 23 }, (_, i) => ln(`M${38 + i * 15} 322v${i % 5 ? 11 : 21}`, W[3], 3)).join("")),
    play: (s) => (A(s, ".rl", WIPE("l"), 620, 60), A(s, ".s", RISE, 440, 450, 300), 1700),
  },
  color: {
    svg: () => g("cr", at(200, 200, car(B[1], B[2]), 1.42)) + g("c2", at(200, 200, car(R[0], R[1]), 1.42), undefined, 'opacity="0"') + g("c3", at(200, 200, car(G[1], G[2]), 1.42), undefined, 'opacity="0"') + [[82, R[0]], [142, G[1]], [202, B[1]], [262, C[0]], [322, "#E38C74"]].map((q, i) => g("dt", (i === 2 ? `<circle cx="${q[0]}" cy="306" r="33" fill="none" stroke="${TN}" stroke-width="7"/>` : "") + ci(q[0] as number, 306, 23, q[1] as string))).join(""),
    play: (s) => (A(s, ".dt", POP, 340, 60, 90), A(s, ".cr", SHOW, 300, 300), A(s, ".c2", [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }], 620, 500), A(s, ".c3", [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }], 620, 1050), 1800),
  },
  order: {
    svg: () => g("ph", at(128, 206, phone("", 92, 164), 1.86)) + g("sh", at(128, 176, shoe(R[0], R[1]), 0.72)) + g("bt", rc(74, 226, 108, 42, G[1], 12) + tx(128, 255, "BUY", "#FFFAF2", 27)) + g("hn", p("M136 372V278C136 262 160 262 160 278V318L196 326C212 330 216 342 212 372z", SKIN[0][0]) + ln("M160 318V340", SKIN[0][1], 4)) + g("bx", at(302, 372, box(W[0], W[1], 120, 92)) + tx(290, 336, "→", W[3], 0.1)) + g("tr", ln("M302 262V206", TN, 11, 'stroke-dasharray="1 19"') + ci(302, 180, 23, G[1]) + tick(302, 180, 11, "#FFFAF2", 7)),
    play: (s) => (A(s, ".ph", FROM(0, 40), 400, 60), A(s, ".sh", SHOW, 280, 250), A(s, ".hn", [T(30, 60, { opacity: 0 }), T(0, 14, { opacity: 1 }), N, T(0, 10), T(0, 10)], 900, 500), A(s, ".bt", SHOW, 240, 300), A(s, ".bt", [N, SC(0.9), N], 260, 1050), A(s, ".bx", [T(-90, -100, { opacity: 0 }), { transform: "none", opacity: 1 }], 560, 1250), A(s, ".tr", SHOW, 300, 1700), 2050),
  },
  gift: {
    svg: () => g("gf", at(200, 372, gift(B[1], B[2], R[0]), 1.86)) + g("ht", at(200, 70, heart(26))) + g("gl", at(70, 130, glint(17, TN)) + at(334, 120, glint(20, TN))),
    play: (s) => (A(s, ".gf", DROP(120), 620, 60), A(s, ".gf", [N, RO(-3), RO(3), RO(-2), N], 620, 750), A(s, ".ht", [T(0, 90, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 1150), A(s, ".gl", POP, 380, 1500), 1950),
  },
  sale: {
    svg: () => g("st", at(200, 372, store("SALE", R[0], [-70, 0, 70].map((x, i) => at(x, 0, shirt([B[1], G[1], P[0]][i]!, [B[2], G[2], P[1]][i]!), 0.48)).join(""), 320, 290, 52))) + [[74, 196], [326, 196]].map((q) => g("pc", at(q[0]!, q[1]!, Array.from({ length: 1 }, () => star(0.1)).join("") + p(Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, r = i % 2 ? 40 : 48; return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join("") + "z", TN) + tx(0, 13, "%", "#FFFAF2", 42)))).join(""),
    play: (s) => (A(s, ".st", RISE, 560, 60), A(s, ".pc", POP, 440, 700, 260), A(s, ".pc", [N, RO(-9), RO(9), N], 620, 1250, 100), 2000),
  },
  discount: {
    svg: () => g("tg", at(28, 190, priceTag("", R[0], 146), 2.1)) + g("a", tx(210, 172, "$100", "#FFFAF2", 52)) + dr("M134 160L286 144", K, 10) + g("b", tx(212, 248, "$70", "#FFFAF2", 78)) + g("mn", rc(238, 308, 128, 58, C[0], 12) + tx(302, 349, "-30%", R[0], 38)),
    play: (s) => (A(s, ".tg", [{ transform: "rotate(-20deg)", opacity: 0 }, { transform: "rotate(5deg)", opacity: 1 }, { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "10% 50%" })), 560, 60), A(s, ".a", SHOW, 260, 350), A(s, ".dr", DRAW, 360, 800), A(s, ".b", DROP(-50), 440, 1150), A(s, ".mn", POP, 420, 1500), 2000),
  },
  receipt: {
    svg: () => rc(70, 28, 260, 66, M[3], 10) + rc(70, 28, 260, 26, M[2], 10) + rc(110, 78, 180, 9, K, 4) + clip("M60 84H340V400H60z", g("rc", at(200, 84, receipt(168, 236)))) + clip("M60 84H340V400H60z", g("rt", tx(168, 264, "TOTAL", K, 24) + tx(246, 264, "$48", R[0], 26))),
    play: (s) => (A(s, ".rc", [T(0, -240), T(0, -190), T(0, -186), T(0, -130), T(0, -126), T(0, -60), T(0, -56), N], 1700, 200, 0, "linear"), A(s, ".rt", [T(0, -240), T(0, -190), T(0, -186), T(0, -130), T(0, -126), T(0, -60), T(0, -56), N], 1700, 200, 0, "linear"), 2000),
  },
  cash: {
    svg: () => g("n1", at(186, 178, `<g transform="rotate(-26)">${note(250, G[2], "#2F5A4B")}</g>`)) + g("n2", at(200, 172, `<g transform="rotate(-8)">${note(250, G[1], G[2])}</g>`)) + g("n3", at(214, 178, `<g transform="rotate(12)">${note(250, G[0], G[2])}</g>`)) + g("hn", at(196, 372, p("M-52 0V-70C-60 -120 -40 -150 -18 -150H34C56 -150 62 -120 56 -70V0z", SKIN[0][0]) + ln("M-22 -146C-34 -120 -32 -96 -14 -84M6 -148V-92M32 -146V-94", SKIN[0][1], 5) + rc(-62, -34, 126, 40, B[1], 6))),
    play: (s) => (A(s, ".hn", FROM(0, 60), 380, 60), [".n1", ".n2", ".n3"].forEach((k, i) => A(s, k, [{ transform: `translateY(90px) rotate(${[30, 8, -12][i]}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }], 520, 350 + i * 230)), A(s, ".n3", [N, T(0, -10), N], 420, 1350), 1850),
  },
  coin: {
    svg: () => p("M30 372C60 300 130 288 200 292S340 300 370 372z", "#EFC9A0") + p("M30 372C90 340 300 336 370 372z", W[0]) + g("cn", at(200, 214, coin(104)), [200, 214]) + p("M60 340C120 306 280 306 340 340L350 372H50z", "#EFC9A0") + g("gl", at(290, 104, glint(28, "#FFFAF2")) + at(100, 96, glint(17, TN))),
    play: (s) => (A(s, ".cn", [{ transform: "translateY(150px) scaleX(1)", opacity: 0 }, { transform: "translateY(60px) scaleX(.9)", opacity: 1, offset: 0.12 }, { transform: "translateY(-70px) scaleX(.1)", offset: 0.3 }, { transform: "translateY(-90px) scaleX(-1)", offset: 0.5 }, { transform: "translateY(-50px) scaleX(.1)", offset: 0.7 }, N], 1400, 150, 0, IO), A(s, ".gl", POP, 440, 1450), 1950),
  },
  pocket: {
    svg: () => p("M60 30H340V372H60z", B[1]) + p("M60 30H340V74H60z", B[2]) + ln("M66 90H334", W[0], 4, 'stroke-dasharray="12 9"') + [100, 200, 300].map((x) => rc(x - 9, 22, 18, 60, B[3], 3)).join("") + g("ph", at(200, 186, phone(at(0, -40, tx(0, 0, "10:45", K, 21)), 88, 170, K))) + p("M110 178H290V300L200 346L110 300z", B[1]) + ln("M120 190H280V294L200 334L120 294z", W[0], 4, 'stroke-dasharray="12 9"') + p("M110 178H290V196H110z", B[2]) + ci(118, 186, 6, W[1]) + ci(282, 186, 6, W[1]),
    play: (s) => (A(s, ".ph", [T(0, -170, { opacity: 0 }), T(0, -120, { opacity: 1, offset: 0.3 }), T(0, 36, { offset: 0.75 }), T(0, 36, { offset: 0.8 }), { transform: "none", opacity: 1 }], 1500, 150, 0, IO), 1800),
  },
  wallet: {
    svg: () => g("nt", at(184, 170, `<g transform="rotate(-6)">${note(210, G[1], G[2])}</g>`) + at(212, 160, `<g transform="rotate(7)">${note(200, G[0], G[2])}</g>`)) + g("cd", rc(222, 134, 94, 90, R[0], 8) + rc(222, 152, 94, 15, K)) + g("wl", at(200, 356, wallet(), 1.9)),
    play: (s) => (A(s, ".wl", FROM(0, 40), 420, 60), A(s, ".nt", [T(0, 90, { opacity: 0 }), T(0, 40, { opacity: 1, offset: 0.4 }), { transform: "none", opacity: 1 }], 620, 550), A(s, ".cd", [T(0, 90, { opacity: 0 }), T(0, 40, { opacity: 1, offset: 0.4 }), { transform: "none", opacity: 1 }], 620, 900), 1750),
  },
  watch: {
    svg: () => rc(152, 20, 96, 352, W[2], 18) + rc(152, 20, 26, 352, W[3], 12) + ln("M200 40V84M200 312V356", W[3], 5, 'stroke-dasharray="3 14"') + rc(302, 186, 22, 26, M[2], 5) + g("fc", at(200, 198, clock(100, 3, 0, M[1]))),
    play: (s) => (A(s, ".mh", [RO(-720), N], 1700, 60, 0, "ease-out"), A(s, ".hh", [RO(30), RO(90)], 1700, 60, 0, "ease-out"), 1900),
  },
  ticket: {
    svg: () => g("t2", at(214, 176, `<g transform="rotate(10)">${ticket("CONCERT", B[1], B[2], "#FFFAF2", 25)}</g>`, 1.4)) + g("t1", at(192, 214, `<g transform="rotate(-7)">${ticket("CONCERT", R[0], R[1], "#FFFAF2", 25)}</g>`, 1.5)) + g("nt", tx(76, 90, "♪", TN, 64) + tx(330, 340, "♫", TN, 60)),
    play: (s) => (A(s, ".t2", [{ transform: "translate(120px,-60px) rotate(30deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 560, 60), A(s, ".t1", [{ transform: "translate(-120px,60px) rotate(-30deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 560, 350), A(s, ".nt", [T(0, 20, { opacity: 0 }), T(0, -8, { opacity: 1 }), { transform: "none", opacity: 1 }], 620, 1000), 1700),
  },
  menu: {
    svg: () => p("M196 40H60V360H196z", R[2]) + p("M204 40H340V360H204z", R[2]) + g("lf", rc(70, 50, 128, 300, C[0], 3) + tx(134, 94, "MENU", K, 34) + ln("M96 108H172", W[1], 4) + [152, 214, 276, 330].map((y, i) => food(100, y, [R[0], G[1], W[1], P[1]][i]!) + rc(136, y - 14, 34, 7, C[2], 3) + tx(182, y - 6, String([8, 6, 12, 9][i]), R[0], 17)).join("")) + g("rt", rc(202, 50, 128, 300, "var(--pw,#FFFAF2)", 3) + [100, 162, 224, 286, 336].map((y, i) => food(232, y, [W[2], R[1], G[0], C[1], P[0]][i]!) + rc(268, y - 14, 34, 7, C[2], 3) + tx(314, y - 6, String([7, 14, 5, 4, 6][i]), R[0], 17)).join(""), [200, 200]) + ln("M200 40V360", R[1], 5),
    play: (s) => (A(s, ".rt", [SC(-0.98, 1), SC(0.05, 1), N], 900, 200, 0, IO), A(s, ".rt", SHOW, 100, 0), 1300),
  },
  customer: {
    svg: () => at(292, 372, rc(-88, -120, 176, 120, B[1], 6) + rc(-98, -132, 196, 16, B[2], 5) + "") + g("sl", at(262, 208, bust({ top: G[1], hair: 1 }), 0.8)) + at(292, 372, rc(-88, -120, 176, 120, B[1], 6) + rc(-98, -132, 196, 16, B[2], 5) + rc(26, -178, 70, 46, M[3], 5)) + at(104, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [70, 14], c: [6, 10] }), 1.04) + g("bg", at(62, 290, bag(P[0], P[1]), 0.5)) + g("ar", ln("M104 28L104 44", "none", 0) + p("M82 14H126L104 44z", TN)),
    play: (s) => (A(s, ".sl", SHOW, 300, 60), walk(s, "a", -120, 1100, 100, 5), A(s, ".bg", FROM(-120, 0), 1100, 100, 0, "ease-out"), bend(s, ".aa", [10, 10, 70], 520, 1100), A(s, ".ar", DROP(36), 440, 1450), 1950),
  },
  seller: {
    svg: () => rc(44, 116, 11, 256, W[2]) + rc(345, 116, 11, 256, W[2]) + g("aw", [0, 1, 2, 3, 4, 5].map((i) => p(`M${32 + i * 56} 68H${88 + i * 56}V122A28 22 0 0 1 ${32 + i * 56} 122z`, i % 2 ? C[0] : R[0])).join("")) + g("mn", at(178, 246, bust({ top: G[1], hair: 0 }), 1.3)) + rc(28, 292, 344, 80, W[1], 5) + rc(28, 292, 344, 14, W[0], 4) + [[70, R[0]], [110, R[0]], [150, "#D98055"], [190, "#D98055"], [230, G[0]], [270, G[0]], [310, W[0]], [340, W[0]]].map((q) => g("fr", ci(q[0] as number, 278, 18, q[1] as string))).join("") + g("tg", at(272, 176, priceTag("$2", TN, 60), 1)),
    play: (s) => (A(s, ".aw", WIPE("t"), 420, 60), A(s, ".mn", FROM(0, 40), 420, 350), A(s, ".fr", POP, 300, 600, 70), A(s, ".tg", FROM(-30, 20), 420, 1350), 1850),
  },
  waiter: {
    svg: () => at(-50, 0, at(176, 372, man({ k: "a", hair: 1, top: C[0], legs: M[3], a: [40, 58], c: [-14, 60] }), 1.14) + g("tw", at(176, 372, p("M-24 -160H26L30 -84H-26z", R[1]), 1.14)) + g("tr", at(282, 176, el(0, 0, 76, 10, M[1]) + rc(-16, -52, 11, 48, G[2], 3) + rc(-19, -36, 17, 32, G[2], 4) + at(34, -2, plate(1)) + p("M8 -4C8 -40 62 -40 62 -4z", M[0]) + ci(35, -34, 5, M[2]))) + g("tw", rc(150, 220, 24, 60, "var(--pw,#FFFAF2)", 3))),
    play: (s) => (walk(s, "a", -140, 1300, 60, 5), A(s, ".tr", FROM(-140, 0), 1300, 60, 0, "ease-out"), A(s, ".tw", FROM(-140, 0), 1300, 60, 0, "ease-out"), A(s, ".tr", [N, RO(-3), RO(3), N], 520, 1350), 1950),
  },
  guest: {
    svg: () => at(286, 372, door(G[1], G[2], "#F3C9A8"), 1.22) + at(140, 372, man({ k: "a", cut: "long", hair: 0, top: R[0], a: [64, 40], c: [30, 60] }), 1.02) + g("ck", at(216, 212, cake(), 0.4)) + g("bl", at(250, 60, "") + ln("M208 74C196 60 196 44 208 32M232 66C226 56 226 46 232 38", TN, 8)),
    play: (s) => (walk(s, "a", -130, 1000, 60, 4), A(s, ".ck", FROM(-130, 0), 1000, 60, 0, "ease-out"), A(s, ".bl", SHOW, 200, 1050), A(s, ".dw", [N, N, SC(0.14, 1)], 800, 1150, 0, IO), 2050),
  },
  owner: {
    svg: () => g("cr", at(250, 372, car(R[0], R[1]), 1.14)) + at(74, 372, man({ f: true, k: "a", top: B[1], hair: 1, a: [-20, 130], c: [-16, -6] }), 1.02) + g("ky", at(150, 118, `<g transform="rotate(64)">${key()}</g>`, 0.62)) + g("ln", ln("M176 150C214 160 236 184 244 216", TN, 9, 'stroke-dasharray="1 17"') + at(270, 200, heart(0.1))) + g("gl", at(196, 76, glint(16, TN))),
    play: (s) => (A(s, ".cr", FROM(120, 0), 700, 60, 0, "ease-out"), A(s, ".a", FROM(-30, 0), 420, 350), bend(s, ".ab", [7, 7, 150], 560, 700), A(s, ".ky", [T(0, 60, { opacity: 0 }), { transform: "none", opacity: 1 }], 480, 950), A(s, ".ky", [N, RO(-14), RO(14), N], 520, 1450), A(s, ".gl", POP, 360, 1450), A(s, ".ln", SHOW, 300, 1500), 2050),
  },
};
