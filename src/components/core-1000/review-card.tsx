"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { MapIcon } from "@/components/home-maps/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { loadReviewCardAction } from "@/lib/word-bank/review-actions";
import { reviewStrings } from "@/lib/word-bank/review-strings";
import type { ReviewCardData, ReviewCardWord } from "@/lib/word-bank/review-types";
import { daysUntil } from "@/lib/word-bank/shelves";

import styles from "./core.module.css";

type TopicTitle = (id: string) => string | null;

/** «مراجعة اليوم» at the top of the words road (permission wordsReview): there only when words are due, or done today. */
export function ReviewCardSlot({ topicTitle }: { topicTitle: TopicTitle }) {
  // undefined: not known yet (the card's place is kept, so the road does not jump under the finger).
  const [data, setData] = useState<ReviewCardData | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    void loadReviewCardAction()
      .then((found) => live && setData(found))
      .catch(() => live && setData(null));
    return () => {
      live = false;
    };
  }, []);
  if (data === undefined) {
    return <div className={styles.rev} data-state="wait" aria-hidden="true" />;
  }
  return data ? <ReviewCard data={data} topicTitle={topicTitle} /> : null;
}

export function ReviewCard({ data, topicTitle }: { data: ReviewCardData; topicTitle: TopicTitle }) {
  const { locale } = useLocale();
  const s = reviewStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);

  if (data.count === 0) {
    const days = data.nextOn ? daysUntil(data.nextOn, data.todayISO) : 1;
    return (
      <div className={styles.rev} data-state="done" dir={dir}>
        <span className={styles.revIc}>
          <MapIcon name="check" size={22} />
        </span>
        <span className={styles.revTx}>
          <b>{s.doneTitle}</b>
          <small>{s.doneNote(s.comesBack(days))}</small>
        </span>
      </div>
    );
  }

  const why = (word: ReviewCardWord) => {
    const days = daysUntil(data.todayISO, word.lastOn);
    if (word.missed) return s.missedLast(days);
    const topic = word.topicId ? topicTitle(word.topicId) : null;
    return topic ? s.topicLast(topic, days) : s.last(days);
  };

  return (
    <>
      <button type="button" className={styles.rev} dir={dir} onClick={() => setOpen(true)}>
        <span className={styles.revIc}>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 12a8 8 0 1 0 2.5-5.8" />
            <path d="M4 4v4.5h4.5" />
          </svg>
        </span>
        <span className={styles.revTx}>
          <b>{s.title}</b>
          <small>{s.cardNote(data.count)}</small>
        </span>
        <span className={styles.revGo}>{s.go}</span>
      </button>
      {open && (
        <div className={styles.root}>
          <LockBodyScroll />
          <div className={styles.veil} onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            className={styles.sheet}
            role="dialog"
            aria-modal="true"
            aria-label={s.title}
            dir={dir}
          >
            <div className={styles.grab} />
            <h3>{s.title}</h3>
            <div className={styles.sub}>{s.sheetNote(data.count)}</div>
            <div className={styles.revWhy}>
              {data.words.map((word) => (
                <div key={word.word}>
                  <b dir="ltr">{word.word}</b>
                  <span>{why(word)}</span>
                </div>
              ))}
              {data.count > data.words.length && (
                <div>
                  <span>{s.others(data.count - data.words.length)}</span>
                </div>
              )}
            </div>
            <Link
              href="/learn/word-lists/recall"
              prefetch={false}
              className={styles.btn}
              data-tone="p"
            >
              {s.start}
            </Link>
            <button
              type="button"
              className={styles.btn}
              data-tone="q"
              onClick={() => setOpen(false)}
            >
              {s.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
