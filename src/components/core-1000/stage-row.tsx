"use client";

import type { ReactNode } from "react";

import { MapIcon } from "@/components/home-maps/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { WithLevels } from "@/components/road-jump/levels";
import { knownInStage, type CoreStage, type WordsRoad } from "@/lib/core-1000/model";
import { boxOfStage, type RoadBox } from "@/lib/core-1000/one-road";

import { useRoadStrings } from "./use-road-strings";
import styles from "./core.module.css";

/**
 * A stage that is not the learner's own, as one row (permission levelTest). "skipped": counted by the level
 * test and never studied, said as that and not as finished.
 */
export type StageRowState = "skipped" | "done" | "mine" | "later";

/** `studied`: the core words really learned, with none counted by a test. */
export function stageRowState(
  stage: CoreStage,
  mineN: number,
  studied: ReadonlySet<string>,
): StageRowState {
  if (stage.n === mineN) return "mine";
  if (stage.n > mineN) return "later";
  return knownInStage(stage, studied) === stage.words.length ? "done" : "skipped";
}

/** What a level box says under its name, in place of counting words nobody studied. */
export function boxNote(
  box: RoadBox,
  stages: readonly CoreStage[],
  mineN: number,
  studied: ReadonlySet<string>,
  road: WordsRoad,
): "here" | "later" | "done" | "skipped" {
  const own = boxOfStage(mineN, road);
  if (box > own) return "later";
  if (box === own && mineN <= road.last) return "here";
  return stages.every((stage) => stageRowState(stage, mineN, studied) === "done")
    ? "done"
    : "skipped";
}

export function StageRow({
  stage,
  state,
  studied,
  locked,
  open,
  onOpen,
  onCheck,
  jump,
  children,
}: {
  stage: CoreStage;
  state: StageRowState;
  studied: ReadonlySet<string>;
  locked: boolean;
  open: boolean;
  onOpen: () => void;
  /** Ten words of a skipped stage: it stays skipped, or comes back onto the road. */
  onCheck?: () => void;
  /** Permission wordsJumps: the learner may jump to this stage. */
  jump?: { label: string; onJump: () => void };
  /** The stage's road, under its row while it is open. */
  children?: ReactNode;
}) {
  const { locale } = useLocale();
  const r = useRoadStrings();
  const ar = locale === "ar";
  const learned = knownInStage(stage, studied);
  return (
    <>
      <div className={styles.row} data-state={state} data-open={open ? "" : undefined}>
        <button type="button" className={styles.rowGo} aria-expanded={open} onClick={onOpen}>
          <b>{r.rowTitle(stage.n, ar ? stage.titleAr : stage.title)}</b>
          <small>
            {state === "skipped"
              ? r.rowSkipped(learned)
              : state === "done"
                ? r.rowDone
                : state === "mine"
                  ? r.rowMine
                  : r.rowLater}
          </small>
        </button>
        {jump ? (
          <button type="button" className={styles.pill} data-jump-here="" onClick={jump.onJump}>
            <WithLevels text={jump.label} />
          </button>
        ) : state === "skipped" && onCheck ? (
          <button type="button" className={styles.pill} onClick={onCheck}>
            {r.rowCheck}
          </button>
        ) : locked ? (
          <span className={styles.rowIcon}>
            <MapIcon name="lock" size={20} />
          </span>
        ) : state === "done" ? (
          <span className={styles.rowIcon} data-ok="">
            <MapIcon name="check" size={20} />
          </span>
        ) : null}
      </div>
      {open && children}
    </>
  );
}
