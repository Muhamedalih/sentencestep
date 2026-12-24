"use client";

import { Gauge, Target } from "lucide-react";

import { useLocale } from "@/components/providers/locale-provider";

import styles from "./lesson.module.css";

/** Accuracy and words a minute under the sentence (permission laptopVisual), in the typing and in Dictation alike. */
export function LaptopLessonNumbers({
  accuracy,
  wpm,
}: {
  /** Null until there is something to count (a sentence that is only checked when it is whole). */
  accuracy: number | null;
  wpm: number;
}) {
  const { dir, t } = useLocale();
  return (
    <div className={styles.numbers} dir="ltr">
      <div>
        <Target size={18} aria-hidden="true" />
        <b>{accuracy === null ? "–" : `${Math.round(accuracy)}%`}</b>
        <span dir={dir}>{t.lesson.accuracyLabel}</span>
      </div>
      <div>
        <Gauge size={18} aria-hidden="true" />
        <b>{Math.round(wpm)}</b>
        <span dir={dir}>{t.lesson.wpmLabel}</span>
      </div>
    </div>
  );
}
