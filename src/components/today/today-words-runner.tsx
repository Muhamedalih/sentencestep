"use client";

import { useRouter } from "next/navigation";

import { WordReviewSession } from "@/components/learning/word-review-session";
import type { ReviewWord } from "@/components/learning/word-review-session";
import { todayLocalISODate } from "@/lib/progress/streak";
import { recordTodayWordsAction } from "@/lib/today/actions";
import { readTodayReview, readTodayWords, writeTodayRun } from "@/lib/today/run-state";

/**
 * A words round of the day is done: the result is added to what earlier rounds of the same day found
 * (the finish screen's "what you remembered", kept in sessionStorage), the day's words task is ticked
 * and the finish screen opens. The day's scene uses it too.
 */
export function finishTodayWords(
  result: { total: number; clean: number },
  router: { push: (href: string) => void },
  words: { text: string; meaning?: string }[] = [],
  endHref = "/learn/today/end?words=1",
): void {
  const today = todayLocalISODate();
  const before = readTodayReview(today);
  writeTodayRun({
    date: today,
    review: {
      clean: (before?.clean ?? 0) + result.clean,
      total: (before?.total ?? 0) + result.total,
    },
    words: [...readTodayWords(today, 20), ...words].slice(-20),
  });
  // The round is done: tick the day's words task (best-effort, never holds the learner up).
  void recordTodayWordsAction(today).catch(() => {});
  // The finish screen offers the day's test as an option; the day does not wait for it.
  router.push(endHref);
}

/**
 * The words step of Today's session: the Daily session's fill-in-the-blank screen over five
 * words, but instead of its own finish card it hands the result on and goes to the finish screen.
 */
export function TodayWordsRunner({
  words,
  defaultVoiceId,
}: {
  words: ReviewWord[];
  defaultVoiceId: string | null;
}) {
  const router = useRouter();
  return (
    <WordReviewSession
      words={words}
      defaultVoiceId={defaultVoiceId}
      variant="session"
      backHref="/learn"
      noBrowserVoice
      onFinished={(result) =>
        finishTodayWords(
          result,
          router,
          words.map((word) => ({
            text: word.targetWord,
            meaning: word.supportHint ?? word.hintAr,
          })),
        )
      }
    />
  );
}
