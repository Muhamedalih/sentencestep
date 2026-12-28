import { redirect } from "next/navigation";

import { FinalCheck } from "@/components/words-final/final-check";
import { topicName } from "@/lib/billing/words-result";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getLocale } from "@/lib/i18n/get-locale";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { finalLearner, loadCheck } from "@/lib/words-final/load";
import { checkAfter } from "@/lib/words-final/places";

// Built from the learner's own words and the day: never cached.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Review stop · Words");

/** A review stop on the words road, `?at=1-2` for the one after part 2 of stage 1 (permission wordsFinal). */
export default async function ReviewStopPage({
  searchParams,
}: {
  searchParams: Promise<{ at?: string }>;
}) {
  const [{ at }, userId] = await Promise.all([searchParams, finalLearner()]);
  if (!userId) redirect("/learn");
  const place = /^(\d{1,2})-([1-9])$/.exec(at ?? "");
  const stage = (await getWordsRoad()).stages[Number(place?.[1]) - 1];
  const part = stage?.parts[Number(place?.[2]) - 1];
  const check = stage && part ? checkAfter(stage, part.n) : null;
  if (check?.kind !== "stop") redirect("/learn/word-lists");
  const [todayISO, locale] = await Promise.all([getLearnerToday(), getLocale()]);
  const data = await loadCheck({ userId, todayISO, locale, check });
  if (!data) redirect("/learn/word-lists");
  return (
    <FinalCheck
      data={data}
      userId={userId}
      todayISO={todayISO}
      part={topicName({ title: part!.title, supportTitle: part!.titleAr }, locale)}
    />
  );
}
