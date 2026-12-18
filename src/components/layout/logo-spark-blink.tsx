"use client";

import { useRef, type ReactNode } from "react";

import { useSparkBlink } from "@/components/spark/use-spark-blink";

/**
 * The logo's spark (see LogoMark), wrapped so her eyes blink every 3 to 5 seconds. The blink skips
 * eyes that are not on screen, so where the permission keeps the spark hidden nothing runs.
 */
export function LogoSparkBlink({ children }: { children: ReactNode }) {
  const ref = useRef<SVGGElement>(null);
  useSparkBlink(ref);
  return <g ref={ref}>{children}</g>;
}
