import { cookies } from "next/headers";

import { getAccessState } from "@/lib/billing/access";
import { getLessonSummaries } from "@/lib/content";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { fetchActivityRange } from "@/lib/features/activity-queries";
import { fetchBadgeMetrics, fetchEarnedBadges } from "@/lib/features/badge-queries";
import { EMPTY_BADGE_METRICS } from "@/lib/features/badges";
import type { StreakCalendarData } from "@/lib/features/calendar-actions";
import { PASSAGE_BADGE_IDS } from "@/lib/features/catalog";
import type { EffectiveFeatures } from "@/lib/features/config";
import { localISODateInTimeZone, TIMEZONE_COOKIE } from "@/lib/features/learner-date";
import { addDays, daysBetween } from "@/lib/features/streak-freeze";
import type { SupportLocale } from "@/lib/i18n/locales";
import { nextStory } from "@/lib/phone-visual/next-story";
import { firstWeekdayOf } from "@/lib/phone-visual/week";
import { storiesForViewer } from "@/lib/stories/viewer-order";
import { fetchLessonSentenceStats } from "@/lib/supabase/queries/content";
import { fetchProfileCreatedAt, fetchProfileStartingLevel } from "@/lib/supabase/queries/profile";
import { fetchUserProgress } from "@/lib/supabase/queries/progress";
import { knownVideoIds } from "@/lib/supabase/queries/video-finishes";
import { fetchWordProgressDated } from "@/lib/supabase/queries/word-progress";
import { countFinishedVideos } from "@/lib/video-dictation/finishes";
import { getWordGroupSummaries } from "@/lib/word-lists";

import { tallyLearned } from "./learned";
import { medalsOf, type Medal } from "./medals";
import {
  countFinishedPassages,
  countPractisedDays,
  countSavedWords,
  fetchCountedFrom,
  fetchGoals,
  fetchStudySeconds,
  fetchSubscribedSince,
  fetchVideoFinishes,
} from "./queries";
import {
  compareWeeks,
  daysOf,
  goalOf,
  weekAround,
  weekGoalOf,
  type GoalChoice,
  type ProgressDay,
  type ProgressWeek,
  type WeekGoal,
} from "./week";

/** A subscriber is reminded of what they learned in the last days of their subscription. */
export const RENEW_DAYS = 5;

/** The states an admin may look at with ?show=, over their own numbers: a first week, a reached goal (with a subscription and without) and a subscription about to end. */
export const PROGRESS_TRIALS = ["new", "done", "free", "renew"] as const;
export type ProgressTrial = (typeof PROGRESS_TRIALS)[number];

export type TotalKey = "words" | "sentences" | "stories" | "videos";

export interface ProgressPageData {
  week: ProgressWeek;
  days: ProgressDay[];
  today: string;
  goal: GoalChoice;
  nextGoal: GoalChoice | null;
  seconds: number;
  compare: ReturnType<typeof compareWeeks>;
  /** A number that could not be read is left out. */
  totals: { key: TotalKey; value: number; fresh: number }[];
  medals: Medal[];
  /** Once the week's goal is reached: the next story, or the next locked one for a learner without a subscription. */
  next: { kind: "story"; id: string; title: string } | { kind: "locked"; ownLevel: boolean } | null;
  /** `learned` is null when the subscription has no beginning to count from. */
  renew: {
    daysLeft: number;
    learned: { words: number; stories: number; days: number } | null;
  } | null;
}

/** A part that fails is left out of the page and never takes it down. */
async function quiet<T>(what: string, read: () => Promise<T>, otherwise: T): Promise<T> {
  try {
    return await read();
  } catch (error) {
    console.error(`[progress-page] ${what} failed`, error);
    return otherwise;
  }
}

/** The learner's own calendar: today, and the day a moment fell on. */
export async function learnerCalendar(): Promise<{
  today: string;
  dayOf: (moment: string) => string;
}> {
  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const dayOf = (moment: string) =>
    localISODateInTimeZone(timeZone, new Date(moment)) ??
    new Date(moment).toISOString().slice(0, 10);
  return { today: dayOf(new Date().toISOString()), dayOf };
}

