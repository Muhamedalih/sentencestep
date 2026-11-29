import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { SeriesLibrary } from "@/components/passages/series-library";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { localizeSummary } from "@/lib/passages/localize";
import { fetchPassageProgress } from "@/lib/passages/queries";
import { seriesPreviews } from "@/lib/passages/series-guess-load";
import { viewerHasSeriesSection, viewerSeriesEpisodes } from "@/lib/passages/series-viewer";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import { getCurrentUser } from "@/lib/supabase/auth";

// A learner's own progress and the permission decide what this page shows.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Series" };

/**
 * The «Series» half of the Passages section (permission passageSeries). The episodes are drafts, so
 * an admin's for now: anyone else is sent to the listening texts.
 */
export default async function SeriesPage() {
  if (!(await viewerHasSeriesSection())) redirect("/learn/passages");

  const [features, user, locale, episodes] = await Promise.all([
    getEffectiveFeatures(),
    getCurrentUser(),
    getLocale(),
    viewerSeriesEpisodes(),
  ]);
  const [progress, startingLevel] = await Promise.all([
    user ? fetchPassageProgress(user.id) : Promise.resolve([]),
    fetchProgressCached(todayLocalISODate()).then((own) => own.startingLevel),
  ]);

  return (
    <SeriesLibrary
      series={episodes.map((summary) => localizeSummary(summary, locale))}
      startingLevel={startingLevel}
      // The admin's quick try of «What happens next?».
      seriesPreview={
        user && features.rollouts.seriesGuess
          ? { userId: user.id, previews: seriesPreviews(locale) }
          : null
      }
      progress={progress}
      // The first-visit explanation (permission seriesIntro).
      intro={features.rollouts.seriesIntro}
    />
  );
}
