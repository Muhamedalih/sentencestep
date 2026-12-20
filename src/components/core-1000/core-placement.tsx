"use client";

import { useMemo, useState } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useLocale } from "@/components/providers/locale-provider";
import { CORE_STAGE_COUNT, coverageAfterStage } from "@/lib/core-1000/model";
import { placementCanStop, placementQuestions, placementResult } from "@/lib/core-1000/placement";
import { coreStrings, pctText } from "@/lib/core-1000/strings";

import styles from "./core.module.css";

/**
 * Screen E of «الأساس» (permission core1000): the placement check. 40 words, four of each stage in stage
 * order, each with three meanings and «I don't know it». It stops at the first stage missed (no later
 * one could count), then says which stages counted. `onDone` gets the number of stages counted.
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
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [result, setResult] = useState<number | null>(null);

  function answer(ok: boolean) {
    const next = [...answers, ok];
    setAnswers(next);
    if (next.length === questions.length || placementCanStop(questions, next)) {
      const passed = placementResult(questions, next);
      setResult(passed);
    }
  }

  const question = questions[answers.length];
  const startAt = result === null ? 1 : Math.min(CORE_STAGE_COUNT, result + 1);

  return (
    <div className={`${styles.root} ${styles.layer}`} role="dialog" aria-modal="true">
      <LockBodyScroll />
      <div className={styles.plc} dir={ar ? "rtl" : "ltr"}>
        {result === null && question ? (
          <>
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
            {question.choices.map((choice) => (
              <button
                key={`${answers.length}:${choice}`}
                type="button"
                className={styles.opt}
                onClick={() => answer(choice === question.word.ar)}
              >
                {choice}
              </button>
            ))}
            <button
              key={`${answers.length}:none`}
              type="button"
              className={styles.opt}
              onClick={() => answer(false)}
            >
              {s.dontKnow}
            </button>
            <div className={styles.side}>{s.placeSide}</div>
            <div className={styles.sp} />
            <button type="button" className={styles.btn} data-tone="q" onClick={onClose}>
              {s.later}
            </button>
          </>
        ) : (
          <>
            <h2>
              {result !== null && result >= CORE_STAGE_COUNT
                ? s.placeAllDone
                : s.placeResult(startAt)}
            </h2>
            <p className={styles.note}>
              {s.placeResultNote(startAt, pctText(coverageAfterStage(result ?? 0)))}
            </p>
            <div className={styles.sp} />
            <button
              type="button"
              className={styles.btn}
              data-tone="p"
              onClick={() => onDone(result ?? 0)}
            >
              {s.placeGo(startAt)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