/** This week as the page and a new goal both see it. */
export async function loadWeek(
  userId: string,
  locale: SupportLocale | null,
  trial?: ProgressTrial,
) {
  const { today, dayOf } = await learnerCalendar();
  // Two weeks back covers this week and the one before, wherever the week begins.
  const from = addDays(today, -14);
  const [created, activity, seconds, goals] = await Promise.all([
    quiet("the account's age", () => fetchProfileCreatedAt(userId), null),
    quiet("the practised days", () => fetchActivityRange(userId, from, today), []),
    quiet("the minutes", () => fetchStudySeconds(userId, from), new Map<string, number>()),
    quiet("the goal", () => fetchGoals(userId), []),
  ]);
  const joined = trial === "new" ? today : created ? dayOf(created) : null;
  const week = weekAround(today, firstWeekdayOf(locale), joined);
  const practised = new Set(activity.filter((day) => day.kind === "active").map((day) => day.day));
  const days = daysOf(week, today, practised, seconds);
  return { today, dayOf, week, days, seconds, ...goalOf(goals, week) };
}

/**
 * The week and its goal without the minutes, for Home's strip and the flame page: two one-row reads, and
 * the practised days when the caller has not read them. Throws; the caller then shows no goal at all.
 */
export async function loadWeekGoal(input: {
  userId: string;
  locale: SupportLocale | null;
  /** The practised days of the last week, or null to read them here. */
  practised: Promise<readonly string[] | null>;
  /** A lesson was just finished: today counts, whether its row is written yet or not. */
  todayCounts?: boolean;
}): Promise<WeekGoal> {
  const { userId, locale } = input;
  const { today, dayOf } = await learnerCalendar();
  const [created, practised, goals] = await Promise.all([
    fetchProfileCreatedAt(userId),
    input.practised.then(
      async (known) =>
        known ??
        (await fetchActivityRange(userId, addDays(today, -6), today))
          .filter((day) => day.kind === "active")
          .map((day) => day.day),
    ),
    fetchGoals(userId),
  ]);
  const week = weekAround(today, firstWeekdayOf(locale), created ? dayOf(created) : null);
  const done = new Set(input.todayCounts ? [...practised, today] : practised);
  return weekGoalOf(daysOf(week, today, done, new Map()), goalOf(goals, week).goal);
}

/** The strip under Home's stage, over the days Home already reads for the streak. Null (no strip) when a read fails. */
export function loadHomeWeek(
  userId: string,
  locale: SupportLocale | null,
  streak: Promise<StreakCalendarData | null>,
): Promise<WeekGoal | null> {
  const practised = streak.then(
    (calendar) =>
      calendar?.days.filter((day) => day.kind === "active").map((day) => day.day) ?? null,
  );
  return quiet<WeekGoal | null>(
    "Home's week",
    () => loadWeekGoal({ userId, locale, practised }),
    null,
  );
}

/** Everything «تقدّمي» shows (permission progressPage), in the learner's own calendar. */
export async function loadProgressPage(input: {
  userId: string;
  locale: SupportLocale | null;
  features: EffectiveFeatures;
  admin: boolean;
  trial?: ProgressTrial;
}): Promise<ProgressPageData> {
  const { userId, locale, features, trial } = input;
  const [now, access, countedFrom, progress, words, videos, videoIds, road, topics, medals] =
    await Promise.all([
      loadWeek(userId, locale, trial),
      getAccessState(),
      quiet("the first counted day", () => fetchCountedFrom(userId), null),
      quiet("the finished lessons", () => fetchUserProgress(userId), []),
      quiet("the learned words", () => fetchWordProgressDated(userId), []),
      quiet("the finished videos", () => fetchVideoFinishes(userId), null),
      quiet("the videos", () => knownVideoIds(), new Set<string>()),
      getWordsRoad(),
      quiet("the topics", () => getWordGroupSummaries(locale ?? undefined), []),
      loadMedals(userId, features),
    ]);
  const { today, dayOf, week, goal } = now;
  const days = now.days.map((day, index) =>
    (trial === "done" || trial === "free") && index < goal
      ? { ...day, state: "done" as const }
      : day,
  );

  const finished = progress.flatMap((row) =>
    row.completed_at
      ? [{ mode: row.mode, lessonId: row.lesson_id, day: dayOf(row.created_at) }]
      : [],
  );
  const read = await fetchLessonSentenceStats([
    ...new Set(finished.map((lesson) => lesson.lessonId)),
  ]);
  const stats = read.size > 0 || finished.length === 0 ? read : null;
  const wordDays = words.map((word) => ({ id: word.wordId, day: dayOf(word.firstAt) }));
  const videoDays = videos?.map((video) => ({ id: video.videoId, day: dayOf(video.at) }));
  /** What was learned by the morning of `day` (null: until now). */
  const learnedBefore = (day: string | null) => ({
    ...tallyLearned({
      finished: finished.filter((lesson) => !day || lesson.day < day),
      stats,
      wordIds: wordDays.filter((word) => !day || word.day < day).map((word) => word.id),
      topics,
      road,
    }),
    videos: videoDays
      ? countFinishedVideos(
          videoDays.filter((video) => !day || video.day < day).map((video) => video.id),
          videoIds,
        )
      : null,
  });
  const all = learnedBefore(null);
  const before = learnedBefore(week.start);
  const totals = (["words", "sentences", "stories", "videos"] as const).flatMap((key) => {
    const value = all[key];
    return value === null ? [] : [{ key, value, fresh: value - (before[key] ?? value) }];
  });

  const sum = (list: Iterable<number>) => [...list].reduce((total, one) => total + one, 0);
  const lastStart = addDays(week.start, -7);
  const thisWeek = sum(days.map((day) => day.seconds));
  const lastWeek = sum(
    [...now.seconds].filter(([day]) => day >= lastStart && day < week.start).map(([, s]) => s),
  );
  const done = days.filter((day) => day.state === "done").length;
  const opensAll = trial !== "free" && (access.isPremium || input.admin);

  const endsAt =
    trial === "renew"
      ? new Date(Date.now() + RENEW_DAYS * 86_400_000).toISOString()
      : access.isPremium
        ? access.expiresAt
        : null;
  const daysLeft = endsAt ? daysBetween(today, dayOf(endsAt)) : null;

  const [next, renew] = await Promise.all([
    done >= goal || trial === "done" || trial === "free"
      ? quiet("the next story", () => pickNext({ userId, locale, opensAll, finished }), null)
      : null,
    daysLeft !== null && daysLeft >= 0 && daysLeft <= RENEW_DAYS
      ? quiet<ProgressPageData["renew"]>(
          "the subscription's days",
          async () => {
            const since =
              (await fetchSubscribedSince(userId)) ??
              (trial === "renew" ? new Date(Date.now() - 30 * 86_400_000).toISOString() : null);
            if (!since) return { daysLeft, learned: null };
            const start = dayOf(since);
            const then = learnedBefore(start);
            return {
              daysLeft,
              learned: {
                words: all.words - then.words,
                stories: all.stories - then.stories,
                days: await countPractisedDays(userId, start),
              },
            };
          },
          { daysLeft, learned: null },
        )
      : null,
  ]);

  return {
    week,
    days,
    today,
    goal,
    nextGoal: now.next,
    seconds: thisWeek,
    compare: compareWeeks({ week, thisWeek, lastWeek, countedFrom }),
    totals,
    medals,
    next,
    renew,
  };
}

