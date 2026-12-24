"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { useLocale } from "@/components/providers/locale-provider";
import { tomorrowStrings } from "@/lib/passages/tomorrow-strings";
import { lockBodyScroll } from "@/lib/ui/scroll-lock";

import styles from "./tomorrow.module.css";

/** How long a finished task's screen stands before its part of the picture opens. */
const REVEAL_AFTER_MS = 450;

/** The night column all four screens stand in: leave, the day's three tasks, the season's place. */
export function Night({
  label,
  tasks,
  place,
  children,
}: {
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
    <div role="dialog" aria-modal="true" aria-label={label} className={styles.night} dir="ltr">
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

/** The next episode's drawing with `shown` of its three parts uncovered; the newest one opens in view. */
export function CoveredPicture({
  src,
  shown,
  small = false,
  onReveal,
}: {
  src: string;
  shown: number;
  small?: boolean;
  onReveal?: () => void;
}) {
  const { locale } = useLocale();
  const [parts, setParts] = useState(Math.max(0, shown - 1));
  useEffect(() => {
    if (parts === shown) return;
    const timer = window.setTimeout(() => {
      setParts(shown);
      onReveal?.();
    }, REVEAL_AFTER_MS);
    return () => window.clearTimeout(timer);
    // The sound may be a new function at every render; the reveal is once for each part.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parts, shown]);
  return (
    <div
      className={styles.picture}
      data-small={small ? "" : undefined}
      data-shown={parts}
      style={{ "--shown": parts } as CSSProperties}
      role="img"
      aria-label={tomorrowStrings(locale).picture}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.covered} src={src} alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.lit} src={src} alt="" />
      <em aria-hidden="true">?</em>
    </div>
  );
}

export { styles as nightStyles };
