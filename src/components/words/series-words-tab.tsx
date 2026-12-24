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
  wide,
}: {
  userId: string;
  locale: SupportLocale | null;
  episode?: unknown;
  wide?: boolean;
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

  const finished = shelves.flatMap((shelf) => shelf.finished);
  const found = await Promise.all(
    finished.map(({ passageId }) => loadEpisodeWords(passageId, locale)),
  );
  // One read of the series voice for every word shown.
  const voiced = await withSeriesVoice(found.flatMap((episode) => episode?.words ?? []));
  let at = 0;
  const words = Object.fromEntries(
    finished.map(({ passageId }, index) => {
      const length = found[index]?.words.length ?? 0;
      const slice = voiced.slice(at, at + length);
      at += length;
      return [passageId, slice] as const;
    }),
  );
  return <SeriesWordsOverview shelves={shelves} words={words} locale={locale} wide={wide} />;
}
