/**
 * The rules of the phone's series map (permission phoneTwoMaps): which series stand under a level,
 * which of them is the path being walked, what state each episode's circle is in and which short
 * text is the stop between two episodes. Pure and client-safe: the reads are in
 * load.ts.
 */

import { NO_STOP, type StopPin } from "@/lib/home-maps/pins";
import type { PassageLevel } from "@/lib/passages/types";
import type { TodayEpisode } from "@/lib/today/episode";

/** The map's three levels: 1 is A1–A2, 2 is B1, 3 is B2 (the same three as Settings and the words). */
export type MapLevel = 1 | 2 | 3;
export const MAP_LEVELS: readonly MapLevel[] = [1, 2, 3];

/** The level chosen in Settings as one of the map's three (none chosen reads as the first, 4 as the last). */
export function mapLevel(startingLevel: number | null | undefined): MapLevel {
  if (!startingLevel || startingLevel <= 1) return 1;
  return startingLevel === 2 ? 2 : 3;
}

export function levelOfCefr(level: PassageLevel): MapLevel {
  if (level === "B1") return 2;
  return level === "B2" ? 3 : 1;
}

export interface MapEpisode {
  /** From 1. */
  number: number;
  passageId: string;
  /** In the learner's language where there is one, else in English. */
  title: string;
  /** In English, always. */
  titleEn?: string;
  isFree: boolean;
  done: boolean;
}

export interface MapSeries {
  id: string;
  cefr: PassageLevel;
  level: MapLevel;
  title: string;
  total: number;
  episodes: MapEpisode[];
}

/** "stop" is a short story, a video or a text standing between two episodes. */
export type StopKind = "story" | "video" | "text";

export interface MapStop {
  kind: StopKind;
  href: string;
  title: string;
  isFree: boolean;
  done: boolean;
}

/**
 * - done: finished.
 * - today: the day's episode, its tasks open.
 * - start: the next one of a series the learner is not on today; it opens now.
 * - tomorrow: opens the day after the one before it.
 * - premium: the next one, and it needs a subscription.
 * - later: still ahead.
 */
export type EpisodeNodeState = "done" | "today" | "start" | "tomorrow" | "premium" | "later";

export function episodeStates(
  series: MapSeries,
  day: Pick<TodayEpisode, "seriesId" | "episodes"> | null,
  opensAll: boolean,
): EpisodeNodeState[] {
  const opens = (episode: MapEpisode) => opensAll || episode.isFree;
  if (day && day.seriesId === series.id) {
    return series.episodes.map((episode) => {
      const state = day.episodes.find((entry) => entry.number === episode.number)?.state;
      if (state === "done") return "done";
      if (state === "open") return "today";
      if (state === "tomorrow") return opens(episode) ? "tomorrow" : "premium";
      return "later";
    });
  }
  let turnTaken = false;
  return series.episodes.map((episode) => {
    if (episode.done) return "done";
    if (turnTaken) return "later";
    turnTaken = true;
    return opens(episode) ? "start" : "premium";
  });
}

const isFinished = (series: MapSeries) =>
  series.episodes.length > 0 && series.episodes.every((episode) => episode.done);

/**
 * A level's series: the path being walked first (the day's series wherever it belongs when this is
 * the learner's own level, else the first one not finished), then the others, the finished ones last.
 */
export function levelSeries(
  all: readonly MapSeries[],
  level: MapLevel,
  daySeriesId: string | null,
): { active: MapSeries | null; rest: MapSeries[] } {
  const own = all.filter((series) => series.level === level);
  const day = daySeriesId ? (all.find((series) => series.id === daySeriesId) ?? null) : null;
  const active = day ?? own.find((series) => !isFinished(series)) ?? own[0] ?? null;
  const rest = own.filter((series) => series !== active);
  return {
    active,
    rest: [...rest.filter((one) => !isFinished(one)), ...rest.filter(isFinished)],
  };
}

/** What stands between episode 1 and 2, 2 and 3, and so on: always a text from Passages. */
export const STOP_ORDER: readonly StopKind[] = ["text", "text", "text", "text", "text", "text"];

/** A text from Passages that can stand as a stop, with its exact level. */
export interface TextStop {
  cefr: PassageLevel;
  level: MapLevel;
  stop: MapStop;
}

/**
 * Where `count` stops stand among a series' places, spread evenly: as many as the places, one after
 * every episode; half of them, one after every second episode; fewer, further apart.
 */
