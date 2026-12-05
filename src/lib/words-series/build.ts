/**
 * «المسلسلات», the series tab of the one Words page (permission seriesWords): the words of the series
 * episodes the learner has FINISHED, shelved by series, and a review round made of them. Nothing is
 * stored for it: a finished episode (passage_progress) is what puts its words here, so episodes
 * finished before the tab existed count too. Pure: the loader (load.ts) reads, this shelves.
 */

import type { SupportLocale } from "@/lib/i18n/locales";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import type { PassageProgress, PassageWord } from "@/lib/passages/types";
import { blankWord, isAskable, type BankRoundWord } from "@/lib/word-bank/round";
import { BLANK_TOKEN } from "@/types/word-lists";

/** The most words one review round asks. */
export const SERIES_ROUND_SIZE = 10;

export interface SeriesShelf {
  seriesId: string;
  title: string;
  /** The level its episodes are written for. */
  level: string;
  total: number;
  /** The finished episodes, in order. */
  finished: { passageId: string; number: number; completedAt: string }[];
  /** The first shown episode not finished yet: drawn locked. Null when none is left to show. */
  nextNumber: number | null;
}

/**
 * The series with at least one finished episode. `shown` is the episodes this viewer is shown at all
 * (drafts are an admin's only).
 */
export function seriesShelves(
  progress: readonly PassageProgress[],
  shown: ReadonlySet<string>,
  locale: SupportLocale | null,
): SeriesShelf[] {
  const completed = new Map(
    progress.flatMap((row) => (row.completedAt ? [[row.passageId, row.completedAt] as const] : [])),
  );
  return PASSAGE_SERIES.flatMap((series) => {
    const episodes = series.episodes.map((episode, index) => ({
      passageId: episode.passageId,
      number: index + 1,
    }));
    const finished = episodes.flatMap((episode) => {
      const completedAt = completed.get(episode.passageId);
      return completedAt && shown.has(episode.passageId) ? [{ ...episode, completedAt }] : [];
    });
    if (finished.length === 0) return [];
    const next = episodes.find(
      (episode) => shown.has(episode.passageId) && !completed.has(episode.passageId),
    );
    return [
      {
        seriesId: series.id,
        title: series.title[locale ?? "en"],
        level: series.level,
        total: series.total,
        finished,
        nextNumber: next?.number ?? null,
      },
    ];
  });
}

/** One episode's word as the review screen asks it: its meaning and its line with the word left out. */
export function seriesRoundWord(
  word: PassageWord,
  episode: { passageId: string; title: string; completedAt: string },
): BankRoundWord {
  const spelled = word.word.trim().toLowerCase();
  return {
    word: spelled,
    form: "meaning",
    strength: 0,
    prompt: (word.contextEn && blankWord(word.contextEn, spelled)) || BLANK_TOKEN,
    ar: word.hintAr,
    audioUrl: word.audioUrl,
    source: "passage",
    lessonId: episode.passageId,
    lessonTitle: episode.title,
    homeSentence: word.contextEn,
    firstSeenOn: episode.completedAt.slice(0, 10),
  };
}

/** A round of at most SERIES_ROUND_SIZE words, each spelling once, in a fresh order. */
export function pickSeriesRound(
  words: readonly BankRoundWord[],
  random: () => number = Math.random,
): BankRoundWord[] {
  const unique = [...new Map(words.filter(isAskable).map((word) => [word.word, word])).values()];
  for (let index = unique.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [unique[index], unique[other]] = [unique[other]!, unique[index]!];
  }
  return unique.slice(0, SERIES_ROUND_SIZE);
}
