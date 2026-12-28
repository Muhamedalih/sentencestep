"use client";

import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

import { useTextDir } from "@/components/word-acts/stage";
import { stairLevel, stairOf } from "@/lib/words-final/stairs";

import css from "./final.module.css";

const WIDTH = 58.4;
const RISE = 12;
const ROAD = [0, 1, 2, 3, 4]
  .map((step) => `${step ? `V${64 - step * RISE}` : "M4 64"}H${4 + (step + 1) * WIDTH}`)
  .join("");
const WAIT_MS = 350;
const CLIMB_MS = 800;
/** How far along the drawn staircase a time stands. */
const along = (days: number) => {
  const level = stairLevel(days);
  return level * WIDTH + Math.floor(level) * RISE;
};

/** The staircase of one word: the dot goes from the longest time it was remembered over to today's, never back. */
export function Climb({ from, to, steps }: { from: number; to: number; steps: readonly string[] }) {
  const dir = useTextDir();
  const still = useReducedMotion() ?? false;
  const road = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  useLayoutEffect(() => {
    const path = road.current;
    if (!path) return;
    const all = path.getTotalLength();
    const put = (length: number) => {
      const at = Math.min(all, length);
      const point = path.getPointAtLength(at);
      dot.current?.setAttribute("cx", String(point.x));
      dot.current?.setAttribute("cy", String(point.y));
      path.setAttribute("stroke-dasharray", `${at} ${all}`);
    };
    const [a, b] = [along(from), along(to)];
    if (still || a === b) return put(b);
    put(a);
    let id = 0;
    const start = performance.now() + WAIT_MS;
    const run = (now: number) => {
      const share = Math.min(1, Math.max(0, (now - start) / CLIMB_MS));
      put(a + (b - a) * (1 - (1 - share) ** 3));
      if (share < 1) id = requestAnimationFrame(run);
    };
    id = requestAnimationFrame(run);
    return () => cancelAnimationFrame(id);
  }, [from, to, still]);
  const here = to < 1 ? -1 : stairOf(to);
  return (
    <div className={css.climb}>
      <svg viewBox="0 0 300 74" aria-hidden="true">
        <path d={ROAD} />
        <path ref={road} d={ROAD} data-done="" />
        <circle ref={dot} r="7" />
      </svg>
      <p dir="ltr">
        {steps.map((step, index) => (
          <span key={step} dir={dir} data-on={index === here ? "" : undefined}>
            {step}
          </span>
        ))}
      </p>
    </div>
  );
}