export function spreadPlaces(count: number, places: number = STOP_ORDER.length): number[] {
  const n = Math.max(0, Math.min(places, Math.floor(count)));
  return Array.from({ length: n }, (_, j) => Math.floor(((j + 0.5) * places) / n));
}

/**
 * The automatic stops of every series: texts from Passages at the series' own level only (A1 series
 * take A1 texts, B2 series B2 texts; a level with no text of its own at all shares its map level's,
 * A1 with A2), and never one text twice. The level's texts are shared out between its series in turn,
 * each a slice of its own; where a level has fewer texts than places, a series gets fewer stops,
 * spread along its path (one every two episodes, or further apart), never repeats. `texts` is in the
 * order to give them (open ones first).
 */
export function seriesTextStops(
  all: readonly Pick<MapSeries, "id" | "cefr">[],
  texts: readonly TextStop[],
): Record<string, (MapStop | null)[]> {
  const places = STOP_ORDER.length;
  const poolOf = (cefr: PassageLevel) =>
    texts.some((one) => one.cefr === cefr) ? cefr : `map-${levelOfCefr(cefr)}`;
  const pools = new Map<string, { texts: TextStop[]; series: string[] }>();
  for (const series of all) {
    const key = poolOf(series.cefr);
    let pool = pools.get(key);
    if (!pool) {
      pool = {
        texts: key.startsWith("map-")
          ? texts.filter((one) => one.level === levelOfCefr(series.cefr))
          : texts.filter((one) => one.cefr === series.cefr),
        series: [],
      };
      pools.set(key, pool);
    }
    pool.series.push(series.id);
  }
  const result: Record<string, (MapStop | null)[]> = {};
  for (const pool of pools.values()) {
    const m = pool.series.length;
    const total = Math.min(pool.texts.length, m * places);
    let from = 0;
    pool.series.forEach((id, k) => {
      const count = Math.floor(total / m) + (k < total % m ? 1 : 0);
      const slice = pool.texts.slice(from, from + count);
      from += count;
      const row: (MapStop | null)[] = Array.from({ length: places }, () => null);
      spreadPlaces(slice.length, places).forEach((at, j) => {
        row[at] = slice[j]!.stop;
      });
      result[id] = row;
    });
  }
  return result;
}

/**
 * A series' stops where an Admin chose some by hand: a chosen one stands as it is, "none" is an empty
 * place, and the rest (also a chosen one that no longer exists) keep the automatic pick of that place.
 */
export function pinStops(
  automatic: readonly (MapStop | null)[],
  places: readonly StopPin[],
  find: (key: string) => MapStop | null,
): (MapStop | null)[] {
  return STOP_ORDER.map((_, index) => {
    const pin = places[index] ?? null;
    if (pin === NO_STOP) return null;
    return (pin ? find(pin) : null) ?? automatic[index] ?? null;
  });
}

/**
 * One text stands once on the whole map: a text an Admin chose by hand (`chosen`) keeps its place,
 * and an automatic place showing the same text (in that series or another) is left empty.
 */
export function withoutRepeats(
  stops: Record<string, (MapStop | null)[]>,
  chosen: (seriesId: string, index: number) => boolean,
): Record<string, (MapStop | null)[]> {
  const taken = new Set<string>();
  for (const [id, row] of Object.entries(stops)) {
    row.forEach((stop, index) => {
      if (stop && chosen(id, index)) taken.add(stop.href);
    });
  }
  return Object.fromEntries(
    Object.entries(stops).map(([id, row]) => [
      id,
      row.map((stop, index) => {
        if (!stop || chosen(id, index)) return stop;
        if (taken.has(stop.href)) return null;
        taken.add(stop.href);
        return stop;
      }),
    ]),
  );
}

/**
 * How the stop after episode `after` (from 1) is drawn: done; the one to take now (the day's episode is
 * behind the learner and nothing more of the series opens today); open (an earlier one left behind);
 * or quiet, still ahead on the path. Every stop opens when tapped, whatever it looks like.
 */
export function stopStates(
  stops: readonly (MapStop | null)[],
  states: readonly EpisodeNodeState[],
): ("done" | "now" | "open" | "quiet")[] {
  const walked = states.filter((state) => state === "done").length;
  const waiting = !states.some((state) => state === "today" || state === "start");
  return stops.map((stop, index) => {
    if (stop?.done) return "done";
    if (index + 1 > walked) return "quiet";
    return waiting && index + 1 === walked ? "now" : "open";
  });
}
