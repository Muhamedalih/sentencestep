"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAttemptLog } from "@/components/core-1000/use-attempt-log";
import { useLocale } from "@/components/providers/locale-provider";
import { LadderRound } from "@/components/words/ladder/ladder-round";
import { normalizeMistakeWord } from "@/lib/mistakes/normalize";
import { finishReviewAction } from "@/lib/word-bank/review-actions";
import { reviewStrings } from "@/lib/word-bank/review-strings";
import type { ReviewResult } from "@/lib/word-bank/review-types";
import { daysUntil } from "@/lib/word-bank/shelves";
import type { LadderWord } from "@/lib/word-ladder/types";

import { useWordsHome } from "./use-words-home";
import styles from "./core.module.css";

/** Words listed on the finish page; the rest are a count. */
const SHOWN = 5;

/** The round of «مراجعة اليوم» (permission wordsReview): the usual round, only the meaning and the typing. */
export function ReviewRound({ words: given, todayISO }: { words: LadderWord[]; todayISO: string }) {
  const { locale } = useLocale();
  const s = reviewStrings(locale);
  const router = useRouter();
  const [words] = useState(given);
  const { note, flush } = useAttemptLog("review");
  const road = useWordsHome();

  useEffect(() => {
    if (words.length === 0) router.replace(road);
  }, [words, router, road]);

  const finish = useCallback(
    (remembered: ReadonlySet<string>) => (
      <ReviewFinish words={words} remembered={remembered} onShown={flush} />
    ),
    [words, flush],
  );

  if (words.length === 0) return <div className="h-app" aria-busy="true" />;
  return (
    <LadderRound
      mode="review"
      words={words}
      number={1}
      done={0}
      total={words.length}
      group={{ id: "review", title: s.title }}
      voiceId={null}
      bankFeed
      todayISO={todayISO}
      onWordComplete={() => undefined}
      onAnswer={note}
      next={null}
      onNext={() => undefined}
      onExam={() => undefined}
      backHref={road}
      roundLabel={s.title}
      mixed
      reviewFinish={finish}
    />
  );
}

/** The finish page: how many were remembered, and when each word comes back (the forgotten ones first). */
export function ReviewFinish({
  words,
  remembered,
  onShown,
}: {
  words: readonly LadderWord[];
  remembered: ReadonlySet<string>;
  /** Sends the round's answers to the log. */
  onShown: () => void;
}) {
  const { locale } = useLocale();
  const s = reviewStrings(locale);
  const road = useWordsHome();
  const router = useRouter();
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    // Next sends a page's actions one after another, so the last word's answer is saved before this reads.
    void finishReviewAction(words.map((word) => normalizeMistakeWord(word.word)))
      .then((found) => {
        if (!live) return;
        setResult(found);
        setFailed(found === null);
      })
      .catch(() => live && setFailed(true));
    onShown();
    return () => {
      live = false;
    };
    // Once, when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ordered = [
    ...words.filter((word) => !remembered.has(word.id)),
    ...words.filter((word) => remembered.has(word.id)),
  ];
  const back = (word: LadderWord): string => {
    if (!remembered.has(word.id)) return s.comesBack(1);
    const on = result?.dueOn[normalizeMistakeWord(word.word)];
    if (result && on) return s.comesBack(daysUntil(on, result.todayISO));
    return result || failed ? "✓" : "…";
  };

  return (
    <div className={`${styles.root} ${styles.revFin}`} dir={locale === "ar" ? "rtl" : "ltr"}>
      <h2>{s.remembered(remembered.size, words.length)}</h2>
      <p>{s.forgotten(words.length - remembered.size, words.length)}</p>
      <div className={styles.revRes}>
        {ordered.slice(0, SHOWN).map((word) => (
          <div key={word.id} data-missed={remembered.has(word.id) ? undefined : ""}>
            <b dir="ltr">{word.word}</b>
            <span>{back(word)}</span>
          </div>
        ))}
        {ordered.length > SHOWN && (
          <div>
            <small>{s.others(ordered.length - SHOWN)}</small>
          </div>
        )}
      </div>
      <Link href={road} prefetch={false} className={styles.btn} data-tone="p">
        {s.road}
      </Link>
      {result?.more && (
        <button
          type="button"
          className={styles.btn}
          data-tone="o"
          onClick={() => router.push(`/learn/word-lists/recall?more=${Date.now()}`)}
        >
          {s.more}
        </button>
      )}
    </div>
  );
}
