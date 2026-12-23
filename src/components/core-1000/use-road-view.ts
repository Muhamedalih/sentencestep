"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

import { NOW_ATTR } from "@/components/home-maps/words-path";

/** Set on <html> while the words road is on screen: "full" pins the whole top of the page, "slim" one line. */
const ROAD_ATTR = "data-words-road";
/** Space between the pinned top and the learner's banner. */
const UNDER_TOP = 18;
/** Where the learner's place stands, above the bottom of the window, when its banner is too far above it. */
const PLACE_UP = 230;
const PLACE_UP_SHORT = 185;
/** How far the learner scrolls from their place before the top becomes one line. */
const SLIM_AFTER = 70;
/** The page's own top is on screen: the whole top is simply there. */
const PAGE_TOP = 60;
/** After opening, how long a scroll nobody made (the browser putting an old one back) is undone. */
const HOLD_MS = 1500;

export interface RoadView {
  slim: boolean;
  /** The learner's place is off screen, this way. */
  away: "up" | "down" | null;
  /** The part under the top line, as "stage-part". */
  part: string | null;
}

const topOf = (element: Element) => element.getBoundingClientRect().top + window.scrollY;

/**
 * The rule of the phone's words road: opening the words always lands on the learner's own set, whatever
 * their stage, with their part's banner right under the pinned top (or, when the set is far down its part,
 * scrolled on until the set shows). It holds each time the tab is shown and each time their place
 * changes, until they touch the page. Also says what the pinned top should show while they scroll.
 */
export function useRoadView(
  /** The road's own element, null until it is in the page: a parent's ref is not set yet when these effects first run. */
  root: HTMLElement | null,
  top: RefObject<HTMLElement | null>,
  /** Changes when the learner's place does. */
  placeKey: string,
  /** Another level than the learner's own is looked at (permission wordsJumps): its list opens at the top. */
  elsewhere = false,
): RoadView & { toMine: () => void } {
  const [view, setView] = useState<RoadView>({ slim: false, away: null, part: null });
  const touched = useRef(false);
  const landedAt = useRef(0);

  const homeOf = useCallback((): number | null => {
    const road = root;
    const pinned = top.current;
    if (!road || !pinned) return null;
    if (elsewhere) return 0;
    const now = road.querySelector(`[${NOW_ATTR}]`);
    const part =
      now?.closest("[data-wr-part]") ?? [...road.querySelectorAll("[data-wr-part]")].at(-1);
    if (!part) return null;
    // Today's review stands over the learner's part, and is met first.
    const before = part.previousElementSibling;
    const first = before?.hasAttribute("data-wr-lead") && before.clientHeight > 0 ? before : part;
    const pinnedEnd = (parseFloat(getComputedStyle(pinned).top) || 0) + pinned.offsetHeight;
    const banner = topOf(first) - pinnedEnd - UNDER_TOP;
    // The pinned top covers most of a short screen (the jump's notice is in it): the set stands lower, whole.
    const up = pinnedEnd > window.innerHeight / 2 ? PLACE_UP_SHORT : PLACE_UP;
    const place = now ? topOf(now) - (window.innerHeight - up) : 0;
    const most = document.documentElement.scrollHeight - window.innerHeight;
    return Math.round(Math.min(most, Math.max(0, banner, place)));
  }, [root, top, elsewhere]);

  const read = useCallback(() => {
    const road = root;
    if (!road || road.clientWidth === 0) return;
    const home = homeOf() ?? 0;
    const slim = window.scrollY > PAGE_TOP && Math.abs(window.scrollY - home) > SLIM_AFTER;
    document.documentElement.setAttribute(ROAD_ATTR, slim ? "slim" : "full");
    const box = road.querySelector(`[${NOW_ATTR}]`)?.getBoundingClientRect();
    const away = !box
      ? null
      : box.bottom < 80
        ? "up"
        : box.top > window.innerHeight - 90
          ? "down"
          : null;
    let part: string | null = null;
    for (const one of road.querySelectorAll<HTMLElement>("[data-wr-part]")) {
      if (part !== null && one.getBoundingClientRect().top > 200) break;
      part = one.dataset.wrPart ?? null;
    }
    setView((was) =>
      was.slim === slim && was.away === away && was.part === part ? was : { slim, away, part },
    );
  }, [root, homeOf]);

  const land = useCallback(() => {
    const home = homeOf();
    if (home === null) return;
    touched.current = false;
    landedAt.current = performance.now();
    window.scrollTo({ top: home, behavior: "instant" });
    read();
  }, [homeOf, read]);

  // The heights the pinned rows are stacked by (words-road.module.css).
  const measure = useCallback(() => {
    const page = document.documentElement;
    const bar = document.querySelector<HTMLElement>("[data-app-bar]")?.offsetHeight ?? 0;
    const tabs = root
      ?.closest('[role="tabpanel"]')
      ?.parentElement?.querySelector<HTMLElement>('[role="tablist"]');
    page.style.setProperty("--wr-bar", `${bar}px`);
    page.style.setProperty("--wr-tabs", `${tabs?.offsetHeight ?? 0}px`);
  }, [root]);

  useLayoutEffect(() => {
    const road = root;
    if (!road) return;
    const page = document.documentElement;
    let shown = false;
    let frame = 0;

    const show = () => {
      const is = road.clientWidth > 0;
      if (!is) {
        if (shown) page.removeAttribute(ROAD_ATTR);
      } else {
        page.setAttribute(ROAD_ATTR, page.getAttribute(ROAD_ATTR) ?? "full");
        measure();
        // Shown now, or drawn further before the learner touched anything: their place again.
        if (!shown || !touched.current) land();
        else read();
      }
      shown = is;
    };
    const watch = new ResizeObserver(show);
    watch.observe(road);
    show();

    const onScroll = () => {
      if (!shown || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const home = homeOf();
        if (
          !touched.current &&
          home !== null &&
          performance.now() - landedAt.current < HOLD_MS &&
          Math.abs(window.scrollY - home) > 2
        )
          window.scrollTo({ top: home, behavior: "instant" });
        read();
      });
    };
    const onTouch = () => {
      touched.current = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const own = ["touchstart", "pointerdown", "wheel", "keydown"] as const;
    for (const kind of own) window.addEventListener(kind, onTouch, { passive: true });
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      for (const kind of own) window.removeEventListener(kind, onTouch);
      page.removeAttribute(ROAD_ATTR);
      page.style.removeProperty("--wr-bar");
      page.style.removeProperty("--wr-tabs");
    };
  }, [root, homeOf, land, measure, read]);

  // A test or a finished set moved the learner's place.
  const placed = useRef(placeKey);
  useEffect(() => {
    if (placed.current === placeKey) return;
    placed.current = placeKey;
    if (root && root.clientWidth > 0) land();
  }, [placeKey, land, root]);

  const toMine = useCallback(() => {
    const home = homeOf();
    if (home === null) return;
    const far = window.scrollY - home;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // From far away it jumps near first, so the ride back stays short.
    if (!still && Math.abs(far) > 1800)
      window.scrollTo({ top: home + (far > 0 ? 700 : -700), behavior: "instant" });
    window.scrollTo({ top: home, behavior: still ? "instant" : "smooth" });
  }, [homeOf]);

  return { ...view, toMine };
}
