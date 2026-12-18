"use client";

import { useId, useRef, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

import {
  SPARK_ASPECT,
  SPARK_DEEP,
  SPARK_DIM_HIGH,
  SPARK_DIM_LOW,
  SPARK_SOFT,
  SPARK_VIEWBOX,
  type SparkFace,
  type SparkShape,
} from "./geometry";
import { SparkPaths } from "./spark-shape";
import styles from "./spark.module.css";
import { useSparkBlink } from "./use-spark-blink";

export type SparkMotion = "none" | "hop" | "cheer" | "wave" | "shake" | "grow";

/**
 * «شرارة» on her own: the pink flame-drop with eyes (permission "sparkIdentity"). `size` is the height
 * in pixels. The flame sways gently unless `still`; the open eyes blink every 3 to 5 seconds; with
 * reduced motion everything stands still. Decorative unless `label` is given.
 */
export function Spark({
  size = 40,
  face = "idle",
  shape = "front",
  motion = "none",
  dim = false,
  still = false,
  label,
  className,
  style,
}: {
  size?: number;
  face?: SparkFace;
  shape?: SparkShape;
  motion?: SparkMotion;
  /** Sleepy and faded: the streak is at risk. */
  dim?: boolean;
  /** No flicker (small sizes, where the sway reads as a wobble). */
  still?: boolean;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const id = `spk${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  useSparkBlink(ref, face === "idle");
  const motionClass = motion === "none" ? (dim ? styles.doze : undefined) : styles[motion];

  return (
    <svg
      ref={ref}
      viewBox={SPARK_VIEWBOX}
      width={Math.round(size * SPARK_ASPECT * 10) / 10}
      height={size}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("shrink-0 overflow-visible", className)}
      style={style}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={dim ? SPARK_DIM_LOW : SPARK_DEEP} />
          <stop offset="1" stopColor={dim ? SPARK_DIM_HIGH : SPARK_SOFT} />
        </linearGradient>
      </defs>
      <g className={motionClass}>
        <SparkPaths
          fill={`url(#${id})`}
          shape={shape}
          face={face}
          bodyClassName={still || dim ? undefined : styles.flicker}
        />
      </g>
    </svg>
  );
}
