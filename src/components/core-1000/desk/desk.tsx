"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import { FreeViewSwitch } from "@/components/core-1000/free-start";
import { RoadSources } from "@/components/core-1000/road-sources";
import { useRoad } from "@/components/core-1000/use-road";
import { useRoadTests } from "@/components/core-1000/use-road-tests";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { stopHref } from "@/components/home-maps/path-items";
import { LevelInfo, LevelTabs } from "@/components/road-jump/levels";
import { useRoadJumps } from "@/components/road-jump/use-road-jumps";
import { useFeatures } from "@/components/providers/feature-provider";
import { checkText } from "@/components/words-final/check-text";
import { isSetFree, knownInStage, setHref } from "@/lib/core-1000/model";
import { boxOfStage } from "@/lib/core-1000/one-road";
import { checkHref } from "@/lib/words-final/places";

import { DeskGuide } from "./desk-guide";
import { DeskHead } from "./desk-head";
import { DeskMap, type DeskBubble, type DeskMapHandle, type StageLook } from "./desk-map";
import { buildDeskRoad, deskNode } from "./desk-road";
import type { WordsDeskProps } from "./desk-slot";
import { useDeskPlan } from "./use-desk-plan";
import { useDeskStrings, useFinalStrings, useRoadStrings } from "../use-road-strings";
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
  const f = useFinalStrings();
  const s = useDeskStrings();
  const r = useRoadStrings();
  const laptop = useFeatures().rollouts.laptopVisual;
  const wordsRoad = useWordsRoad();
  const own = useRoad({ groups, isPremiumUser, wordStops, startingLevel });
  const { progress, mine, mineN, free, plan, studied } = own;
  const { isLoaded, known, local } = progress;
  const { day, today, plan: full, isLocked, examFirst } = useDeskPlan(own);
  const tests = useRoadTests({
    road: own,
    startingLevel,
    freeView,
    offerHere: HERE,
    hold: examFirst,
  });

  const [page, setPage] = useState<HTMLDivElement | null>(null);
  const jumps = useRoadJumps({
    progress,
    mine,
    premium: isPremiumUser,
    canStudy: mine !== null && (isSetFree(wordsRoad, mine) || isPremiumUser),
    root: page,
    finishedNow: tests.finished,
    quiet: tests.finishing,
  });

  const turn = today.steps[today.at] ?? null;
  const rule = turn?.kind === "rule" ? turn.stop! : null;
  const checkNow = turn?.kind === "check" ? turn.check!.key : null;

  const road = useMemo(() => {
    const shown = jumps.open
      ? full?.filter((one) => boxOfStage(one.stage.n, wordsRoad) === jumps.view)
      : full;
    if (!shown) return null;
    // The exam of a level's last stage stands in the level before the learner's own.
    const check = shown.some((one) => one.parts.some((part) => part.check?.key === checkNow))
      ? checkNow
      : null;
    return buildDeskRoad(shown, { set: mine, stop: rule, check });
  }, [full, mine, rule, checkNow, jumps.open, jumps.view, wordsRoad]);
  const elsewhere = jumps.open && jumps.view !== jumps.own;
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
    if (day === undefined) return null;
    if (turn?.kind === "check") {
      const { check, asks } = turn.check!;
      return {
        label: checkText(f, turn.check!, s.partSkipped).title,
        small: check.kind === "stop" ? f.stopHolds(asks) : f.words(asks),
        href: checkHref(check),
      };
    }
    if (!mine) return null;
    if (!turn || turn.kind === "review") return { label: s.bubbleHere };
    if (turn.kind === "rest") return { label: s.bubblePremium, href: "/upgrade" };
    if (turn.kind === "rule")
      return {
        label: s.bubbleStart,
        small: s.twoMinutes,
        href: stopHref(turn.stop!.topicId, turn.stop!.n),
      };
    const fresh = turn.set!.words.filter((word) => !known.has(word.id)).length;
    const warm = day?.final?.warm[turn.set!.stage] ?? 0;
    return {
      label: free && !free.done && free.stage === turn.set!.stage ? s.bubbleFree : s.bubbleStart,
      // Permission wordsFinal: the day's first lesson says its warm-up, the others their number.
      small: !day?.final
        ? s.words(fresh)
        : warm > 0
          ? f.lessonWarm(warm, fresh)
          : f.lessonFresh(turn.set!.index, fresh),
      href: setHref(turn.set!),
    };
  }, [day, mine, turn, s, f, known, free]);

  const levels = isLoaded && jumps.open && (
    <LevelTabs
      view={jumps.view}
      own={jumps.own}
      finished={jumps.finished}
      onPick={(box) => {
        setSel(null);
        setSeen(null);
        jumps.setView(box);
      }}
    />
  );

  return (
    <div className={styles.desk}>
      <DeskHead
        active="road"
        series={series}
        groups={groups}
        kept={day?.final?.kept}
        ten={day?.final?.ten}
        menu={(close) => (
          <>
            {!jumps.open && !wordsRoad.german && (
              <button
                type="button"
                onClick={() => {
                  close();
                  testAgain();
                }}
              >
                {r.placeAgain}
              </button>
            )}
            {freeView !== null && <FreeViewSwitch on={freeView} to="desk" />}
            <RoadSources />
          </>
        )}
      />
      <div ref={setPage} className={styles.page}>
        {/* Permission laptopVisual: one row of levels across the page, as in every section. */}
        {laptop && levels}
        <div className={styles.cols}>
          <div className={styles.mapCol}>
            {isLoaded && jumps.open && (
              <div>
                {!laptop && levels}
                {elsewhere && (
                  <LevelInfo
                    view={jumps.view}
                    own={jumps.own}
                    oneStageLeft={jumps.oneStageLeft}
                    onJump={jumps.jumpLevel}
                  />
                )}
                {!elsewhere && jumps.notice}
              </div>
            )}
            {isLoaded && road ? (
              <DeskMap
                key={jumps.open ? jumps.view : 0}
                ref={map}
                road={road}
                ready={day !== undefined}
                lookOf={lookOf}
                jumpAt={
                  wordsRoad.german
                    ? null
                    : jumps.open
                      ? elsewhere
                        ? null
                        : (jumps.nextStage ?? (jumps.finished ? null : mineN))
                      : (local.passed > 0 || studied.size > 0) && !isLockedStage(plan!, mineN)
                        ? mineN
                        : null
                }
                canCheck={!jumps.open && !wordsRoad.german}
                ended={!elsewhere}
                bubble={bubble}
                happy={turn?.kind === "more"}
                sel={sel}
                onPick={onPick}
                onHere={() => setSel(null)}
                onCheck={check}
                onJump={jumps.open ? jumps.jumpStage : jump}
                onSeen={setSeen}
              />
            ) : (
              <div className={styles.map} aria-hidden="true" />
            )}
          </div>
          {isLoaded && road ? (
            <DeskGuide
              road={own}
              day={day}
              plan={today}
              picked={picked}
              onBack={() => {
                setSel(null);
                if (elsewhere) jumps.setView(jumps.own);
                else map.current?.toMine();
              }}
              stages={wordsRoad.stages.filter(
                (one) => !jumps.open || boxOfStage(one.n, wordsRoad) === jumps.view,
              )}
              seen={seen}
              lookOf={lookOf}
              onStage={(n) => (n === mineN ? map.current?.toMine() : map.current?.toStage(n))}
              onTest={wordsRoad.german ? undefined : jumps.open ? jumps.jumpStage : testAgain}
              examples={stopExamples}
              isLocked={isLocked}
            />
          ) : (
            <div className={styles.guide} aria-hidden="true" />
          )}
        </div>
      </div>
      {tests.dialogs}
      {jumps.dialogs}
    </div>
  );
}

/** The learner's stage is Premium and not open to them: it cannot be jumped either. */
function isLockedStage(plan: NonNullable<ReturnType<typeof useRoad>["plan"]>, n: number): boolean {
  return plan[n - 1]?.parts.every((part) => part.places.at(-1)!.locked) ?? true;
}
