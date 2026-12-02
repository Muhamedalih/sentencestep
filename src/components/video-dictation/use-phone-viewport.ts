"use client";

import { useEffect, useState } from "react";

export interface PhoneViewport {
  /** True below laptop width (the phone layout of the "videoPlayerV2" permission applies). */
  phone: boolean;
  /** The height the learner can see right now, in CSS pixels: the screen minus the on-screen keyboard. */
  height: number | null;
  /** How far the browser has moved the visible part down the page (iOS does this when the keyboard opens). */
  offsetTop: number;
  /** The on-screen keyboard is open (the visible height is clearly less than the window's). */
  keyboard: boolean;
}

const PHONE_QUERY = "(max-width: 1023.98px)";

/**
 * Follows the part of the screen the learner can see (window.visualViewport), so the phone layout can be
 * exactly that tall: the bar at its foot then sits on the bottom edge, or right above the keyboard while
 * the keyboard is open. Nothing happens at laptop width.
 */
export function usePhoneViewport(enabled: boolean): PhoneViewport {
  const [state, setState] = useState<PhoneViewport>({
    phone: false,
    height: null,
    offsetTop: 0,
    keyboard: false,
  });

  useEffect(() => {
    if (!enabled) return;
    const media = window.matchMedia(PHONE_QUERY);
    const viewport = window.visualViewport;
    let frame = 0;

    const read = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const phone = media.matches;
        const height = viewport ? viewport.height : window.innerHeight;
        const offsetTop = viewport ? viewport.offsetTop : 0;
        // A keyboard takes far more than the browser's own bars ever do.
        const keyboard = phone && window.innerHeight - height > 120;
        setState((current) =>
          current.phone === phone &&
          current.height === height &&
          current.offsetTop === offsetTop &&
          current.keyboard === keyboard
            ? current
            : { phone, height, offsetTop, keyboard },
        );
      });
    };

    read();
    media.addEventListener("change", read);
    window.addEventListener("resize", read);
    viewport?.addEventListener("resize", read);
    viewport?.addEventListener("scroll", read);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", read);
      window.removeEventListener("resize", read);
      viewport?.removeEventListener("resize", read);
      viewport?.removeEventListener("scroll", read);
    };
  }, [enabled]);

  // The page itself must not scroll under the fixed screen (a focused field would otherwise drag it up).
  useEffect(() => {
    if (!enabled || !state.phone) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    const previousBody = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      document.body.style.overflow = previousBody;
    };
  }, [enabled, state.phone]);

  return state;
}
