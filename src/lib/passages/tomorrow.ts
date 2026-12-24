import { SERIES_GUESSES } from "@/data/passages/series-guesses";
import { guessAfter } from "@/lib/passages/series-guess";
import { PASSAGE_SERIES, episodeOf } from "@/lib/passages/series";
import { DEFAULT_SCENE_ACCENT, SERIES_ACCENT } from "@/lib/passages/series-art";
import { SCENE_GROUNDS } from "@/lib/phone-visual/scene-grounds";
import { sceneUrl } from "@/lib/phone-visual/scene-url";

/**
 * «Tomorrow's picture» (permission tomorrowPicture): the next episode's drawing is covered, and each of
 * the day's three tasks (listen, write, words) uncovers a third of it. Pure: no screen, no database.
 */

export interface TomorrowEpisode {
  /** The episode just studied, and the one whose picture it is. */
  after: string;
  next: string;
  seriesTitle: string;
  /** The next episode's number in the season. */
  number: number;
  total: number;
  title: string;
  picture: string;
  /** A line of the next episode around its hidden word. */
  teaser: { before: string; after: string };
}

/** The next episode's drawing, or null for one that has none. */
export function tomorrowPicture(after: string): string | null {
  const next = guessAfter(after)?.next;
  if (!next) return null;
  for (const series of PASSAGE_SERIES) {
    const index = series.episodes.findIndex((episode) => episode.passageId === next);
    if (index < 0) continue;
    return SCENE_GROUNDS[`${series.id}-${index + 1}`] ? sceneUrl(series.id, index + 1) : null;
  }
  return null;
}

/** The episode's series' own calm colour, for the buttons (the one its writing screen has). */
export function seriesAccent(passageId: string): string {
  const series = PASSAGE_SERIES.find((one) =>
    one.episodes.some((episode) => episode.passageId === passageId),
  );
  return (series && SERIES_ACCENT[series.id]) || DEFAULT_SCENE_ACCENT;
}

/** What comes after this episode, or null when nothing does (a season's end, a text in no series). */
export function tomorrowEpisode(after: string): TomorrowEpisode | null {
  const guess = guessAfter(after);
  const picture = tomorrowPicture(after);
  const place = guess && episodeOf(guess.next, null);
  if (!guess || !picture || !place) return null;
  return {
    after,
    next: guess.next,
    seriesTitle: place.seriesTitle,
    number: place.number,
    total: place.total,
    title: guess.nextTitle,
    picture,
    teaser: guess.teaser,
  };
}

/** Fewer learners than this say nothing about what people think, so nothing is shown. */
export const MIN_VOTERS = 20;

/**
 * How the learners' guesses divide, in whole percents that add up to 100, in the order of the episode's
 * own answers. `rows` newest first: a learner who guessed twice counts once, with the newest. Null when
 * too few have guessed.
 */
export function guessShares(
  after: string,
  rows: readonly { userId: string | null; word: unknown }[],
): number[] | null {
  const options = SERIES_GUESSES.find((guess) => guess.after === after)?.options;
  if (!options) return null;
  const seen = new Set<string>();
  const counts = options.map(() => 0);
  for (const { userId, word } of rows) {
    const index = options.findIndex((option) => option.word === word);
    if (!userId || index < 0 || seen.has(userId)) continue;
    seen.add(userId);
    counts[index]! += 1;
  }
  if (seen.size < MIN_VOTERS) return null;
  const exact = counts.map((count) => (count * 100) / seen.size);
  const shares = exact.map(Math.floor);
  const left = 100 - shares.reduce((sum, share) => sum + share, 0);
  exact
    .map((share, index) => ({ index, rest: share - Math.floor(share) }))
    .sort((a, b) => b.rest - a.rest)
    .slice(0, left)
    .forEach(({ index }) => (shares[index]! += 1));
  return shares;
}

/** The address of a step of this episode's day. Only an admin's `episode` is listened to (see scene-load.ts). */
export function dayStepHref(step: "scene" | "words" | "end", episode: string): string {
  return `/learn/today/${step}?${step === "end" ? "words=1&" : ""}episode=${encodeURIComponent(episode)}`;
}
