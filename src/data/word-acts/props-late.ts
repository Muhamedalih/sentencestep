/**
 * More ready-made things for the word pictures, drawn for stages 18 to 30. Same rules as props.ts: drawn
 * around x = 0, things that stand stand on y = 0, colours from the kit only.
 */
import { type Man, B, C, G, HAIR, K, M, P, R, S, SKIN, TN, W, at, ci, el, g, ln, man, p, rc, tx } from "./kit";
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
