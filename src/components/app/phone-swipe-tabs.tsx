"use client";

import { useEffect } from "react";

import { useFeatures } from "@/components/providers/feature-provider";

/** Marks a two-tab switch at the top of a page that a sideways swipe on a phone may change (see PhoneSwipeTabs). */
export const SWIPE_TABS_ATTR = "data-swipe-tabs";

/** How far the finger must travel sideways, in CSS px. */
const MIN_DISTANCE = 60;
/** Sideways must win clearly over up/down, so a page scroll never changes the tab. */
const MIN_RATIO = 1.8;
/** A slow drag is reading or selecting, not a swipe. */
const MAX_DURATION_MS = 700;
/** The phone's own back gesture starts at the screen's edges: leave those to it. */
const EDGE_PX = 24;

/**
 * Permission phoneSwipeTabs: on a phone (below 768px), a sideways swipe anywhere on the page changes the
 * tab of the visible two-tab switch at its top, exactly as a tap on that tab would (it clicks it, so
 * Home's state tabs and the link tabs of Passages / Stories behave the same). Right-to-left opens the tab
 * on the right, left-to-right the one on the left, by their place on screen, so it holds in both reading
 * directions. One listener for the whole app; a page takes part by marking its tablist with
 * `data-swipe-tabs`.
 */
export function PhoneSwipeTabs() {
  const enabled = useFeatures().rollouts.phoneSwipeTabs;

  useEffect(() => {
    if (!enabled) return;
    const phone = window.matchMedia("(max-width: 767.98px)");
    let start: { x: number; y: number; time: number } | null = null;

    function onStart(event: TouchEvent) {
      start = null;
      const touch = event.touches.length === 1 ? event.touches[0] : undefined;
      if (!phone.matches || !touch) return;
      if (touch.clientX < EDGE_PX || touch.clientX > window.innerWidth - EDGE_PX) return;
      if (event.target instanceof Element && startsOnOwnGesture(event.target)) return;
      if (!visibleTablist()) return;
      start = { x: touch.clientX, y: touch.clientY, time: event.timeStamp };
    }

    function onEnd(event: TouchEvent) {
      const from = start;
      start = null;
      const touch = event.changedTouches.length === 1 ? event.changedTouches[0] : undefined;
      if (!from || !touch) return;
      const dx = touch.clientX - from.x;
      const dy = touch.clientY - from.y;
      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * MIN_RATIO) return;
      if (event.timeStamp - from.time > MAX_DURATION_MS) return;
      if (window.getSelection()?.toString()) return;
      const tablist = visibleTablist();
      if (!tablist) return;
      // Finger moving left brings the tab on the right, and the other way round.
      neighbourTab(tablist, dx < 0 ? "right" : "left")?.click();
    }

    function onCancel() {
      start = null;
    }

    document.addEventListener("touchstart", onStart, { passive: true, capture: true });
    document.addEventListener("touchend", onEnd, { passive: true, capture: true });
    document.addEventListener("touchcancel", onCancel, { passive: true, capture: true });
    return () => {
      document.removeEventListener("touchstart", onStart, true);
      document.removeEventListener("touchend", onEnd, true);
      document.removeEventListener("touchcancel", onCancel, true);
    };
  }, [enabled]);

  return null;
}

/** The first marked tablist that is actually on screen (the phone switches are md:hidden on laptops). */
function visibleTablist(): HTMLElement | null {
  for (const element of document.querySelectorAll<HTMLElement>(`[${SWIPE_TABS_ATTR}]`)) {
    if (element.getClientRects().length > 0) return element;
  }
  return null;
}

/** The tab beside the selected one on the given side of the screen, or null at the end of the row. */
function neighbourTab(tablist: HTMLElement, side: "left" | "right"): HTMLElement | null {
  const tabs = Array.from(tablist.querySelectorAll<HTMLElement>('[role="tab"]'))
    .filter((tab) => tab.getClientRects().length > 0)
    .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
  const current = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
  if (current < 0) return null;
  return tabs[side === "right" ? current + 1 : current - 1] ?? null;
}

/**
 * A touch that belongs to something else: a text box, a pop-up, an element that opts out, or anything
 * that scrolls sideways on its own (a shelf of covers, a row of chips) — swiping it must scroll it.
 */
function startsOnOwnGesture(target: Element): boolean {
  if (
    target.closest(
      'input, textarea, select, [contenteditable="true"], [role="dialog"], [data-no-swipe]',
    )
  ) {
    return true;
  }
  for (
    let node: Element | null = target;
    node && node !== document.body;
    node = node.parentElement
  ) {
    if (node.scrollWidth > node.clientWidth + 1) {
      const overflowX = getComputedStyle(node).overflowX;
      if (overflowX === "auto" || overflowX === "scroll") return true;
    }
  }
  return false;
}
