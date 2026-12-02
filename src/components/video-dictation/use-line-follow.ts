"use client";

import { useEffect, type RefObject } from "react";

/** How long the sentence takes to move up one line. */
const MOVE_MS = 220;
/** A scroll this soon after the learner's own finger or wheel is theirs, not the browser's. */
const USER_WINDOW_MS = 700;

/**
 * The phone layout of a Video lesson ("videoPlayerV2"): the sentence lives in a box of its own under the
 * video, and only that box ever scrolls. When the letter being typed moves down to a new line, the box
 * moves that line up to its top (right under the sticky word label, `[data-line-follow-label]`), so the
 * page and the video never move. The browser's own "keep the caret in view" scrolling is undone, because
 * the hidden typing box's caret does not sit where the letters are drawn. The learner can still scroll
 * the box with a finger; the next line change takes over again.
 */
export function useLineFollow(
  areaRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  reducedMotion: boolean,
) {
  useEffect(() => {
    const area = areaRef.current;
    if (!enabled || !area) return;

    let wanted = area.scrollTop;
    let animating = false;
    let animationFrame = 0;
    let checkFrame = 0;
    let userUntil = 0;

    const moveTo = (target: number) => {
      cancelAnimationFrame(animationFrame);
      wanted = target;
      const from = area.scrollTop;
      if (reducedMotion || Math.abs(target - from) < 2) {
        area.scrollTop = target;
        animating = false;
        return;
      }
      animating = true;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / MOVE_MS);
        const eased = 1 - (1 - t) ** 3;
        area.scrollTop = from + (target - from) * eased;
        if (t < 1) animationFrame = requestAnimationFrame(step);
        else animating = false;
      };
      animationFrame = requestAnimationFrame(step);
    };

    const check = () => {
      cancelAnimationFrame(checkFrame);
      checkFrame = requestAnimationFrame(() => {
        const current = area.querySelector<HTMLElement>('[data-current="true"]');
        if (!current) return;
        const label = area.querySelector<HTMLElement>("[data-line-follow-label]");
        const lineTop =
          current.getBoundingClientRect().top - area.getBoundingClientRect().top + area.scrollTop;
        const max = Math.max(0, area.scrollHeight - area.clientHeight);
        const target = Math.min(max, Math.max(0, lineTop - (label?.offsetHeight ?? 0) - 4));
        if (Math.abs(target - wanted) > 2) moveTo(target);
      });
    };

    const markUser = () => {
      userUntil = performance.now() + USER_WINDOW_MS;
    };
    const onScroll = () => {
      if (animating) return;
      if (performance.now() < userUntil) {
        wanted = area.scrollTop;
        return;
      }
      // The browser moved the box by itself (the caret): put it back.
      if (Math.abs(area.scrollTop - wanted) > 1) area.scrollTop = wanted;
    };

    const mutations = new MutationObserver(check);
    mutations.observe(area, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-current"],
    });
    const sizes = new ResizeObserver(check);
    sizes.observe(area);
    area.addEventListener("scroll", onScroll, { passive: true });
    area.addEventListener("touchstart", markUser, { passive: true });
    area.addEventListener("touchmove", markUser, { passive: true });
    area.addEventListener("wheel", markUser, { passive: true });
    check();

    return () => {
      cancelAnimationFrame(animationFrame);
      cancelAnimationFrame(checkFrame);
      mutations.disconnect();
      sizes.disconnect();
      area.removeEventListener("scroll", onScroll);
      area.removeEventListener("touchstart", markUser);
      area.removeEventListener("touchmove", markUser);
      area.removeEventListener("wheel", markUser);
    };
  }, [areaRef, enabled, reducedMotion]);
}
