"use client";

import { useEffect, useState } from "react";

import type { WeekGoal } from "@/lib/progress-page/week";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

/** The climb takes longer than this; after it the flame says its usual line. */
const WAIT_MS = 2500;

/** The week's goal with today in it, read once as the flame opens: undefined until then, null when there is none. */
export function useWeekGoal(asked: boolean): WeekGoal | null | undefined {
  const [week, setWeek] = useState<WeekGoal | null>();

  useEffect(() => {
    if (!asked) return;
    let settled = false;
    const settle = (value: WeekGoal | null) => {
      if (settled) return;
      settled = true;
      setWeek(value);
    };
    const cap = window.setTimeout(() => settle(null), WAIT_MS);
    quietCall("weekGoal").then(settle, () => settle(null));
    return () => {
      settled = true;
      window.clearTimeout(cap);
    };
  }, [asked]);

  return asked ? week : null;
}
