import type { SupportLocale } from "@/lib/i18n/locales";
import { localizePassage } from "@/lib/passages/localize";
import { fetchPassage, fetchPassageProgress } from "@/lib/passages/queries";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { viewerSeriesEpisodes } from "@/lib/passages/series-viewer";
import type { PassageWord } from "@/lib/passages/types";
import { seriesSpokenClips } from "@/lib/today/scene-word-clips";
import type { BankRoundWord } from "@/lib/word-bank/round";
import {
  pickSeriesRound,
  seriesRoundWord,
  seriesShelves,
  type SeriesShelf,
} from "@/lib/words-series/build";

/** The shelves of the learner's finished series episodes. A failed read gives none. */
export async function loadSeriesShelves(
  userId: string,
  locale: SupportLocale | null,
): Promise<SeriesShelf[]> {
  const [progress, episodes] = await Promise.all([
    fetchPassageProgress(userId),
    viewerSeriesEpisodes(),
  ]);
  return seriesShelves(progress, new Set(episodes.map((episode) => episode.id)), locale);
}

/** How many series this learner finished, of all the series they are shown (permission phoneVisual). */
export async function countSeriesFinished(
  userId: string,
  locale: SupportLocale | null,
): Promise<{ done: number; total: number }> {
  const [shelves, episodes] = await Promise.all([
    loadSeriesShelves(userId, locale),
    viewerSeriesEpisodes(),
  ]);
  const shown = new Set(episodes.map((episode) => episode.id));
  return {
    done: shelves.filter((shelf) => shelf.finished.length >= shelf.total).length,
    total: PASSAGE_SERIES.filter((series) =>
      series.episodes.some((episode) => shown.has(episode.passageId)),
    ).length,
  };
}

export interface SeriesEpisodeWords {
  passageId: string;
  title: string;
  words: PassageWord[];
}

/**
 * One episode's title and words, the meanings in the learner's language (a learner with no
 * translation of their own reads the English line alone). The caller MUST have checked that the
 * learner finished the episode (it is on one of their shelves).
 */
export async function loadEpisodeWords(
  passageId: string,
  locale: SupportLocale | null,
): Promise<SeriesEpisodeWords | null> {
  const found = await fetchPassage(passageId);
  if (!found) return null;
  const { passage, available } = localizePassage(found, undefined, locale);
  return {
    passageId,
    title: passage.title,
    words:
      available || !locale ? passage.words : passage.words.map((word) => ({ ...word, hintAr: "" })),
  };
}

/** The words with the series' own voice (Emma) where she has them. */
export async function withSeriesVoice(words: readonly PassageWord[]): Promise<PassageWord[]> {
  const clips = await seriesSpokenClips(words.map((word) => word.word));
  return words.map((word) => ({ ...word, audioUrl: clips[word.word] ?? word.audioUrl }));
}

/** One review round from the given finished episodes. */
export async function loadSeriesRound(
  finished: readonly { passageId: string; completedAt: string }[],
  locale: SupportLocale | null,
): Promise<BankRoundWord[]> {
  const episodes = await Promise.all(
    finished.map(async ({ passageId, completedAt }) => {
      const episode = await loadEpisodeWords(passageId, locale);
      return (
        episode?.words.map((word) =>
          seriesRoundWord(word, { passageId, title: episode.title, completedAt }),
        ) ?? []
      );
    }),
  );
  const round = pickSeriesRound(episodes.flat());
  const clips = await seriesSpokenClips(round.map((word) => word.word));
  return round.map((word) => ({ ...word, audioUrl: clips[word.word] ?? word.audioUrl }));
}
