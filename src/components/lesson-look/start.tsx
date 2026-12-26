"use client";

import { StoryCover } from "@/components/phone-visual/story-cover";
import { useFocusSharedInput } from "@/components/learning/shared-input";
import { useLocale } from "@/components/providers/locale-provider";
import { difficultyForLevel, type Difficulty } from "@/lib/levels";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import styles from "./look.module.css";

const TIERS: readonly Difficulty[] = ["beginner", "intermediate", "advanced", "expert"];

/**
 * The first thing a phone shows of a story (permission lessonLook): its cover, its name, how long it is, and one
 * button. The tap opens the keyboard, which a phone allows only from a tap, so it is asked for here and not
 * over the sentence. Shown on the screens that had the «ابدأ الكتابة» card (`tap-gate`), and written into the
 * page by the server, so it is there from the first paint.
 */
export function LessonStart({
  title,
  sub,
  coverTitle,
  level,
  sentences,
  onStart,
}: {
  title: string;
  sub?: string;
  coverTitle: string;
  level: number;
  sentences: number;
  onStart: () => void;
}) {
  const { locale, dir } = useLocale();
  const s = phoneVisualStrings(locale);
  const focusInput = useFocusSharedInput();
  const tier = (TIERS.indexOf(difficultyForLevel(level)) + 1) as 1 | 2 | 3 | 4;
  function start() {
    focusInput();
    onStart();
  }
  return (
    <div className="tap-gate">
      <div className={styles.start} dir="ltr" onClick={start}>
        <div className={styles.cover} aria-hidden="true">
          <StoryCover title={coverTitle} level={level} />
        </div>
        <h2>{title}</h2>
        {sub && (
          <p data-own-dir="" dir={dir}>
            {sub}
          </p>
        )}
        <small data-own-dir="" dir={dir}>
          {s.lesson.sentences(sentences)} · {s.levels[tier]}
        </small>
        <button type="button">{s.lesson.start}</button>
      </div>
    </div>
  );
}
