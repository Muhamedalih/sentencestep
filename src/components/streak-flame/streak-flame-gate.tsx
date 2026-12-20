"use client";

import { useEffect, useState } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import {
  flameSeenOn,
  markFlameSeen,
  setStreakFlameOnScreen,
  STREAK_FLAME_RELEASE_EVENT,
  STREAK_LIT_EVENT,
  streakFlameHeld,
  type StreakLitDetail,
} from "@/lib/streak-flame/signal";

import { StreakFlame } from "./streak-flame";

/**
 * Permission streakFlame: listens for today's first completion (announceStreakLit) and shows the
 * staircase flame over whatever finish page is on screen, once a day per browser. Closed → renders
 * nothing and listens to nothing.
 */
export function StreakFlameGate() {
  const rollouts = useFeatures().rollouts;
  const open = rollouts.streakFlame;
  const [shown, setShown] = useState<StreakLitDetail | null>(null);
  // Leaving the screens with the flame open must not leave a finish page waiting for it.
  useEffect(() => () => setStreakFlameOnScreen(false), []);

  useEffect(() => {
    if (!open) return;
    // Lit while something holds the flame back (a story's words test, see holdStreakFlame): it
    // waits here and shows when the hold is let go.
    let waiting: StreakLitDetail | null = null;
    const show = (detail: StreakLitDetail) => {
      if (flameSeenOn(detail.todayISO)) return;
      markFlameSeen(detail.todayISO);
      setStreakFlameOnScreen(true);
      setShown(detail);
    };
    const onLit = (event: Event) => {
      const detail = (event as CustomEvent<StreakLitDetail>).detail;
      if (!detail) return;
      if (streakFlameHeld()) waiting = detail;
      else show(detail);
    };
    const onRelease = () => {
      if (!waiting) return;
      const detail = waiting;
      waiting = null;
      show(detail);
    };
    window.addEventListener(STREAK_LIT_EVENT, onLit);
    window.addEventListener(STREAK_FLAME_RELEASE_EVENT, onRelease);
    return () => {
      window.removeEventListener(STREAK_LIT_EVENT, onLit);
      window.removeEventListener(STREAK_FLAME_RELEASE_EVENT, onRelease);
    };
  }, [open]);

  if (!open || !shown) return null;
  // Permission streakCard: the same staircase, in the card's pink (the card itself opens from the bar's flame).
  return (
    <StreakFlame
      days={shown.days}
      frozen={shown.frozen}
      pink={rollouts.streakCard}
      onDone={() => {
        setShown(null);
        setStreakFlameOnScreen(false);
      }}
    />
  );
}
