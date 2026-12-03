/**
 * What the finish page of a season's last episode shows (permission seasonEnd). Server only: the
 * counts come from the episodes' own seeds (series-facts), which are too large for the browser.
 */

import type { SupportLocale } from "@/lib/i18n/locales";
import { seriesEpisodeFacts } from "@/lib/passages/series-facts";
import {
  SEASON_TWO_STARTS,
  neighbourSeries,
  seasonFinaleOf,
  type SeasonEnd,
} from "@/lib/passages/season-two";

/** The season's end for this passage, or null when it is not the last episode of a full season. */
export function seasonEndFor(
  passageId: string,
  locale: SupportLocale | null | undefined,
): SeasonEnd | null {
  const series = seasonFinaleOf(passageId);
  if (!series) return null;
  let scenes = 0;
  let words = 0;
  for (const episode of series.episodes) {
    const facts = seriesEpisodeFacts(episode.passageId);
    scenes += facts?.scenes ?? 0;
    words += facts?.words ?? 0;
  }
  const other = neighbourSeries(series.id);
  const first = other?.episodes[0]?.passageId;
  return {
    seriesId: series.id,
    seriesTitle: series.title[locale ?? "en"],
    level: series.level,
    episodes: series.episodes.length,
    scenes,
    words,
    startsAt: SEASON_TWO_STARTS[series.id] ?? null,
    neighbour:
      other && first
        ? {
            seriesId: other.id,
            passageId: first,
            title: other.title[locale ?? "en"],
            level: other.level,
          }
        : null,
  };
}
