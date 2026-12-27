"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";

import type { PartStop } from "@/components/core-1000/road-part";
import type { Road } from "@/components/core-1000/use-road";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { loadDeskDayAction } from "@/lib/core-1000/desk-actions";
import { deskPlan, type DeskDay, type DeskPlan } from "@/lib/core-1000/desk-day";
import type { CoreSet } from "@/lib/core-1000/model";
import { createDayMemory } from "@/lib/core-1000/day-memory";
import { todayLocalISODate } from "@/lib/progress/streak";
import { quietCall } from "@/lib/quiet-calls/quiet-call";

/** The day as this tab last read it: the guide shows it at once, and the read behind it corrects it. */
const memory = createDayMemory<DeskDay>();

export interface DeskPlanNow {
  /** Undefined until the server answers; null for a learner with nothing to review (or a guest). */
  day: DeskDay | null | undefined;
  today: DeskPlan<PartStop>;
  /** The set cannot be opened without Premium. */
  isLocked: (set: CoreSet) => boolean;
}

/** The day's plan over the learner's road, for the laptop's guide (wordsDesk) and the phone's (phoneVisual). */
export function useDeskPlan({ plan, mine, studied, wordsRoad }: Road): DeskPlanNow {
  const userId = useAuthUserId();
  const quiet = useQuietCalls();
  const [day, setDay] = useState<DeskDay | null | undefined>(undefined);
  useLayoutEffect(() => {
    if (quiet && userId) setDay(memory.read(userId, todayLocalISODate()));
  }, [userId, quiet]);
  useEffect(() => {
    let live = true;
    void (quiet ? quietCall("deskDay") : loadDeskDayAction())
      .then((found) => {
        if (userId) memory.keep(userId, todayLocalISODate(), found);
        return found;
      })
      .catch(() => null)
      .then((found) => live && setDay(found));
    return () => {
      live = false;
    };
  }, [userId, quiet]);

  const isLocked = useCallback(
    (set: CoreSet) =>
      plan?.[set.stage - 1]?.parts[set.part - 1]?.places[set.n - 1]?.locked ?? false,
    [plan],
  );
  // The day's review asks English words only: on the German road only what was met today counts.
  const own = useMemo(
    () => (day && wordsRoad.german ? { ...day, review: null } : day),
    [day, wordsRoad],
  );
  const today = useMemo(
    () =>
      deskPlan({
        day: own ?? null,
        mine,
        studied,
        stopAfter: (set) =>
          plan?.[set.stage - 1]?.parts[set.part - 1]?.stops.find((one) => one.after === set.n) ??
          null,
        locked: isLocked,
        road: wordsRoad,
      }),
    [own, mine, studied, plan, isLocked, wordsRoad],
  );
  return { day: own, today, isLocked };
}
