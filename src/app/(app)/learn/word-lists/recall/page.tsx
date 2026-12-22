import { redirect } from "next/navigation";

import { ReviewRound } from "@/components/core-1000/review-round";
import { DESK_REVIEW_SIZE } from "@/lib/core-1000/desk-day";
import { getLocale } from "@/lib/i18n/get-locale";
import { loadReviewWords, reviewLearner } from "@/lib/word-bank/review-load";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// Built from the learner's own words and the day: never cached.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Today's review · Words");

/**
 * «مراجعة اليوم» (permission wordsReview): the ten words the learner is likeliest to forget, chosen here
 * again from their own bank, never from a list the browser sent. The round keeps the words it opened
 * with: when this page is rendered again after an answer, nothing on screen changes («10 more» is a new
 * visit, with its own key). The laptop's words page (permission wordsDesk) asks for the day's short review
 * with `?n=5`.
 */
export default async function WordsRecallPage({
  searchParams,
}: {
  searchParams: Promise<{ more?: string; n?: string }>;
}) {
  const [{ more, n }, userId] = await Promise.all([searchParams, reviewLearner()]);
  if (!userId) redirect("/learn");
  const [todayISO, locale] = await Promise.all([getLearnerToday(), getLocale()]);
  const all = await loadReviewWords({ userId, todayISO, locale });
  const words = n === String(DESK_REVIEW_SIZE) ? all.slice(0, DESK_REVIEW_SIZE) : all;
  return <ReviewRound key={more ?? "first"} words={words} todayISO={todayISO} />;
}
