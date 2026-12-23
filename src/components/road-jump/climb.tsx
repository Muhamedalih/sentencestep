"use client";

import { useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, type Ref } from "react";

import { reducedMotion } from "@/components/level-test/sounds";
import {
  SPARK_BODY,
  SPARK_CORE,
  SPARK_CORE_PATH,
  SPARK_DEEP,
  SPARK_EYES,
  SPARK_PINK,
  SPARK_SOFT,
  type SparkFace,
  type SparkShape,
} from "@/components/spark/geometry";
import { SparkEyes } from "@/components/spark/spark-shape";
import type { Mark } from "@/lib/road-jump/run";

import styles from "./jump.module.css";

const GROW: Record<SparkShape, number> = { front: 1, two: 1.06, big: 1.12 };

/** «شرارة» as she is on these pages: her everyday face smiles, because she is with the learner. */
export function Spark({ fill, face, shape }: { fill: string; face: SparkFace; shape: SparkShape }) {
  return (
    <>
      <path d={SPARK_BODY[shape]} fill={fill} />
      <path d={SPARK_CORE_PATH} fill={SPARK_CORE} opacity={0.45} />
      <SparkEyes face={face} blink={false} />
      {(face === "idle" || face === "wink") && (
        <path
          d="M54 91Q60 97 66 91"
          fill="none"
          stroke={SPARK_EYES}
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      )}
    </>
  );
}

/** Her colour from the foot up. */
export function SparkFill({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor={SPARK_DEEP} />
      <stop offset="1" stopColor={SPARK_SOFT} />
    </linearGradient>
  );
}

/** Her alone, standing. */
export function SparkAlone({
  face,
  shape = "front",
  width = 70,
  className,
}: {
  face: SparkFace;
  shape?: SparkShape;
  width?: number;
  className?: string;
}) {
  const id = `sp${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      className={className}
      width={width}
      height={Math.round(width * 1.3)}
      viewBox="20 8 80 104"
      aria-hidden="true"
    >
      <defs>
        <SparkFill id={id} />
      </defs>
      <Spark fill={`url(#${id})`} face={face} shape={shape} />
    </svg>
  );
}

export interface ClimbHandle {
  /** Hops from one step to another; `onStep` for each one reached. */
  climb: (
    from: number,
    to: number,
    ms: number,
    onStep?: (at: number) => void,
    onEnd?: () => void,
  ) => void;
  react: (how: "up" | "no") => void;
  her: () => SVGGElement | null;
}

/**
 * The stairs of a jump (permission wordsJumps), the site's own staircase with a step for every question:
 * a right answer lights the step she stands on, a wrong one leaves it empty.
 */
export function Climb({
  ref,
  steps: n,
  height: h = 82,
  scale: k = 0.33,
  marks,
  face,
  shape,
  at = 0,
}: {
  ref?: Ref<ClimbHandle>;
  steps: number;
  height?: number;
  scale?: number;
  marks: readonly (Mark | undefined)[];
  face: SparkFace;
  shape: SparkShape;
  /** The step she stands on at first. */
  at?: number;
}) {
  const id = `cl${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const her = useRef<SVGGElement>(null);
  const body = useRef<SVGGElement>(null);
  const turn = useRef(0);
  const first = useRef(at);

  const { steps, width, base } = useMemo(() => {
    const gap = n > 15 ? 2.2 : 2.6;
    const width = (331 - gap * (n - 1)) / n;
    const base = h - 1;
    const low = base - 14;
    const top = 108 * k * 1.08;
    const rise = n > 1 ? (low - top) / (n - 1) : 0;
    return {
      width,
      base,
      steps: Array.from({ length: n }, (_, i) => ({ x: 2 + i * (width + gap), y: low - i * rise })),
    };
  }, [n, h, k]);

  const place = useRef<(p: number) => void>(() => undefined);
  place.current = (p) => {
    const i = Math.max(0, Math.min(n - 1, Math.floor(p)));
    const part = p - i;
    const a = steps[i]!;
    const b = steps[Math.min(n - 1, i + 1)]!;
    const x = a.x + width / 2 + (b.x - a.x) * part;
    const y = a.y + (b.y - a.y) * part - Math.sin(part * Math.PI) * 13;
    her.current?.setAttribute("transform", `translate(${x} ${y})`);
  };
  useLayoutEffect(() => place.current(first.current), []);
  useLayoutEffect(
    () => () => {
      turn.current += 1;
    },
    [],
  );

  useImperativeHandle(ref, () => ({
    climb(from, to, ms, onStep, onEnd) {
      turn.current += 1;
      const mine = turn.current;
      if (reducedMotion() || from === to) {
        place.current(to);
        for (let i = from + 1; i <= to; i += 1) onStep?.(i);
        onEnd?.();
        return;
      }
      let start: number | null = null;
      let last = from;
      const frame = (time: number) => {
        if (mine !== turn.current) return;
        start ??= time;
        const q = Math.min(1, (time - start) / ms);
        const p = from + (to - from) * q;
        place.current(p);
        while (Math.floor(p + 0.001) > last) {
          last += 1;
          onStep?.(last);
        }
        if (q < 1) requestAnimationFrame(frame);
        else onEnd?.();
      };
      requestAnimationFrame(frame);
    },
    react(how) {
      const one = body.current;
      if (!one || reducedMotion()) return;
      one.classList.remove(styles.up!, styles.no!);
      // Read once so the same motion starts again from its first frame.
      void one.getBoundingClientRect();
      one.classList.add(how === "up" ? styles.up! : styles.no!);
    },
    her: () => her.current,
  }));

  const z = k * GROW[shape];
  const round = Math.min(7, width / 3);
  return (
    <div className={styles.stairs} dir="ltr" aria-hidden="true">
      <svg viewBox={`0 0 335 ${h}`}>
        <defs>
          <SparkFill id={id} />
          <linearGradient id={`${id}p`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={SPARK_DEEP} />
            <stop offset=".55" stopColor={SPARK_PINK} />
            <stop offset="1" stopColor={SPARK_SOFT} />
          </linearGradient>
        </defs>
        {steps.map((step, i) => (
          <g key={i} className={styles.step} data-s={marks[i]}>
            <rect data-a="" x={step.x} y={step.y} width={width} height={base - step.y} rx={round} />
            <rect
              data-b=""
              x={step.x}
              y={step.y}
              width={width}
              height={base - step.y}
              rx={round}
              fill={`url(#${id}p)`}
            />
          </g>
        ))}
        <g ref={her}>
          <g ref={body} className={styles.her}>
            <g transform={`translate(${-60 * z} ${-108 * z}) scale(${z})`}>
              <Spark fill={`url(#${id})`} face={face} shape={shape} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
