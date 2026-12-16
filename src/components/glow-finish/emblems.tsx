import type { ReactNode } from "react";

/*
 * The section emblems of the glow finish page, in a 100 × 120 box (the mock-up's own shapes): a
 * silhouette `d` drawn grey, then filled pink from the bottom up, and an inner mark drawn in the
 * given colour (dark grey while unlit, white once lit).
 */

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}z`;
const circ = (cx: number, cy: number, r: number) =>
  `M${cx} ${cy - r}a${r} ${r} 0 1 1 0 ${2 * r}a${r} ${r} 0 1 1 0 -${2 * r}z`;
const STAR = (() => {
  let s = "";
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    const r = i % 2 ? 21 : 50;
    s += `${i ? "L" : "M"}${(50 + Math.cos(a) * r).toFixed(1)} ${(66 + Math.sin(a) * r).toFixed(1)}`;
  }
  return `${s}z`;
})();
const FLAME =
  "M50 116 C25 116 8 98 8 74 C8 52 22 36 32 24 C36 18 38 12 40 6 C48 14 54 24 56 33 C60 28 64 24 70 19 C83 33 92 52 92 74 C92 98 75 116 50 116 Z";
const CORE =
  "M50 110 C38 110 31 102 31 92 C31 81 39 73 47 65 C50 73 55 78 62 79 C66 83 69 88 69 93 C69 103 61 110 50 110 Z";

function stroke(d: string, w = 7) {
  return function strokeInner(c: string): ReactNode {
    return (
      <path
        d={d}
        fill="none"
        stroke={c}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  };
}
function fill(d: string) {
  return function fillInner(c: string): ReactNode {
    return <path d={d} fill={c} />;
  };
}

export interface Emblem {
  d: string;
  inner: (color: string) => ReactNode;
  flame?: boolean;
}

export const EMBLEMS = {
  bubble: {
    d: "M30 18h40a22 22 0 0 1 22 22v26a22 22 0 0 1-22 22H54l-20 18V88h-4A22 22 0 0 1 8 66V40a22 22 0 0 1 22-22z",
    inner: stroke("M33 53l11 11 23-24", 8),
  },
  bookOpen: {
    d: "M50 36C40 28 24 25 8 27v68c16-2 32 1 42 9 10-8 26-11 42-9V27c-16-2-32 1-42 9z",
    inner: stroke("M50 42v56", 5),
  },
  aa: {
    d: rr(10, 14, 80, 96, 20),
    inner: (c: string) => (
      <text
        x="50"
        y="78"
        textAnchor="middle"
        fontFamily="Inter,Segoe UI,sans-serif"
        fontWeight={800}
        fontSize={40}
        fill={c}
      >
        Aa
      </text>
    ),
  },
  grid4: {
    d:
      rr(8, 20, 40, 40, 11) +
      rr(52, 20, 40, 40, 11) +
      rr(8, 64, 40, 40, 11) +
      rr(52, 64, 40, 40, 11),
    inner: stroke("M20 40l6 6 11-12", 5),
  },
  stairs: { d: "M6 108V82h29V58h29V34h30v74z", inner: fill(circ(79, 18, 8)) },
  page: { d: rr(16, 10, 68, 100, 16), inner: stroke("M31 36h38M31 52h38M31 68h38M31 84h22", 6) },
  episode: { d: rr(6, 24, 88, 76, 22), inner: fill("M42 46l26 16-26 16z") },
  star: { d: STAR, inner: fill(circ(50, 68, 7)) },
  camera: {
    d: rr(4, 34, 64, 56, 15) + "M70 54l26-15v46l-26-15z",
    inner: stroke(circ(36, 62, 11), 6),
  },
  book: {
    d: "M22 10h58a8 8 0 0 1 8 8v94H30a8 8 0 0 1-8-8z",
    inner: stroke("M38 36h34M38 50h24M30 100h58", 5),
  },
  target: {
    d: circ(50, 62, 46),
    inner: (c: string) => (
      <>
        {stroke(circ(50, 62, 23), 6)(c)}
        {fill(circ(50, 62, 8))(c)}
      </>
    ),
  },
  flame: { d: FLAME, inner: fill(CORE), flame: true },
  bulb: {
    d: "M50 8a36 36 0 0 1 22 64v12H28V72A36 36 0 0 1 50 8z" + rr(32, 90, 36, 20, 9),
    inner: stroke("M41 58l9 11 9-11", 6),
  },
  shield: {
    d: "M50 8l40 14v32c0 28-17 48-40 58C27 102 10 82 10 54V22z",
    inner: stroke("M32 60l12 12 24-26", 8),
  },
  loop: { d: circ(50, 62, 46), inner: stroke("M70 52a22 22 0 1 0 3 18M75 36v16H59", 6) },
} satisfies Record<string, Emblem>;

export type EmblemKind = keyof typeof EMBLEMS;
