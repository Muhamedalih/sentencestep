"use client";

import type { MouseEvent, ReactNode, RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clapperboard, PanelLeft, Repeat } from "lucide-react";

import { ReportProblemButton } from "@/components/app/report-problem-button";
import { PvIcon } from "@/components/phone-visual/icons";
import type { LaptopLesson } from "@/components/phone-visual/lesson/context";
import { useLocale } from "@/components/providers/locale-provider";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import styles from "./lesson.module.css";

interface Choice<T> {
  label: string;
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
}

/** Three equal buttons, the chosen one cream. */
function Three<T extends string | number>({ label, options, value, onChange }: Choice<T>) {
  const { dir } = useLocale();
  return (
    <div className={styles.three} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          onClick={() => onChange(option.value)}
          dir={dir}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * The lesson's settings on a laptop (permission laptopVisual): one button in the line above the sentence,
 * and a window of big buttons for what is used most, then the voice's speed and the typing sounds as
 * buttons too. What each does is LessonSettings' own; this only draws it. Dictation is not here: its
 * switch stands above the sentence.
 */
export function LaptopLessonSettings({
  lesson,
  isOpen,
  panelRef,
  triggerRef,
  keepInputFocus,
  onToggle,
  onClose,
  busy,
  reducedMotion,
  replay,
  fromHere,
  speed,
  keySounds,
}: {
  lesson: LaptopLesson;
  isOpen: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  triggerRef: RefObject<HTMLButtonElement | null>;
  keepInputFocus: (event: MouseEvent) => void;
  onToggle: (event: MouseEvent<HTMLButtonElement>) => void;
  onClose: () => void;
  /** The voice is loading or playing. */
  busy: boolean;
  reducedMotion: boolean;
  replay: { onPress: () => void; loading: boolean; shift: boolean } | null;
  fromHere: { onPress: () => void; autoResume: boolean; onToggleAutoResume: () => void } | null;
  speed: Choice<number> | null;
  keySounds: { on: boolean; onToggle: () => void; tones: ReactNode } | null;
}) {
  const { dir, locale, t } = useLocale();
  const s = phoneVisualStrings(locale).lesson;
  const words = (text: string) => <span dir={dir}>{text}</span>;
  const tools = (report?: () => void) => (
    <div className={styles.tools} dir="ltr">
      {replay && (
        <button
          type="button"
          className={styles.again}
          onMouseDown={keepInputFocus}
          onClick={replay.onPress}
          disabled={replay.loading}
          aria-label={t.lessonSettings.replayTitle}
          title={t.lessonSettings.replayTitle}
        >
          <PvIcon name="replay" size={21} />
        </button>
      )}
      <button
        ref={triggerRef}
        type="button"
        className={styles.gear}
        onMouseDown={keepInputFocus}
        onClick={onToggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={t.lessonSettings.buttonLabel}
        title={t.lessonSettings.buttonLabel}
      >
        <PvIcon name="gear" size={23} />
        {busy && <em aria-hidden="true" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-label={t.lessonSettings.title}
            className={styles.panel}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onMouseDown={keepInputFocus}
          >
            <div className={styles.title}>
              {words(t.lessonSettings.title)}
              <button type="button" onClick={onClose} aria-label={s.closeSettings}>
                <PvIcon name="close" size={19} width={2.2} />
              </button>
            </div>

            <div className={styles.big}>
              {replay && (
                <button type="button" onClick={replay.onPress} disabled={replay.loading}>
                  <span>
                    <PvIcon name="replay" size={23} />
                    {replay.shift && <kbd>Shift</kbd>}
                  </span>
                  {words(s.replay)}
                </button>
              )}
              {fromHere && (
                <button type="button" onClick={fromHere.onPress} disabled={replay?.loading}>
                  <span>
                    <svg
                      viewBox="0 0 24 24"
                      width={23}
                      height={23}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 5v14" />
                      <path d="M10 6l9 6-9 6z" fill="currentColor" />
                    </svg>
                    <kbd>Ctrl Space</kbd>
                  </span>
                  {words(s.fromHere)}
                </button>
              )}
              <button
                type="button"
                role="switch"
                aria-checked={lesson.past.shown}
                onClick={lesson.past.onToggle}
              >
                <span>
                  <PanelLeft size={23} strokeWidth={1.9} aria-hidden="true" />
                  <i className={styles.switch} aria-hidden="true" />
                </span>
                {words(s.past)}
              </button>
              {lesson.film && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={lesson.film.on}
                  onClick={lesson.film.onToggle}
                >
                  <span>
                    <Clapperboard size={22} strokeWidth={1.9} aria-hidden="true" />
                    <i className={styles.switch} aria-hidden="true" />
                  </span>
                  {words(s.film)}
                </button>
              )}
              {fromHere && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={fromHere.autoResume}
                  aria-label={t.lessonSettings.autoResumeTitle}
                  title={t.lessonSettings.autoResumeTitle}
                  onClick={fromHere.onToggleAutoResume}
                >
                  <span>
                    <Repeat size={22} strokeWidth={1.9} aria-hidden="true" />
                    <i className={styles.switch} aria-hidden="true" />
                  </span>
                  {words(s.autoResume)}
                </button>
              )}
            </div>

            {speed && (
              <>
                <p className={styles.label}>{words(speed.label)}</p>
                <Three {...speed} />
              </>
            )}

            {keySounds && (
              <>
                <button
                  type="button"
                  role="switch"
                  aria-checked={keySounds.on}
                  className={styles.line}
                  onClick={keySounds.onToggle}
                >
                  {words(t.lessonSettings.keySoundsTitle)}
                  <i className={styles.switch} aria-hidden="true" />
                </button>
                {keySounds.on && keySounds.tones}
              </>
            )}

            {report && (
              <button
                type="button"
                className={`${styles.line} ${styles.report}`}
                onClick={() => {
                  onClose();
                  report();
                }}
                aria-haspopup="dialog"
              >
                {words(t.reportProblem.buttonLabel)}
                <PvIcon name="right" size={16} width={2.2} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
  // The form belongs to the button around all of this, so it stays when the window under it closes.
  return lesson.canReport ? <ReportProblemButton trigger={tools} /> : tools();
}

export { Three as LaptopThree };
