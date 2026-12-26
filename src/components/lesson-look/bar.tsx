"use client";

import { useEffect, useRef, useState } from "react";

import { LaptopLessonNumbers } from "@/components/laptop-visual/lesson/numbers";
import { PvIcon } from "@/components/phone-visual/icons";
import type { LessonLook } from "@/components/phone-visual/lesson/context";
import { useLocale } from "@/components/providers/locale-provider";
import { usePronunciationSettings } from "@/components/providers/pronunciation-settings-provider";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import styles from "./look.module.css";

/**
 * The one row at the foot of a story's lesson on a laptop (permission lessonLook): the two numbers, Dictation's
 * switch and the replay with its key. The tools step aside while a word question is asked.
 */
export function LessonBar({
  look,
  accuracy,
  wpm,
  onReplay,
  asking = false,
}: {
  look: LessonLook;
  accuracy: number | null;
  wpm: number;
  onReplay: () => void;
  asking?: boolean;
}) {
  const { locale, dir } = useLocale();
  const s = phoneVisualStrings(locale).lesson;
  const { isActive, shiftPulse } = usePronunciationSettings();
  // The key on the button goes down with the real one.
  const [down, setDown] = useState(false);
  const pulseRef = useRef(shiftPulse);
  useEffect(() => {
    if (pulseRef.current === shiftPulse) return;
    pulseRef.current = shiftPulse;
    setDown(true);
    const timer = window.setTimeout(() => setDown(false), 130);
    return () => window.clearTimeout(timer);
  }, [shiftPulse]);
  return (
    <div className={styles.bar} data-look-bar="" dir="ltr">
      <LaptopLessonNumbers accuracy={accuracy} wpm={wpm} plain />
      <div className={styles.tools} data-away={asking ? "" : undefined}>
        {look.dictation && (
          <button
            type="button"
            role="switch"
            aria-checked={look.dictation.on}
            title={look.dictation.title}
            onMouseDown={(event) => event.preventDefault()}
            onClick={look.dictation.onToggle}
          >
            <PvIcon name="ear" size={19} />
            <span dir={dir}>{s.dictation}</span>
            <s aria-hidden="true" />
          </button>
        )}
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={onReplay}>
          <PvIcon name="replay" size={18} />
          <span dir={dir}>{s.replay}</span>
          {isActive && <kbd data-down={down ? "" : undefined}>Shift</kbd>}
        </button>
      </div>
    </div>
  );
}
