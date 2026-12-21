import { redirect } from "next/navigation";

import { BankReviewSession } from "@/components/learning/bank-review-session";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { getCurrentUser } from "@/lib/supabase/auth";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { loadSeriesRound, loadSeriesShelves } from "@/lib/words-series/load";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// A round is drawn afresh each time: never cached.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Series words");

/**
 * A review round of the series words (permission seriesWords), in the bank's own review screen: up to
 * ten words of the learner's finished episodes, one series' (`?series=`) or one finished episode's (`?episode=`). The words
 * bank hears the answers only where it is open (see recordBankWordAction).
 */
export default async function SeriesReviewPage({
  searchParams,
}: {
  searchParams: Promise<{ episode?: string | string[]; series?: string | string[] }>;
}) {
  const [features, user, locale, { episode, series }] = await Promise.all([
    getEffectiveFeatures(),
    getCurrentUser(),
    getLocale(),
    searchParams,
  ]);
  if (!features.rollouts.seriesWords || !user) redirect("/learn");

  const finished = (await loadSeriesShelves(user.id, locale))
    .filter((shelf) => typeof series !== "string" || shelf.seriesId === series)
    .flatMap((shelf) => shelf.finished);
  const wanted =
    typeof episode === "string"
      ? finished.filter((entry) => entry.passageId === episode)
      : finished;
  const [words, todayISO] = await Promise.all([loadSeriesRound(wanted, locale), getLearnerToday()]);
  if (words.length === 0) redirect("/learn/word-lists?tab=series");

  return (
    <BankReviewSession
      // A new round is a new screen: it keeps the words it mounted with.
      key={words.map((word) => word.word).join()}
      words={words}
      bankTotal={null}
      more={false}
      todayISO={todayISO}
      backTo="series"
    />
  );
}
