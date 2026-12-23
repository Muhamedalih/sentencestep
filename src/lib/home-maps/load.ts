import { isAdmin } from "@/lib/admin/access";
import { getCefrReading } from "@/lib/level-test/reading-server";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getFeatureConfig } from "@/lib/features/queries";
import {
  levelOfCefr,
  mapLevel,
  pinStops,
  seriesTextStops,
  withoutRepeats,
  type MapLevel,
  type MapSeries,
  type MapStop,
} from "@/lib/home-maps/model";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import type { SupportLocale } from "@/lib/i18n/locales";
import {
  fetchPassageProgress,
  fetchPassageSummaries,
  fetchSeriesEpisodeCards,
} from "@/lib/passages/queries";
import { PASSAGE_SERIES } from "@/lib/passages/series";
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
    const [cards, progress, texts, admin, learnerView, premium, config, reading] =
      await Promise.all([
        fetchSeriesEpisodeCards(),
        args.userId ? fetchPassageProgress(args.userId) : Promise.resolve([]),
        fetchPassageSummaries(),
        isAdmin(),
        isLearnerViewOn(),
        hasPremiumAccess(),
        getFeatureConfig(),
        getCefrReading(),
      ]);
    const ownAdmin = admin && !learnerView;
    const opensAll = ownAdmin || premium;
    const own = mapLevel(args.startingLevel);
    const finished = new Set(
      progress.flatMap((entry) => (entry.completedAt ? [entry.passageId] : [])),
    );
    const cardOf = new Map(cards.map((card) => [card.id, card]));

    // Someone who holds a simple conversation meets the A2 series of their box before the A1 ones.
    const a2First = reading === "a2" && args.startingLevel === 1;
    const inOrder = a2First
      ? [...PASSAGE_SERIES].sort((a, b) => Number(a.level === "A1") - Number(b.level === "A1"))
      : PASSAGE_SERIES;
    const series: MapSeries[] = inOrder.flatMap((entry) => {
      const episodes = entry.episodes.flatMap(({ passageId }, index) => {
        const card = cardOf.get(passageId);
        // A draft is an admin's alone.
        if (!card || (!card.published && !ownAdmin)) return [];
        return [
          {
            number: index + 1,
            passageId,
            title: args.locale === "ar" ? card.titleAr : card.title,
            titleEn: card.title,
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
    // A text as a chosen stop, by its saved key, with the same title and ticks as the automatic ones.
    const textOf = new Map(
      textStops.map(({ stop }) => [`text:${stop.href.split("/").pop()}`, stop]),
    );

    // A text an Admin chose by hand stands in its place; every stop is a text, so a story or a video
    // chosen before reads as the automatic text.
    const chosen = series.filter(({ id }) => config.mapStops[id]);
    if (chosen.length > 0) {
      for (const { id } of chosen) {
        stops[id] = pinStops(
          stops[id] ?? [],
          config.mapStops[id]!,
          (key) => textOf.get(key) ?? null,
        );
      }
    }
    // Only a text that is still there counts as chosen: an older story or video pick, or a text
    // gone, holds the automatic text, which may then give way to a chosen one elsewhere.
    const pinnedAt = (id: string, index: number) => {
      const pin = config.mapStops[id]?.[index];
      return typeof pin === "string" && textOf.has(pin);
    };
    return {
      series,
      stops: withoutRepeats(stops, pinnedAt),
      own,
      opensAll,
      canArrange: ownAdmin,
    };
  } catch (error) {
    console.error("[home-maps] loadSeriesMap failed", error);
    return EMPTY;
  }
}
