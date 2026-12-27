"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

/**
 * How the sentence breaks into lines (permission lessonLook): true at three lines or more, whose meanings then stand
 * closer. A space that would start a line is hung at the end of the one before, so every line starts at the edge.
 */
export function useLongSentence(
  containerRef: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  text: string,
  /** What the sentence's words are marked with. */
  mark = "data-word",
): boolean {
  const [long, setLong] = useState(false);
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return;
    function count() {
      const parts = [
        ...(container!.querySelector(`[${mark}]`)?.parentElement?.children ?? []),
      ].filter((part): part is HTMLElement => part instanceof HTMLElement);
      const spaces = parts.filter((part, index) => index > 0 && !part.hasAttribute(mark));
      for (const space of spaces) space.style.marginRight = "";
      const hung = spaces.filter((space) => {
        const before = space.previousElementSibling as HTMLElement;
        return space.offsetTop - before.offsetTop > before.offsetHeight / 2;
      });
      for (const space of hung) space.style.marginRight = `${-space.offsetWidth}px`;
      const tops = new Set<number>();
      container!.querySelectorAll<HTMLElement>(`[${mark}]`).forEach((word) => {
        tops.add(word.offsetTop);
      });
      setLong(tops.size > 2);
    }
    count();
    const observer = new ResizeObserver(count);
    observer.observe(container);
    document.fonts?.ready?.then(count).catch(() => {});
    return () => observer.disconnect();
  }, [containerRef, enabled, text, mark]);
  return long;
}
