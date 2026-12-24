"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { useLocale } from "@/components/providers/locale-provider";
import { seriesAccent } from "@/lib/passages/tomorrow";
import { tomorrowStrings } from "@/lib/passages/tomorrow-strings";
import { lockBodyScroll } from "@/lib/ui/scroll-lock";

import styles from "./tomorrow.module.css";

/** The column all four screens stand in: leave, the day's three tasks, the season's place. */
export function Night({
  after,
  label,
  tasks,
  place,
  children,
}: {
  /** The episode just studied: its series gives the buttons their colour. */
  after: string;
  label: string;
  /** Tasks of the day done, of three. */
  tasks: number;
  place: { title: string; number: number; total: number };
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    return lockBodyScroll();
  }, []);
  if (!mounted) return null;
  // On the body: a moving panel above would otherwise hold the "fixed" layer inside it.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={styles.night}
      style={{ "--accent": seriesAccent(after) } as CSSProperties}
      dir="ltr"
    >
      <div className={styles.column}>
        <div className={styles.top}>
          <Link href="/learn" className={styles.leave} aria-label={tomorrowStrings(locale).leave}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" />
            </svg>
          </Link>
          <div className={styles.steps}>
            {[0, 1, 2].map((step) => (
              <i key={step} data-on={step < tasks ? "" : undefined} />
            ))}
            <span>
              {place.title} · {place.number} / {place.total}
            </span>
          </div>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/**
 * The next episode's drawing under three covers, one for each task of the day, from the right. The
 * tasks before this one have opened theirs; this one's opens with a tap, the screen's only extra touch,
 * and nothing waits for it.
 */
export function CoveredPicture({
  src,
  shown,
  onReveal,
}: {
  src: string;
  /** Parts earned so far, the newest still covered until it is tapped; 0 before the guess. */
  shown: number;
  onReveal?: () => void;
}) {
  const { locale } = useLocale();
  const strings = tomorrowStrings(locale);
  const [opened, setOpened] = useState(false);
  const waiting = shown > 0 && !opened;
  const uncovered = opened ? shown : Math.max(0, shown - 1);
  return (
    <button
      type="button"
      className={styles.picture}
      disabled={!waiting}
      aria-label={waiting ? `${strings.picture}: ${strings.tap}` : strings.picture}
      onClick={() => {
        setOpened(true);
        onReveal?.();
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" />
      {[0, 1, 2].map((part) => (
        <i
          key={part}
          data-off={part < uncovered ? "" : undefined}
          data-next={waiting && part === uncovered ? "" : undefined}
        >
          {waiting && part === uncovered && <span dir="auto">{strings.tap}</span>}
        </i>
      ))}
      {shown < 2 && <em aria-hidden="true">?</em>}
    </button>
  );
}

export { styles as nightStyles };
