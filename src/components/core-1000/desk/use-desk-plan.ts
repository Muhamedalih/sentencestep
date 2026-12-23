"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import type { PartStop } from "@/components/core-1000/road-part";
import type { Road } from "@/components/core-1000/use-road";
import { loadDeskDayAction } from "@/lib/core-1000/desk-actions";
import { deskPlan, type DeskDay, type DeskPlan } from "@/lib/core-1000/desk-day";
import type { CoreSet } from "@/lib/core-1000/model";

export interface DeskPlanNow {
  /** Undefined until the server answers; null for a learner with nothing to review (or a guest). */
  day: DeskDay | null | undefined;
  today: DeskPlan<PartStop>;
  /** The set cannot be opened without Premium. */
  isLocked: (set: CoreSet) => boolean;
}

/** The day's plan over the learner's road, for the laptop's guide (wordsDesk) and the phone's (phoneVisual). */
export function useDeskPlan({ plan, mine, studied, wordsRoad }: Road): DeskPlanNow {
  const [day, setDay] = useState<DeskDay | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    void loadDeskDayAction()
      .catch(() => null)
      .then((found) => live && setDay(found));
    return () => {
      live = false;
    };
  }, []);

  const isLocked = useCallback(
    (set: CoreSet) =>
      plan?.[set.stage - 1]?.parts[set.part - 1]?.places[set.n - 1]?.locked ?? false,
    [plan],
  );
  const today = useMemo(
    () =>
      deskPlan({
        day: day ?? null,
        mine,
        studied,
        stopAfter: (set) =>
          plan?.[set.stage - 1]?.parts[set.part - 1]?.stops.find((one) => one.after === set.n) ??
          null,
        locked: isLocked,
        road: wordsRoad,
      }),
    [day, mine, studied, plan, isLocked, wordsRoad],
  );
  return { day, today, isLocked };
}
