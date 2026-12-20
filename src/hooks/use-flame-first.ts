"use client";

import { useEffect, useMemo, useState } from "react";

import { todayLocalISODate } from "@/lib/progress/streak";
import { afterStreakFlame, flameSeenOn, streakFlameOnScreen } from "@/lib/streak-flame/signal";

/** How long a save that never answers may keep the finish screen back. */
const SAVE_CAP_MS = 4000;

/**
 * Permission flameFirst: the day's streak flame comes first and the finish screen after it. While a
 * finish screen would be on screen (`onScreen`) and this browser has not shown today's flame yet, it is
 * held back until the save that may light the streak has answered (`settled`) and, if the flame opens,
 * until its «Continue» closes it. Returns whether the finish screen may show. `enabled` false (the
 * permission closed, a preview) lets it show at once, as before. A save that never answers is waited
 * for 4 s at most.
 */
export function useFlameFirst(onScreen: boolean, settled: boolean, enabled: boolean): boolean {
  const mayFlame = useMemo(
    // A guest's lesson lights the flame in the same moment it ends, so it can be on screen (and
    // already marked seen) by the time the finish screen would first render.
    () => onScreen && enabled && (streakFlameOnScreen() || !flameSeenOn(todayLocalISODate())),
    [onScreen, enabled],
  );
  const [released, setReleased] = useState(false);

  useEffect(() => {
    if (!mayFlame || released) return;
    let cancelled = false;
    const release = () => {
      if (!cancelled) setReleased(true);
    };
    if (!settled) {
      const cap = window.setTimeout(release, SAVE_CAP_MS);
      return () => {
        cancelled = true;
        window.clearTimeout(cap);
      };
    }
    // One task later: a flame let go by the same render (a story's words step ending, see
    // holdStreakFlame) opens from another effect, so it is on screen by then.
    const tick = window.setTimeout(() => afterStreakFlame(release), 0);
    return () => {
      cancelled = true;
      window.clearTimeout(tick);
    };
  }, [mayFlame, released, settled]);

  return onScreen && (!mayFlame || released);
}
