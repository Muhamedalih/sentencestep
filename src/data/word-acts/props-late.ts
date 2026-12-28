/**
 * More ready-made things for the word pictures, drawn for stages 18 to 30. Same rules as props.ts: drawn
 * around x = 0, things that stand stand on y = 0, colours from the kit only.
 */
import { type Man, B, C, G, HAIR, K, M, P, R, S, SKIN, TN, W, at, ci, clip, el, g, ln, man, p, rc, tx } from "./kit";
import { chair, note, star } from "./props";

/** A factory with a saw roof, 240 wide; class ck is the chimney. */
export const factory = (c: string = R[0], c2: string = R[1]) =>
  g("ck", rc(64, -196, 26, 110, M[1]) + rc(80, -196, 10, 110, M[2]) + rc(60, -202, 34, 11, M[2], 2)) + p("M-120 0V-146L-62 -104V-146L-4 -104V-146L54 -104H120V0z", c) + p("M86 -104H120V0H86z", c2) + [-102, -58, -14, 30].map((x) => rc(x, -82, 30, 24, S[0], 2)).join("") + rc(-30, -44, 50, 44, M[3], 3) + ln("M-30 -30H20M-30 -16H20", M[2], 3) + rc(-120, -8, 90, 8, c2) + rc(20, -8, 100, 8, c2);
/** Shirt front and tie for a front-facing man: man({ f: true, chest: tie() }). */
export const tie = (c: string = R[0]) => p("M-11 -100L0 -58L11 -100z", "#FFFAF2") + p("M-4 -94H4L7 -58L0 -48L-7 -58z", c);
/** Two hands that shake, 300 wide, by the middle of the grip. */
export const handshake = (c: string = B[1], c2: string = R[0]) =>
  rc(84, -38, 74, 66, c2, 7) + rc(70, -33, 18, 56, C[0], 4) + p("M74 -28H22L-32 -14C-48 -6 -46 12 -30 16L16 32C36 38 56 26 74 20z", SKIN[1][0]) +
  ln("M-22 18L-13 28M-3 24L6 35M16 26L24 36M34 20L41 29", SKIN[0][0], 17) + rc(-158, -38, 74, 66, c, 7) + rc(-88, -33, 18, 56, C[0], 4) +
  p("M-74 -28H-36C-16 -38 8 -38 24 -28L50 -6C60 4 52 20 38 14L14 0C4 8 -12 10 -20 4L-26 20C-44 24 -60 22 -74 18z", SKIN[0][0]) + ln("M14 0L-2 -10M-20 4L-10 -8", SKIN[0][1], 4);
/** A megaphone by its middle, speaking to the right. */
export const megaphone = (c: string = R[0], c2: string = R[1]) =>
  p("M-24 16H4L12 58H-10z", M[3]) + rc(-62, -22, 26, 44, M[2], 8) + p("M-44 -22L50 -60V60L-44 22z", c) + p("M-44 6L50 14V60L-44 22z", c2) + el(50, 0, 13, 60, C[0]) + el(50, 0, 7, 40, C[2]);
/** A full sack with a tied neck, 90 tall. */
export const sack = (c: string = W[0], c2: string = W[1], inside = "") =>
  p("M-20 -80C-46 -62 -52 -8 -36 0H36C52 -8 46 -62 20 -80z", c) + p("M8 -80H20C46 -62 52 -8 36 0H14C28 -20 26 -60 8 -80z", c2) + p("M-20 -80L-26 -96H26L20 -80z", c2) + ln("M-20 -80H20", W[3], 5) + inside;
/** A speaker's desk seen from the front, 100 tall, with its microphone. */
export const podium = (c: string = W[1], c2: string = W[2]) =>
  ln("M14 -100C14 -122 6 -126 -2 -128", M[2], 4) + ci(-5, -129, 6, M[3]) + p("M-46 -100H46L34 0H-34z", c) + p("M20 -100H46L34 0H12z", c2) + rc(-52, -108, 104, 13, c2, 4);
