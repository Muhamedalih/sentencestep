import { redirect } from "next/navigation";

import { FinalCheck } from "@/components/words-final/final-check";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getLocale } from "@/lib/i18n/get-locale";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { finalLearner, loadCheck } from "@/lib/words-final/load";
import { examOf } from "@/lib/words-final/places";

// Built from the learner's own words and the day: never cached.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Stage exam · Words");

/** The exam at the end of a stage of the words road, `?stage=1` (permission wordsFinal). */
export default async function StageExamPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string; trial?: string }>;
}) {
  const [{ stage, trial }, userId] = await Promise.all([searchParams, finalLearner()]);
  if (!userId) redirect("/learn");
  const n = /^\d{1,2}$/.test(stage ?? "") ? Number(stage) : 0;
  const own = (await getWordsRoad()).stages[n - 1];
  if (!own) redirect("/learn/word-lists");
  const [todayISO, locale] = await Promise.all([getLearnerToday(), getLocale()]);
  const data = await loadCheck({
    userId,
    todayISO,
    locale,
    check: examOf(own),
    trial: trial === "1",
  });
  if (!data) redirect("/learn/word-lists");
  return <FinalCheck data={data} userId={userId} todayISO={todayISO} />;
}
