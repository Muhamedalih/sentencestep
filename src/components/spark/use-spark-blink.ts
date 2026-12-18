"use client";

import { useEffect, type RefObject } from "react";

/**
 * The spark blinks: every 3 to 5 seconds its open eyes close for 140 ms (one Web Animation, no
 * endless CSS animation). Nothing runs with reduced motion, while the tab is hidden, or while the
 * eyes are not on screen (a logo that a permission keeps hidden never blinks).
 */
export function useSparkBlink(root: RefObject<Element | null>, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const host = root.current;
    if (!host || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const tick = () => {
      timer = window.setTimeout(
        () => {
          if (!document.hidden) {
            host.querySelectorAll<SVGGElement>("[data-spark-eyes]").forEach((eyes) => {
              if (eyes.getClientRects().length === 0) return;
              eyes.animate?.(
                [
                  { transform: "scaleY(1)", easing: "ease" },
                  { transform: "scaleY(0.1)", offset: 0.486, easing: "ease" },
                  { transform: "scaleY(1)" },
                ],
                { duration: 140 },
              );
            });
          }
          tick();
        },
        3000 + Math.random() * 2000,
      );
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [root, enabled]);
}
