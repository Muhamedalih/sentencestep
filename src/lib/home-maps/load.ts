import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import {
  finishedSeriesCount,
  levelOfCefr,
  mapLevel,
  pickStops,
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
import { fetchFinishedVideoIds } from "@/lib/supabase/queries/video-finishes";
import { applyLevelOrder, flattenSections } from "@/lib/video-dictation/arrange";
import { getVideoArrangement } from "@/lib/video-dictation/arrangement-store";
import { arrangeVideoLessons, getVideoLessons } from "@/lib/video-dictation/content";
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
  /** The stops of the path at the learner's own level. */
  stops: (MapStop | null)[];
  own: MapLevel;
  /** Premium episodes open for this viewer. */
  opensAll: boolean;
}

const EMPTY: SeriesMapData = { series: [], stops: [], own: 1, opensAll: false };

export async function loadSeriesMap(args: {
  userId: string;
  locale: SupportLocale | null;
  startingLevel: number | null;
  stories: readonly LessonUnit[];
  finishedStoryIds: readonly string[];
  videosOpen: boolean;
}): Promise<SeriesMapData> {
  try {
    const [cards, progress, texts, videoIds, arrangement, admin, learnerView, premium] =
      await Promise.all([
        fetchSeriesEpisodeCards(),
        fetchPassageProgress(args.userId),
        fetchPassageSummaries(),
        fetchFinishedVideoIds(args.userId),
        args.videosOpen ? getVideoArrangement() : Promise.resolve(null),
        isAdmin(),
        isLearnerViewOn(),
        hasPremiumAccess(),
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

    // What the learner can open comes first, so a stop is never a closed door while there is an open one.
    const openFirst = <T extends { isFree: boolean }>(items: T[]) =>
      opensAll
        ? items
        : [...items.filter((one) => one.isFree), ...items.filter((one) => !one.isFree)];
    const storyDone = new Set(args.finishedStoryIds);
    const videoDone = new Set(videoIds ?? []);
    const lessons = args.videosOpen ? getVideoLessons() : [];
    const lessonOf = new Map(lessons.map((lesson) => [lesson.id, lesson]));
    const stops = pickStops(
      {
        story: openFirst(
          args.stories
            .filter((story) => mapLevel(story.level) === own && story.level <= 3)
            .map((story) => ({
              kind: "story" as const,
              href: `/learn/stories/${story.id}`,
              title: story.title,
              isFree: story.isFree,
              done: storyDone.has(story.id),
            })),
        ),
        video: applyLevelOrder(
          flattenSections(arrangeVideoLessons(lessons, arrangement)),
          arrangement?.levelOrder,
        ).flatMap((id) => {
          const lesson = lessonOf.get(id);
          if (!lesson || levelOfCefr(lesson.level) !== own) return [];
          return [
            {
              kind: "video" as const,
              href: `/learn/video/${id}`,
              title: lesson.title,
              isFree: true,
              done: videoDone.has(id),
            },
          ];
        }),
        text: openFirst(
          texts
            .filter((text) => levelOfCefr(text.level) === own)
            .map((text) => ({
              kind: "text" as const,
              href: `/learn/passages/${text.id}`,
              title: text.title,
              isFree: text.isFree,
              done: finished.has(text.id),
            })),
        ),
      },
      finishedSeriesCount(series, own),
    );
    return { series, stops, own, opensAll };
  } catch (error) {
    console.error("[home-maps] loadSeriesMap failed", error);
    return EMPTY;
  }
}
