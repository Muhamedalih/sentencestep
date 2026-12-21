import { redirect } from "next/navigation";

import { ReviewRound } from "@/components/core-1000/review-round";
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
 * visit, with its own key).
 */
export default async function WordsRecallPage({
  searchParams,
}: {
  searchParams: Promise<{ more?: string }>;
}) {
  const [{ more }, userId] = await Promise.all([searchParams, reviewLearner()]);
  if (!userId) redirect("/learn");
  const [todayISO, locale] = await Promise.all([getLearnerToday(), getLocale()]);
  const words = await loadReviewWords({ userId, todayISO, locale });
  return <ReviewRound key={more ?? "first"} words={words} todayISO={todayISO} />;
}
