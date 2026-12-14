/**
 * The guest Home's sign-up sheet (permission guestSeriesHome) shows the day's episode: its drawing, its
 * series and its number. Built on the server from the day's tasks; null on a day without an episode.
 */

import type { DailyQuestsPayload } from "@/lib/features/quests";
import type { SupportLocale } from "@/lib/i18n/locales";
import { PASSAGE_SERIES } from "@/lib/passages/series";

export interface GuestGateEpisode {
  /** `/series-scenes/<series>-<n>.svg`. */
  art: string;
  series: string;
  number: number;
  total: number;
  /** The listening step's minutes. */
  minutes: number;
  /** Where the listening step opens: a visitor who signs up from the day's box lands there. */
  href: string | null;
}

export function guestGateEpisode(
  day: DailyQuestsPayload | null,
  locale: SupportLocale | null,
): GuestGateEpisode | null {
  const episode = day?.episode;
  if (!episode) return null;
  const series = PASSAGE_SERIES.find((entry) => entry.id === episode.seriesId);
  if (!series) return null;
  const listen = day.quests.find((quest) => quest.today?.kind === "listen");
  return {
    art: `/series-scenes/${episode.seriesId}-${episode.number}.svg`,
    series: series.title[locale ?? "en"],
    number: episode.number,
    total: episode.total,
    minutes: Math.max(1, Math.round(listen?.today?.minutes ?? 5)),
    href: listen?.today?.href ?? null,
  };
}
