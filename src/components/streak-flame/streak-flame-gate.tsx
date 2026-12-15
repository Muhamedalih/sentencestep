"use client";

import { useEffect, useState } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import {
  flameSeenOn,
  markFlameSeen,
  STREAK_LIT_EVENT,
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

  useEffect(() => {
    if (!open) return;
    const onLit = (event: Event) => {
      const detail = (event as CustomEvent<StreakLitDetail>).detail;
      if (!detail || flameSeenOn(detail.todayISO)) return;
      markFlameSeen(detail.todayISO);
      setShown(detail);
    };
    window.addEventListener(STREAK_LIT_EVENT, onLit);
    return () => window.removeEventListener(STREAK_LIT_EVENT, onLit);
  }, [open]);

  if (!open || !shown) return null;
  // Permission streakCard: the same staircase, in the card's pink (the card itself opens from the bar's flame).
  return (
    <StreakFlame
      days={shown.days}
      frozen={shown.frozen}
      pink={rollouts.streakCard}
      onDone={() => setShown(null)}
    />
  );
}
