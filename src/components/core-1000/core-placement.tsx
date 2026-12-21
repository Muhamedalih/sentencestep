"use client";

import { logWordAttemptsAction } from "@/lib/core-1000/attempts";
import { useFeatures } from "@/components/providers/feature-provider";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useLocale } from "@/components/providers/locale-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { resolveSectionSentenceCompleteSound } from "@/lib/admin/typing-sound-settings";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { freeStrings } from "@/lib/core-1000/free-strings";
import { CORE_FREE_STAGES, CORE_STAGE_COUNT, coverageAfterStage } from "@/lib/core-1000/model";
import {
  PLACEMENT_TOTAL,
  STAGE_CHECK_PASS,
  STAGE_JUMP_PASS,
  nextQuestion,
  stageCheckQuestions,
  placementOutcome,
  type PlacementAnswer,
} from "@/lib/core-1000/placement";
import { coreStrings, pctText } from "@/lib/core-1000/strings";

import { readAsked, rememberAsked } from "@/lib/core-1000/asked";

import { FreeStartBox, type FreeStart } from "./free-start";
import { useCoreMeanings } from "./use-core-meanings";
import styles from "./core.module.css";

/** How long an answer stays on screen, coloured, before the next word (a miss stays longer, to be read). */
const SHOW_RIGHT_MS = 650;
const SHOW_MISS_MS = 1500;
/** A short double buzz for a wrong pick, as in Passages: felt as "no" without being harsh. */
const WRONG_BUZZ = [30, 40, 30];

/** The level a stage is about (the level boxes of the words map). */
function cefrOfStage(stage: number): string {
  return stage <= 2 ? "A1" : stage <= 4 ? "A2" : stage <= 8 ? "B1" : "B2";
}

/**
 * Screens A and B of reports/words-link-mockup-2026-12-20 (permission core1000): the adaptive level
 * check. 24 words, four of them made up (see lib/core-1000/placement.ts): it starts at stage 1 and
 * moves a stage up after a right answer and down after a miss; the strip under the word shows the stage
 * asked. Every answer is shown at once (the tapped meaning green or red, the right one green) with the
 * site's right sound, or its error sound and a short buzz. Then the level: the stage to start, about
 * which CEFR level that is, the stages counted, each stage's score, where it is kept (the account when
 * signed in) and the words missed with their right meanings. `onDone` gets the number of stages counted.
 */
