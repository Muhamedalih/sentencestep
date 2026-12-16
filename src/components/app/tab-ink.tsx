"use client";

import { useLayoutEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/** Set on a tablist while a finger drags its line sideways (see PhoneSwipeTabs): the line then follows without easing. */
export const TAB_INK_DRAG_ATTR = "data-ink-drag";
/** How far the line is pulled from its tab during a swipe, in px (set by PhoneSwipeTabs, cleared when the finger lifts). */
export const TAB_INK_DRAG_VAR = "--ink-drag";

/**
 * Permission tabsUnderline: the line under the open tab of a two-tab switch, as one element that slides
 * from tab to tab instead of a border that jumps. Put it inside the tablist (which must be
 * `position: relative`); it measures the selected tab itself, so it works for Home's state tabs (it
 * watches aria-selected) and for the link tabs of Passages / Stories (it moves on the tap, before the
 * next page arrives, and that page draws its line already in place). During a sideways swipe
 * PhoneSwipeTabs pulls it toward the next tab with the finger.
 */
export function TabInk({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const ink = ref.current;
    const list = ink?.parentElement;
    if (!ink || !list) return;

    function place(tab: Element | null, animate: boolean) {
      if (!ink || !(tab instanceof HTMLElement)) return;
      if (!animate) ink.style.transition = "none";
      ink.style.width = `${tab.offsetWidth}px`;
      ink.style.transform = `translateX(calc(${tab.offsetLeft}px + var(${TAB_INK_DRAG_VAR}, 0px)))`;
      ink.style.opacity = "1";
      if (!animate) {
        void ink.offsetWidth; // apply the jump before easing comes back
        ink.style.transition = "";
      }
    }
    const selected = () => list.querySelector('[role="tab"][aria-selected="true"]');

    place(selected(), false);

    const watch = new MutationObserver(() => place(selected(), true));
    watch.observe(list, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });

    function onClick(event: MouseEvent) {
      const tab = event.target instanceof Element ? event.target.closest('[role="tab"]') : null;
      if (tab && list?.contains(tab)) place(tab, true);
    }
    list.addEventListener("click", onClick);

    const resize = new ResizeObserver(() => place(selected(), false));
    resize.observe(list);

    return () => {
      watch.disconnect();
      resize.disconnect();
      list.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <span
      ref={ref}
      data-tab-ink=""
      aria-hidden
      className={cn(
        "pointer-events-none absolute bottom-[-1px] left-0 h-[3px] w-0 rounded-full bg-current opacity-0",
        "transition-[transform,width] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
        "[[data-ink-drag]_&]:transition-none",
        className,
      )}
    />
  );
}
