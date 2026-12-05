"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useLocale } from "@/components/providers/locale-provider";
import { SERIES_ART } from "@/lib/passages/series-art";
import { seriesIntroStrings } from "@/lib/passages/series-intro-strings";
import { cn } from "@/lib/utils";

import styles from "./series-intro.module.css";

export const SERIES_INTRO_SEEN_KEY = "ss_series_intro_seen";
const SEEN_KEY = SERIES_INTRO_SEEN_KEY;

/**
 * The series explained, once per browser, the first time the Series page or an episode is opened
 * (permission seriesIntro). Storage that cannot be read counts as seen; ?intro=1 shows it again.
 * Without `href` the learner is already on the episode, and the start button only closes.
 */
export function SeriesIntro({
  href,
  episode,
  onOpenChange,
}: {
  href?: string;
  episode: number;
  /** Tells the page behind to hold its own keys and cards while this is open. */
  onOpenChange?: (open: boolean) => void;
}) {
  const { locale } = useLocale();
  const copy = seriesIntroStrings(locale);
  const rtl = locale === "ar";
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const again = new URLSearchParams(window.location.search).get("intro") === "1";
      if (!again && window.localStorage.getItem(SEEN_KEY)) return;
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      return;
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    onOpenChange?.(open);
  }, [onOpenChange, open]);

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      // The page behind stays out of reach while the pop-up is open.
      const items = dialog.current?.querySelectorAll<HTMLElement>("a[href], button");
      const first = items?.[0];
      const last = items?.[items.length - 1];
      if (!first || !last) return;
      const at = document.activeElement;
      if (event.shiftKey && (at === first || at === dialog.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && at === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus();
    };
  }, [open]);

  if (!open) return null;

  const pictures = [
    <div key="story" className={styles.demo}>
      <span className={styles.question}>
        {copy.question[0]}
        <br />
        {copy.question[1]}
      </span>
    </div>,
    <div key="listen" className={styles.demo} dir="ltr">
      <span className={styles.wave}>
        {Array.from({ length: 17 }, (_unused, index) => (
          <i key={index} />
        ))}
      </span>
      <small>Today is Sara&apos;s first day…</small>
    </div>,
    <div key="focus" className={cn(styles.demo, styles.options)} dir="ltr">
      <small>What is Sara&apos;s first job?</small>
      <span>To make the coffee</span>
      <span className={styles.right}>
        To clean a shelf <b>✓</b>
      </span>
    </div>,
    <div key="write" className={styles.demo}>
      <span className={styles.line} dir="ltr">
        <span className={styles.typed}>bookshop</span>
      </span>
      <small>{copy.wordHint}</small>
    </div>,
  ];

  return createPortal(
    <div className={styles.veil}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label={copy.label}
        tabIndex={-1}
        dir={rtl ? "rtl" : "ltr"}
        className={styles.modal}
      >
        <button
          type="button"
          className={styles.close}
          aria-label={copy.close}
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        <div className={styles.hero}>
          <svg
            viewBox="0 60 200 170"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: SERIES_ART["red-book"] ?? "" }}
          />
          <span className={styles.shade} />
          <div className={styles.heroText}>
            <span className={styles.chip}>{copy.chip}</span>
            <h2>
              {copy.heading[0]}
              <br />
              {copy.heading[1]}
            </h2>
            <p>{copy.sub}</p>
          </div>
        </div>

        <ol className={styles.steps}>
          {copy.steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              {pictures[index]}
              <h3>
                <em>{index + 1}</em>
                {step.title}
              </h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <p className={styles.why}>
          {copy.why} <b>{copy.whyStrong}</b>
        </p>

        <div className={styles.foot}>
          {href ? (
            <Link href={href} className={styles.go}>
              {copy.start(episode)}
            </Link>
          ) : (
            <button type="button" className={styles.go} onClick={() => setOpen(false)}>
              {copy.start(episode)}
            </button>
          )}
          <button type="button" className={styles.later} onClick={() => setOpen(false)}>
            {copy.later}
          </button>
          <span className={styles.time}>{copy.time}</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
