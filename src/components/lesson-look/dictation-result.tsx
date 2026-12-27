"use client";

import type { ReactNode, Ref } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";

import { ContinueButton, SmallRetryButton } from "@/components/learning/feedback-actions";
import { usePhoneLesson } from "@/components/phone-visual/lesson/context";
import { PvIcon } from "@/components/phone-visual/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { cn } from "@/lib/utils";

import styles from "./look.module.css";

/**
 * How a sentence went in Dictation (permission lessonLook), in one row under its translation: the way on first, always
 * at the same place, then the praise, the stars and what they cost. It stands in the room Dictation keeps under the
 * sentence from the start, so the sentence does not move when it comes. On a phone the buttons take the tools' row,
 * right above the keyboard: the room under the sentence is too small for both.
 */
export function DictationResultRow({
  rowRef,
  clean,
  stars,
  capacity,
  notes,
  streak,
  reducedMotion,
  onContinue,
  onRetry,
  onReplay,
}: {
  rowRef: Ref<HTMLDivElement>;
  /** No wrong letter and no help. */
  clean: boolean;
  stars: number;
  capacity: number;
  /** What there is to say about it, each in a few words. */
  notes: { text: string; tone?: "good" | "bad" }[];
  /** A phone's: the count of sentences without help, which has no corner of its own there. */
  streak: ReactNode;
  reducedMotion: boolean;
  onContinue: () => void;
  onRetry: () => void;
  onReplay: () => void;
}) {
  const { t, dir, locale } = useLocale();
  const lesson = usePhoneLesson();
  const foot = lesson && !lesson.wide ? lesson.slot : null;
  const buttons = (
    <>
      <ContinueButton onClick={onContinue} className={styles.go}>
        <span dir={dir}>{t.dictation.continue}</span>
      </ContinueButton>
      <SmallRetryButton
        onClick={onRetry}
        title={t.dictation.retrySentenceTitle}
        className={styles.redo}
      >
        <span dir={dir}>{t.dictation.retrySentence}</span>
      </SmallRetryButton>
    </>
  );
  return (
    <motion.div
      ref={rowRef}
      className={styles.result}
      dir="ltr"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      aria-live="polite"
    >
      {foot ? (
        createPortal(
          // The input keeps its focus, and the phone its keyboard.
          <div
            className={styles.foot}
            data-lesson-result=""
            onMouseDown={(event) => event.preventDefault()}
          >
            {buttons}
            <button
              type="button"
              onClick={onReplay}
              className={styles.again}
              aria-label={phoneVisualStrings(locale).lesson.replay}
              title={phoneVisualStrings(locale).lesson.replay}
            >
              <PvIcon name="sound" size={22} width={2} />
            </button>
          </div>,
          foot,
        )
      ) : (
        <div className={styles.act}>{buttons}</div>
      )}
      <div className={styles.verdict}>
        <p
          data-gold=""
          // The mark at the end of the praise belongs on its own language's side.
          dir="auto"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold ring-1 md:px-3.5",
            clean
              ? "bg-success/15 text-success ring-success/30"
              : "bg-accent/15 text-accent ring-accent/30",
          )}
        >
          {clean && <CheckCircle2 className="size-4" aria-hidden="true" />}
          {clean ? t.dictation.perfect : t.dictation.done}
        </p>
        <span
          role="img"
          aria-label={t.dictation.starsLabel
            .replace("{n}", String(stars))
            .replace("{max}", String(capacity))}
          className="flex items-center gap-0.5"
        >
          {Array.from({ length: capacity }, (_unused, index) => (
            <Star
              key={index}
              aria-hidden="true"
              className={cn(
                "size-5 md:size-[22px]",
                index < stars
                  ? "fill-[var(--gold-star,var(--accent))] text-[var(--gold-star,var(--accent))]"
                  : "text-muted-foreground/40",
              )}
            />
          ))}
        </span>
        {streak}
        {notes.map((note) => (
          <span key={note.text} dir="auto" data-tone={note.tone}>
            {note.text}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
