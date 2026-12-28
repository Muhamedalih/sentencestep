/* Stage 16, part 1: how big, how rare, how good */
import { A, at, B, C, ci, clip, dr, DRAW, DROP, el, FROM, G, g, HAIR, IO, K, ln, M, man, N, P, p, POP, R, rc, RISE, RO, S, SC, SHAKE, SHOW, SKIN, T, TN, tx, W, WIPE, type Pic } from "../kit";
import { arrow, bed, bolt, briefcase, bubble, busFront, bush, bust, camel, car, cash, clock, cloud, crown, cup, fingerprint, flake, glass, glint, house, iceCube, lens, moon, oldClock, page, phone, pin, portrait, postStamp, profile, rays, reach, spanner, star, steam, sun, tap, tick, toast, tower, trophy, vitals, warn } from "../props";

export const PICS: Record<string, Pic> = {
  huge: {
    svg: () => { const w = (x: number, y: number) => rc(x - 17, y - 23, 34, 46, W[2], 3) + rc(x - 13, y - 19, 26, 38, S[0], 2) + ln(`M${x} ${y - 19}V${y + 19}M${x - 13} ${y}H${x + 13}`, W[2], 3); return g("h", rc(24, 122, 316, 250, C[0]) + rc(262, 122, 78, 250, C[1]) + p("M6 128L62 48H302L358 128z", R[0]) + p("M262 128L302 48L358 128z", R[1]) + rc(82, 30, 26, 60, R[1]) + rc(150, 302, 60, 70, B[1], 4) + ci(200, 340, 4, C[0])) + g("w", [56, 118, 180, 242, 304].map((x) => w(x, 166)).join("") + [56, 118, 242, 304].map((x) => w(x, 246)).join("") + w(180, 246)) + g("a", at(374, 372, man({ f: true, k: "a", cut: "short", hair: 0, top: G[1], a: [-14, 8], c: [-14, 8] }), 0.24)); },
    play: (s) => (A(s, ".a", SHOW, 300, 60), A(s, ".h", [SC(0.1, 0.1, { opacity: 0 }), SC(0.4, 0.4, { opacity: 1 }), SC(1.03, 1.03), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 1100, 250, 0, IO), A(s, ".w", SHOW, 420, 1250), 1750),
  },
  vast: {
    svg: () => g("su", at(92, 66, sun(28))) + g("d1", p("M0 160C70 140 120 156 190 148S330 134 400 156V372H0z", "#D9B58A")) + g("d2", p("M0 206C90 176 160 214 240 194S360 184 400 200V372H0z", W[0])) + g("d3", p("M0 268C80 226 180 280 270 250S370 240 400 254V372H0z", "#C48A63")) + g("d4", p("M0 332C100 286 190 344 290 310S380 304 400 312V372H0z", W[1])) + g("cv", [230, 262, 294].map((x) => at(x, 196 - (x - 230) * 0.08, camel(W[2], W[3]), 0.13)).join("")) + g("ar", ln("M34 112H366", TN, 9) + p("M44 92L12 112L44 132zM356 92L388 112L356 132z", TN)),
    play: (s) => (A(s, ".su", SHOW, 300, 60), ["d4", "d3", "d2", "d1"].forEach((k, i) => A(s, "." + k, FROM(0, 60), 420, 60 + i * 170)), A(s, ".cv", [T(-120, 0, { opacity: 0 }), T(-100, 0, { opacity: 1 }), N], 1000, 750, 0, "linear"), A(s, ".ar", [SC(0.05, 1, { opacity: 0 }), { transform: "none", opacity: 1 }].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 620, 1050), 1800),
  },
  massive: {
    svg: () => p("M0 316H400V372H0z", M[2]) + ln("M12 344H58M340 344H390", C[0], 6) + g("rk", p("M136 340L124 236L172 142L262 108L346 156L376 254L362 340z", M[1]) + p("M262 108L346 156L376 254L362 340H278L292 226z", M[3]) + ln("M176 220L208 178M168 292L208 278M232 160L262 148", M[2], 7)) + g("cr", at(64, 350, car(R[0], R[1]), 0.5)) + g("im", ln("M112 300L94 286M116 268L100 246M386 280L398 268", TN, 9)) + g("du", ci(128, 346, 13, C[1]) + ci(108, 352, 8, C[1]) + ci(374, 346, 12, C[1])),
    play: (s) => (A(s, ".cr", [T(-120, 0), N], 620, 60, 0, "ease-out"), A(s, ".rk", [T(60, -420), T(0, 6), T(0, -10), N], 900, 500, 0, "ease-in"), A(s, ".cr", [N, T(0, -14), N], 300, 1150), A(s, ".im", SHOW, 240, 1120), A(s, ".du", POP, 380, 1120), 1650),
  },
  rare: {
    svg: () => g("o", [[62, 92, -8], [62, 268, 6]].map((q) => at(q[0]!, q[1]!, postStamp(at(0, 20, house(M[1], M[2], M[3]), 0.36), C[1]), 0.62, 0.62, q[2]!)).join("")) + g("st", at(214, 160, postStamp(at(0, 6, crown(R[0], R[1]), 0.62) + tx(0, 48, "1c", B[2], 28), S[0]), 1.36)) + g("ln", at(222, 160, lens(118), 1)) + g("no", rc(250, 316, 136, 52, R[0], 7) + tx(318, 354, "1 of 10", "#FFFAF2", 33)) + g("gl", at(330, 34, glint(17)) + at(96, 176, glint(13)) + at(358, 80, glint(11))),
    play: (s) => (A(s, ".o", SHOW, 320, 60), A(s, ".st", SHOW, 340, 300), A(s, ".ln", [T(-160, -60, { opacity: 0 }), T(-150, 60, { opacity: 1 }), N], 900, 450, 0, IO), A(s, ".no", POP, 420, 1300), A(s, ".gl", SHOW, 340, 1500), 1880),
  },
  typical: {
    svg: () => [[70, "MON"], [200, "TUE"], [330, "WED"]].map((q, i) => g("d" + i, rc((q[0] as number) - 58, 20, 116, 342, C[0], 9) + rc((q[0] as number) - 58, 20, 116, 44, R[0], 9) + rc((q[0] as number) - 58, 48, 116, 16, R[0]) + tx(q[0] as number, 53, q[1] as string, "#FFFAF2", 29) + at(q[0] as number, 118, clock(35, 6, 0, B[1])) + tx(q[0] as number, 182, "6:00", K, 27) + at(q[0] as number, 266, cup(R[0], R[1]), 0.62) + at(q[0] as number, 348, briefcase(), 0.5))).join(""),
    play: (s) => ([0, 1, 2].forEach((i) => A(s, ".d" + i, FROM(0, 40), 420, 60 + i * 420)), A(s, ".hh", [RO(-30), N], 420, 1350, 90), 1850),
  },
  ordinary: {
    svg: () => g("wi", rc(120, 20, 170, 158, W[2], 4) + rc(131, 31, 148, 136, S[0]) + at(238, 76, sun(20)) + p("M131 167V138C170 116 210 150 279 128V167z", G[1]) + rc(200, 31, 9, 136, W[2])) + g("tb", rc(24, 296, 352, 16, W[1], 4) + rc(50, 312, 14, 60, W[2]) + rc(336, 312, 14, 60, W[2])) + g("cu", at(92, 296, cup(C[0], C[2]), 0.9)) + g("sm", steam(88, 214, 2, 22)) + g("pl", at(208, 292, el(0, 0, 60, 9, C[1]) + at(0, -22, toast(), 0.42))) + g("ph", at(322, 292, `<g transform="rotate(84)">${phone("", 34, 84)}</g>`)),
    play: (s) => (A(s, ".wi", SHOW, 340, 60), A(s, ".tb", SHOW, 340, 60), A(s, ".cu", DROP(40), 380, 400), A(s, ".pl", DROP(40), 380, 650), A(s, ".ph", DROP(40), 380, 900), A(s, ".sm", [T(0, 10, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 1150), 1700),
  },
  extraordinary: {
    svg: () => { const f = (x: number, y: number, t: string, h: number, c: "short" | "long" | "bun" | "beard", k: 0 | 1 | 2) => rc(x - 27, y - 32, 54, 64, "#FFFAF2", 4) + clip(`M${x - 23} ${y - 28}H${x + 23}V${y + 28}H${x - 23}z`, rc(x - 23, y - 28, 46, 56, S[0]) + at(x, y + 6, bust({ top: t, hair: h, cut: c, skin: k }), 0.42)); return g("ry", at(192, 150, rays(150, 30, 9, TN, 10, -90, 90))) + g("hd", at(206, 372, profile(B[2], B[3]), 1.84)) + g("f", f(128, 110, R[0], 0, "short", 0)) + g("f", f(192, 110, G[1], 1, "long", 1)) + g("f", f(256, 110, P[0], 0, "bun", 0)) + g("f", f(128, 184, C[1], 2, "beard", 0)) + g("f", f(192, 184, R[1], 0, "long", 2)) + g("f", f(256, 184, B[0], 1, "short", 1)); },
    play: (s) => (A(s, ".hd", SHOW, 340, 60), A(s, ".f", POP, 340, 350, 170), A(s, ".ry", [SC(0.8, 0.8, { opacity: 0 }), { transform: "none", opacity: 1 }], 460, 1450), 1920),
  },
  remarkable: {
    svg: () => g("ax", ln("M36 40V322H372", M[1], 8)) + g("b1", rc(74, 280, 84, 38, M[1], 4)) + g("b2", rc(222, 90, 84, 228, G[0], 4)) + g("t", tx(116, 356, "JAN", M[1], 27) + tx(264, 356, "MAR", M[1], 27)) + g("ar", `<path d="M112 258C120 170 150 120 190 100" fill="none" stroke="${TN}" stroke-width="13" stroke-linecap="round"/>` + p("M176 82L212 90L194 122z", TN)) + g("st", at(264, 54, star(25, TN))) + g("gl", at(330, 84, glint(15)) + at(340, 148, glint(11)) + at(210, 44, glint(12))),
    play: (s) => (A(s, ".ax", SHOW, 320, 60), A(s, ".t", SHOW, 320, 200), A(s, ".b1", RISE, 380, 350), A(s, ".b2", [SC(1, 0.17), SC(1, 1.04), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 760, 800), A(s, ".ar", WIPE("l"), 460, 950, 0, "linear"), A(s, ".st", POP, 420, 1450), A(s, ".gl", SHOW, 340, 1550), 1950),
  },
  unique: {
    svg: () => g("o", [[74, 92], [326, 92], [74, 290], [326, 290]].map((q, i) => at(q[0]!, q[1]!, fingerprint(M[1], 7), 0.72, i % 2 ? -0.72 : 0.72, i * 4)).join("")) + g("me", at(200, 190, fingerprint(TN, 7), 1.5)) + g("ln", `<circle cx="200" cy="200" r="118" fill="none" stroke="${M[2]}" stroke-width="13"/>` + ln("M286 288L352 356", W[2], 24)),
    play: (s) => (A(s, ".o", SHOW, 340, 60), A(s, ".me", WIPE("b"), 640, 400, 0, "linear"), A(s, ".ln", [T(-150, -130, { opacity: 0 }), T(-126, -110, { opacity: 1 }), N], 720, 900, 0, IO), 1700),
  },
  considerable: {
    svg: () => g("h", at(110, 372, house(R[0], R[1]), 1.06)) + g("m", at(262, 366, cash(9, 96), 0.92)) + g("m", at(346, 366, cash(12, 96), 0.92)) + g("m", at(304, 266, cash(8, 96), 0.92)) + g("t", rc(234, 40, 154, 52, R[0], 8) + tx(311, 77, "$300,000", "#FFFAF2", 29)),
    play: (s) => (A(s, ".h", SHOW, 340, 60), A(s, ".m", DROP(120), 460, 350, 300), A(s, ".t", FROM(40, 0), 400, 1350), 1800),
  },
  sufficient: {
    svg: () => g("pp", rc(24, 34, 190, 326, "#FFFAF2", 5) + tx(119, 80, "TEST", K, 40)) + [0, 1, 2, 3].map((i) => g("q", tick(56, 128 + i * 60, 14, G[0], 9) + ln(`M88 ${120 + i * 60}H188M88 ${140 + i * 60}H160`, C[2], 8))).join("") + g("ck", ci(306, 140, 78, C[0]) + p("M306 140V70A70 70 0 1 1 239 119z", G[0]) + p("M306 140L239 119A70 70 0 0 1 306 70z", P[0]) + `<circle cx="306" cy="140" r="78" fill="none" stroke="${K}" stroke-width="11"/>` + ln("M306 140V88M306 140L260 126", K, 8) + ci(306, 140, 8, K)) + g("t", tx(306, 278, "1 HOUR", TN, 40) + tick(306, 322, 24, G[0], 14)),
    play: (s) => (A(s, ".pp", SHOW, 320, 60), A(s, ".ck", SHOW, 320, 200), A(s, ".q", FROM(-16, 0), 320, 450, 230), A(s, ".t", POP, 420, 1400), 1850),
  },
  competitive: {
    svg: () => g("rp", ln("M20 174H380", W[0], 9)) + g("fl", p("M192 174V214L200 206L208 214V174z", G[0])) + g("l", [["a", 122], ["c", 58]].map((q) => at(q[1] as number, 372, man({ k: q[0] as string, cut: "short", hair: q[1] === 58 ? 0 : 1, top: R[0], bare: true, legs: K, legs2: K, a: [84, 10], c: [76, 8], lean: -20, l: [44, 6], n: [10, -30] }), 0.78)).join("")) + g("r", [["b", 278], ["d", 342]].map((q) => at(q[1] as number, 372, man({ k: q[0] as string, cut: "short", hair: q[1] === 342 ? 2 : 0, skin: q[1] === 342 ? 1 : 0, top: B[1], bare: true, legs: C[1], legs2: C[2], a: [84, 10], c: [76, 8], lean: -20, l: [44, 6], n: [10, -30] }), 0.78, -0.78)).join("")) + g("tr", at(200, 112, trophy(), 0.68)) + ln("M200 330V372", TN, 7, 'stroke-dasharray="4 14"'),
    play: (s) => (["rp", "l", "r"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".tr", POP, 420, 300), ["rp", "fl", "l", "r"].forEach((k) => A(s, "." + k, [N, T(-14, 0), T(12, 0), T(-10, 0), T(8, 0), N], 1400, 500, 0, IO)), 1950),
  },
  practical: {
    svg: () => g("a", at(84, 372, man({ f: true, k: "a", cut: "long", hair: 1, top: R[0], a: [-66, -30], c: [-14, 8] }), 0.92)) + g("bb", at(176, 150, bubble(150, 124, ""))) + g("sp", at(176, 82, spanner(M[1], M[2]), 0.62, 0.62, 40)) + g("ar", arrow(262, 88, 300, 132, TN, 12)) + g("tp", rc(236, 306, 150, 18, C[1], 5) + p("M250 324H372L356 366H266z", C[0]) + at(270, 306, tap(20), 0.9)) + g("s2", at(290, 200, spanner(M[1], M[2]), 0.6, 0.6, 70)) + g("ok", tick(362, 214, 24, G[0], 14)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".bb", POP, 380, 250), A(s, ".sp", POP, 380, 500), A(s, ".tp", SHOW, 320, 700), A(s, ".ar", FROM(-20, -20), 320, 850), A(s, ".s2", [T(-60, -60, { opacity: 0 }), { transform: "none", opacity: 1 }], 440, 950), A(s, ".wt", [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], 900, 700), A(s, ".ok", POP, 400, 1500), 1920),
  },
  accurate: {
    svg: () => g("oc", at(110, 372, oldClock(10, 10), 1.16)) + g("ph", at(308, 176, phone("", 124, 226)) + tx(308, 190, "10:10", K, 35)) + g("eq", tx(218, 134, "=", TN, 64)) + g("ok", tick(308, 336, 26, G[0], 15)),
    play: (s) => (A(s, ".oc", SHOW, 340, 60), A(s, ".pe", [RO(14), RO(-14), RO(14), RO(-10), N], 1700, 200, 0, IO), A(s, ".mh", [RO(-300), N], 900, 200, 0, IO), A(s, ".ph", FROM(50, 0), 420, 800), A(s, ".eq", POP, 360, 1200), A(s, ".ok", POP, 400, 1400), 1950),
  },
  dramatic: {
    svg: () => { const s = (c: string, c2: string) => at(0, 0, house(c, c2), 0.62); return g("a", at(94, 84, sun(38)) + at(94, 366, s(R[0], R[1])) + at(34, 368, bush(56), 0.8)) + g("mo", at(200, 74, moon(21))) + g("ar", arrow(178, 200, 222, 200, TN, 15)) + g("b", at(306, 84, cloud(150, M[1])) + at(306, 366, s(R[0], R[1])) + p("M240 314L306 254L372 314L356 314L306 272L256 314z", "#FFFAF2") + p("M222 372C250 350 280 362 306 356S370 350 392 372z", "#FFFAF2")) + g("sn", [[258, 142], [292, 168], [330, 146], [364, 176], [270, 196], [346, 214]].map((q) => at(q[0]!, q[1]!, flake(12, S[1]))).join("")); },
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".mo", [T(-60, 30, { opacity: 0 }), { transform: "none", opacity: 1 }], 520, 500), A(s, ".ar", FROM(-24, 0), 340, 850), A(s, ".b", SHOW, 340, 1050), A(s, ".sn", [T(0, -40, { opacity: 0 }), { transform: "none", opacity: 1 }], 600, 1200), 1850),
  },
  initial: {
    svg: () => g("a", at(200, 372, portrait({ hair: 0, cut: "short", mouth: "calm", eyes: "side", brows: "up", shirt: B[1] }), 0.78)) + g("no", at(82, 176, bubble(140, 104, "", R[0])) + tx(110, 108, "NO", "#FFFAF2", 56)) + g("n1", ci(24, 34, 20, C[0]) + tx(24, 44, "1", K, 28)) + g("ye", at(318, 176, bubble(140, 104, "", G[1], -1)) + tx(290, 108, "YES", "#FFFAF2", 48)) + g("n2", ci(376, 34, 20, C[0]) + tx(376, 44, "2", K, 28)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".no", POP, 440, 350), A(s, ".n1", POP, 340, 600), A(s, ".ye", POP, 440, 1200), A(s, ".n2", POP, 340, 1400), A(s, ".no", [N, SC(1.08), N].map((k) => ({ ...k, transformOrigin: "50% 50%" })), 340, 1700), 2080),
  },
  central: {
    svg: () => { const bl = (x: number, y: number, w: number, h: number) => rc(x, y, w, h, M[1], 5); return g("mp", rc(20, 20, 360, 344, C[0], 10) + [[34, 34, 92, 88], [144, 34, 112, 88], [274, 34, 92, 88], [34, 142, 92, 100], [274, 142, 92, 100], [34, 262, 92, 88], [144, 262, 112, 88], [274, 262, 92, 88]].map((q) => bl(q[0]!, q[1]!, q[2]!, q[3]!)).join("")) + g("rg", `<circle cx="200" cy="192" r="92" fill="none" stroke="${TN}" stroke-width="8" stroke-dasharray="6 15"/>`) + g("ht", at(200, 246, tower(76, 124, B[1], B[2], 2, 32), 1) + rc(156, 112, 88, 28, R[0], 4) + tx(200, 133, "HOTEL", "#FFFAF2", 22)) + g("pi", at(200, 106, pin(0.7))); },
    play: (s) => (A(s, ".mp", SHOW, 340, 60), A(s, ".ht", RISE, 460, 400), A(s, ".rg", [SC(2, 2, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 800), A(s, ".pi", DROP(70), 480, 1250), 1750),
  },
  critical: {
    svg: () => g("bd", at(170, 372, bed(B[1], B[2]), 0.98) + el(62, 296, 24, 18, SKIN[0]![0]) + p("M38 292C36 272 66 268 78 280C62 278 50 284 46 304z", HAIR[0]!)) + g("vt", at(354, 372, vitals(), 1.02)) + g("dy", at(98, 176, page(tx(0, -24, "1", R[0], 66), 104, 134)) + at(218, 176, page(tx(0, -24, "2", R[0], 66), 104, 134))) + g("wn", at(158, 236, warn(26, R[0]))),
    play: (s) => (A(s, ".bd", SHOW, 320, 60), A(s, ".vt", SHOW, 320, 200), A(s, ".hb", [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 1500, 300, 0, "linear"), A(s, ".dy", DROP(50), 420, 700), A(s, ".wn", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 1100), 1950),
  },
  alternative: {
    svg: () => g("rd", ln("M200 342V60", M[2], 58) + ln("M200 350V60", C[0], 5, 'stroke-dasharray="16 20"')) + g("hm", at(200, 74, house(R[0], R[1]), 0.5)) + g("br", rc(134, 178, 132, 34, "#FFFAF2", 5) + p("M146 178H168L150 212H134V200zM196 178H218L200 212H178zM246 178H266V182L250 212H228z", R[0]) + rc(148, 212, 9, 32, M[1]) + rc(243, 212, 9, 32, M[1])) + g("al", dr("M206 332C330 336 356 290 350 210S320 62 254 50", G[0], 15)) + g("en", p("M262 26L230 48L262 74z", G[0])) + g("cr", at(150, 350, car(B[1], B[2]), 0.36)),
    play: (s) => (A(s, ".rd", SHOW, 300, 60), A(s, ".hm", SHOW, 300, 60), A(s, ".cr", SHOW, 300, 200), A(s, ".br", DROP(50), 420, 450), A(s, ".al .dr", DRAW, 850, 950, 0, IO), A(s, ".en", POP, 300, 1700), 2020),
  },
  potential: {
    svg: () => g("h", at(200, 192, house(R[0], R[1]), 0.84)) + g("sg", rc(306, 84, 78, 44, R[0], 4) + tx(345, 114, "SALE", "#FFFAF2", 24) + ln("M345 128V192", W[2], 7)) + [["a", 84, "short", B[1]], ["b", 200, "long", G[1]], ["d", 316, "bun", P[0]]].map((q, i) => g("p" + i, at(q[1] as number, 372, man({ f: true, k: q[0] as string, cut: q[2] as "short", hair: i % 2, top: q[3] as string, a: [-14, 8], c: [-14, 8] }), 0.46)) + g("q" + i, tx((q[1] as number) + 42, 268, "?", TN, 50))).join(""),
    play: (s) => (A(s, ".h", SHOW, 320, 60), A(s, ".sg", SHOW, 320, 200), [0, 1, 2].forEach((i) => (A(s, ".p" + i, [T(0, 40, { opacity: 0 }), { transform: "none", opacity: 0.55 }, { opacity: 1 }], 480, 450 + i * 280), A(s, ".q" + i, POP, 360, 800 + i * 280))), 1800),
  },
  narrow: {
    svg: () => { const w = (x: number, c: string, c2: string) => rc(x, 18, 126, 354, c) + [0, 1, 2].map((r) => [0, 1].map((k) => rc(x + 22 + k * 50, 44 + r * 78, 32, 44, S[0], 2) + rc(x + 18 + k * 50, 90 + r * 78, 40, 7, c2)).join("")).join(""); return g("st", rc(136, 330, 128, 42, M[2])) + g("bu", at(200, 366, busFront(R[0], R[1]), 1.06)) + g("l", w(10, C[1], C[2])) + g("r", w(264, W[0], W[1])) + g("sp", ln("M150 60H250", TN, 9) + p("M160 42L136 60L160 78zM240 42L264 60L240 78z", TN)); },
    play: (s) => (["l", "r", "st"].forEach((k) => A(s, "." + k, SHOW, 320, 60)), A(s, ".bu", [{ transform: "translateY(-60px) scale(.4)", opacity: 0 }, { transform: "translateY(-30px) scale(.6)", opacity: 1 }, N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 800, 350, 0, IO), A(s, ".bu", SHAKE(4), 380, 1200), A(s, ".sp", POP, 380, 1400), 1850),
  },
  solid: {
    svg: () => g("gl", at(82, 330, glass(150, 0.72), 1.24)) + g("fk", at(202, 120, flake(28, S[1])) + at(168, 74, flake(15, S[1])) + at(236, 72, flake(17, S[1]))) + g("ar", arrow(166, 222, 226, 222, TN, 15)) + g("ic", at(314, 336, iceCube(134))),
    play: (s) => (A(s, ".gl", SHOW, 340, 60), A(s, ".wa", [N, SC(1, 0.94), N].map((k) => ({ ...k, transformOrigin: "50% 100%" })), 500, 300), A(s, ".fk", [T(0, -50, { opacity: 0 }), { transform: "none", opacity: 1 }], 620, 500), A(s, ".ar", FROM(-30, 0), 360, 900), A(s, ".ic", DROP(90), 520, 1200), 1800),
  },
  smooth: {
    svg: () => { const f = "#E6B898"; return g("bb", ci(170, 216, 128, f) + p("M170 88A128 128 0 0 1 170 344C250 330 270 120 170 88z", "#DDAA88") + ci(44, 224, 20, f) + ci(296, 224, 20, "#D3A07E") + `<path d="M166 92C150 70 178 52 192 68S186 100 172 92" fill="none" stroke="${HAIR[0]}" stroke-width="8" stroke-linecap="round"/>` + ln("M102 212C112 222 126 222 134 212M206 212C216 222 230 222 238 212", K, 7) + `<path d="M144 272C158 286 182 286 196 272" fill="none" stroke="${R[0]}" stroke-width="8" stroke-linecap="round"/>` + ci(98, 252, 17, P[0], 'opacity=".55"') + ci(242, 252, 17, P[0], 'opacity=".55"')) + g("hn", at(262, 262, reach(S[0]), 1.0)) + g("sw", `<path d="M282 150C300 176 304 206 294 232" fill="none" stroke="${TN}" stroke-width="9" stroke-linecap="round"/>`) + g("gl", at(322, 116, glint(18)) + at(352, 164, glint(13)) + at(292, 76, glint(12))); },
    play: (s) => (A(s, ".bb", SHOW, 340, 60), A(s, ".hn", [T(60, -110, { opacity: 0 }), T(10, -100, { opacity: 1 }), N, T(10, -90), N], 1400, 350, 0, IO), A(s, ".sw", WIPE("t"), 500, 900, 0, "linear"), A(s, ".gl", POP, 380, 1450), 1850),
  },
  steady: {
    svg: () => g("a", at(62, 372, man({ f: true, k: "a", cut: "short", hair: 1, top: B[1], a: [-14, 4], c: [-14, 8] }), 0.86) + at(100, 268, briefcase(), 0.4)) + ["JAN", "FEB", "MAR", "APR"].map((t, i) => g("m", at(172 + i * 62, 330, cash(6, 52), 0.92) + tx(172 + i * 62, 362, t, M[1], 21))).join("") + g("ln", ln("M126 212H372", G[0], 11) + p("M362 192L394 212L362 232z", G[0])) + g("t", tx(258, 178, "$2,000", TN, 46)),
    play: (s) => (A(s, ".a", SHOW, 320, 60), A(s, ".m", DROP(50), 380, 300, 250), A(s, ".ln", WIPE("l"), 700, 1050, 0, "linear"), A(s, ".t", POP, 400, 1500), 1900),
  },
  severe: {
    svg: () => g("a", at(196, 384, portrait({ hair: 1, cut: "long", mouth: "sad", eyes: "shut", brows: "sad", shirt: B[1] }), 0.98)) + g("bt", at(98, 88, bolt(R[0]), 0.86, 0.86, -28) + at(300, 88, bolt(R[0]), 0.86, 0.86, 24) + at(198, 46, bolt(R[0]), 0.62)) + g("mt", rc(358, 120, 26, 236, C[0], 8) + rc(363, 126, 16, 224, R[0], 5)) + g("mk", ln("M340 120H352M340 180H352M340 240H352M340 300H352", M[1], 5)),
    play: (s) => (A(s, ".a", SHOW, 340, 60), A(s, ".mt", WIPE("b"), 760, 350, 0, "linear"), A(s, ".mk", SHOW, 320, 350), A(s, ".bt", POP, 380, 700), A(s, ".bt", [{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], 800, 1100), A(s, ".a", SHAKE(3), 500, 1000), 1950),
  },
};
