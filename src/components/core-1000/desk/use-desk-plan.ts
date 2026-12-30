"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";

import type { PartStop } from "@/components/core-1000/road-part";
import type { Road, RoadStagePlan } from "@/components/core-1000/use-road";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useQuietCalls } from "@/hooks/use-quiet-calls";
import { loadDeskDayAction } from "@/lib/core-1000/desk-actions";
import { deskPlan, type DeskDay, type DeskPlan } from "@/lib/core-1000/desk-day";
import type { CoreSet } from "@/lib/core-1000/model";
import { createDayMemory } from "@/lib/core-1000/day-memory";
import { todayLocalISODate } from "@/lib/progress/streak";
import { quietCall } from "@/lib/quiet-calls/quiet-call";
import { readLater } from "@/lib/words-final/later";
import { partCheck } from "@/lib/words-final/road";

/** The day as this tab last read it: the guide shows it at once, and the read behind it corrects it. */
const memory = createDayMemory<DeskDay>();
const NONE: ReadonlySet<string> = new Set();

export interface DeskPlanNow {
  /** Undefined until the server answers; null for a learner with nothing to review (or a guest). */
  day: DeskDay | null | undefined;
  today: DeskPlan<PartStop>;
  /** The road's plan, with its review stops and exams for those who have them (permission wordsFinal). */
  plan: RoadStagePlan[] | null;
  /** The set cannot be opened without Premium. */
  isLocked: (set: CoreSet) => boolean;
  /** A finished stage's page waits: its exam comes first, or it is not known yet whether there is one. */
  examFirst: boolean;
}

/** The day's plan over the learner's road, for the laptop's guide (wordsDesk) and the phone's (phoneVisual). */
export function useDeskPlan({ plan: bare, mine, studied, wordsRoad }: Road): DeskPlanNow {
  const userId = useAuthUserId();
  const final = useFeatures().rollouts.wordsFinal && userId !== null && !wordsRoad.german;
  const [later, setLater] = useState<ReadonlySet<string>>(NONE);
  useLayoutEffect(() => {
    if (final) setLater(readLater(userId));
  }, [final, userId]);
  const quiet = useQuietCalls();
  const [day, setDay] = useState<DeskDay | null | undefined>(undefined);
  // The remembered day may be older than the lesson that has just ended.
  const [answered, setAnswered] = useState(false);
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
      .then((found) => {
        if (!live) return;
        setDay(found);
        setAnswered(true);
      });
    return () => {
      live = false;
    };
    // Read again when the road itself changes: the day speaks of its stages by their places.
  }, [userId, quiet, wordsRoad]);

  const known = day?.final ?? null;
  const plan = useMemo(
    () =>
      final && bare
        ? bare.map((stage) => ({
            ...stage,
            parts: stage.parts.map((part) => ({
              ...part,
              check: partCheck({
                stage: stage.stage,
                part: part.part.n,
                places: part.places,
                day: known,
                later,
              }),
            })),
          }))
        : bare,
    [final, bare, known, later],
  );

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
        checkAfter: (set) => {
          const part = plan?.[set.stage - 1]?.parts[set.part - 1];
          return part?.places.at(-1)?.set === set ? (part.check ?? null) : null;
        },
        locked: isLocked,
        road: wordsRoad,
      }),
    [own, mine, studied, plan, isLocked, wordsRoad],
  );
  const turn = today.steps[today.at];
  const examFirst =
    final && (!answered || (turn?.kind === "check" && turn.check!.check.kind === "exam"));
  return { day: own, today, plan, isLocked, examFirst };
}
