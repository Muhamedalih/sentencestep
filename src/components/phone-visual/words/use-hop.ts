"use client";

import { useEffect, type RefObject } from "react";

const KEY = "pv-road-at";

/**
 * Back on the road after a finished round: the piece of road left behind fills, and «شرارة» hops from the
 * place she stood on to the new one. Once for each new place in a tab; nothing for reduced motion.
 */
export function useHop(world: RefObject<HTMLElement | null>, at: string | null) {
  useEffect(() => {
    if (!at) return;
    let was: string | null = null;
    try {
      was = sessionStorage.getItem(KEY);
      sessionStorage.setItem(KEY, at);
    } catch {
      return;
    }
    const road = world.current;
    if (!road || !was || was === at || was.split("-")[0] !== at.split("-")[0]) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = road.querySelector<HTMLElement>(`[data-key="${was}"]`);
    const to = road.querySelector<HTMLElement>(`[data-key="${at}"]`);
    const flame = road.querySelector<HTMLElement>("[data-flame]");
    const line = road.querySelector<SVGPathElement>(`[data-road="${was}"]`);
    if (!from || !to || !flame || from.dataset.s !== "done") return;
    const x0 = parseFloat(from.style.left);
    const y0 = parseFloat(from.style.top);
    const x1 = parseFloat(to.style.left);
    const y1 = parseFloat(to.style.top);
    if (y1 < y0 || y1 - y0 > 420) return;
    if (line) {
      const length = line.getTotalLength();
      line.animate(
        [
          { strokeDasharray: `${length}`, strokeDashoffset: `${length}` },
          { strokeDasharray: `${length}`, strokeDashoffset: "0" },
        ],
        { duration: 620, easing: "ease-in-out", delay: 260, fill: "backwards" },
      );
    }
    flame.animate(
      Array.from({ length: 15 }, (_, i) => {
        const t = i / 14;
        const x = x0 + (x1 - x0) * t;
        const y = y0 + 10 + (y1 - y0) * t - Math.sin(Math.PI * t) * 44;
        return { transform: `translate(${x}px, ${y}px)` };
      }),
      { duration: 640, easing: "cubic-bezier(.45,.05,.4,1)", delay: 260, fill: "backwards" },
    );
  }, [world, at]);
}
