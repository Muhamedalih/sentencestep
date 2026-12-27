"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { CorePlacement } from "@/components/core-1000/core-placement";
import { useGermanRoad } from "@/components/core-1000/german-road-context";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { setHref, type CoreSet } from "@/lib/core-1000/model";
import { boxOfStage, type RoadBox } from "@/lib/core-1000/one-road";
import {
  isLastOfLevel,
  jumpTarget,
  levelAfter,
  passProven,
  type JumpTarget,
} from "@/lib/road-jump/place";
import { jumpStrings } from "@/lib/road-jump/strings";
import type { useCoreProgress } from "@/components/core-1000/use-core-progress";

import { SparkAlone } from "./climb";
import { JumpDialog } from "./jump-dialog";
import { leap } from "./leap";
import { JumpNotice, LettersNotice } from "./levels";
import { LevelDone, NewRoadSheet } from "./road-messages";
import jump from "./jump.module.css";
import styles from "./levels.module.css";

type Progress = ReturnType<typeof useCoreProgress>;

export interface RoadJumps {
  /** Permission wordsJumps: levels on top, jumps in place of tests. */
  open: boolean;
  /** The learner's own level, and the one looked at (their own until they pick another). */
  own: RoadBox;
  view: RoadBox;
  setView: (box: RoadBox) => void;
  /** Every stage is behind the learner. */
  finished: boolean;
  /** The next stage in the same level, where the jump button stands; null at a level's last stage. */
  nextStage: number | null;
  oneStageLeft: boolean;
  /** The jump over the learner's own stage. */
  jumpStage: () => void;
  /** The jump over what is left of their level; absent where it is not offered. */
  jumpLevel?: () => void;
  /** On the last stage of all: over it, to what comes after the stages. */
  jumpEnd?: () => void;
  notice: ReactNode;
  dialogs: ReactNode;
}

/**
 * The jumps of the words road (permission wordsJumps), the same for every page that draws it: which level
 * is looked at, the jump itself, the one notice about it, the message about the new road, and a level's end.
 */
