import { redirect } from "next/navigation";

import { MyWords } from "@/components/words-final/my-words";
import { getLocale } from "@/lib/i18n/get-locale";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { finalLearner, loadMyMemory } from "@/lib/words-final/load";

// Built from the learner's own words and the day: never cached.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("My Words");

/** «كلماتي»: the words that stayed with the learner, opened from the number over the words road (permission wordsFinal). */
export default async function MyWordsPage() {
  const userId = await finalLearner();
  if (!userId) redirect("/learn");
  const [todayISO, locale] = await Promise.all([getLearnerToday(), getLocale()]);
  return <MyWords memory={await loadMyMemory({ userId, todayISO, locale })} />;
}
