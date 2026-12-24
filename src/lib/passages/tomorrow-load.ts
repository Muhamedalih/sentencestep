import type { DayDoneEpisode } from "@/components/tomorrow/day-done";
import type { EffectiveFeatures } from "@/lib/features/config";
import type { SupportLocale } from "@/lib/i18n/locales";
import { fetchPassageProgress, fetchPassageSummaries } from "@/lib/passages/queries";
import { seriesStagesFor } from "@/lib/passages/series-guess-load";
import { tomorrowEpisode } from "@/lib/passages/tomorrow";
import { loadTodayScene } from "@/lib/today/scene-load";

/**
 * The day's end over the next episode's picture (permission tomorrowPicture), or null when the day was
 * not an episode's, was a season's last, or anything fails: the usual finish page is shown then.
 */
export async function loadDayDone(args: {
  userId: string;
  features: EffectiveFeatures;
  /** An admin's re-read episode (see loadTodayScene). */
  episode?: string;
  locale: SupportLocale | null;
  isPremium: boolean;
  streak: number;
}): Promise<DayDoneEpisode | null> {
  const { userId, features, episode, locale, isPremium, streak } = args;
  try {
    const today = await loadTodayScene(userId, features, episode);
    const next = today && tomorrowEpisode(today.passage.id);
    if (!next) return null;
    const [progress, summaries] = await Promise.all([
      fetchPassageProgress(userId),
      fetchPassageSummaries(),
    ]);
    const stages = await seriesStagesFor({
      passageId: next.after,
      locale,
      progress,
      askAgain: true,
    });
    if (!stages?.after) return null;
    return {
      ...next,
      tomorrow: stages.after.tomorrow,
      canRemind: stages.after.canRemind,
      locked: !isPremium && summaries.some((one) => one.id === next.next && !one.isFree),
      subscriber: isPremium,
      streak,
    };
  } catch (error) {
    console.error("[tomorrow] loadDayDone failed", error);
    return null;
  }
}
