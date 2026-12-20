"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useLocale } from "@/components/providers/locale-provider";
import { useTypingSoundSettings } from "@/components/providers/typing-sound-settings-provider";
import { useTypingSound } from "@/hooks/use-typing-sound";
import { resolveSectionSentenceCompleteSound } from "@/lib/admin/typing-sound-settings";
import { CORE, CORE_STAGE_COUNT, coverageAfterStage } from "@/lib/core-1000/model";
import {
  PLACEMENT_PASS,
  placementCanStop,
  placementQuestions,
  placementResult,
} from "@/lib/core-1000/placement";
import { coreStrings, pctText } from "@/lib/core-1000/strings";

import styles from "./core.module.css";

/** How long an answer stays on screen, coloured, before the next word (a miss stays longer, to be read). */
const SHOW_RIGHT_MS = 650;
const SHOW_MISS_MS = 1500;
/** A short double buzz for a wrong pick, as in Passages: felt as "no" without being harsh. */
const WRONG_BUZZ = [30, 40, 30];

interface Answer {
  ok: boolean;
  /** The meaning tapped, or null for «I don't know it». */
  picked: string | null;
}

/**
 * Screen E of «الأساس» (permission core1000): the placement check. 40 words, four of each stage in stage
 * order, each with three meanings and «I don't know it». Every answer is shown at once (the tapped
 * meaning green or red, the right one green). It stops at the first stage missed (no later one could
 * count), then gives the level (the stages counted and about how many of the 1,000 words that is), each
 * stage's score, and the words missed with their right meanings. `onDone` gets the number of stages counted.
 */
export function CorePlacement({
  onDone,
  onClose,
}: {
  onDone: (passed: number) => void;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const s = coreStrings(locale);
  const ar = locale === "ar";
  const questions = useMemo(() => placementQuestions(), []);
  const [answers, setAnswers] = useState<Answer[]>([]);
  /** The answer on screen, coloured, before it is counted and the next word comes. */
  const [showing, setShowing] = useState<Answer | null>(null);
  const [result, setResult] = useState<number | null>(null);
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

  function answer(picked: string | null) {
    if (showing || result !== null) return;
    const question = questions[answers.length];
    if (!question) return;
    const one: Answer = { ok: picked === question.word.ar, picked };
    setShowing(one);
    if (one.ok) {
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
        const next = [...answers, one];
        setAnswers(next);
        setShowing(null);
        const right = next.map((item) => item.ok);
        if (next.length === questions.length || placementCanStop(questions, right)) {
          setResult(placementResult(questions, right));
        }
      },
      one.ok ? SHOW_RIGHT_MS : SHOW_MISS_MS,
    );
  }

  const question = questions[answers.length];

  if (result === null && question) {
    return (
      <div className={`${styles.root} ${styles.layer}`} role="dialog" aria-modal="true">
        <LockBodyScroll />
        <div className={styles.plc} dir={ar ? "rtl" : "ltr"}>
          <div className={styles.top}>
            <span>{s.placeTitle}</span>
            <span dir="ltr">
              {answers.length + 1} / {questions.length}
            </span>
          </div>
          <div className={styles.pbar}>
            <i style={{ width: `${(answers.length / questions.length) * 100}%` }} />
          </div>
          <div className={styles.q}>{question.word.word}</div>
          <div className={styles.qs}>{s.placeQuestion}</div>
          {question.choices.map((choice) => {
            const state = !showing
              ? undefined
              : choice === question.word.ar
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
            data-s={!showing ? undefined : showing.picked === null ? "bad" : "off"}
            disabled={Boolean(showing)}
            onClick={() => answer(null)}
          >
            {s.dontKnow}
          </button>
          <div className={styles.side} aria-live="polite">
            {showing
              ? showing.ok
                ? s.placeRight
                : s.placeMiss(question.word.word, question.word.ar)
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

  const passed = result ?? 0;
  const allDone = passed >= CORE_STAGE_COUNT;
  const startAt = Math.min(CORE_STAGE_COUNT, passed + 1);
  const rightCount = answers.filter((one) => one.ok).length;
  const missed = questions
    .map((one, index) => ({ one, answer: answers[index] }))
    .filter((item) => item.answer && !item.answer.ok);
  const perStage = CORE.map((stage) => {
    const asked = questions
      .map((one, index) => ({ one, answer: answers[index] }))
      .filter((item) => item.one.stage === stage.n && item.answer);
    return {
      n: stage.n,
      asked: asked.length,
      right: asked.filter((item) => item.answer!.ok).length,
    };
  });

  return (
    <div className={`${styles.root} ${styles.layer}`} role="dialog" aria-modal="true">
      <LockBodyScroll />
      <div className={styles.plc} dir={ar ? "rtl" : "ltr"}>
        <div className={styles.lvlK}>{s.placeLevel}</div>
        <h2>{allDone ? s.placeAllDone : s.placeResult(startAt)}</h2>
        <p className={styles.note}>
          {s.placeKnown(passed * 100, pctText(coverageAfterStage(passed)))}
        </p>

        <div className={styles.stg} dir="ltr" aria-label={s.placeStagesLabel}>
          {perStage.map((stage) => (
            <div
              key={stage.n}
              className={styles.stgCell}
              data-s={stage.n <= passed ? "ok" : stage.asked === 0 ? "none" : "miss"}
            >
              <b>{stage.n}</b>
              <span>{stage.asked === 0 ? "–" : `${stage.right}/${stage.asked}`}</span>
            </div>
          ))}
        </div>
        <p className={styles.stgNote}>
          {s.placeScore(
            rightCount,
            answers.length,
            PLACEMENT_PASS,
            answers.length < questions.length,
          )}
        </p>

        {missed.length > 0 && (
          <div className={styles.miss}>
            <div className={styles.missH}>{s.placeMissedTitle(missed.length)}</div>
            {missed.map(({ one }) => (
              <div key={one.word.id} className={styles.missRow}>
                <span dir="ltr">{one.word.word}</span>
                <span>{one.word.ar}</span>
              </div>
            ))}
          </div>
        )}

        <p className={styles.link}>{allDone ? s.placeLinkAll : s.placeLink}</p>

        <div className={styles.sp} />
        <button type="button" className={styles.btn} data-tone="p" onClick={() => onDone(passed)}>
          {allDone ? s.placeGoAll : s.placeGo(startAt)}
        </button>
      </div>
    </div>
  );
}