async function loadMedals(userId: string, features: EffectiveFeatures): Promise<Medal[]> {
  const [metrics, given, passagesFinished, savedWords] = await Promise.all([
    quiet("the achievements' numbers", () => fetchBadgeMetrics(), EMPTY_BADGE_METRICS),
    quiet("the achievements", () => fetchEarnedBadges(userId), []),
    quiet("the finished texts", () => countFinishedPassages(userId), 0),
    quiet("the saved words", () => countSavedWords(userId), 0),
  ]);
  const anySection = (sections: Record<string, boolean>) => Object.values(sections).some(Boolean);
  // One the learner cannot earn, because its feature is closed to them, is not shown.
  const hidden = new Set<string>([
    ...features.badges.disabled,
    ...(features.passages.enabled ? [] : PASSAGE_BADGE_IDS),
    ...(anySection(features.dictation.sections) ? [] : ["firstDictation"]),
    ...(anySection(features.fromMemory.sections) ? [] : ["firstFromMemory"]),
    ...(anySection(features.personalCards.saveSections) ? [] : ["firstCard"]),
    ...(features.dailySession.enabled ? [] : ["firstDailySession"]),
    ...(features.quests.enabled ? [] : ["questDay"]),
  ]);
  return medalsOf({
    metrics,
    given: new Set(given.map((badge) => badge.id)),
    passagesFinished,
    savedWords,
    hidden,
  });
}

async function pickNext(input: {
  userId: string;
  locale: SupportLocale | null;
  opensAll: boolean;
  finished: readonly { mode: string; lessonId: string }[];
}): Promise<ProgressPageData["next"]> {
  const { opensAll } = input;
  const [catalog, startingLevel] = await Promise.all([
    getLessonSummaries("stories", input.locale ?? undefined),
    fetchProfileStartingLevel(input.userId),
  ]);
  const stories = await storiesForViewer(catalog, { isPremium: opensAll });
  const level = startingLevel || 1;
  const finished = new Set(
    input.finished.filter((one) => one.mode === "stories").map((one) => one.lessonId),
  );
  const story = nextStory(opensAll ? stories : stories.filter((one) => !one.isFree), {
    level,
    finished,
    opensAll: true,
  });
  if (!story) return null;
  return opensAll
    ? { kind: "story", id: story.id, title: story.title }
    : { kind: "locked", ownLevel: story.level === level };
}
