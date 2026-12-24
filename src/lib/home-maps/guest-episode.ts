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

/**
 * The day on a visitor's laptop Home (permission laptopVisual), where the tasks are links: the first one
 * (the episode, or a story) opens at once outside the day's run, which needs an account; the steps that
 * live under /learn/today lead to the free account first, then to that step.
 */
export function guestLaptopDay(day: DailyQuestsPayload | null): DailyQuestsPayload | null {
  return (
    day && {
      ...day,
      quests: day.quests.map((quest) =>
        quest.today?.href
          ? { ...quest, today: { ...quest.today, href: guestTaskHref(quest.today.href) } }
          : quest,
      ),
    }
  );
}

export function guestTaskHref(href: string): string {
  if (href.startsWith("/learn/today/")) return `/register?next=${encodeURIComponent(href)}`;
  const [path, query = ""] = href.split("?");
  const params = new URLSearchParams(query);
  params.delete("today");
  const rest = params.toString();
  return rest ? `${path}?${rest}` : path!;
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
