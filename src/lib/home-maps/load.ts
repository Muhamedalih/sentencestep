import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getFeatureConfig } from "@/lib/features/queries";
import {
  levelOfCefr,
  mapLevel,
  pinStops,
  seriesTextStops,
  type MapLevel,
  type MapSeries,
  type MapStop,
} from "@/lib/home-maps/model";
import { stopItems, type StopItem } from "@/lib/home-maps/stop-items";
import { orderedVideos } from "@/lib/home-maps/videos";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import type { SupportLocale } from "@/lib/i18n/locales";
import {
  fetchPassageProgress,
  fetchPassageSummaries,
  fetchSeriesEpisodeCards,
} from "@/lib/passages/queries";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { fetchFinishedVideoIds } from "@/lib/supabase/queries/video-finishes";
import { getVideoArrangement } from "@/lib/video-dictation/arrangement-store";
import type { LessonUnit } from "@/types/content";

/**
 * What the phone's series map (permission phoneTwoMaps) is drawn from. Home has read nearly all of it
 * already in the same request (the learner's passage progress, their finished videos, the stories), and
 * the episode cards, the texts and the videos are the same for everyone and kept between requests, so
 * a visit adds no read of its own to the database. Never throws: a failure gives an empty map, and the
 * tab then shows the day's box alone.
 */

export interface SeriesMapData {
  series: MapSeries[];
  /**
   * The stops of every series' path, by series id: texts from Passages at the series' own level, with
   * what an Admin chose by hand in its place. A series not here has no stops.
   */
  stops: Record<string, (MapStop | null)[]>;
  own: MapLevel;
  /** Premium episodes open for this viewer. */
  opensAll: boolean;
  /** An Admin (not looking as a learner) can change the stops. */
  canArrange: boolean;
}

const EMPTY: SeriesMapData = {
  series: [],
  stops: {},
  own: 1,
  opensAll: false,
  canArrange: false,
};

export async function loadSeriesMap(args: {
  /** Null for a visitor without an account (the guest Home): nothing of theirs is read, nothing is done. */
  userId: string | null;
  locale: SupportLocale | null;
  startingLevel: number | null;
  stories: readonly LessonUnit[];
  finishedStoryIds: readonly string[];
  videosOpen: boolean;
  /** The stops between episodes (permission mapStops); closed, the path is the episodes alone. */
  stopsOpen: boolean;
}): Promise<SeriesMapData> {
  try {
    const [cards, progress, texts, videoIds, arrangement, admin, learnerView, premium, config] =
      await Promise.all([
        fetchSeriesEpisodeCards(),
        args.userId ? fetchPassageProgress(args.userId) : Promise.resolve([]),
        fetchPassageSummaries(),
        args.userId ? fetchFinishedVideoIds(args.userId) : Promise.resolve(null),
        // Videos are read only for a stop an Admin chose by hand (the automatic stops are texts).
        args.videosOpen && args.stopsOpen ? getVideoArrangement() : Promise.resolve(null),
        isAdmin(),
        isLearnerViewOn(),
        hasPremiumAccess(),
        getFeatureConfig(),
      ]);
    const ownAdmin = admin && !learnerView;
    const opensAll = ownAdmin || premium;
    const own = mapLevel(args.startingLevel);
    const finished = new Set(
      progress.flatMap((entry) => (entry.completedAt ? [entry.passageId] : [])),
    );
    const cardOf = new Map(cards.map((card) => [card.id, card]));

    const series: MapSeries[] = PASSAGE_SERIES.flatMap((entry) => {
      const episodes = entry.episodes.flatMap(({ passageId }, index) => {
        const card = cardOf.get(passageId);
        // A draft is an admin's alone.
        if (!card || (!card.published && !ownAdmin)) return [];
        return [
          {
            number: index + 1,
            passageId,
            title: args.locale === "ar" ? card.titleAr : card.title,
            isFree: card.isFree,
            done: finished.has(passageId),
          },
        ];
      });
      if (episodes.length === 0) return [];
      return [
        {
          id: entry.id,
          cefr: entry.level,
          level: levelOfCefr(entry.level),
          title: entry.title[args.locale ?? "en"],
          total: entry.total,
          episodes,
        },
      ];
    });

    if (!args.stopsOpen) return { ...EMPTY, series, own, opensAll };

    // What the learner can open comes first, so a stop is never a closed door while there is an open one.
    const openFirst = <T extends { isFree: boolean }>(items: T[]) =>
      opensAll
        ? items
        : [...items.filter((one) => one.isFree), ...items.filter((one) => !one.isFree)];
    const storyDone = new Set(args.finishedStoryIds);
    const videoDone = new Set(videoIds ?? []);
    const isDone = (item: StopItem) => {
      if (item.kind === "story") return storyDone.has(item.id);
      return item.kind === "video" ? videoDone.has(item.id) : finished.has(item.id);
    };
    const toStop = (item: StopItem): MapStop => ({
      kind: item.kind,
      href: item.href,
      title: item.title,
      isFree: item.isFree,
      done: isDone(item),
    });
    const textStops = openFirst(texts).map((text) => ({
      cefr: text.level,
      level: levelOfCefr(text.level),
      stop: {
        kind: "text" as const,
        href: `/learn/passages/${text.id}`,
        title: args.locale === "ar" && text.titleAr ? text.titleAr : text.title,
        isFree: text.isFree,
        done: finished.has(text.id),
      },
    }));
    const stops = seriesTextStops(series, textStops);

    // A stop an Admin chose by hand stands in its place (a story or a video too).
    const chosen = series.filter(({ id }) => config.mapStops[id]);
    if (chosen.length > 0) {
      const items = stopItems({
        stories: args.stories,
        videos: args.videosOpen ? orderedVideos(arrangement) : [],
        texts,
      });
      const itemOf = new Map(items.map((item) => [item.key, item]));
      for (const { id } of chosen) {
        stops[id] = pinStops(stops[id] ?? [], config.mapStops[id]!, (key) => {
          const item = itemOf.get(key);
          return item ? toStop(item) : null;
        });
      }
    }
    return { series, stops, own, opensAll, canArrange: ownAdmin };
  } catch (error) {
    console.error("[home-maps] loadSeriesMap failed", error);
    return EMPTY;
  }
}
