"use client";

import { useEffect } from "react";

import { SWIPE_TABS_ATTR } from "@/components/app/phone-swipe-tabs";

const SELECTOR = `[role="tablist"][${SWIPE_TABS_ATTR}]`;
/** Where a page's tab switch last had its highlight, so the next page's switch can start from there. */
const STORE = "glide-tab:";
/** How far the highlight leans with a swipe, as a share of the finger's travel and of a tab's width. */
const LEAN_SHARE = 0.3;
const LEAN_MAX = 0.35;
const EDGE_PX = 24;

function tabsOf(list: HTMLElement): HTMLElement[] {
  return Array.from(list.querySelectorAll<HTMLElement>(':scope > [role="tab"]'));
}

function selectedOf(list: HTMLElement): HTMLElement | undefined {
  return tabsOf(list).find((tab) => tab.getAttribute("aria-selected") === "true");
}

/** React marks a node it has hydrated or rendered with a "__reactFiber…" key. */
function hydrated(node: HTMLElement): boolean {
  return Object.keys(node).some((key) => key.startsWith("__reactFiber"));
}

function storeKey(list: HTMLElement): string {
  return STORE + (list.getAttribute("aria-label") ?? "");
}

/** Copies the chosen tab's own look (its white, its corners, its shadow) onto the highlight. */
function copyLook(list: HTMLElement) {
  const selected = selectedOf(list);
  if (!selected) return;
  list.removeAttribute("data-glide");
  const style = getComputedStyle(selected);
  list.style.setProperty("--glide-bg", style.backgroundColor);
  list.style.setProperty("--glide-radius", style.borderRadius);
  list.style.setProperty("--glide-shadow", style.boxShadow);
  list.setAttribute("data-glide", "");
}

function place(list: HTMLElement, tab: HTMLElement | undefined) {
  if (!tab) return;
  list.style.setProperty("--glide-x", `${tab.offsetLeft}px`);
  list.style.setProperty("--glide-y", `${tab.offsetTop}px`);
  list.style.setProperty("--glide-w", `${tab.offsetWidth}px`);
  list.style.setProperty("--glide-h", `${tab.offsetHeight}px`);
  try {
    sessionStorage.setItem(storeKey(list), String(tabsOf(list).indexOf(tab)));
  } catch {
    // storage off: the next page's switch simply starts in place
  }
}

/**
 * Permission microMotion (02 tab glide): the phone's two-tab switches (the ones marked for the
 * sideways swipe, see PhoneSwipeTabs) draw their white highlight once and slide it to the chosen
 * tab, its place and width together. A switch whose tabs are links (Stories, Passages, Library)
 * moves the highlight at the press, before the next page arrives, and the next page's switch starts
 * where the last one stopped. A sideways swipe leans the highlight towards the tab it will open.
 * One component for the whole app, as PhoneSwipeTabs; the look lives in MicroMotionStyle.
 */
export function TabGlide() {
  useEffect(() => {
    const lists = new Set<HTMLElement>();
    const resize = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const list = entry.target as HTMLElement;
        place(list, selectedOf(list));
      }
    });

    let waiting = false;
    let retry = 0;
    function setup(list: HTMLElement) {
      if (lists.has(list)) return;
      const selected = selectedOf(list);
      if (!selected) return;
      // A switch from the server's HTML is touched only once React has taken it over, so its
      // attributes still match the server's while it hydrates; until then look again shortly.
      if (!hydrated(list)) {
        waiting = true;
        return;
      }
      lists.add(list);
      copyLook(list);
      let from: HTMLElement | undefined;
      try {
        const stored = sessionStorage.getItem(storeKey(list));
        from = stored === null ? undefined : tabsOf(list)[Number(stored)];
      } catch {
        from = undefined;
      }
      place(list, from ?? selected);
      resize.observe(list);
      // The first place is drawn still; from the next frame on the highlight slides.
      requestAnimationFrame(() => {
        list.setAttribute("data-glide-ready", "");
        if (from && from !== selected) requestAnimationFrame(() => place(list, selected));
      });
    }

    function scan() {
      for (const list of lists) if (!list.isConnected) lists.delete(list);
      waiting = false;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(setup);
      if (waiting) retry = window.setTimeout(scheduleScan, 120);
    }

    const watch = new MutationObserver((records) => {
      let changed = false;
      for (const record of records) {
        if (record.type === "childList") changed = true;
        else if (
          record.target instanceof HTMLElement &&
          record.target.getAttribute("role") === "tab"
        ) {
          const list = record.target.parentElement;
          if (list && lists.has(list) && record.target.getAttribute("aria-selected") === "true")
            place(list, record.target);
        }
      }
      if (changed) scheduleScan();
    });
    watch.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-selected"],
    });
    // A switch that arrives in the server's HTML is only touched once the page is idle, so React
    // has hydrated it first (touching it earlier makes its attributes differ from the server's).
    let pending = 0;
    const idle = typeof window.requestIdleCallback === "function";
    function scheduleScan() {
      if (pending) return;
      const run = () => {
        pending = 0;
        scan();
      };
      pending = idle
        ? window.requestIdleCallback(run, { timeout: 400 })
        : window.setTimeout(run, 150);
    }
    scheduleScan();

    // A press moves the highlight at once (a link tab only changes its page a moment later).
    function onClick(event: MouseEvent) {
      const tab = event.target instanceof Element ? event.target.closest('[role="tab"]') : null;
      const list = tab?.parentElement;
      if (tab instanceof HTMLElement && list && lists.has(list)) place(list, tab);
    }

    // The lean with a sideways swipe.
    let start: { x: number; y: number; list: HTMLElement } | null = null;
    function visibleList(): HTMLElement | undefined {
      for (const list of lists) if (list.offsetParent !== null) return list;
      return undefined;
    }
    function lean(list: HTMLElement, px: number) {
      list.style.setProperty("--glide-lean", `${px}px`);
    }
    function onStart(event: TouchEvent) {
      start = null;
      const touch = event.touches.length === 1 ? event.touches[0] : undefined;
      if (!touch || touch.clientX < EDGE_PX || touch.clientX > window.innerWidth - EDGE_PX) return;
      const list = visibleList();
      if (list) start = { x: touch.clientX, y: touch.clientY, list };
    }
    function onMove(event: TouchEvent) {
      const touch = event.touches[0];
      if (!start || !touch) return;
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) < Math.abs(dy) * 1.8) return lean(start.list, 0);
      const max = (selectedOf(start.list)?.offsetWidth ?? 0) * LEAN_MAX;
      // The finger moving left brings the tab on the right (see PhoneSwipeTabs).
      lean(start.list, Math.max(-max, Math.min(max, -dx * LEAN_SHARE)));
    }
    function onEnd() {
      if (start) lean(start.list, 0);
      start = null;
    }

    document.addEventListener("click", onClick, true);
    document.addEventListener("touchstart", onStart, { passive: true });
    document.addEventListener("touchmove", onMove, { passive: true });
    document.addEventListener("touchend", onEnd, { passive: true });
    document.addEventListener("touchcancel", onEnd, { passive: true });
    return () => {
      window.clearTimeout(retry);
      if (pending && idle) window.cancelIdleCallback(pending);
      else if (pending) window.clearTimeout(pending);
      watch.disconnect();
      resize.disconnect();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("touchstart", onStart);
      document.removeEventListener("touchmove", onMove);
      document.removeEventListener("touchend", onEnd);
      document.removeEventListener("touchcancel", onEnd);
      for (const list of lists) {
        list.removeAttribute("data-glide");
        list.removeAttribute("data-glide-ready");
      }
    };
  }, []);

  return null;
}
