"use client";

import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";

import { ReportProblemButton } from "@/components/app/report-problem-button";
import { Flame } from "@/components/core-1000/desk/flame";
import { useLocale } from "@/components/providers/locale-provider";
import { useSentenceReplay } from "@/hooks/use-sentence-replay";
import { shownText } from "@/lib/lessons/shown-text";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import type { Sentence } from "@/types/content";

import { PvIcon } from "../icons";
import { pv } from "../ui";
import styles from "./lesson.module.css";

export { styles as lessonStyles };

export interface PhoneLessonHeadHandle {
  /** How much of the sentence is typed. Written straight to the page: it changes with every letter. */
  setShare: (share: number) => void;
}

/** One line above the sentence: leave, the sentences as segments with «شرارة» walking on them, the count. */
export const PhoneLessonHead = forwardRef<
  PhoneLessonHeadHandle,
  { index: number; total: number; onBack?: () => void; onForward?: () => void }
>(function PhoneLessonHead({ index, total, onBack, onForward }, ref) {
  const { locale, t } = useLocale();
  const s = phoneVisualStrings(locale).lesson;
  const root = useRef<HTMLDivElement>(null);
  const [happy, setHappy] = useState(false);
  useImperativeHandle(
    ref,
    () => ({
      setShare: (share) => {
        root.current?.style.setProperty("--share", String(share));
        setHappy(share >= 1);
      },
    }),
    [],
  );
  return (
    <div
      ref={root}
      className={styles.head}
      dir="ltr"
      style={{ "--n": index, "--of": total } as CSSProperties}
    >
      <Link href="/learn" aria-label={s.close} className={styles.close}>
        <PvIcon name="close" size={23} width={2.1} />
      </Link>
      <div className={styles.walk}>
        <div
          className={styles.segments}
          data-many={total > 14 ? "" : undefined}
          role="img"
          aria-label={s.progress(index + 1, total)}
        >
          {Array.from({ length: total }, (_, at) => (
            <i key={at} data-s={at < index ? "done" : at === index ? "now" : undefined} />
          ))}
        </div>
        <span className={styles.walker} aria-hidden="true">
          <span data-hop={happy ? "" : undefined}>
            <Flame face={happy ? "happy" : "idle"} />
          </span>
        </span>
      </div>
      <span className={styles.count}>
        {onBack && index > 0 && (
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={onBack}
            aria-label={t.lesson.previousSentenceButton}
          >
            <PvIcon name="back" size={16} width={2.2} />
          </button>
        )}
        {index + 1}/{total}
        {onForward && (
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={onForward}
            aria-label={t.lesson.nextSentenceButton}
          >
            <PvIcon name="right" size={16} width={2.2} />
          </button>
        )}
      </span>
    </div>
  );
});

/** What was typed so far, above the sentence: its last two lines (a tap plays one again), or the title at the start. */
export function PhoneLessonPast({
  sentences,
  index,
  title,
  sub,
  picture,
  voiceId,
}: {
  sentences: readonly Sentence[];
  index: number;
  title: string;
  sub?: string;
  picture: ReactNode;
  voiceId?: string | null;
}) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).lesson;
  const replay = useSentenceReplay(voiceId);
  return (
    <div className={styles.past} dir="ltr" role="group" aria-label={s.previous}>
      {index === 0 ? (
        <div className={styles.title}>
          <span>{picture}</span>
          <div>
            <b>{title}</b>
            {sub && <small className={pv.ar}>{sub}</small>}
          </div>
        </div>
      ) : (
        sentences.slice(Math.max(0, index - 2), index).map((sentence) => (
          <button
            key={sentence.id}
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() =>
              void replay({ id: sentence.id, text: sentence.en, audioUrl: sentence.audioUrl })
            }
          >
            {shownText(sentence)}
          </button>
        ))
      )}
    </div>
  );
}

/** The lesson's tools in one row above the keyboard. The sentence puts its replay and settings in the middle. */
export function PhoneLessonTools({
  dictation,
  onSlot,
  canReport,
  away = false,
}: {
  dictation: { on: boolean; onToggle: () => void; title: string } | null;
  onSlot: (element: HTMLElement | null) => void;
  canReport: boolean;
  /** Permission lessonLook: put away while a word question is asked, which needs the room. */
  away?: boolean;
}) {
  const { locale, t } = useLocale();
  const s = phoneVisualStrings(locale).lesson;
  return (
    <div
      className={styles.tools}
      style={away ? { display: "none" } : undefined}
      dir="ltr"
      data-phone-lesson=""
    >
      {dictation && (
        <button
          type="button"
          role="switch"
          aria-checked={dictation.on}
          title={dictation.title}
          className={styles.tool}
          onMouseDown={(event) => event.preventDefault()}
          onClick={dictation.onToggle}
        >
          <PvIcon name="ear" size={18} />
          <span className={pv.ar}>{s.dictation}</span>
          <s aria-hidden="true" />
        </button>
      )}
      <div ref={onSlot} className="contents" />
      {canReport && (
        <ReportProblemButton
          trigger={(open) => (
            <button
              type="button"
              className={styles.toolIcon}
              onClick={open}
              aria-haspopup="dialog"
              aria-label={t.reportProblem.buttonLabel}
              title={t.reportProblem.buttonLabel}
            >
              <PvIcon name="warn" size={21} />
            </button>
          )}
        />
      )}
    </div>
  );
}
