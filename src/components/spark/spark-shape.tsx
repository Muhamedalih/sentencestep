import type { CSSProperties } from "react";

import {
  SPARK_BODY,
  SPARK_CORE,
  SPARK_CORE_PATH,
  SPARK_EYES,
  type SparkFace,
  type SparkShape as Shape,
} from "./geometry";

const X1 = 51;
const X2 = 69;
const Y = 80;
const MID = (X1 + X2) / 2;

/** The eyes blink as one group (useSparkBlink looks for this attribute). */
const BLINK_STYLE: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

function shine(x: number) {
  return <circle cx={x + 1.6} cy={Y - 2.6} r={1.6} fill="#fff" />;
}

function arcs(dy: number, lift: number, width: number) {
  return (
    <path
      d={`M${X1 - 6} ${Y + dy} Q${X1} ${Y + dy - lift} ${X1 + 6} ${Y + dy} M${X2 - 6} ${Y + dy} Q${X2} ${Y + dy - lift} ${X2 + 6} ${Y + dy}`}
      fill="none"
      stroke={SPARK_EYES}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
}

function star(x: number) {
  return `M${x} ${Y - 8}L${x + 2.2} ${Y - 2.4}L${x + 8} ${Y - 2}L${x + 3.4} ${Y + 1.6}L${x + 5} ${Y + 7.4}L${x} ${Y + 4}L${x - 5} ${Y + 7.4}L${x - 3.4} ${Y + 1.6}L${x - 8} ${Y - 2}L${x - 2.2} ${Y - 2.4}Z`;
}

/** The face, in the 120 grid. `blink` marks the open eyes so useSparkBlink can close them. */
export function SparkEyes({ face, blink = true }: { face: SparkFace; blink?: boolean }) {
  const n = SPARK_EYES;
  switch (face) {
    case "none":
      return null;
    case "happy":
      return arcs(3, 10, 4.4);
    case "proud":
      return (
        <>
          {arcs(3, 10, 4.4)}
          <path
            d={`M${MID - 6} ${Y + 11} Q${MID} ${Y + 17} ${MID + 6} ${Y + 11}`}
            fill="none"
            stroke={n}
            strokeWidth={3.4}
            strokeLinecap="round"
          />
        </>
      );
    case "excited":
      return (
        <>
          <path d={`${star(X1)} ${star(X2)}`} fill={n} />
          <path d={`M${MID - 7} ${Y + 11} Q${MID} ${Y + 21} ${MID + 7} ${Y + 11}Z`} fill={n} />
        </>
      );
    case "wow":
      return (
        <>
          <circle cx={X1} cy={Y - 2} r={6} fill={n} />
          <circle cx={X2} cy={Y - 2} r={6} fill={n} />
          <circle cx={X1 + 2} cy={Y - 4.5} r={2} fill="#fff" />
          <circle cx={X2 + 2} cy={Y - 4.5} r={2} fill="#fff" />
          <ellipse cx={MID} cy={Y + 13} rx={3.6} ry={4.6} fill={n} />
        </>
      );
    case "wink":
      return (
        <>
          <ellipse cx={X1} cy={Y} rx={4.6} ry={6.4} fill={n} />
          {shine(X1)}
          <path
            d={`M${X2 - 6} ${Y + 2} Q${X2} ${Y - 6} ${X2 + 6} ${Y + 2}`}
            fill="none"
            stroke={n}
            strokeWidth={4.4}
            strokeLinecap="round"
          />
        </>
      );
    case "think":
      return (
        <>
          <ellipse cx={X1} cy={Y} rx={4.6} ry={6.4} fill={n} />
          <ellipse cx={X2} cy={Y} rx={4.6} ry={6.4} fill={n} />
          <circle cx={X1 + 1.8} cy={Y - 3.6} r={2} fill="#fff" />
          <circle cx={X2 + 1.8} cy={Y - 3.6} r={2} fill="#fff" />
          <path
            d={`M${MID - 3} ${Y + 12}H${MID + 4}`}
            stroke={n}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </>
      );
    case "sleepy":
      return arcs(1, -4, 4);
    case "oops":
      return (
        <path
          d={`M${X1 - 5} ${Y - 6}L${X1 + 5} ${Y}L${X1 - 5} ${Y + 6}M${X2 + 5} ${Y - 6}L${X2 - 5} ${Y}L${X2 + 5} ${Y + 6}`}
          fill="none"
          stroke={n}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "miss":
      return (
        <>
          <ellipse cx={X1} cy={Y + 1} rx={4.4} ry={5.6} fill={n} />
          <ellipse cx={X2} cy={Y + 1} rx={4.4} ry={5.6} fill={n} />
          {shine(X1)}
          {shine(X2)}
          <path
            d={`M${X1 - 6} ${Y - 7}L${X1 + 5} ${Y - 10.5}M${X2 + 6} ${Y - 7}L${X2 - 5} ${Y - 10.5}`}
            stroke={n}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
          <path
            d={`M${MID - 5} ${Y + 15} Q${MID} ${Y + 11} ${MID + 5} ${Y + 15}`}
            fill="none"
            stroke={n}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </>
      );
    case "idle":
    default:
      return (
        <>
          <g data-spark-eyes={blink ? "" : undefined} style={BLINK_STYLE}>
            <ellipse cx={X1} cy={Y} rx={4.6} ry={6.4} fill={n} />
            <ellipse cx={X2} cy={Y} rx={4.6} ry={6.4} fill={n} />
          </g>
          {shine(X1)}
          {shine(X2)}
        </>
      );
  }
}

/**
 * The character's paths in its 120 grid, for drawing inside another SVG (the logo's tile, the streak
 * stairs). `fill` is a colour or a `url(#…)` the caller defines. No hooks: server pages can use it.
 */
export function SparkPaths({
  fill,
  shape = "front",
  face = "idle",
  core = true,
  blink = true,
  bodyClassName,
}: {
  fill: string;
  shape?: Shape;
  face?: SparkFace;
  core?: boolean;
  blink?: boolean;
  /** A class on the body and core only (the flicker), so the eyes stay still while the flame moves. */
  bodyClassName?: string;
}) {
  return (
    <>
      <g className={bodyClassName}>
        <path d={SPARK_BODY[shape]} fill={fill} />
        {core && <path d={SPARK_CORE_PATH} fill={SPARK_CORE} opacity={0.45} />}
      </g>
      <SparkEyes face={face} blink={blink} />
    </>
  );
}
