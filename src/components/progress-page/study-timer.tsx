"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { useFeatures } from "@/components/providers/feature-provider";
import { isPlaying, watchPlaying } from "@/lib/progress-page/playing";
import { isPracticePath, StudyClock } from "@/lib/progress-page/study-clock";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

/** How often the clock is read while something plays. */
const TICK_MS = 10_000;
/** What is counted goes to the account about once a minute, and when the learner leaves. */
const SEND_SECONDS = 60;

/**
 * Counts the minutes «تقدّمي» shows (permission progressPage), on the practice pages of a signed-in learner:
 * see StudyClock for what counts. Draws nothing.
 */
export function StudyTimer() {
  const { signedIn, rollouts } = useFeatures();
  const pathname = usePathname();
  const counting = signedIn && rollouts.progressPage && isPracticePath(pathname);

  useEffect(() => {
    if (!counting) return;
    const clock = new StudyClock();
    const hidden = () => document.visibilityState === "hidden";

    function send() {
      const seconds = clock.take();
      // A minute that does not arrive is a minute less on the page, and nothing else.
      if (seconds > 0) quietCall("studyTime", seconds).catch(() => {});
    }
    function leave() {
      clock.stop(Date.now());
      send();
    }
    const onAct = () => {
      if (!hidden()) clock.act(Date.now());
    };
    const onVisibility = () => {
      if (hidden()) leave();
    };

    if (isPlaying()) clock.play(true, Date.now());
    const unwatch = watchPlaying((on) => clock.play(on, Date.now()));
    const timer = setInterval(() => {
      if (hidden()) return;
      clock.tick(Date.now());
      if (clock.seconds >= SEND_SECONDS) send();
    }, TICK_MS);
    // «input» too: some phone keyboards report no key.
    const acts = ["keydown", "input", "pointerdown"] as const;
    for (const act of acts) window.addEventListener(act, onAct, { capture: true, passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", leave);
    return () => {
      unwatch();
      clearInterval(timer);
      for (const act of acts) window.removeEventListener(act, onAct, true);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [counting]);

  return null;
}
