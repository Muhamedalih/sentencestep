import { redirect } from "next/navigation";

import { SeriesLibrary } from "@/components/passages/series-library";
import { LaptopSection } from "@/components/laptop-visual/section";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { PhoneSeries } from "@/components/phone-visual/sections/phone-series";
import { SeriesLook } from "@/components/phone-visual/sections/series-look";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import { getLocale } from "@/lib/i18n/get-locale";
import { localizeSummary } from "@/lib/passages/localize";
import { fetchPassageProgress } from "@/lib/passages/queries";
import { getFromMonthlyPrice } from "@/lib/billing/from-price";
import { seriesPreviews } from "@/lib/passages/series-guess-load";
import { viewerHasSeriesSection, viewerSeriesEpisodes } from "@/lib/passages/series-viewer";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import { getCurrentUser } from "@/lib/supabase/auth";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// A learner's own progress and the permission decide what this page shows.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Series");

/**
 * The «Series» half of the Passages section (permission passageSeries): anyone it is closed to, and
 * the German track, is sent to the listening texts. A series' first episode is free; the rest are
 * Premium.
 */
export default async function SeriesPage() {
  if (!(await viewerHasSeriesSection())) redirect("/learn/passages");

  const [features, user, locale, episodes] = await Promise.all([
    getEffectiveFeatures(),
    getCurrentUser(),
    getLocale(),
    viewerSeriesEpisodes(),
  ]);
  // The quick try of the series stages is an admin's alone.
  const [admin, learnerView, premium] = await Promise.all([
    isAdmin(),
    isLearnerViewOn(),
    hasPremiumAccess(),
  ]);
  const ownAdmin = admin && !learnerView;
  const [progress, startingLevel] = await Promise.all([
    user ? fetchPassageProgress(user.id) : Promise.resolve([]),
    fetchProgressCached(todayLocalISODate()).then((own) => own.startingLevel),
  ]);

  const props = {
    series: episodes.map((summary) => localizeSummary(summary, locale)),
    startingLevel,
    // The admin's quick try of «What happens next?».
    seriesPreview:
      user && ownAdmin && features.rollouts.seriesGuess
        ? {
            userId: user.id,
            previews: seriesPreviews(
              locale,
              // The next episode's first page, as a learner without a subscription meets it.
              features.rollouts.episodeLockSale
                ? {
                    premium: new Set(
                      episodes.filter((episode) => !episode.isFree).map((episode) => episode.id),
                    ),
                    price: await getFromMonthlyPrice(),
                  }
                : null,
            ),
          }
        : null,
    progress,
    opensAll: ownAdmin || premium,
    // The first-visit explanation (permission seriesIntro).
    intro: features.rollouts.seriesIntro,
  };
  const page = <SeriesLibrary {...props} />;
  if (!features.rollouts.phoneVisual) return page;
  const phone = features.rollouts.seriesLook ? (
    <SeriesLook {...props} />
  ) : (
    <PhoneSeries {...props} />
  );
  return (
    <PhonePage
      phone={phone}
      wide={features.rollouts.laptopVisual ? <LaptopSection>{phone}</LaptopSection> : page}
    />
  );
}
