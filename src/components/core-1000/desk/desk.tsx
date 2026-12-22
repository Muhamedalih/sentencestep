"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { FreeViewSwitch } from "@/components/core-1000/free-start";
import { useRoad } from "@/components/core-1000/use-road";
import { useRoadTests } from "@/components/core-1000/use-road-tests";
import { stopHref } from "@/components/home-maps/path-items";
import { useLocale } from "@/components/providers/locale-provider";
import { loadDeskDayAction } from "@/lib/core-1000/desk-actions";
import { deskPlan, type DeskDay } from "@/lib/core-1000/desk-day";
import { deskStrings } from "@/lib/core-1000/desk-strings";
import { knownInStage, setHref, type CoreSet } from "@/lib/core-1000/model";
import { roadStrings } from "@/lib/core-1000/road-strings";

import { DeskGuide } from "./desk-guide";
import { DeskHead } from "./desk-head";
import { DeskMap, type DeskBubble, type DeskMapHandle, type StageLook } from "./desk-map";
import { buildDeskRoad, deskNode } from "./desk-road";
import type { WordsDeskProps } from "./desk-slot";
import styles from "./desk.module.css";

const HERE = () => true;

/**
 * The words page on a laptop (permission wordsDesk), after reports/site-visual-v4-2026-12-23.html: the same
 * road as the phone's, three places in a row on one grey ground, open on the learner's own place, and
 * beside it a guide that says what today holds and starts it with one button. A place chosen on the road
 * is shown in the guide; the page itself never scrolls.
 */
export function WordsDesk({
  groups,
  isPremiumUser,
  wordStops,
  stopExamples,
  freeView,
  startingLevel,
  series,
}: WordsDeskProps) {
  const { locale } = useLocale();
  const s = deskStrings(locale);
  const r = roadStrings(locale);
  const own = useRoad({ groups, isPremiumUser, wordStops });
  const { progress, mine, mineN, free, plan, studied } = own;
  const { isLoaded, known, local } = progress;
  const tests = useRoadTests({ road: own, startingLevel, freeView, offerHere: HERE });

  // Undefined until the server answers; null for a learner with nothing to review (or a guest).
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
      }),
    [day, mine, studied, plan, isLocked],
  );
  const turn = today.steps[today.at] ?? null;
  const over = today.at >= today.steps.length;
  const rule = turn?.kind === "rule" ? turn.stop! : null;

  const road = useMemo(
    () => (plan ? buildDeskRoad(plan, { set: mine, stop: rule }) : null),
    [plan, mine, rule],
  );
  const [sel, setSel] = useState<string | null>(null);
  const [seen, setSeen] = useState<number | null>(null);
  const map = useRef<DeskMapHandle>(null);
  const picked = road ? deskNode(road, sel) : null;
  const nowKey = road?.now?.key ?? null;
  // The learner's own place is the plan itself, once it is that place's turn.
  const onPick = useCallback(
    (key: string) =>
      setSel((was) => (key === was || (key === nowKey && turn?.kind !== "review") ? null : key)),
    [nowKey, turn?.kind],
  );
  const { check, jump, testAgain } = tests;

  const lookOf = useCallback(
    (n: number): StageLook => {
      const stage = plan?.[n - 1]?.stage;
      if (!stage) return "later";
      if (n === mineN) return "now";
      if (knownInStage(stage, known) === stage.words.length)
        return knownInStage(stage, studied) === stage.words.length ? "done" : "skip";
      return !stage.free && !isPremiumUser ? "premium" : "later";
    },
    [plan, mineN, known, studied, isPremiumUser],
  );

  const bubble = useMemo<DeskBubble | null>(() => {
    if (day === undefined || !mine) return null;
    if (over) return { label: s.bubbleTomorrow };
    if (!turn || turn.kind === "review") return { label: s.bubbleHere };
    if (turn.kind === "rest") return { label: s.bubblePremium, href: "/upgrade" };
    if (turn.kind === "rule")
      return {
        label: s.bubbleStart,
        small: s.twoMinutes,
        href: stopHref(turn.stop!.topicId, turn.stop!.n),
      };
    const fresh = turn.set!.words.filter((word) => !known.has(word.id)).length;
    return {
      label: free && !free.done && free.stage === turn.set!.stage ? s.bubbleFree : s.bubbleStart,
      small: s.words(fresh),
      href: setHref(turn.set!),
    };
  }, [day, mine, over, turn, s, known, free]);

  return (
    <div className={styles.desk}>
      <DeskHead
        active="road"
        series={series}
        groups={groups}
        menu={(close) => (
          <>
            <button
              type="button"
              onClick={() => {
                close();
                testAgain();
              }}
            >
              {r.placeAgain}
            </button>
            {freeView !== null && <FreeViewSwitch on={freeView} to="desk" />}
          </>
        )}
      />
      <div className={styles.page}>
        <div className={styles.cols}>
          {isLoaded && road ? (
            <DeskMap
              ref={map}
              road={road}
              ready={day !== undefined}
              lookOf={lookOf}
              canJump={local.passed > 0 || studied.size > 0 ? !isLockedStage(plan!, mineN) : false}
              bubble={bubble}
              happy={over}
              sel={sel}
              onPick={onPick}
              onHere={() => setSel(null)}
              onCheck={check}
              onJump={jump}
              onSeen={setSeen}
            />
          ) : (
            <div className={styles.map} aria-hidden="true" />
          )}
          {isLoaded && road ? (
            <DeskGuide
              road={own}
              day={day}
              plan={today}
              picked={picked}
              onBack={() => {
                setSel(null);
                map.current?.toMine();
              }}
              seen={seen}
              lookOf={lookOf}
              onStage={(n) => (n === mineN ? map.current?.toMine() : map.current?.toStage(n))}
              onTest={testAgain}
              examples={stopExamples}
              isLocked={isLocked}
            />
          ) : (
            <div className={styles.guide} aria-hidden="true" />
          )}
        </div>
      </div>
      {tests.dialogs}
    </div>
  );
}

/** The learner's stage is Premium and not open to them: it cannot be jumped either. */
function isLockedStage(plan: NonNullable<ReturnType<typeof useRoad>["plan"]>, n: number): boolean {
  return plan[n - 1]?.parts.every((part) => part.places.at(-1)!.locked) ?? true;
}
