"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import { LevelTestHost, useLevelTestOpen } from "@/components/level-test/level-test-host";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { jumpOffer as oneRoadEasy, markJumpOffered } from "@/lib/core-1000/easy-rounds";
import { coverageOf, currentStage, knownInStage } from "@/lib/core-1000/model";

import { CoreFinish } from "./core-finish";
import { CorePlacement } from "./core-placement";
import styles from "./core.module.css";
import type { Road } from "./use-road";
import { useCoreStrings, useRoadStrings } from "./use-road-strings";
import { useWordsRoad } from "./use-words-road";

/**
 * What opens over the words road by itself or from its buttons: the level test, a stage's quick check, the
 * jump test, its offer after two easy rounds, and a finished stage's page. The phone's road and the
 * laptop's have the same ones.
 */
export function useRoadTests({
  road,
  startingLevel,
  freeView,
  offerHere,
  hold = false,
}: {
  road: Road;
  /** profiles.starting_level: where the level test begins (permission levelTest). */
  startingLevel: number | null;
  /** Admins only (permission wordsFreeStart): whether they look at the road as someone who has not paid. */
  freeView: boolean | null;
  /** The road is on screen, so the level test may be offered on it. Asked once the progress is known. */
  offerHere: () => boolean;
  /** Nothing opens by itself yet: the finished stage's exam comes first (permission wordsFinal). */
  hold?: boolean;
}): {
  testAgain: () => void;
  /** A counted stage's quick check. */
  check: (stage: number) => void;
  /** The jump test of the learner's own stage. */
  jump: (stage: number) => void;
  dialogs: ReactNode;
  /** The stage whose finish page was just closed. */
  finished: number | null;
  /** A finish page is open. */
  finishing: boolean;
} {
  const { locale } = useLocale();
  const s = useCoreStrings();
  const r = useRoadStrings();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const userId = useAuthUserId();
  // With permission wordsJumps nothing places the learner but their level and their jumps.
  const jumps = useFeatures().rollouts.wordsJumps;
  const testOpen = useLevelTestOpen() && !jumps;
  const { progress, free, startFree } = road;
  const { isLoaded, known, local, setLocal } = progress;

  const [asking, setAsking] = useState(false);
  const wordsRoad = useWordsRoad();
  const [placing, setPlacing] = useState(false);
  const [testing, setTesting] = useState(false);
  // A counted stage's quick check (option C): it stays counted, or comes back onto the road.
  const [checking, setChecking] = useState<number | null>(null);
  // The learner's own stage can be jumped (Step 2, «stay in level»): 9 of 10 counts it for them.
  const [jumping, setJumping] = useState<number | null>(null);
  // Two easy rounds in a row in a stage: its jump test is offered once, as a sheet.
  const [easyOffer, setEasyOffer] = useState<number | null>(null);
  const [finish, setFinish] = useState<{ stage: number; before: number; after: number } | null>(
    null,
  );
  const [finished, setFinished] = useState<number | null>(null);

  // Once the progress is known: a stage finished and not celebrated yet opens its finish; a learner
  // with no level check result (on the account, or in this browser for a guest) is offered the check,
  // once, whatever they did before (they can skip it, which keeps stage 0 as their result).
  const checked = useRef(false);
  useEffect(() => {
    // The German road has no test, and a stage's finish page is written for the English texts.
    if (!isLoaded || hold || checked.current || wordsRoad.german) return;
    checked.current = true;
    const fresh = wordsRoad.stages.filter(
      (one) =>
        knownInStage(one, known) === one.words.length &&
        one.n > local.passed &&
        !local.celebrated.includes(one.n) &&
        one.words.some((word) => progress.completed.has(word.id)),
    );
    const last = fresh.at(-1);
    if (last) {
      const without = new Set(known);
      for (const word of last.words) without.delete(word.id);
      setFinish({ stage: last.n, before: coverageOf(without), after: coverageOf(known) });
      setLocal({ celebrated: [...local.celebrated, ...fresh.map((one) => one.n)] });
      return;
    }
    if (jumps) return;
    if (testOpen) {
      if (offerHere() && !local.offeredTest && currentStage(known, wordsRoad)) {
        setTesting(true);
        return;
      }
      if (oneRoadEasy(userId)) setEasyOffer(oneRoadEasy(userId));
    } else if (!local.offeredRoad) setAsking(true);
    else if (oneRoadEasy(userId)) setEasyOffer(oneRoadEasy(userId));
  }, [
    isLoaded,
    hold,
    known,
    progress.completed,
    local,
    setLocal,
    userId,
    jumps,
    testOpen,
    offerHere,
    wordsRoad,
  ]);

  const keepResult = (passed: number) => {
    const celebrated = wordsRoad.stages.filter((one) => one.n <= passed).map((one) => one.n);
    setLocal({
      passed,
      offered: true,
      offeredRoad: true,
      celebrated: [...new Set([...local.celebrated, ...celebrated])],
    });
  };

  const dialogs = !isLoaded ? null : (
    <>
      {testing && (
        <LevelTestHost
          startingLevel={startingLevel}
          progress={progress}
          // The road moves to the learner's new place by itself (use-road-view.ts).
          onClose={() => setTesting(false)}
        />
      )}

      {asking && !placing && (
        <div className={styles.root}>
          <div className={styles.veil} onClick={() => setAsking(false)} aria-hidden="true" />
          <div className={styles.sheet} role="dialog" aria-modal="true" dir={dir}>
            <div className={styles.grab} />
            <div className={styles.ask}>
              <h3>{s.placeAsk}</h3>
              <p>{s.placeAskNote}</p>
            </div>
            <button
              type="button"
              className={styles.btn}
              data-tone="p"
              onClick={() => {
                setLocal({ offered: true, offeredRoad: true });
                setAsking(false);
                setPlacing(true);
              }}
            >
              {s.placeYes}
            </button>
            <button
              type="button"
              className={styles.btn}
              data-tone="q"
              onClick={() => {
                // Skipping keeps what the learner has (stage 0 for a new one) as their result, on the account too.
                setLocal({ offered: true, offeredRoad: true, passed: local.passed });
                setAsking(false);
              }}
            >
              {local.passed > 0 ? s.later : s.placeNo}
            </button>
          </div>
        </div>
      )}

      {placing && (
        <CorePlacement
          // An admin's view follows the latest check, so the check always offers the station there.
          free={free && freeView ? { stage: null, done: false } : free}
          onFreeStart={(passed) => {
            keepResult(passed);
            // The check stays on screen until the station opens; without one, the road comes back.
            void startFree(passed).finally(() => setPlacing(false));
          }}
          onClose={() => setPlacing(false)}
          onDone={(passed) => {
            keepResult(passed);
            setPlacing(false);
          }}
        />
      )}

      {checking !== null && (
        <CorePlacement
          stageCheck={checking}
          onDone={() => undefined}
          onClose={() => setChecking(null)}
          onChecked={(kept) => {
            // A stage not known after all: it and the stages after it come back onto the road.
            if (!kept) setLocal({ passed: checking - 1 });
            setChecking(null);
          }}
        />
      )}

      {easyOffer !== null && easyOffer > local.passed && (
        <div className={styles.root}>
          <div className={styles.veil} aria-hidden="true" />
          <div className={styles.sheet} role="dialog" aria-modal="true" dir={dir}>
            <div className={styles.grab} />
            <div className={styles.ask}>
              <h3>{r.easyTitle}</h3>
              <p>{r.easyNote(easyOffer)}</p>
            </div>
            <button
              type="button"
              className={styles.btn}
              data-tone="p"
              onClick={() => {
                markJumpOffered(userId, easyOffer);
                setJumping(easyOffer);
                setEasyOffer(null);
              }}
            >
              {r.easyGo}
            </button>
            <button
              type="button"
              className={styles.btn}
              data-tone="q"
              onClick={() => {
                markJumpOffered(userId, easyOffer);
                setEasyOffer(null);
              }}
            >
              {r.easyStay}
            </button>
          </div>
        </div>
      )}

      {jumping !== null && (
        <CorePlacement
          stageCheck={jumping}
          jump
          onDone={() => undefined}
          onClose={() => setJumping(null)}
          onChecked={(passed) => {
            if (passed) {
              setLocal({
                passed: jumping,
                celebrated: [...new Set([...local.celebrated, jumping])],
              });
            }
            setJumping(null);
          }}
        />
      )}

      {finish && (
        <CoreFinish
          stage={finish.stage}
          before={finish.before}
          after={finish.after}
          onClose={() => {
            setFinished(finish.stage);
            setFinish(null);
          }}
        />
      )}
    </>
  );

  return {
    testAgain: () => (testOpen ? setTesting(true) : setPlacing(true)),
    check: setChecking,
    jump: setJumping,
    dialogs,
    finished,
    finishing: finish !== null,
  };
}
