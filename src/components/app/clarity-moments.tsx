"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import {
  clarityMoment,
  clarityPageOpened,
  clarityPayDone,
  clarityPayError,
  clarityPayStarted,
  sendToClarity,
} from "@/lib/clarity";

/** Plans closed sooner than this were not looked at. */
const PLANS_SEEN_MS = 2_000;

/** How long a closed pop-up stays closed before it counts as left. */
const CLOSED_MS = 1_500;

/**
 * Runs `onLeave` when the page goes away: another address, a closed tab. Effects being cleaned up is not
 * enough of a sign, because React also disconnects them while it hides a page for a part that is still
 * loading (the first quick quiz of a lesson), so the address must have changed too. `closable` is for a
 * card that can also be closed where it stands (the plans pop-up): gone for a moment counts as left.
 */
function useOnLeave(onLeave: () => void, closable = false) {
  const latest = useRef(onLeave);
  const waiting = useRef<(() => void) | null>(null);
  useEffect(() => {
    latest.current = onLeave;
  });
  useEffect(() => {
    // Back after being hidden: it was never left.
    waiting.current?.();
    const openedOn = window.location.pathname;
    const leave = () => latest.current();
    // Capture: before Clarity's own pagehide listener sends the last of the recording.
    window.addEventListener("pagehide", leave, true);
    return () => {
      const stop = () => {
        window.clearTimeout(timer);
        window.removeEventListener("pagehide", leaveNow, true);
        waiting.current = null;
      };
      const leaveNow = () => {
        stop();
        leave();
      };
      window.removeEventListener("pagehide", leave, true);
      let timer: number | undefined;
      if (window.location.pathname !== openedOn) {
        leave();
        return;
      }
      window.addEventListener("pagehide", leaveNow, true);
      if (closable) timer = window.setTimeout(leaveNow, CLOSED_MS);
      waiting.current = stop;
    };
  }, [closable]);
}

/**
 * Ties the recording to the account by its random id (never a name or an email), so the recording of
 * one learner who reports a problem can be found: Clarity, Filters, Custom user ID. Clarity's script
 * scrambles the id in the browser before sending it. Clarity asks for it again on every page.
 */
export function ClarityIdentity({ userId }: { userId: string | null }) {
  const pathname = usePathname();
  useEffect(() => {
    if (userId) sendToClarity("identify", userId);
  }, [userId, pathname]);
  return null;
}

/** In the app's root layout: notices a visitor who pressed Pay and came back without paying. */
export function ClarityPaymentWatch() {
  const pathname = usePathname();
  useEffect(() => clarityPageOpened(pathname), [pathname]);
  return null;
}

/** On a paid screen. */
export function ClarityPaymentDone() {
  useEffect(() => clarityPayDone(), []);
  return null;
}

/** For the three cards that show the plans: Pay pressed, an error, or left without pressing. */
export function useClarityPlans(pending: boolean, error: string | undefined) {
  const openedAt = useRef(0);
  const pressed = useRef(false);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (!pending) return;
    pressed.current = true;
    clarityPayStarted();
  }, [pending]);
  useEffect(() => {
    if (!pending && error) clarityPayError();
  }, [pending, error]);
  useOnLeave(() => {
    if (pressed.current || openedAt.current === 0) return;
    if (Date.now() - openedAt.current < PLANS_SEEN_MS) return;
    openedAt.current = 0;
    clarityMoment("plans_no_pay");
  }, true);
}

/** For the lesson player. Returns what to call on a typed letter; leaving after one, before the end, is marked. */
export function useClarityLesson(complete: boolean, enabled: boolean): () => void {
  const typed = useRef(false);
  const finished = useRef(false);
  useEffect(() => {
    if (complete) finished.current = true;
  }, [complete]);
  useOnLeave(() => {
    if (!enabled || !typed.current || finished.current) return;
    typed.current = false;
    clarityMoment("lesson_left");
  });
  return () => {
    typed.current = true;
  };
}