/** Somebody on a chair, looking right, feet on y = 0; a desk that fits is table(w, 98). */
export const seated = (o: Man = {}, c: string = B[3], c2: string = "#26405F") => at(-4, 0, chair(c, c2), 0.82) + at(0, 72, man({ l: [88, -86], n: [84, -82], ...o }));
/** What goes in a side-facing man's chest under a suit: man({ chest: lapel() }). */
export const lapel = (c: string = R[0]) => p("M8 -99L17 -66L19 -88C17 -95 13 -98 8 -99z", "#FFFAF2") + ln("M13 -94L19 -66", c, 5);
/** Somebody from behind, head and shoulders, 104 wide. */
export const behind = (c: string = B[1], hair = 0) => p("M-52 0C-52 -46 -18 -44 -11 -49H11C18 -44 52 -46 52 0z", c) + rc(-9, -60, 18, 18, SKIN[0][1]) + el(0, -80, 23, 27, HAIR[hair]!);
/** A graduate's cap by its middle, 130 wide. */
export const gradCap = (c: string = B[3], c2: string = B[1]) => p("M-36 -4V24C-24 38 24 38 36 24V-4z", c) + p("M0 -36L66 -8L0 20L-66 -8z", c2) + ln("M0 -8L48 6V34", R[0], 5) + p("M42 32H54L57 52H39z", R[0]);
/** A diploma by its middle, 240 x 170, with its seal. */
export const diploma = () => rc(-120, -85, 240, 170, C[2], 8) + rc(-112, -77, 224, 154, C[0], 5) + rc(-52, -56, 104, 13, B[1], 6) + rc(-82, -26, 164, 8, C[2], 4) + rc(-70, -8, 140, 8, C[2], 4) + rc(-86, 42, 70, 6, C[2], 3) + p("M44 44L34 84L52 74L62 88L68 48z", R[1]) + ci(56, 36, 24, R[0]) + ci(56, 36, 15, R[1]);
/** A wheelbarrow, pushed to the right, 190 wide; class wh is its wheel. */
export const barrow = (load = "") => ln("M-96 -74L-20 -46M40 -20L-20 -46", W[2], 9) + ln("M-26 -42L-34 -3", M[3], 8) + load + p("M-46 -78H74L48 -26H-18z", G[1]) + p("M40 -78H74L48 -26H26z", G[2]) + `<g transform="translate(62 -20)">${g("wh", ci(0, 0, 20, "#39404E") + ci(0, 0, 10, M[0]) + ln("M-9 0H9M0 -9V9", M[2], 3), [0, 0])}</g>`;
/** A note of music by its head, 60 tall. */
export const tune = (c: string = TN, two = false) => (two ? ln("M7 -2V-50L45 -58V-10", c, 6) + ln("M7 -44L45 -52", c, 9) + `<ellipse cx="36" cy="-8" rx="12" ry="9" fill="${c}" transform="rotate(-20 36 -8)"/>` : ln("M7 -2V-52C12 -40 26 -40 24 -22", c, 6)) + `<ellipse cx="-2" cy="0" rx="12" ry="9" fill="${c}" transform="rotate(-20)"/>`;
/** A painter's stand with a canvas 130 x 110, 250 tall; inside from the canvas' middle. */
export const easel = (inside = "") => ln("M0 -250V-60M-14 -210L-60 0M14 -210L60 0", W[2], 9) + rc(-72, -204, 144, 120, C[2], 4) + rc(-66, -198, 132, 108, "#FFFAF2", 2) + at(0, -144, inside) + rc(-78, -88, 156, 10, W[1], 3);
/** A folder standing, 90 x 66. */
export const folder = (c: string = W[0], c2: string = W[1]) => p("M-45 0V-60a6 6 0 0 1 6 -6H-12L-4 -56H39a6 6 0 0 1 6 6V0z", c2) + rc(-38, -52, 76, 40, C[0], 2) + rc(-45, -44, 90, 44, c, 5);
/** A cargo ship, 320 wide, sails to the right; load stands on its deck at y = -56. */
export const ship = (load = "", c: string = B[2], c2: string = R[1]) => rc(-140, -128, 62, 76, C[0], 4) + rc(-132, -118, 46, 18, B[0], 2) + rc(-118, -160, 22, 34, c2, 3) + load + p("M-156 -58H128L164 -76L132 0H-138z", c) + p("M-147 -18H140L132 0H-138z", c2);
/** An open wallet with room for notes, 190 wide, 120 tall; class nw are the notes in it. */
export const wallet = (n = 3) => rc(-92, -112, 184, 112, W[3], 12) + Array.from({ length: n }, (_, i) => g("nw", at(-6 + i * 8, -98 - (n - i) * 13, note(150)))).join("") + p("M-95 -86H83a12 12 0 0 1 12 12V-12a12 12 0 0 1 -12 12H-83a12 12 0 0 1 -12 -12z", W[2]) + p("M56 -86H83a12 12 0 0 1 12 12V-12a12 12 0 0 1 -12 12H46z", W[3]) + rc(46, -60, 58, 34, W[1], 12) + ci(64, -43, 7, C[0]);
/** A bank card by its middle, 150 x 94. */
export const bankCard = (c: string = R[0], c2: string = R[1]) => rc(-75, -47, 150, 94, c, 10) + p("M20 -47H65a10 10 0 0 1 10 10V37a10 10 0 0 1 -10 10H-10C20 30 34 -10 20 -47z", c2) + rc(-62, -20, 26, 20, W[0], 3) + rc(-62, 14, 80, 7, C[0], 3) + rc(-62, 27, 48, 6, C[0], 3);
/** A card machine by its foot, 110 x 170. */
export const payMachine = (inside = "") => rc(-34, -186, 68, 34, C[0], 2) + rc(-55, -168, 110, 168, M[3], 12) + rc(-43, -156, 86, 48, S[0], 4) + at(0, -132, inside) + [0, 1, 2].map((r) => [0, 1, 2].map((i) => rc(-41 + i * 30, -94 + r * 22, 22, 14, r === 2 ? [R[0], C[1], G[0]][i]! : C[1], 3)).join("")).join("") + rc(-48, -20, 96, 7, K, 3);
/** A bicycle, 200 wide, 120 tall, faces right; class wh are its wheels. */
export const bike = (c: string = R[0]) => [-60, 60].map((x) => `<g transform="translate(${x} -38)">${g("wh", `<circle r="35" fill="none" stroke="${M[3]}" stroke-width="7"/>` + ln("M-32 0H32M0 -32V32M-22 -22L22 22M22 -22L-22 22", M[1], 1.6), [0, 0])}</g>`).join("") + ln("M-60 -38L-32 -92H34L0 -38H-60M0 -38L-38 -104M60 -38L30 -108", c, 7) + ln("M30 -108H48C56 -108 56 -96 48 -96", M[3], 6) + ln("M-52 -106H-24", K, 9) + ci(0, -38, 9, M[2]);
/** A passport standing, 110 x 150. */
export const passport = (c: string = B[2], c2: string = B[3]) => rc(-55, -150, 110, 150, c, 8) + p("M-47 -150H-39V0H-47a8 8 0 0 1 -8 -8V-142a8 8 0 0 1 8 -8z", c2) + `<circle cx="6" cy="-88" r="24" fill="none" stroke="${W[0]}" stroke-width="4"/>` + ln("M-18 -88H30M6 -112C-6 -98 -6 -78 6 -64M6 -112C18 -98 18 -78 6 -64", W[0], 3) + rc(-22, -42, 56, 6, W[0], 3) + rc(-12, -28, 36, 6, W[0], 3);
/** Somebody in a wheelchair, looking right, 170 tall; class wh is the wheel. */
export const wheelchair = (o: Man = {}) => ln("M-34 -108L-26 -58H24L36 -18H52", M[3], 7) + ln("M-34 -108H-48", M[3], 7) + at(0, 66, man({ l: [86, -60], n: [82, -58], ...o }), 0.9) + `<g transform="translate(-12 -38)">${g("wh", `<circle r="36" fill="none" stroke="${M[3]}" stroke-width="7"/>` + ln("M-32 0H32M0 -32V32M-22 -22L22 22M22 -22L-22 22", M[1], 2), [0, 0])}</g>` + ci(38, -10, 10, M[3]) + ci(38, -10, 4, M[0]);
/** A ladder standing, 70 wide. */
export const ladder = (h = 200, c: string = W[1]) => ln(`M-28 0L-20 ${-h}M28 0L20 ${-h}`, c, 8) + Array.from({ length: Math.floor(h / 30) }, (_, i) => ln(`M${-26 + i} ${-18 - i * 30}H${26 - i}`, W[2], 6)).join("");
/** A spanner by its middle, standing, 150 tall. */
export const spanner = (c: string = M[0]) => rc(-7, -34, 14, 100, c, 6) + p("M-24 -72C-30 -48 -14 -32 0 -32S30 -48 24 -72L10 -54H-10z", c) + ci(0, 62, 14, c) + ci(0, 62, 6, M[2]);
/** A state building with a dome, 280 wide, 250 tall. */
export const capitol = (c: string = B[2], fl: string = R[0]) => rc(-140, -100, 280, 88, C[0]) + rc(70, -100, 70, 88, C[1]) + rc(-150, -14, 300, 14, C[2], 2) + rc(-146, -110, 292, 12, C[2], 2) + [-122, -96, 84, 110].map((x) => rc(x, -92, 14, 74, B[0], 2)).join("") + rc(-62, -104, 124, 92, "var(--pw,#FFFAF2)") + p("M-74 -104L0 -140L74 -104z", C[1]) + [-54, -30, 18, 42].map((x) => rc(x, -100, 12, 86, C[2])).join("") + rc(-13, -58, 26, 46, B[3], 2) + rc(-44, -166, 88, 36, C[0]) + [-34, -14, 6, 26].map((x) => rc(x, -160, 8, 28, C[2])).join("") + p("M-46 -166C-46 -222 46 -222 46 -166z", c) + p("M10 -207C34 -202 46 -188 46 -166H22C22 -184 18 -198 10 -207z", "#0000001f") + ln("M0 -206V-250", W[3], 4) + p("M2 -250L34 -240L2 -229z", fl);
/** Scales of justice standing, 170 wide, 190 tall; class bm the beam with its pans, a and b what lies in them. */
export const scales = (a = "", b = "", c: string = W[1], c2: string = W[2]) => rc(-5, -170, 10, 164, c2, 3) + rc(-40, -10, 80, 10, c2, 4) + ci(0, -176, 9, c) + g("bm", rc(-76, -168, 152, 9, c, 4) + [-72, 72].map((x, i) => ln(`M${x} -162L${x - 26} -86M${x} -162L${x + 26} -86`, c, 3) + at(x, -86, i ? b : a) + p(`M${x - 34} -88H${x + 34}C${x + 26} -66 ${x - 26} -66 ${x - 34} -88z`, c)).join(""), [0, -164]);
/** A judge's hammer lying over its block, 170 wide; class gv is the hammer. */
export const gavel = (c: string = W[1], c2: string = W[2]) => rc(-86, -16, 96, 16, W[3], 5) + rc(-74, -26, 72, 12, c2, 4) + g("gv", `<g transform="translate(-38 -62) rotate(-18)">${rc(20, -7, 118, 14, c2, 6) + rc(-24, -40, 48, 80, c, 7) + rc(4, -40, 20, 80, c2, 5) + rc(-28, -34, 56, 9, W[3], 2) + rc(-28, 25, 56, 9, W[3], 2)}</g>`, [80, -20]);
/** Handcuffs by their middle, 150 wide. */
export const cuffs = (c: string = M[1]) => [-46, 46].map((x) => `<circle cx="${x}" r="28" fill="none" stroke="${c}" stroke-width="10"/>` + rc(x - 10, -40, 20, 16, M[2], 3)).join("") + ln("M-18 0H-8M-4 0H4M8 0H18", M[2], 8);
/** A king's crown, 110 wide. */
export const crown = (c: string = W[0], c2: string = W[1]) => p("M-50 -20L-60 -74L-26 -46L0 -88L26 -46L60 -74L50 -20z", c) + p("M0 -88L26 -46L60 -74L50 -20H0z", c2) + rc(-52, -24, 104, 22, W[2], 4) + ci(0, -13, 7, R[0]) + ci(-30, -13, 5, B[0]) + ci(30, -13, 5, B[0]) + ci(-60, -76, 6, W[2]) + ci(60, -76, 6, W[2]) + ci(0, -90, 7, W[2]);
/** A closed box for votes, 130 wide, 110 tall, with its slot on top. */
export const ballotBox = (c: string = B[1], c2: string = B[2]) => rc(-65, -100, 130, 100, c, 5) + rc(30, -100, 35, 100, c2, 4) + rc(-72, -112, 144, 16, B[3], 4) + rc(-34, -108, 68, 6, K, 3) + `<circle cx="-14" cy="-48" r="24" fill="${C[0]}"/>` + ln("M-25 -48L-17 -39L-3 -58", R[0], 7);
/** Prison bars in a frame, w x h, by the foot. */
export const bars = (w = 160, h = 260, c: string = M[1], n = 5) => Array.from({ length: n }, (_, i) => rc(-w / 2 + ((i + 0.5) * w) / n - 4, -h, 8, h, c, 3)).join("") + rc(-w / 2, -h, w, 12, M[2], 3) + rc(-w / 2, -h * 0.5, w, 10, M[2], 3) + rc(-w / 2, -12, w, 12, M[2], 3);
/** What a soldier wears: for man(). */
export const army = { top: "#5C6E5A", top2: "#4C5C4B", legs: "#4C5C4B", legs2: "#414F40", shoe: K } as const;
/** A soldier's helmet over a head: goes on the head's middle. */
export const steel = (c = "#4C5C4B", c2 = "#414F40") => p("M-25 -8C-27 -42 27 -42 25 -8z", c) + rc(-28, -11, 56, 6, c2, 3);
/** A soldier, 306 tall like every man(); o may change the arms and legs. */
export const soldier = (o: Man = {}) => man({ ...army, ...o, hair: 0, chest: (o.chest ?? "") + at(1, -131, steel()) });
/** Somebody who steals: dark clothes, a knitted cap and a band over the eyes. */
export const thief = (o: Man = {}) => man({ top: "#3A3F4B", top2: "#2E323C", legs: "#4A5160", legs2: "#3D4350", shoe: K, ...o, chest: (o.chest ?? "") + at(1, -131, o.f ? p("M-22 -8C-26 -38 26 -38 22 -8z", K) + rc(-24, -13, 48, 8, "#3A3F4B", 3) + p("M-20 -5H20V6C12 9 4 7 0 2C-4 7 -12 9 -20 6z", K) + el(-9, 0, 4, 2.6, "#FFFAF2") + el(9, 0, 4, 2.6, "#FFFAF2") : p("M-20 -7C-24 -38 24 -36 22 -9z", K) + rc(-21, -13, 45, 8, "#3A3F4B", 3) + p("M-18 -6H22L23 4C16 8 10 6 6 2L-18 0z", K) + el(14, -1, 4, 2.6, "#FFFAF2")) });
/** A pistol by its grip, points right, 52 long. */
export const pistol = () => rc(-8, -12, 46, 12, M[3], 3) + p("M-8 -4H8L4 20H-10z", K) + ln("M10 0C10 9 18 9 19 0", K, 3);
/** A rifle by its grip, points right, 120 long. */
export const rifle = () => rc(-34, -8, 92, 7, M[3], 2) + rc(56, -7, 34, 4, M[2], 2) + p("M-34 -9L-62 2V14L-30 2z", W[2]) + rc(-6, -2, 9, 15, M[3], 2) + rc(16, -2, 9, 18, K, 2);
/** A tent, 170 wide, 110 tall. */
export const tent = (c: string = W[0], c2: string = W[2]) => p("M-85 0L-20 -110H20L85 0z", c) + p("M20 -110L85 0H30L-10 -110z", c2) + p("M-46 0L-14 -78L14 0z", K) + ln("M-20 -110L-96 -4M20 -110L96 -4", C[2], 2);
/** A lion from the side, faces right, 210 wide, 140 tall. */
export const lion = (c: string = W[0], c2: string = W[1], h: string = W[2]) => g("tl", ln("M-78 -76C-108 -76 -112 -40 -102 -22", c2, 8) + el(-101, -16, 9, 14, W[3]), [-78, -76]) + p("M-82 -70C-82 -92 -50 -96 0 -94H48V-46C36 -40 20 -38 10 -38H-36C-44 -28 -48 -20 -46 0H-66C-74 -20 -86 -40 -82 -70z", c) + p("M-58 -44C-60 -26 -58 -14 -46 0H-32C-36 -16 -30 -30 -20 -40z", c2) + rc(8, -56, 19, 56, c2, 7) + rc(34, -62, 20, 62, c, 7) + ci(58, -92, 42, h) + ci(74, -124, 13, W[3]) + ci(36, -124, 13, W[3]) + p("M34 -92C34 -118 92 -124 98 -100C116 -98 116 -76 100 -72C84 -62 40 -62 34 -92z", c) + p("M104 -98L116 -92L106 -86z", K) + ci(82, -100, 4, K) + ln("M106 -84C102 -78 96 -78 92 -80", W[3], 3);
/** A burst of fire by its middle; r its reach. */
export const blast = (r = 80) => [[1, R[1], 9], [0.72, "#D98055", 8], [0.42, "#F3C9A8", 7]].map((q) => p(Array.from({ length: (q[2] as number) * 2 }, (_, i) => { const a = (i * Math.PI) / (q[2] as number), d = r * (q[0] as number) * (i % 2 ? 0.62 : 1 - (i % 4 ? 0.12 : 0)); return `${i ? "L" : "M"}${(d * Math.sin(a)).toFixed(1)} ${(-d * Math.cos(a)).toFixed(1)}`; }).join("") + "z", q[1] as string)).join("");
/** The three-coloured flag of France on a pole. */
export const flagOf = (c: readonly [string, string, string], h = 200, w = 90) => rc(-4, -h, 8, h, W[3], 3) + ci(0, -h, 6, W[2]) + g("fl", rc(4, -h + 6, w / 3, w * 0.66, c[0]) + rc(4 + w / 3, -h + 6, w / 3, w * 0.66, c[1]) + rc(4 + (w * 2) / 3, -h + 6, w / 3, w * 0.66, c[2]), [4, -h + 30]);
/** A dome and a tower: a mosque, 150 wide, 200 tall. */
export const mosque = (c: string = G[1], c2: string = G[2]) => rc(-60, -80, 96, 80, C[0]) + rc(10, -80, 26, 80, C[1]) + p("M-58 -80C-70 -128 -22 -136 -12 -160C-2 -136 46 -128 34 -80z", c) + p("M-12 -160C-2 -136 46 -128 34 -80H12C22 -120 0 -138 -12 -160z", c2) + rc(48, -160, 20, 160, C[1]) + rc(43, -128, 30, 8, C[2], 2) + p("M46 -160L58 -192L70 -160z", c) + p("M-28 0V-36C-28 -48 -16 -54 -12 -60C-8 -54 4 -48 4 -36V0z", B[3]) + ln("M-12 -160V-172", W[2], 3) + p("M-8 -188A10 10 0 1 0 -8 -172A8 8 0 1 1 -8 -188z", W[2]);
/** A church with its tower, 150 wide, 200 tall. */
export const church = (c: string = R[0], c2: string = R[1]) => rc(-20, -86, 84, 86, C[0]) + rc(40, -86, 24, 86, C[1]) + p("M-26 -84L22 -124L70 -84z", c2) + rc(-60, -130, 44, 130, C[0]) + rc(-30, -130, 14, 130, C[1]) + p("M-66 -130L-38 -176L-10 -130z", c) + ln("M-38 -176V-204M-46 -194H-30", W[2], 5) + ci(-38, -104, 9, B[0]) + p("M-50 0V-34C-50 -48 -26 -48 -26 -34V0z", B[3]) + [4, 34].map((x) => p(`M${x} -30V-52C${x} -62 ${x + 14} -62 ${x + 14} -52V-30z`, B[0])).join("");
/** A camel from the side, faces right, 200 wide, 170 tall. */
export const camel = (c: string = W[0], c2: string = W[1]) => ln("M-72 -92C-84 -84 -84 -70 -82 -60", c2, 5) + [[-60, c2], [28, c2], [-44, c], [44, c]].map((q) => p(`M${q[0]} -70H${(q[0] as number) + 17}L${(q[0] as number) + 13} -34V0H${(q[0] as number) + 3}V-34z`, q[1] as string)).join("") + p("M-74 -78C-76 -106 -44 -108 -28 -118C-14 -146 14 -146 24 -116C44 -106 60 -104 66 -112C72 -130 74 -146 82 -162C88 -174 106 -174 114 -164L126 -158C130 -152 124 -146 116 -146H100C94 -130 92 -106 82 -88C70 -66 44 -60 0 -60C-40 -60 -72 -58 -74 -78z", c) + ci(100, -162, 3, K) + p("M84 -166L80 -178L92 -170z", c2) + p("M-22 -122C-10 -144 12 -142 20 -118L16 -100H-22z", R[0]) + p("M-22 -108H18V-100H-22z", C[0]);
/** A pot for tea by its foot, pours to the right, 130 wide. */
export const teapot = (c: string = B[1], c2: string = B[2]) => ln("M-36 -62C-74 -66 -74 -20 -38 -22", c2, 9) + p("M30 -46C52 -44 52 -72 72 -78L80 -70C66 -60 66 -26 34 -22z", c2) + p("M-44 -40C-44 -78 44 -78 44 -40C44 -16 30 0 22 0H-22C-30 0 -44 -16 -44 -40z", c) + p("M12 -67C40 -60 44 -50 44 -40C44 -16 30 0 22 0H6C24 -20 26 -48 12 -67z", c2) + rc(-22, -76, 44, 10, C[0], 4) + ci(0, -82, 7, W[1]);
/** A traffic light, 60 wide, 200 tall; on: 0 red, 1 middle, 2 green. */
export const light = (on = 0, h = 200) => rc(-5, -h + 90, 10, h - 90, M[2]) + rc(-28, -h, 56, 112, M[3], 10) + [R[0], "#D98055", G[0]].map((c, i) => ci(0, -h + 22 + i * 34, 13, i === on ? c : "#39424F")).join("");
/** A policeman's cap over a head seen from the front (0, 0 the middle of the head). */
export const cop = (c: string = B[3]) => p("M-28 -16C-34 -40 34 -40 28 -16z", c) + rc(-22, -18, 44, 9, "#1E2A38", 3) + star(6, W[0]).replace("<path", '<path transform="translate(0 -25)"');
/** A sheet with a big word on it, by its foot; for official papers. */
export const deed = (t: string, w = 130, h = 170, c: string = K, seal = true) => rc(-w / 2, -h, w, h, "var(--pw,#FFFAF2)", 5, `stroke="${C[2]}" stroke-width="3"`) + tx(0, -h + 42, t, c, Math.min(38, (w * 1.35) / Math.max(2, t.length))) + Array.from({ length: Math.max(2, Math.floor((h - 90) / 18)) }, (_, i) => rc(-w / 2 + 16, -h + 58 + i * 18, i % 3 === 2 ? w * 0.5 : w - 32, 7, C[2], 3)).join("") + (seal ? ci(w / 2 - 28, -26, 15, R[0]) + ci(w / 2 - 28, -26, 9, R[1]) : "");
/** A soldier's body lying low, a tank from the side, faces right, 230 wide, 120 tall. */
export const tank = (c = "#5C6E5A", c2 = "#4C5C4B") => rc(34, -98, 104, 10, c2, 4) + rc(130, -102, 14, 18, c2, 3) + p("M-44 -78L-30 -114H30L44 -78z", c2) + rc(-14, -124, 28, 12, c, 4) + p("M-104 -78H96L112 -52H-116z", c) + rc(-112, -54, 224, 54, "#414F40", 27) + [-82, -41, 0, 41, 82].map((x) => ci(x, -27, 18, "#5C6E5A") + ci(x, -27, 7, "#414F40")).join("");
/** A grey warship, 260 wide, faces right. */
export const warship = (c: string = M[1], c2: string = M[2]) => p("M-130 -34H118L140 -46L116 0H-114z", c) + p("M-124 -14H122L116 0H-114z", c2) + rc(-62, -64, 96, 30, c2, 2) + rc(-34, -90, 48, 28, c, 2) + rc(-28, -84, 36, 8, B[3], 1) + ln("M-10 -90V-124M-24 -112H4", c2, 4) + rc(54, -52, 24, 18, c2, 3) + ln("M74 -48L104 -56", c2, 5) + rc(-98, -50, 20, 16, c2, 3) + ln("M-96 -46L-120 -56", c2, 5);
/** Ruins of a house, 170 wide, 150 tall. */
export const ruin = (c: string = C[1], c2: string = C[2]) => p("M-80 0V-118L-62 -104L-50 -134L-30 -96L-14 -108L-6 -62L14 -70L22 -34L48 -50L60 -20L80 -26V0z", c) + p("M22 -34L48 -50L60 -20L80 -26V0H30z", c2) + rc(-60, -78, 24, 32, "#26304A", 2) + p("M-92 0L-74 -18L-52 0zM40 0L64 -22L96 0z", M[2]);
/** Rolling smoke by its foot. */
export const smoke = (h = 120, c: string = M[2]) => p(`M-8 0C-30 ${-h * 0.2} 10 ${-h * 0.32} -14 ${-h * 0.54}C-40 ${-h * 0.72} -14 ${-h} 14 ${-h * 0.96}C44 ${-h} 48 ${-h * 0.66} 26 ${-h * 0.52}C8 ${-h * 0.36} 34 ${-h * 0.2} 10 0z`, c);
/** A sign on a stick, by its foot: people hold it up. */
export const placard = (inside: string, w = 86, h = 58, c: string = C[0]) => rc(-4, -150, 8, 150, W[2], 2) + rc(-w / 2, -150 - h, w, h, c, 3) + at(0, -150 - h / 2, inside);
/** An ATM's face, 200 x 260, by its foot. */
export const atm = (inside = "") => rc(-100, -270, 200, 270, M[2], 10) + rc(-100, -270, 200, 44, B[2], 8) + tx(0, -238, "ATM", "#FFFAF2", 30) + rc(-80, -212, 116, 84, S[0], 4) + at(-22, -170, inside) + rc(50, -206, 34, 9, K, 3) + [0, 1, 2].map((r) => [0, 1].map((i) => rc(50 + i * 19, -184 + r * 18, 15, 13, C[0], 2)).join("")).join("") + rc(-72, -96, 144, 18, K, 4);
/** An oud by the middle of its body, neck up to the right, 200 long. */
export const oud = (c: string = W[0], c2: string = W[2]) => `<g transform="rotate(40)">` + rc(-7, -128, 14, 84, W[3], 3) + p("M-7 -126L-26 -146L-18 -152L7 -132z", W[3]) + el(0, 0, 44, 56, c) + p("M0 -56A44 56 0 0 1 0 56C22 30 22 -30 0 -56z", c2) + ci(0, -8, 13, K) + rc(-18, 28, 36, 6, W[3], 2) + ln("M-4 -124V30M4 -124V30", C[0], 1.6) + "</g>";
/** A cow from the side, faces right, 190 wide, 110 tall. */
export const cow = () => ln("M-76 -86C-88 -70 -84 -50 -86 -40", C[2], 5) + p("M-78 -92C-60 -98 30 -98 52 -94L60 -50C40 -40 -50 -36 -70 -44z", C[0]) + p("M-40 -95C-20 -98 0 -96 6 -92C4 -72 -30 -66 -40 -95zM20 -94C34 -96 46 -96 52 -94L56 -70C40 -64 22 -74 20 -94z", K) + [[-68, C[1]], [30, C[1]], [-50, C[0]], [44, C[0]]].map((q) => rc(q[0] as number, -56, 13, 56, q[1] as string, 3)).join("") + el(-24, -42, 14, 8, P[0]) + p("M48 -100L74 -112L100 -92L94 -72C84 -66 74 -70 66 -78L50 -70z", C[0]) + p("M88 -84C98 -88 104 -84 102 -76C98 -68 88 -70 84 -76z", P[0]) + ln("M66 -108L60 -122M80 -108L84 -122", M[1], 5) + ci(80, -96, 3.4, K);
/** A tractor from the side, faces right, 190 wide, 140 tall. */
export const tractor = (c: string = R[0], c2: string = R[1]) => rc(-58, -136, 78, 8, c2, 3) + ln("M-50 -130V-74M12 -130V-74", c2, 6) + rc(-46, -126, 54, 48, S[0], 2, 'opacity=".8"') + p("M-62 -78H16V-64H82C90 -64 92 -56 92 -50V-28H-62z", c) + p("M30 -64H82C90 -64 92 -56 92 -50V-28H30z", c2) + rc(56, -96, 8, 34, M[3], 2) + ci(-38, -38, 38, M[3]) + ci(-38, -38, 19, W[0]) + ci(66, -22, 22, M[3]) + ci(66, -22, 10, W[0]);
/** A step pyramid seen from the front corner, 240 wide, 150 tall. */
export const pyramid = (w = 240, h = 150) => p(`M${-w / 2} 0L0 ${-h}L${w / 2} 0z`, W[0]) + p(`M${w * 0.1} 0L0 ${-h}L${w / 2} 0z`, W[1]) + [0.2, 0.4, 0.6, 0.8].map((t) => ln(`M${(-w / 2) * (1 - t) + 4} ${-h * t}H${w * 0.1 * (1 - t) - 4}`, W[1], 2.4)).join("");
/** A donkey from the side that leans back and will not go, faces left, 200 wide, 190 tall. */
export const donkey = (c: string = M[1], c2: string = M[2]) => ln("M78 -112C96 -96 98 -70 92 -52", c2, 6) + ln("M92 -56L90 -38", K, 9) + p("M-46 -100L-78 -4H-58L-18 -84zM62 -92L40 -4H60L86 -80z", c2) + p("M-30 -100L-52 -4H-32L2 -84zM40 -92L14 -4H34L66 -76z", c) + p("M-40 -118C-10 -128 54 -128 80 -112C92 -92 84 -70 66 -68C30 -62 -14 -62 -36 -74z", c) + p("M-44 -78C-60 -104 -66 -136 -62 -156L-34 -166C-28 -140 -14 -122 0 -118z", c) + p("M-34 -168C-20 -146 -8 -128 8 -122L-6 -114C-22 -124 -34 -144 -42 -164z", K) + p("M-40 -170L-66 -172L-108 -142C-116 -130 -108 -118 -96 -120L-46 -134z", c) + p("M-108 -142C-116 -130 -108 -118 -96 -120L-86 -124L-94 -152z", C[1]) + p("M-46 -168C-54 -190 -48 -206 -38 -212C-30 -198 -30 -182 -34 -166zM-36 -166C-34 -188 -24 -202 -12 -206C-10 -190 -16 -174 -26 -162z", c2) + ci(-66, -153, 4, K) + ci(-104, -133, 2.6, K) + [[-78, 20], [-52, 20], [40, 20], [14, 20]].map((q) => rc(q[0]!, -8, q[1]!, 8, K, 2)).join("");
/** A grand piano from the side, keys on the left, 210 wide, 190 tall. */
export const piano = () => p("M-60 -84L70 -190L96 -176L40 -84z", "#39424F") + ln("M30 -84L56 -150", M[1], 4) + p("M-104 -84H84C100 -84 104 -74 104 -62V-46H-70L-104 -58z", K) + rc(-104, -70, 40, 7, "#FFFAF2", 2) + ln("M-60 -68H100", "#4C5766", 4) + p("M-66 -46H-52L-56 0H-62zM76 -46H90L86 0H80z", K) + rc(6, -46, 8, 34, "#39424F") + rc(-6, -14, 32, 6, W[1], 2);
/** A microphone on its stand, by its foot. */
export const mic = (h = 150) => rc(-26, -7, 52, 7, M[3], 3) + rc(-3, -h, 6, h, M[2], 2) + `<g transform="translate(0 ${-h}) rotate(-24)">` + rc(-6, -30, 12, 34, K, 4) + el(0, -40, 13, 17, M[1]) + ln("M-11 -46H11M-13 -38H13M0 -56V-26", M[3], 2) + "</g>";
/** Two clapping hands, 80 wide. */
export const clap = (c: string = B[1]) => `<g transform="rotate(-24)">` + p("M-22 40L-26 0C-26 -14 -20 -40 -10 -42C-4 -42 -4 -34 -4 -26V40z", SKIN[0][1]) + rc(-25, 36, 24, 24, c, 3) + "</g>" + `<g transform="rotate(18)">` + p("M-6 40V-24C-6 -36 -2 -44 6 -44C14 -44 24 -16 24 0L20 40z", SKIN[0][0]) + rc(-4, 36, 25, 24, c, 3) + "</g>";
/** A gravestone, 90 wide, 120 tall. */
export const grave = () => p("M-44 0V-76C-44 -130 44 -130 44 -76V0z", M[1]) + p("M20 -112C36 -106 44 -92 44 -76V0H24z", M[2]) + rc(-24, -80, 44, 6, M[3], 2) + rc(-18, -64, 32, 6, M[3], 2) + rc(-54, -10, 108, 10, M[2], 3);
/** A stone, 100 wide, 80 tall. */
export const stone = (c: string = M[1], c2: string = M[2]) => p("M-50 -14L-40 -56L-8 -80L32 -68L50 -30L42 0H-40z", c) + p("M32 -68L50 -30L42 0H4L18 -40z", c2);
/** A road drill by the tip of its bit, 150 tall. */
export const drill = () => rc(-4, -44, 8, 44, M[1], 2) + p("M-8 0L0 14L8 0z", M[2]) + rc(-15, -108, 30, 66, R[0], 6) + rc(2, -108, 13, 66, R[1], 6) + rc(-9, -136, 18, 30, M[3], 3) + rc(-40, -146, 80, 13, K, 6);
/** A dustbin, lid off, 90 wide, 110 tall. */
export const bin = (c: string = M[2], c2: string = M[3]) => p("M-44 -108H44L36 0H-36z", c) + p("M16 -108H44L36 0H12z", c2) + ln("M-22 -92L-18 -14M0 -92V-14M22 -92L18 -14", c2, 4) + rc(-50, -116, 100, 12, c2, 4);
/** Bones of a fish, by its middle, 110 long. */
export const fishBone = (c: string = C[0]) => ln("M-44 0H30", c, 6) + ln("M-26 -14L-20 14M-8 -18L-2 18M10 -16L16 16", c, 5) + p("M-40 0L-58 -16V16zM28 -18C48 -16 56 -6 58 0C56 6 48 16 28 18z", c) + ci(42, -4, 3.4, K);
/** A person who sits on the floor with crossed legs, hands on the knees, 190 wide, 215 tall. */
export const lotus = (c: string = G[1], c2: string = G[2], cut: "short" | "long" | "bun" = "bun", hair = 1, sk: 0 | 1 | 2 = 0) => p("M-34 -48C-70 -46 -98 -28 -96 -12C-94 4 -60 2 -30 -4H30C60 2 94 4 96 -12C98 -28 70 -46 34 -48z", B[2]) + p("M-30 -4C-10 -22 20 -26 52 -22C40 -8 20 0 0 2z", B[3]) + el(-26, -4, 20, 8, SKIN[sk][0]) + el(28, -2, 20, 8, SKIN[sk][0]) + p("M-36 -40V-112C-36 -132 36 -132 36 -112V-40z", c) + p("M8 -126C28 -126 36 -122 36 -112V-40H14z", c2) + ln("M-32 -108C-54 -86 -62 -62 -74 -40", c, 19) + ln("M32 -108C54 -86 62 -62 74 -40", c2, 19) + ci(-77, -32, 10, SKIN[sk][0]) + ci(77, -32, 10, SKIN[sk][0]) + rc(-9, -138, 18, 18, SKIN[sk][1]) + (cut === "long" ? p("M-27 -168C-32 -210 32 -210 27 -168C28 -146 32 -134 30 -124H-30C-32 -134 -28 -146 -27 -168z", HAIR[hair]!) : cut === "bun" ? ci(0, -206, 13, HAIR[hair]!) : "") + p("M-22 -170C-24 -198 24 -198 22 -170C22 -148 12 -134 0 -134S-22 -148 -22 -170z", SKIN[sk][0]) + p("M-24 -166C-28 -204 28 -204 24 -166C18 -180 8 -186 -2 -186C-12 -186 -20 -178 -24 -166z", HAIR[hair]!);
/** A dolphin that leaps, by its middle, faces right, 200 long. */
export const dolphin = (c: string = B[1], c2: string = B[2]) => p("M-92 34C-84 10 -50 -44 6 -50C44 -54 70 -36 80 -20L108 -10C110 -4 104 0 96 0L72 2C50 14 20 6 -10 14C-40 22 -66 30 -76 44z", c) + p("M78 -4C50 14 20 6 -10 14C-40 22 -66 30 -76 44C-60 14 -10 -2 30 0C52 2 66 0 78 -4z", "#DCE5EE") + p("M-8 -50C-10 -72 -26 -80 -40 -82C-32 -66 -30 -54 -28 -44z", c2) + p("M22 6C18 26 6 36 -8 40C-6 26 -6 18 0 8z", c2) + p("M-84 30C-104 28 -116 36 -124 48C-108 46 -98 46 -88 50C-88 62 -82 74 -72 80C-70 62 -68 50 -74 38z", c2) + ci(66, -22, 4, K);
/** A chess piece standing on y = 0, 110 tall. */
export const chess = (kind: "pawn" | "king" | "knight", c: string, c2: string) => rc(-30, -14, 60, 14, c2, 4) + (kind === "pawn" ? p("M-20 -14C-12 -30 -8 -40 -8 -56H8C8 -40 12 -30 20 -14z", c) + rc(-15, -60, 30, 7, c2, 3) + ci(0, -72, 15, c) : kind === "king" ? p("M-22 -14C-10 -40 -10 -56 -14 -82H14C10 -56 10 -40 22 -14z", c) + rc(-18, -88, 36, 8, c2, 3) + p("M-16 -88L-22 -108H22L16 -88z", c) + ln("M0 -108V-130M-9 -121H9", c2, 6) : p("M-22 -14C-20 -44 8 -48 6 -66C-6 -60 -16 -54 -28 -56L-32 -68L-8 -100L-6 -112L6 -102C28 -92 32 -50 22 -14z", c) + ci(-4, -86, 3, c2));
/** A castle with three towers, 190 wide, 170 tall. */
export const castle = (c: string = C[0], c2: string = C[1], roof: string = R[0]) => rc(-60, -84, 120, 84, c) + rc(20, -84, 40, 84, c2) + [-52, -24, 4, 32].map((x) => rc(x, -96, 18, 14, x > 0 ? c2 : c)).join("") + [[-78, 116], [46, 116]].map((q) => rc(q[0]!, -q[1]!, 34, q[1]!, c) + rc(q[0]! + 20, -q[1]!, 14, q[1]!, c2) + p(`M${q[0]! - 7} ${-q[1]!}L${q[0]! + 17} ${-q[1]! - 46}L${q[0]! + 41} ${-q[1]!}z`, roof) + rc(q[0]! + 11, -q[1]! + 20, 11, 20, B[3], 5)).join("") + p("M-20 0V-36C-20 -58 20 -58 20 -36V0z", W[3]);
/** A folded map lying open, by its middle, 220 x 150: land, sea, a path and a cross. */
export const oldMap = () => p("M-110 -66L-56 -76L0 -64L56 -76L110 -66V68L56 58L0 70L-56 58L-110 68z", "#E9D3B4") + p("M-56 -76L0 -64V70L-56 58zM56 -76L110 -66V68L56 58z", "#DABD98") + p("M-92 -40C-70 -56 -40 -48 -36 -26C-34 -8 -64 6 -84 -4C-98 -14 -102 -32 -92 -40zM22 -8C44 -30 84 -34 92 -10C98 14 70 40 44 36C20 32 8 8 22 -8z", W[0]) + ln("M-66 -20C-40 20 -10 34 14 14C30 0 44 6 58 8", R[0], 5, 'stroke-dasharray="3 12"') + ln("M54 0L70 16M70 0L54 16", R[0], 6) + ln("M-88 34H-56M-72 20V48", W[2], 4);
/** A donkey's head from the front, by its middle, 90 tall: an insult. */
export const donkeyHead = () => p("M-14 -22C-34 -40 -36 -62 -26 -74C-14 -62 -6 -44 -4 -26zM14 -22C34 -40 36 -62 26 -74C14 -62 6 -44 4 -26z", M[2]) + p("M-22 -20C-20 -34 20 -34 22 -20L16 24H-16z", M[1]) + el(0, 26, 20, 14, C[1]) + ci(-11, -8, 3.6, K) + ci(11, -8, 3.6, K) + ci(-7, 25, 2.6, K) + ci(7, 25, 2.6, K) + p("M-9 -32C-4 -46 4 -46 9 -32L0 -14z", K);
/** A mask that smiles, on a stick, by its middle. */
export const mask = (c: string = "#FFFDF8") => rc(-3, 30, 7, 70, W[2], 3) + p("M-34 -30C-34 -46 34 -46 34 -30C36 8 20 40 0 40S-36 8 -34 -30z", c) + p("M-22 -12C-16 -20 -8 -20 -4 -12C-10 -8 -16 -8 -22 -12zM22 -12C16 -20 8 -20 4 -12C10 -8 16 -8 22 -12z", K) + p("M-18 10C-8 16 8 16 18 10C14 28 -14 28 -18 10z", R[1]) + ci(-22, 4, 5, P[0]) + ci(22, 4, 5, P[0]);
/** A bunch of flowers by the hand that holds it, 90 tall. */
export const bouquet = () => p("M-26 -40L0 20L26 -40z", C[0]) + p("M4 -40H26L0 20z", C[1]) + [[-20, -50, R[0]], [0, -62, P[0]], [20, -50, R[0]], [-8, -40, "#FFFDF8"], [12, -36, P[0]]].map((q) => [0, 72, 144, 216, 288].map((a) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${a})">${el(0, -7, 5, 7, q[2] as string)}</g>`).join("") + ci(q[0] as number, q[1] as number, 4, W[0])).join("") + rc(-8, 0, 16, 7, R[1], 2);
/** A garden wall, by its foot. */
export const wall = (w = 60, h = 160) => rc(-w / 2, -h, w, h, W[1]) + Array.from({ length: Math.floor(h / 26) }, (_, r) => ln(`M${-w / 2} ${-h + 26 + r * 26}H${w / 2}M${r % 2 ? -w / 6 : w / 6} ${-h + r * 26}V${-h + 26 + r * 26}`, W[2], 3)).join("") + rc(-w / 2 - 5, -h - 10, w + 10, 12, W[2], 2);
/** A pocket calculator, 150 x 230; class cs is what the screen says. */
export const calculator = (t = "0") => rc(-75, -230, 150, 230, B[3], 12) + rc(-61, -216, 122, 46, S[0], 5) + g("cs", tx(0, -181, t, K, 34)) + [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => rc(-61 + c * 32, -156 + r * 37, 26, 28, c === 3 ? "#D98055" : r === 3 && c === 2 ? G[0] : "#FFFAF2", 5)).join("")).join("");
/** A kitchen scale, 190 x 96; t is what it shows (class ws). */
export const weighing = (t: string) => rc(-95, -96, 190, 16, M[0], 6) + rc(-18, -82, 36, 14, M[2]) + p("M-78 -70H78L92 0H-92z", B[1]) + p("M30 -70H78L92 0H44z", B[2]) + rc(-52, -56, 104, 42, S[0], 5) + g("ws", tx(0, -23, t, K, 34));
/** An iron weight. */
export const weight = (t: string, s = 1) => at(0, 0, `<path d="M-16 -76A16 16 0 1 1 16 -76" fill="none" stroke="${M[2]}" stroke-width="10"/>` + p("M-32 -72H32L46 0H-46z", M[3]) + p("M10 -72H32L46 0H20z", "#3D4755") + tx(0, -24, t, "#FFFAF2", 30), s);
/** The double thread of life, standing, 2w wide. */
export const dna = (h = 300, w = 34, turns = 1.5) => {
  const n = 48;
  const pt = (i: number, q: number) => [q * w * Math.cos((i / n) * turns * 2 * Math.PI), -h + (i / n) * h] as const;
  const path = (q: number) => "M" + Array.from({ length: n + 1 }, (_, i) => pt(i, q).map((v) => v.toFixed(1)).join(" ")).join("L");
  const cols = [R[0], G[1], "#D98055", S[1]];
  return Array.from({ length: 15 }, (_, j) => { const i = 1.6 + j * 3.2; const a = pt(i, 1); return Math.abs(a[0]) < 6 ? "" : g("rg", ln(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}H0`, cols[j % 4]!, 6) + ln(`M0 ${a[1].toFixed(1)}H${(-a[0]).toFixed(1)}`, cols[(j + 1) % 4]!, 6)); }).join("") + ln(path(1), B[0], 9) + ln(path(-1), B[1], 9);
};
/** A disc store: three discs on each other, 130 x 150. */
export const store3 = (c: string = B[1], c2: string = B[2]) => [0, 1, 2].map((i) => g("ds", at(0, -i * 48, p("M-65 -44V-8C-65 14 65 14 65 -8V-44z", c) + p("M20 -30V6C46 4 65 -2 65 -8V-44z", c2) + el(0, -44, 65, 17, i === 2 ? B[0] : c2) + ci(-44, -14, 5, S[0])))).join("");
/** Sunglasses by the nose, 150 wide. */
export const shades = () => p("M-76 -18H76V-8H-76z", K) + p("M-74 -14H-10C-8 18 -22 30 -42 30S-76 14 -74 -14zM10 -14H74C76 14 62 30 42 30S8 18 10 -14z", K) + p("M-64 -8H-46L-60 14C-66 6 -66 0 -64 -8zM20 -8H38L24 14C18 6 18 0 20 -8z", "#5B6072");
/** A lab microscope, 130 x 190. */
export const microscope = () => rc(-60, -16, 120, 16, M[3], 5) + p("M16 -16C74 -40 70 -128 14 -138L22 -156C98 -140 104 -40 44 -16z", M[2]) + rc(-50, -58, 86, 9, M[3], 3) + `<g transform="translate(6 -124) rotate(18)">${rc(-15, -58, 30, 66, B[1], 4) + rc(-10, -78, 20, 22, M[3], 3) + rc(-9, 8, 18, 22, M[1], 2) + rc(-15, -58, 9, 66, B[2], 4)}</g>`;
/** A big wheel of wood by its middle; it can turn. */
export const woodWheel = (r = 80) => ci(0, 0, r, W[2]) + ci(0, 0, r * 0.8, W[1]) + ln(`M${-r * 0.8} 0H${r * 0.8}M0 ${-r * 0.8}V${r * 0.8}M${-r * 0.56} ${-r * 0.56}L${r * 0.56} ${r * 0.56}M${r * 0.56} ${-r * 0.56}L${-r * 0.56} ${r * 0.56}`, W[2], r * 0.1) + ci(0, 0, r * 0.2, W[3]);
/** A bucket with water in it (0..1), 100 x 100. */
export const bucket = (full = 0.8, c: string = M[1], c2: string = M[2]) => ln("M-46 -96C-40 -140 40 -140 46 -96", M[2], 5) + p("M-50 -98H50L38 0H-38z", c) + p("M16 -98H50L38 0H12z", c2) + clip("M-40 -88H40L31 -8H-31z", rc(-50, -88, 100, 90, M[3]) + g("bw", rc(-50, -8 - 80 * full, 100, 100, B[0]) + rc(-50, -8 - 80 * full, 100, 7, S[0]), [0, -8]));
/** A germ by its middle: a ball with knobs. */
export const germ = (r = 30, c: string = G[1], c2: string = G[2]) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const a = (i * 40 * Math.PI) / 180; const q = (k: number) => `${(r * k * Math.cos(a)).toFixed(1)} ${(r * k * Math.sin(a)).toFixed(1)}`; return ln(`M0 0L${q(1.32)}`, c, r * 0.15) + `<circle cx="${(r * 1.38 * Math.cos(a)).toFixed(1)}" cy="${(r * 1.38 * Math.sin(a)).toFixed(1)}" r="${(r * 0.17).toFixed(1)}" fill="${c}"/>`; }).join("") + ci(0, 0, r, c) + ci(-r * 0.3, -r * 0.25, r * 0.24, c2) + ci(r * 0.35, r * 0.1, r * 0.18, c2) + ci(-r * 0.05, r * 0.45, r * 0.15, c2);
/** A jar of pills, 90 x 140, with a lid. */
export const pillJar = (c: string = "#D98055", c2: string = "#B9683F") => rc(-42, -112, 84, 112, c, 9) + rc(20, -112, 22, 112, c2, 9) + rc(-42, -84, 84, 54, "#FFFAF2") + rc(-34, -62, 24, 9, R[0]) + rc(-26.500, -69.500, 9, 24, R[0]) + ln("M0 -66H32M0 -52H24", M[1], 4) + g("lid", rc(-48, -140, 96, 30, "#FFFAF2", 5) + ln("M-32 -134V-116M-16 -134V-116M0 -134V-116M16 -134V-116M32 -134V-116", C[2], 4));
/** A capsule lying, by its middle, 60 long. */
export const capsule = (c: string = R[0], c2: string = "#FFFAF2", t = "") => p("M0 -14H-18C-36 -14 -36 14 -18 14H0z", c) + p("M0 -14H18C36 -14 36 14 18 14H0z", c2) + ln("M-18 -7H-6", "#FFFFFF77", 4) + (t ? tx(16, 9, t, K, 24) : "");
/** A syringe by the tip of its needle, needle to the left, 200 long. */
export const syringe = (c: string = G[0]) => ln("M0 0H46", M[0], 4) + rc(44, -7, 14, 14, M[1]) + rc(56, -16, 90, 32, S[0], 4) + rc(58, -13, 52, 26, c, 2) + g("pg", rc(110, -13, 7, 26, K) + rc(116, -3, 58, 6, M[2]) + rc(170, -18, 9, 36, M[2], 3)) + rc(143, -24, 8, 48, M[1], 2);
/** A tooth by its middle, 110 x 140. */
export const tooth = () => p("M-52 -46C-48 -78 -16 -64 0 -58C16 -64 48 -78 52 -46C56 -14 40 6 36 34C32 66 18 74 12 40C8 18 -8 18 -12 40C-18 74 -32 66 -36 34C-40 6 -56 -14 -52 -46z", "#FFFDF8") + p("M30 -66C42 -68 50 -62 52 -46C56 -14 40 6 36 34C33 56 26 66 20 60C30 30 40 -30 30 -66z", "#EADCC8");
/** The lungs with the windpipe, by the middle, 190 x 190. */
export const lungs = (c: string = P[0], c2: string = P[1], c3 = c, c4 = c2) => rc(-9, -96, 18, 64, S[0], 5) + [0, 1, 2, 3].map((i) => rc(-9, -88 + i * 14, 18, 4, S[2])).join("") + g("lg", p("M-14 -34C-24 -64 -46 -70 -62 -40C-86 6 -96 52 -86 84C-76 98 -40 82 -18 64C-10 50 -10 0 -14 -34z", c) + p("M-14 -34C-18 -46 -24 -56 -32 -58C-30 -10 -36 40 -60 86C-44 82 -30 74 -18 64C-10 50 -10 0 -14 -34z", c2)) + g("lg", p("M14 -34C24 -64 46 -70 62 -40C86 6 96 52 86 84C76 98 40 82 18 64C10 50 10 0 14 -34z", c3) + p("M62 -40C86 6 96 52 86 84C80 92 66 92 52 86C74 60 74 0 62 -40z", c4)) + ln("M0 -36L-34 -6L-52 34M-34 -6L-30 40M0 -36L34 -6L52 34M34 -6L30 40", S[0], 7);
/** A body from the neck to the hips seen from the front, 190 x 260, to show what is inside. */
export const torso = (c: string = SKIN[0][0], c2: string = SKIN[0][1]) => p("M-24 -270H24V-236C36 -222 82 -220 94 -192L104 -120H76L72 0H-72L-76 -120H-104L-94 -192C-82 -220 -36 -222 -24 -236z", c) + p("M24 -270V-236C36 -222 82 -220 94 -192L104 -120H76L72 0H40C52 -80 56 -150 12 -226V-270z", c2) + ln("M-76 -120L-70 -170M76 -120L70 -170", c2, 4);
/** The brain from the side, by its middle, 130 x 96. */
export const brain = (c: string = P[0], c2: string = P[1]) => p("M-62 8C-72 -20 -50 -42 -30 -40C-16 -56 14 -56 26 -44C50 -46 68 -22 62 2C66 22 44 34 26 30L20 48H4L2 34C-20 42 -40 38 -44 28C-56 28 -64 20 -62 8z", c) + ln("M-44 28C-36 20 -28 22 -22 14M-30 -40C-32 -28 -24 -22 -14 -24M26 -44C18 -36 20 -24 30 -20M2 34C6 22 0 12 -10 8M-50 -8C-40 -12 -32 -6 -32 4M62 2C50 0 44 6 42 16M4 -30C8 -16 4 -4 -8 -6M22 2C30 -4 40 -6 46 -14", c2, 5);
/** A bare forearm with a fist, from the left edge to the right, by the middle of its wrist; 250 long. */
export const forearm = (skin: string = SKIN[0][0], skin2: string = SKIN[0][1]) => p("M-190 -40C-120 -46 -60 -30 0 -24H20C34 -40 78 -44 92 -30C104 -18 104 20 92 32C78 46 40 44 22 28H0C-60 32 -120 44 -190 40z", skin) + p("M-190 16C-120 18 -60 14 0 10H22C40 30 78 30 98 14C98 22 96 28 92 32C78 46 40 44 22 28H0C-60 32 -120 44 -190 40z", skin2) + ln("M58 -14H94M60 2H98M58 18H92", skin2, 4);
/** A mask over mouth and nose, for face(), by the face's middle. */
export const faceMask = (c: string = S[0], c2: string = S[1]) => ln("M-60 22L-84 6M60 22L84 6", c, 5) + p("M-62 18C-30 12 -14 4 0 4S30 12 62 18C62 60 44 94 0 98C-44 94 -62 60 -62 18z", c) + ln("M-52 40C-20 34 20 34 52 40M-46 60C-18 56 18 56 46 60", c2, 4);
/** Tap with a cross handle, pouring at (0, 0) from the right. */
export const tap = (c: string = M[1], c2: string = M[2]) => p("M96 -72H22C-8 -72 -18 -50 -18 -20H12C12 -34 16 -42 28 -42H96z", c) + rc(52, -96, 12, 26, c2) + rc(32, -104, 52, 12, c2, 6) + rc(-24, -22, 42, 14, c2, 3);
/** A tiger's head from the front, by its middle, 190 wide. */
export const tiger = () => ci(-62, -66, 26, "#D98055") + ci(62, -66, 26, "#D98055") + ci(-62, -64, 13, K) + ci(62, -64, 13, K) + p("M0 -88C52 -92 90 -56 90 -6C90 44 52 86 0 88C-52 86 -90 44 -90 -6C-90 -56 -52 -92 0 -88z", "#D98055") + p("M40 -80C74 -66 90 -40 90 -6C90 44 52 86 0 88C52 60 66 -20 40 -80z", "#B9683F") + p("M-88 6C-70 0 -52 16 -40 34C-24 14 24 14 40 34C52 16 70 0 88 6C82 52 46 86 0 88C-46 86 -82 52 -88 6z", "#FFFAF2") + p("M-7 -88H7L4 -44H-4zM-34 -82L-22 -84L-14 -52zM34 -82L22 -84L14 -52zM-90 -14L-58 -14L-86 0zM90 -14L58 -14L86 0zM-86 -38L-56 -30L-88 -24zM86 -38L56 -30L88 -24zM-84 24L-56 26L-78 38zM84 24L56 26L78 38zM-70 54L-46 48L-58 66zM70 54L46 48L58 66z", K) + p("M-50 -12C-42 -26 -24 -24 -18 -6C-28 0 -42 0 -50 -12zM50 -12C42 -26 24 -24 18 -6C28 0 42 0 50 -12z", "#FFFAF2") + ci(-32, -12, 8, G[1]) + ci(32, -12, 8, G[1]) + ci(-32, -12, 4, K) + ci(32, -12, 4, K) + p("M-15 20H15L0 38z", R[1]) + ln("M0 38V48C-6 58 -20 58 -26 50M0 48C6 58 20 58 26 50", K, 4);
/** A panda sitting, from the front, 110 x 150. */
export const panda = () => el(0, -48, 44, 50, "#FFFDF8") + p("M10 -98C40 -92 46 -20 24 -4C40 -30 34 -76 10 -98z", "#EADCC8") + ci(-29, -139, 13, K) + ci(29, -139, 13, K) + el(-36, -14, 21, 15, K) + el(36, -14, 21, 15, K) + p("M-40 -84C-60 -70 -58 -40 -36 -36C-26 -40 -26 -56 -28 -82zM40 -84C60 -70 58 -40 36 -36C26 -40 26 -56 28 -82z", K) + el(0, -112, 42, 34, "#FFFDF8") + p("M14 -144C46 -136 50 -92 14 -80C34 -96 32 -130 14 -144z", "#EADCC8") + el(-17, -113, 11, 14, K, 'transform="rotate(24 -17 -113)"') + el(17, -113, 11, 14, K, 'transform="rotate(-24 17 -113)"') + ci(-15, -114, 3.6, "#FFFDF8") + ci(15, -114, 3.6, "#FFFDF8") + el(0, -97, 7, 4.6, K) + ln("M0 -93V-88M-6 -86C-3 -83 3 -83 6 -86", K, 3);
/** A polar bear walking left, 250 x 115. */
export const polarBear = () => p("M-20 -40H8V0H-22zM52 -44H78V0H50z", "#D8D3C8") + p("M-92 -46C-94 -84 -56 -104 -10 -98C34 -114 84 -98 98 -58C104 -38 102 -18 100 0H66C68 -20 60 -32 46 -36C16 -26 -16 -28 -38 -36C-42 -24 -42 -10 -42 0H-76C-76 -20 -84 -30 -92 -46z", "#FFFDF8") + ci(-86, -108, 9, "#EADCC8") + p("M-66 -104C-88 -114 -108 -100 -118 -88L-142 -80C-150 -74 -148 -64 -138 -64L-114 -58C-94 -48 -72 -58 -62 -72z", "#FFFDF8") + ci(-142, -74, 6, K) + ci(-114, -88, 3.6, K) + ln("M-138 -65L-120 -64", M[1], 3);
/** A turtle of the sea, swimming right, by its middle, 180 wide. */
export const turtle = () => p("M30 24C40 60 20 84 -4 86C2 64 -2 44 4 22zM-50 14C-64 32 -78 36 -88 34C-82 20 -72 6 -58 0z", G[0]) + p("M56 -10C72 -26 96 -20 96 -2C96 12 76 16 58 10z", G[0]) + ci(82, -6, 3.6, K) + el(0, 0, 66, 36, G[1]) + p("M-66 0C-60 48 60 48 66 0C40 18 -40 18 -66 0z", C[1]) + ln("M-30 -30L-20 -4L-44 12M20 -34L26 -6L-20 -4M26 -6L50 8", G[2], 5);
/** An ear of wheat, h tall. */
export const wheat = (h = 150, c: string = W[0], c2: string = W[1]) => ln(`M0 0C-4 ${-h * 0.4} 0 ${-h * 0.7} 0 ${-h + 20}`, c2, 5) + [0, 1, 2, 3, 4].map((i) => el(-9, -h + 26 + i * 15, 6, 11, c, `transform="rotate(-24 -9 ${-h + 26 + i * 15})"`) + el(9, -h + 26 + i * 15, 6, 11, c2, `transform="rotate(24 9 ${-h + 26 + i * 15})"`)).join("") + el(0, -h + 10, 6, 12, c);
/** A round basket, 110 x 70, open at the top; inside is drawn behind its rim. */
export const basket = (inside = "") => inside + p("M-55 -62H55L42 0H-42z", W[1]) + p("M22 -62H55L42 0H18z", W[2]) + ln("M-50 -42H50M-46 -22H46M-28 -62L-22 0M0 -62V0M28 -62L22 0", W[3], 3) + rc(-60, -70, 120, 12, W[2], 6);
/** A ship seen from above, its bow up, 56 x 150, by its middle. */
export const shipTop = (c: string = R[0]) => p("M0 -76C22 -56 28 -40 28 -20V66C28 74 -28 74 -28 66V-20C-28 -40 -22 -56 0 -76z", c) + p("M0 -62C16 -46 21 -34 21 -18V60H-21V-18C-21 -34 -16 -46 0 -62z", R[2]) + [[-19, -24, B[0]], [1, -24, C[0]], [-19, -2, G[1]], [1, -2, "#D98055"], [-19, 20, C[0]], [1, 20, B[0]]].map((q) => rc(q[0] as number, q[1] as number, 18, 19, q[2] as string)).join("") + rc(-19, 44, 38, 14, "#FFFAF2", 2);
/** A bat hanging by its feet, 60 tall. */
export const bat = (c: string = K, c2: string = M[3]) => p("M0 0C-20 6 -22 34 -12 52L-4 40L0 58L4 40L12 52C22 34 20 6 0 0z", c2) + el(0, 28, 7, 20, c) + ci(0, 50, 8, c) + p("M-7 52L-9 64L-2 57zM7 52L9 64L2 57z", c);
/** An owl from the front, 74 x 96. */
export const owl = (c: string = W[0], c2: string = W[2]) => p("M-34 -84L-26 -96L-12 -88H12L26 -96L34 -84C42 -50 38 -10 0 0C-38 -10 -42 -50 -34 -84z", c) + p("M-34 -66C-44 -40 -38 -14 -14 -4C-26 -20 -30 -44 -34 -66zM34 -66C44 -40 38 -14 14 -4C26 -20 30 -44 34 -66z", c2) + ci(-15, -68, 15, "#FFFAF2") + ci(15, -68, 15, "#FFFAF2") + g("ow", ci(-14, -68, 7.5, K) + ci(14, -68, 7.5, K)) + p("M-5 -60H5L0 -48z", "#D98055") + ln("M-12 -36L-8 -32L-4 -36M4 -36L8 -32L12 -36M-6 -24L-2 -20L2 -24", c2, 3);
/** A cooking pot, 170 x 100; class lq is what is in it. */
export const pot = (c: string = B[1], c2: string = B[2]) => rc(-108, -76, 30, 12, M[3], 5) + rc(78, -76, 30, 12, M[3], 5) + p("M-85 -92H85V-24C85 0 70 0 60 0H-60C-70 0 -85 0 -85 -24z", c) + p("M40 -92H85V-24C85 0 70 0 60 0H26C40 -20 42 -60 40 -92z", c2);
/** A mixer: a jug on a motor, 130 x 250; inside is drawn from the middle of the jug's foot. */
export const blender = (inside = "") => p("M-52 0L-44 -66H44L52 0z", M[3]) + p("M20 -66H44L52 0H28z", "#3D4755") + ci(0, -30, 13, R[0]) + rc(-36, -76, 72, 12, M[2], 3) + p("M-40 -76L-56 -226H56L40 -76z", S[0]) + clip("M-37 -80L-49 -200H49L37 -80z", `<g transform="translate(0 -80)">${inside}</g>`) + p("M-46 -212H-36L-26 -92H-34z", "#FFFFFF77") + ln("M54 -204C92 -204 88 -116 46 -118", S[1], 9) + rc(-60, -238, 120, 16, M[3], 5) + rc(-16, -250, 32, 14, M[2], 4);
/** A jug, its spout to the right, by the middle of its foot, 120 x 150. */
export const jug = (c: string = S[1]) => ln("M-46 -118C-92 -118 -88 -40 -42 -42", S[1], 10) + p("M-50 -146H40L62 -154L48 -120C52 -70 48 -30 42 0H-42C-50 -40 -54 -100 -50 -146z", S[0]) + p("M-50 -104H48C51 -66 48 -30 42 0H-42C-48 -34 -51 -70 -50 -104z", c);
/** A car's tyre by its middle. */
export const tyre = (r = 90) => ci(0, 0, r, K) + Array.from({ length: 24 }, (_, i) => `<rect x="${-r * 0.05}" y="${-r * 1.05}" width="${r * 0.1}" height="${r * 0.2}" rx="2" fill="${K}" transform="rotate(${i * 15})"/>`).join("") + `<circle r="${r * 0.8}" fill="none" stroke="#4B4A56" stroke-width="${r * 0.06}"/>` + ci(0, 0, r * 0.56, M[1]) + ci(0, 0, r * 0.47, M[0]) + [0, 72, 144, 216, 288].map((a) => `<path d="M${-r * 0.09} 0V${-r * 0.44}H${r * 0.09}V0z" fill="${M[2]}" transform="rotate(${a})"/>`).join("") + ci(0, 0, r * 0.13, M[3]);
/** A wooden spoon, its bowl at the foot (0, 0), h tall. */
export const spoon = (h = 170, c: string = W[0], c2: string = W[1]) => rc(-5, -h, 10, h - 14, c, 5) + el(0, -12, 17, 24, c) + el(2, -12, 11, 17, c2);
