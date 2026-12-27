"use client";

import { useLayoutEffect, type RefObject } from "react";

/** The tallest a label may stand inside its button (two lines), in px. */
const MOST_HIGH = 36;

/** Whether what a button holds comes nearer than `room` px to its edges, or stands on more than two lines. */
function spills(button: HTMLElement, room: number): boolean {
  const box = button.getBoundingClientRect();
  return [...button.children].some((child) => {
    // The ring that ripples out of the button is meant to leave it.
    if (getComputedStyle(child).position === "absolute") return false;
    const held = child.getBoundingClientRect();
    return held.left < box.left + room || held.right > box.right - room || held.height > MOST_HIGH;
  });
}

/**
 * Keeps the text of the phone's one-row help bar inside its button. The words differ in length from
 * language to language ("Mostrar la palabra"), so the bar is measured, and only where the row is too
 * narrow does it get `data-tight`: "1" puts the long words on two lines, "2" also leaves out the flag of
 * Give up and draws the edges in, "3" makes the letters a step smaller. Where all fits nothing is set and
 * nothing changes. Written before the bar is painted, so it never jumps.
 */
export function useFittedBar(
  bar: RefObject<HTMLElement | null>,
  button: RefObject<HTMLElement | null>,
  on: boolean,
  words: string,
) {
  useLayoutEffect(() => {
    const element = bar.current;
    if (!on || !element) return;
    const fit = () => {
      delete element.dataset.tight;
      if (!button.current || !window.matchMedia("(max-width: 639.98px)").matches) return;
      if (!spills(button.current, 0)) return;
      for (const step of ["1", "2", "3"]) {
        element.dataset.tight = step;
        if (!spills(button.current, 3)) return;
      }
    };
    fit();
    let width = element.clientWidth;
    const watcher = new ResizeObserver(() => {
      if (element.clientWidth === width) return;
      width = element.clientWidth;
      fit();
    });
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [bar, button, on, words]);
}
