/**
 * The day's episode as Home's «حلقة اليوم» corner shows it (permission episodeCorner): which series the
 * day's scene belongs to, which episode it is, and the state of every episode of the season. An
 * episode opens only once the one before it is finished, and not before the day after (see
 * opensTomorrow in series-guess.ts). Pure: no screen and no database here.
 */

import { PASSAGE_SERIES } from "@/lib/passages/series";
import type { PassageProgress } from "@/lib/passages/types";

export type EpisodeState = "done" | "open" | "tomorrow" | "locked";

export interface TodayEpisodeEntry {
  number: number;
  state: EpisodeState;
  /** The written episode's passage, or null for an episode not written yet. */
  passageId: string | null;
  /** A finished episode's one-line summary in the learner's language; null for the others (never a spoiler). */
  summary: string | null;
  /** How many words of its own the episode brings (its word lesson); 0 when unknown. */
  newWords: number;
  /** Someone the learner has not met yet speaks in it. */
  newFace: boolean;
  /** The season's last episode. */
  last: boolean;
}

export interface TodayEpisode {
  seriesId: string;
  /** The day's episode, from 1. */
  number: number;
  total: number;
  /** The day's episode is finished (today). */
  finished: boolean;
  /** The question the next episode answers, or the closing line after the last one. */
  next: { en: string; ar: string; es: string; tr: string };
  /** The next written episode's passage, for the reminder; null after the last one. */
  nextPassageId: string | null;
  episodes: TodayEpisodeEntry[];
}

export interface EpisodeFacts {
  summary: string;
  summaryAr: string;
  words: number;
  speakers: readonly string[];
}

/**
 * The corner's episode for the day's scene passage, or null when it is in no series. `facts` gives
 * what is known of each written episode (its summary, its words and who speaks in it).
 */
export function todayEpisode(args: {
  passageId: string;
  progress: readonly Pick<PassageProgress, "passageId" | "completedAt">[];
  arabic: boolean;
  facts: (passageId: string) => EpisodeFacts | null;
}): TodayEpisode | null {
  const series = PASSAGE_SERIES.find((entry) =>
    entry.episodes.some((episode) => episode.passageId === args.passageId),
  );
  if (!series) return null;
  const index = series.episodes.findIndex((episode) => episode.passageId === args.passageId);
  const done = new Set(
    args.progress.flatMap((entry) => (entry.completedAt ? [entry.passageId] : [])),
  );
  const finished = done.has(args.passageId);
  const met = new Set<string>();
  const episodes: TodayEpisodeEntry[] = [];
  for (let at = 0; at < series.total; at += 1) {
    const passageId = series.episodes[at]?.passageId ?? null;
    const facts = passageId ? args.facts(passageId) : null;
    const speakers = facts?.speakers ?? [];
    const newFace = at > 0 && speakers.some((name) => !met.has(name));
    for (const name of speakers) met.add(name);
    let state: EpisodeState;
    if (at < index) state = "done";
    else if (at === index) state = finished ? "done" : "open";
    else if (at === index + 1 && finished && passageId) state = "tomorrow";
    else state = "locked";
    episodes.push({
      number: at + 1,
      state,
      passageId,
      summary: state === "done" && facts ? (args.arabic ? facts.summaryAr : facts.summary) : null,
      newWords: facts?.words ?? 0,
      newFace,
      last: at === series.total - 1,
    });
  }
  return {
    seriesId: series.id,
    number: index + 1,
    total: series.total,
    finished,
    next: series.episodes[index]!.next,
    nextPassageId: series.episodes[index + 1]?.passageId ?? null,
    episodes,
  };
}

/**
 * The episode as the corner shows it while some of the day's tasks are still left: the scene may be
 * written already, but the episode stays the open one and the next stays locked until all are done.
 */
export function holdUntilTasksDone(episode: TodayEpisode, tasksLeft: boolean): TodayEpisode {
  if (!tasksLeft || !episode.finished) return episode;
  return {
    ...episode,
    finished: false,
    episodes: episode.episodes.map((entry) => {
      if (entry.number === episode.number) return { ...entry, state: "open", summary: null };
      return entry.state === "tomorrow" ? { ...entry, state: "locked" } : entry;
    }),
  };
}