export function useRoadJumps({
  progress,
  mine,
  premium,
  canStudy,
  root,
  finishedNow,
  quiet = false,
}: {
  progress: Progress;
  /** The learner's place, null when every word is known. */
  mine: CoreSet | null;
  premium: boolean;
  /** Their own lesson is open to them (it is not, in a Premium stage they have not paid for). */
  canStudy: boolean;
  /**
   * The road on the page. Nothing opens by itself while it is not on screen (another tab, the other
   * device's page), and after a jump she jumps over it to the new place.
   */
  root: HTMLElement | null;
  /** A stage whose finish was just closed: a level may have ended with it. */
  finishedNow: number | null;
  /** Something else is open over the road: nothing opens by itself. */
  quiet?: boolean;
}): RoadJumps {
  const { locale } = useLocale();
  const ar = locale === "ar";
  const j = jumpStrings(locale);
  const router = useRouter();
  const wordsRoad = useWordsRoad();
  const wordsJumps = useFeatures().rollouts.wordsJumps;
  const german = useGermanRoad();
  // The German road has the levels on top and no jump: the questions of a jump are English.
  const open = wordsJumps || german !== null;
  const { isLoaded, completed, local, setLocal, road, seenOnRoad } = progress;

  const stage = mine?.stage ?? wordsRoad.last + 1;
  const finished = stage > wordsRoad.last;
  const own = boxOfStage(stage, wordsRoad);
  const [picked, setPicked] = useState<RoadBox | null>(null);
  const view = picked ?? own;

  const [asked, setAsked] = useState<JumpTarget | null>(null);
  // The other languages keep the short jump: ten words of the stage, nine of them right.
  const [short, setShort] = useState<number | null>(null);
  const [levelDone, setLevelDone] = useState<RoadBox | null>(null);
  const [toast, setToast] = useState(false);
  const [leaping, setLeaping] = useState(false);

  // Shown on this visit only: it was marked as seen the moment it came.
  const [notice, setNotice] = useState(false);
  const [message, setMessage] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!open || !root) return;
    const read = () => setShown(root.clientWidth > 0);
    const watch = new ResizeObserver(read);
    watch.observe(root);
    read();
    return () => watch.disconnect();
  }, [open, root]);
  const looked = useRef(false);
  useEffect(() => {
    if (!open || !isLoaded || !road || looked.current || quiet || !shown) return;
    // A stage was just finished: that is enough for one visit.
    if (finishedNow !== null) return;
    looked.current = true;
    if (road.message) setMessage(true);
    else if (!road.noticed && !finished) {
      setNotice(true);
      seenOnRoad("notice");
    }
  }, [open, isLoaded, road, quiet, shown, finished, finishedNow, seenOnRoad]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(false), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // A level finished by its lessons: the next one is theirs from now on.
  const ended = useRef<number | null>(null);
  useEffect(() => {
    if (!open || finishedNow === null || ended.current === finishedNow) return;
    ended.current = finishedNow;
    setPicked(null);
    const level = boxOfStage(finishedNow, wordsRoad);
    if (isLastOfLevel(finishedNow, wordsRoad) && finishedNow < wordsRoad.last && own > level)
      setLevelDone(level);
  }, [open, finishedNow, own, wordsRoad]);

  const proven = road?.proven;
  // A stage they proved before is not asked again once they stand on it.
  useEffect(() => {
    if (!open || !isLoaded || finished || !proven?.includes(stage)) return;
    const passed = passProven(stage - 1, proven);
    setLocal({ passed, celebrated: withStages(local.celebrated, passed) });
  }, [open, isLoaded, finished, proven, stage, setLocal, local.celebrated]);

  const ask = useCallback(
    (whole: boolean) => {
      if (finished || german) return;
      setNotice(false);
      setMessage(false);
      if (ar) setAsked(jumpTarget(stage, whole, wordsRoad));
      else setShort(stage);
    },
    [ar, finished, german, stage, wordsRoad],
  );
  const pass = (to: number) => {
    const passed = passProven(to, proven ?? []);
    setPicked(null);
    setLocal({ passed, failed: null, celebrated: withStages(local.celebrated, passed) });
  };
  const lessonFirst =
    canStudy && local.failed?.stage === stage && completed.size <= (local.failed?.words ?? -1);

  const her = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!leaping) return;
    let stop = () => undefined as void;
    // Two frames: the page is gone, and the road stands at the new place.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        if (root && root.clientWidth > 0 && her.current) stop = leap(root, her.current);
      });
    });
    const done = window.setTimeout(() => setLeaping(false), 4000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(done);
      stop();
    };
  }, [leaping, root]);

  const oneStageLeft = !finished && isLastOfLevel(stage, wordsRoad);
  const words = completed.size;
  const closeMessage = useCallback(() => {
    setMessage(false);
    seenOnRoad("message");
  }, [seenOnRoad]);

  const dialogs =
    !open || !isLoaded ? null : (
      <>
        {asked && (
          <JumpDialog
            target={asked}
            premium={premium}
            lessonFirst={lessonFirst}
            canStudy={canStudy}
            onPassed={() => pass(asked.to)}
            onFailed={() => {
              if (canStudy) setLocal({ failed: { stage, words } });
            }}
            onLesson={() => {
              setAsked(null);
              if (mine) router.push(setHref(mine));
            }}
            onClose={(passed) => {
              setAsked(null);
              if (passed) setLeaping(true);
            }}
          />
        )}
        {short !== null && (
          <CorePlacement
            stageCheck={short}
            jump
            onDone={() => undefined}
            onClose={() => setShort(null)}
            onChecked={(passed) => {
              if (passed) pass(short);
              setShort(null);
            }}
          />
        )}
        {message && !asked && short === null && (
          <NewRoadSheet
            level={own}
            words={words}
            onStart={closeMessage}
            onJump={
              finished
                ? undefined
                : () => {
                    closeMessage();
                    ask(ar && levelAfter(own, wordsRoad) !== null);
                  }
            }
          />
        )}
        {levelDone && <LevelDone level={levelDone} onClose={() => setLevelDone(null)} />}
        {toast && (
          <div className={styles.toast} role="status" dir={ar ? "rtl" : "ltr"}>
            {j.noticeLater}
          </div>
        )}
        {leaping && (
          <div ref={her} className={jump.hopper} aria-hidden="true">
            <SparkAlone face="happy" width={46} />
          </div>
        )}
      </>
    );

  return {
    open,
    own,
    view,
    setView: (box) => setPicked(box === own ? null : box),
    finished,
    nextStage: finished || oneStageLeft ? null : stage + 1,
    oneStageLeft,
    jumpStage: () => ask(false),
    jumpLevel: !german && (ar || oneStageLeft) ? () => ask(ar) : undefined,
    jumpEnd: !german && stage === wordsRoad.last ? () => ask(false) : undefined,
    notice: german ? (
      german.letters && view === own && own === 1 ? (
        <LettersNotice />
      ) : null
    ) : open && notice && view === own && !finished ? (
      <JumpNotice
        onGo={() => ask(false)}
        onClose={() => {
          setNotice(false);
          setToast(true);
        }}
      />
    ) : null,
    dialogs,
  };
}

/** Stages counted now show no finish of their own later. */
function withStages(celebrated: readonly number[], passed: number): number[] {
  return [...new Set([...celebrated, ...Array.from({ length: passed }, (_, i) => i + 1)])];
}