export function CorePlacement({
  onDone,
  onClose,
  stageCheck,
  jump = false,
  onChecked,
  free,
  onFreeStart,
}: {
  onDone: (passed: number) => void;
  onClose: () => void;
  /** A counted stage's quick check (10 of its words) instead of the level check. */
  stageCheck?: number;
  /** The check is a jump: the learner's current stage, counted for them if they pass. */
  jump?: boolean;
  /** The quick check's answer: whether the stage stays counted. */
  onChecked?: (kept: boolean) => void;
  /** The learner's free first station (permission wordsFreeStart); undefined: it does not concern them. */
  free?: FreeStart;
  /** Keeps the result and opens the free station. */
  onFreeStart?: (passed: number) => void;
}) {
  const { locale } = useLocale();
  const s = coreStrings(locale);
  const f = freeStrings(locale);
  const ar = locale === "ar";
  const signedIn = Boolean(useAuthUserId());
  const [answers, setAnswers] = useState<PlacementAnswer[]>([]);
  /** The answer on screen, coloured, before it is counted and the next word comes. */
  const [showing, setShowing] = useState<PlacementAnswer | null>(null);
  const [done, setDone] = useState(false);
  const [starting, setStarting] = useState(false);
  // Phase 1 of the words plan: the check's answers about real words, sent once when it ends.
  const { rollouts } = useFeatures();
  const logged = useRef(false);
  useEffect(() => {
    if (!done || logged.current || !rollouts.wordsOneRoad) return;
    logged.current = true;
    const source = !stageCheck ? "placement" : jump ? "jump" : "stage-check";
    void logWordAttemptsAction(
      answers
        .filter((one) => !one.question.pseudo)
        .map((one) => ({
          wordId: one.question.word.id,
          kind: stageCheck ? ("check" as const) : ("placement" as const),
          ok: one.ok,
          ms: null,
          source,
        })),
    );
  }, [done, answers, stageCheck, jump, rollouts.wordsOneRoad]);
  const timer = useRef<number | null>(null);
  // The words section's own sounds, as in its rounds: its "right" sound and the error tick, through
  // Admin -> Typing sound's switch and volume and the learner's own mute.
  const soundSettings = useTypingSoundSettings();
  const { play, playSentenceComplete } = useTypingSound({
    pack: soundSettings.soundPack,
    enabled: soundSettings.enabled,
    volume: soundSettings.volume,
    sentenceCompleteSound: soundSettings.sentenceCompleteSound,
  });

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const { ready, meanings } = useCoreMeanings();
  // As they stood when the check opened: a check taken again asks other words.
  const [avoid] = useState(readAsked);
  const checkList = useMemo(
    () => (stageCheck ? stageCheckQuestions(stageCheck, { avoid, meanings }) : null),
    [stageCheck, avoid, meanings],
  );
  const total = checkList?.length ?? PLACEMENT_TOTAL;
  const next = (list: PlacementAnswer[]) =>
    checkList ? (checkList[list.length] ?? null) : nextQuestion(list, { avoid, meanings });
  const question = done || !ready ? null : next(answers);

  function answer(picked: string | null) {
    if (showing || !question) return;
    const ok = picked === question.meaning;
    rememberAsked(question.word.id);
    const one: PlacementAnswer = { question, ok, picked };
    setShowing(one);
    if (ok) {
      playSentenceComplete(resolveSectionSentenceCompleteSound(soundSettings, "wordLists"));
    } else if (picked !== null) {
      // A wrong meaning; «I don't know it» is an honest answer, not a mistake, and stays quiet.
      play("error");
      try {
        navigator.vibrate?.(WRONG_BUZZ);
      } catch {
        // Not every browser lets a page vibrate (iOS Safari never does).
      }
    }
    timer.current = window.setTimeout(
      () => {
        timer.current = null;
        const list = [...answers, one];
        setAnswers(list);
        setShowing(null);
        if (!next(list)) setDone(true);
      },
      ok ? SHOW_RIGHT_MS : SHOW_MISS_MS,
    );
  }

  if (question) {
    const rightChoice = question.meaning;
    return (
      <div className={`${styles.root} ${styles.layer}`} role="dialog" aria-modal="true">
        <LockBodyScroll />
        <div className={styles.plc} dir={ar ? "rtl" : "ltr"}>
          <div className={styles.top}>
            <span>{s.placeTitle}</span>
            <span dir="ltr">
              {answers.length + 1} / {total}
            </span>
          </div>
          <div className={styles.pbar}>
            <i style={{ width: `${(answers.length / total) * 100}%` }} />
          </div>
          <div className={styles.q}>{question.word.word}</div>
          <div className={styles.qs}>{s.placeQuestion}</div>
          {question.choices.map((choice) => {
            const state = !showing
              ? undefined
              : choice === rightChoice
                ? "ok"
                : choice === showing.picked
                  ? "bad"
                  : "off";
            return (
              <button
                key={`${answers.length}:${choice}`}
                type="button"
                className={styles.opt}
                data-s={state}
                disabled={Boolean(showing)}
                onClick={() => answer(choice)}
              >
                {choice}
              </button>
            );
          })}
          <button
            key={`${answers.length}:none`}
            type="button"
            className={styles.opt}
            data-s={
              !showing
                ? undefined
                : showing.picked === null
                  ? question.pseudo
                    ? "ok"
                    : "bad"
                  : question.pseudo
                    ? "ok"
                    : "off"
            }
            disabled={Boolean(showing)}
            onClick={() => answer(null)}
          >
            {s.dontKnow}
          </button>
          <div className={styles.stg} dir="ltr" aria-hidden="true">
            {Array.from({ length: CORE_STAGE_COUNT }, (_unused, index) => (
              <div
                key={index}
                className={styles.stgCell}
                data-s={!question.pseudo && question.stage === index + 1 ? "ok" : "none"}
              >
                <b>{index + 1}</b>
              </div>
            ))}
          </div>
          <div className={styles.side} aria-live="polite">
            {showing
              ? question.pseudo
                ? showing.ok
                  ? s.placeRight
                  : s.placeSideFake
                : showing.ok
                  ? s.placeRight
                  : s.placeMiss(question.word.word, question.meaning ?? "")
              : s.placeSide}
          </div>
          <div className={styles.sp} />
          <button type="button" className={styles.btn} data-tone="q" onClick={onClose}>
            {s.later}
          </button>
        </div>
      </div>
    );
  }

  if (!ready) {
    // Spanish and Turkish: the meanings are on their way.
    return (
      <div
        className={`${styles.root} ${styles.layer}`}
        role="dialog"
        aria-modal="true"
        aria-busy="true"
      >
        <LockBodyScroll />
        <div className={styles.plc}>
          <div className={styles.top}>
            <span>{s.placeTitle}</span>
          </div>
          <div className={styles.sp} />
          <button type="button" className={styles.btn} data-tone="q" onClick={onClose}>
            {s.later}
          </button>
        </div>
      </div>
    );
  }

  if (checkList && stageCheck) {
    const right = answers.filter((one) => one.ok).length;
    const pass = jump ? STAGE_JUMP_PASS : STAGE_CHECK_PASS;
    const kept = right >= pass;
    return (
      <div className={`${styles.root} ${styles.layer}`} role="dialog" aria-modal="true">
        <LockBodyScroll />
        <div className={styles.plc} dir={ar ? "rtl" : "ltr"}>
          <div className={styles.lvlK}>
            {jump ? s.jumpTitle(stageCheck) : s.checkTitle(stageCheck)}
          </div>
          <h2>
            {jump
              ? kept
                ? s.jumpKept(stageCheck)
                : s.jumpStay(stageCheck)
              : kept
                ? s.checkKept
                : s.checkBack(stageCheck)}
          </h2>
          <p className={styles.note}>
            {jump
              ? s.jumpScore(right, answers.length, pass)
              : s.checkScore(right, answers.length, pass)}
          </p>
          <div className={styles.sp} />
          <button
            type="button"
            className={styles.btn}
            data-tone="p"
            onClick={() => onChecked?.(kept)}
          >
            {s.checkGo}
          </button>
        </div>
      </div>
    );
  }

  const outcome = placementOutcome(answers);
  const passed = outcome.passed;
  const allDone = passed >= CORE_STAGE_COUNT;
  const startAt = Math.min(CORE_STAGE_COUNT, passed + 1);
  const missed = answers.filter((one) => !one.ok && !one.question.pseudo);
  // Placed in a Premium stage without having paid: its first station is free, once per account.
  const paid = Boolean(free) && !allDone && startAt > CORE_FREE_STAGES;
  const freeUsed = Boolean(free?.stage) && (free!.stage !== startAt || free!.done);

  // Under the button when a free station is offered, so the button stays in sight.
  const missedList = missed.length > 0 && (
    <div className={styles.miss}>
      <div className={styles.missH}>{s.placeMissedTitle(missed.length)}</div>
      {missed.map(({ question: one }) => (
        <div key={one.word.id} className={styles.missRow}>
          <span dir="ltr">{one.word.word}</span>
          <span>{one.meaning}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`${styles.root} ${styles.layer}`} role="dialog" aria-modal="true">
      <LockBodyScroll />
      <div className={styles.plc} dir={ar ? "rtl" : "ltr"}>
        <div className={styles.lvlK}>{s.placeLevel}</div>
        <h2>{allDone ? s.placeAllDone : s.placeLevelOf(startAt, cefrOfStage(startAt))}</h2>
        <p className={styles.note}>{s.placeKnown(passed, pctText(coverageAfterStage(passed)))}</p>

        <div className={styles.stg} dir="ltr" aria-label={s.placeStagesLabel}>
          {outcome.byStage.map((stage, index) => (
            <div
              key={index}
              className={styles.stgCell}
              data-s={index + 1 <= passed ? "ok" : stage.asked === 0 ? "none" : "miss"}
            >
              <b>{index + 1}</b>
              <span>{stage.asked === 0 ? "–" : `${stage.right}/${stage.asked}`}</span>
            </div>
          ))}
        </div>
        {outcome.guesses > 0 && <p className={styles.stgNote}>{s.placeGuesses(outcome.guesses)}</p>}

        {paid && !freeUsed && <FreeStartBox stage={startAt} />}
        {paid && freeUsed && <p className={styles.note}>{f.used(startAt, free!.stage!)}</p>}

        <p className={styles.link}>✓ {signedIn ? s.placeSavedAccount : s.placeSavedHere}</p>

        {!(paid && !freeUsed) && missedList}

        <div className={styles.sp} />
        {paid && !freeUsed ? (
          signedIn ? (
            <button
              type="button"
              className={styles.btn}
              data-tone="p"
              disabled={starting}
              onClick={() => {
                setStarting(true);
                onFreeStart?.(passed);
              }}
            >
              {f.start}
            </button>
          ) : (
            // The result stays in this browser, so it is still theirs after signing in.
            <Link
              href={`/login?next=${encodeURIComponent("/learn?map=words")}`}
              className={styles.btn}
              data-tone="p"
              onClick={() => onDone(passed)}
            >
              {f.signIn}
            </Link>
          )
        ) : (
          <button type="button" className={styles.btn} data-tone="p" onClick={() => onDone(passed)}>
            {allDone ? s.placeGoAll : paid ? f.road : s.placeGo(startAt)}
          </button>
        )}
        {paid && !freeUsed && missedList}
      </div>
    </div>
  );
}
