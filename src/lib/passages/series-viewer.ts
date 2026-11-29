import { cache } from "react";

import { isAdmin } from "@/lib/admin/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { fetchPublishedSeriesIds, fetchSeriesSummaries } from "@/lib/passages/queries";
import type { PassageSummary } from "@/lib/passages/types";

/**
 * Whether this viewer's Passages section is split into «Series» and «Listening texts»: everyone the
 * passageSeries permission is open to, except the German track (the series are English). Never throws.
 */
export const viewerHasSeriesSection = cache(async (): Promise<boolean> => {
  try {
    const features = await getEffectiveFeatures();
    if (!features.passages.enabled || !features.rollouts.passageSeries) return false;
    return (await getLearnLanguage()) !== "de";
  } catch (error) {
    console.error("[series] viewerHasSeriesSection failed", error);
    return false;
  }
});

/**
 * The series episodes this viewer is shown, as cards in episode order (permission passageSeries):
 * the published ones, and for an admin (not looking as a learner) the drafts too. Premium episodes are
 * listed to everyone; whether one opens is the passage page's rule (see access.ts). Never throws: a
 * failed read gives none.
 */
export const viewerSeriesEpisodes = cache(async (): Promise<PassageSummary[]> => {
  try {
    if (!(await viewerHasSeriesSection())) return [];
    const [admin, learnerView] = await Promise.all([isAdmin(), isLearnerViewOn()]);
    const episodes = await fetchSeriesSummaries();
    if (admin && !learnerView) return episodes;
    const published = new Set(await fetchPublishedSeriesIds());
    return episodes.filter((episode) => published.has(episode.id));
  } catch (error) {
    console.error("[series] viewerSeriesEpisodes failed", error);
    return [];
  }
});
