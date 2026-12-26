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

import { Flame } from "@/components/core-1000/desk/flame";
import { PvIcon } from "@/components/phone-visual/icons";
import type { PhoneLessonHeadHandle } from "@/components/phone-visual/lesson/lesson";
import { pv } from "@/components/phone-visual/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import styles from "./lesson.module.css";

/**
 * The one line above a lesson on a laptop (permission laptopVisual): leave, which lesson it is, its
 * sentences as segments with «شرارة» walking on them, the count with the steps back and forward, and the
 * place where the sentence puts its settings button (`onSlot`).
 */
export const LaptopLessonHead = forwardRef<
  PhoneLessonHeadHandle,
  {
    title: string;
    sub?: string;
    cover?: ReactNode;
    index: number;
    total: number;
    onBack?: () => void;
    onForward?: () => void;
    onSlot: (element: HTMLElement | null) => void;
    /** Permission lessonFilm: the walking line alone. */
    film?: boolean;
  }
>(function LaptopLessonHead(
  { title, sub, cover, index, total, onBack, onForward, onSlot, film = false },
  ref,
) {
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
      data-film={film ? "" : undefined}
      dir="ltr"
      style={{ "--n": index, "--of": total } as CSSProperties}
    >
      <div className={styles.start}>
        <Link href="/learn" aria-label={s.close} title={s.close} className={styles.close}>
          <PvIcon name="close" size={23} width={2.1} />
        </Link>
        {/* the page's own heading (lesson-session's sr-only h1) already says it to a screen reader */}
        <div className={styles.name} aria-hidden="true">
          {cover && <span className={styles.cover}>{cover}</span>}
          <div>
            <b>{title}</b>
            {sub && <small className={pv.ar}>{sub}</small>}
          </div>
        </div>
      </div>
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
      <div className={styles.end}>
        <span className={styles.count}>
          {onBack && index > 0 && (
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={onBack}
              aria-label={t.lesson.previousSentenceButton}
              title={t.lesson.previousSentenceButton}
            >
              <PvIcon name="back" size={17} width={2.2} />
            </button>
          )}
          {index + 1} / {total}
          {onForward && (
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={onForward}
              aria-label={t.lesson.nextSentenceButton}
              title={t.lesson.nextSentenceButton}
            >
              <PvIcon name="right" size={17} width={2.2} />
            </button>
          )}
        </span>
        <div ref={onSlot} className={styles.slot} />
      </div>
    </div>
  );
});
