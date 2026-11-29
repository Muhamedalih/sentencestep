import { SeriesEpisodeView, SeriesWordsOverview } from "@/components/words/series-words-view";
import type { SupportLocale } from "@/lib/i18n/locales";
import { loadEpisodeWords, loadSeriesShelves, withSeriesVoice } from "@/lib/words-series/load";

/**
 * The series tab's body: the open episode (only one the learner finished) or every shelf. The
 * caller checks the permission and the sign-in.
 */
export async function SeriesWordsTab({
  userId,
  locale,
  episode,
}: {
  userId: string;
  locale: SupportLocale | null;
  episode?: unknown;
}) {
  const shelves = await loadSeriesShelves(userId, locale);

  for (const shelf of shelves) {
    const open = shelf.finished.find((entry) => entry.passageId === episode);
    if (!open) continue;
    const found = await loadEpisodeWords(open.passageId, locale);
    if (!found) break;
    return (
      <SeriesEpisodeView
        seriesTitle={shelf.title}
        number={open.number}
        episode={{ ...found, words: await withSeriesVoice(found.words) }}
        locale={locale}
      />
    );
  }

  const counts = Object.fromEntries(
    await Promise.all(
      shelves
        .flatMap((shelf) => shelf.finished)
        .map(async ({ passageId }) => {
          const found = await loadEpisodeWords(passageId, locale);
          return [passageId, found?.words.length ?? 0] as const;
        }),
    ),
  );
  return <SeriesWordsOverview shelves={shelves} counts={counts} locale={locale} />;
}
