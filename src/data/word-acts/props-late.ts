/**
 * More ready-made things for the word pictures, drawn for stages 18 to 30. Same rules as props.ts: drawn
 * around x = 0, things that stand stand on y = 0, colours from the kit only.
 */
import { type Man, B, C, G, HAIR, K, M, R, S, SKIN, TN, W, at, ci, el, g, ln, man, p, rc } from "./kit";
import { chair, note } from "./props";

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
