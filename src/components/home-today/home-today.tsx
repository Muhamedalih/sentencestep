import { cookies } from "next/headers";
import { Suspense } from "react";
import type { ReactNode } from "react";

import type { LessonStatsMap } from "@/components/app/home-hero";
import { HybridMomentCard } from "@/components/hybrid/hybrid-moment-card";
import { FitHome } from "@/components/home-today/fit-home";
import { QuestsCard } from "@/components/app/quests-card";
import { StarterPathProgress } from "@/components/app/starter-path-progress";
import { HomeLessonCard } from "@/components/home-today/lesson-card";
import { PremiumStrip } from "@/components/home-today/premium-strip";
import { TodayBox } from "@/components/app/home-older";
import type { RuleRowState } from "@/components/home-today/today-box";
import { TodayEndCard } from "@/components/home-today/today-end-card";
import { UpgradeMomentDialog } from "@/components/upgrade-moments/upgrade-moment-dialog";
import type { UpgradeMoment } from "@/lib/upgrade-moments/rules";
import { HomeTopBar } from "@/components/home-today/top-bar";
import { WordDropHomeCard } from "@/components/home-today/word-drop-card";
import { WeeklyLineView } from "@/components/today/today-tasks";
import type { HomeEngagementStream } from "@/lib/features/home-engagement";
import { getEffectiveFeatures } from "@/lib/features/queries";
import type { DailyQuestsPayload } from "@/lib/features/quests";
import { isTodayMode, splitToday, testCardState } from "@/lib/today/home-layout";
import { requiredQuests, sentenceTestAvailable } from "@/lib/today/quests";
import { ruleRowLinks, ruleRowTarget } from "@/lib/daily-rule/home-row";
import { hasRuleLadder, hasRuleToTeach, languageOfRuleId, ruleById } from "@/lib/daily-rule/levels";
import { getLessonSummaries } from "@/lib/content";
import { loadTodayStoryDone } from "@/lib/today/load";
import { localISODateInTimeZone, TIMEZONE_COOKIE } from "@/lib/features/learner-date";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import { fetchLearnerRuleStates } from "@/lib/supabase/queries/learner-rules";
import { getCurrentUser, type CurrentUser } from "@/lib/supabase/auth";
import type { LessonUnit } from "@/types/content";

interface TopBarProps {
  user: CurrentUser;
  lessonStats: LessonStatsMap;
  sessionCount: number | null;
  reviewCount: number;
  /** The phone-only layout of the mobilePath permission: the totals line is left out below md:. */
  mobilePath?: boolean;
  className?: string;
}

/** The top bar waits only for the week (one cheap read, started with the page); until then it is drawn without it. */
async function TopBarSlot({ stream, ...props }: TopBarProps & { stream: HomeEngagementStream }) {
  const streak = await stream.streak;
  return <HomeTopBar {...props} today={stream.todayISO} streak={streak} />;
}

/**
 * The optional rule-of-the-day row on Home (the dailyRule permission, admins until it is opened): the
 * day's last row, after the words. It teaches the rule from the story finished today when there is one
 * with a ladder (see ruleRowTarget), and is shown only when some ladder fits; linked until today's rule is
 * answered. It is not one of the three tasks, so the ring and the day's reward do not count it.
 */
async function dailyRuleRow(open: boolean, oneName: boolean): Promise<RuleRowState | undefined> {
  if (!open) return undefined;
  const user = await getCurrentUser();
  if (!user) return undefined;
  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const todayISO = localISODateInTimeZone(timeZone) ?? todayLocalISODate();
  const [progress, storyId] = await Promise.all([
    fetchProgressCached(todayISO).catch(() => null),
    loadTodayStoryDone({ timeZone }),
  ]);
  const level = progress?.startingLevel ?? 1;
  const stories: LessonUnit[] = storyId ? await getLessonSummaries("stories").catch(() => []) : [];
  const story = stories.find((unit) => unit.id === storyId);
  const target = ruleRowTarget({
    story: story ? { id: story.id, level: story.level } : null,
    level,
    oneName,
  });
  if (!target) return undefined;
  const states = await fetchLearnerRuleStates(user.id).catch(() => []);
  const answeredToday = states.some((row) => row.lastReviewedOn === todayISO);
  // A row with nothing behind it (every rule of the course met, none due) is left out rather than shown dead.
  const dueNow = states.some((row) => row.dueOn <= todayISO);
  const teachLevel = story && hasRuleLadder(story.level) ? story.level : level;
  const toTeach = hasRuleToTeach(teachLevel, new Set(states.map((row) => row.ruleId)));
  if (!answeredToday && !dueNow && !toTeach) return undefined;
  return {
    ...ruleRowLinks(target, answeredToday),
    levelLabel: target.levelLabel,
    answeredToday,
    // English Home: German rules (permission germanTrack) live in the same table and are not counted here.
    libraryCount: states.filter(
      (row) => languageOfRuleId(row.ruleId) === "en" && ruleById(row.ruleId) !== undefined,
    ).length,
    libraryHref: "/learn/rules",
  };
}

/**
 * Today's tasks (or, once nothing is left to open, the card that says so; or, if Today could not be
 * built for this visit, the usual quests card, so the page is never empty). The day's self-test card
 * is at the box's foot: there from the first moment,
 * locked (slightly blurred, with the line that says what opens it) until the day's three tasks are
 * done, then the card itself once a test was dealt — never an empty card, and no locked one for a
 * learner the test is not open to.
 */
async function TodayBoxSlot({ quests }: { quests: Promise<DailyQuestsPayload | null> }) {
  const [payload, features] = await Promise.all([quests, getEffectiveFeatures()]);
  if (!payload) return null;
  if (payload.todayEnd) {
    return (
      <>
        <TodayEndCard end={payload.todayEnd} />
        {features.rollouts.upgradeMoments && !payload.todayEnd.premium && (
          <UpgradeMomentDialog candidates={["streak3", "tasks"]} />
        )}
      </>
    );
  }
  if (!isTodayMode(payload.quests)) return <QuestsCard payload={payload} />;
  const { tasks, test } = splitToday(payload.quests);
  const state = testCardState({ tasks, test, available: sentenceTestAvailable(features) });
  const ruleRow = await dailyRuleRow(features.rollouts.dailyRule, features.rollouts.levelNames);
  // The day's three tasks are done on the taste of the day: the moment that offers the full plan (see lib/hybrid).
  const steps = requiredQuests(payload.quests);
  // The upgrade card at a moment of progress (permission upgradeMoments): the third day in a row once
  // something was done today, and the day's tasks when all of them are. Where the taste's own card
  // already speaks for the day's end (moment D), the tasks card stays out of its way.
  const momentCandidates: UpgradeMoment[] = [];
  if (steps.some((quest) => quest.completed)) momentCandidates.push("streak3");
  if (payload.allDone && !(payload.tasteToday && features.rollouts.hybridOffers)) {
    momentCandidates.push("tasks");
  }
  return (
    <>
      {features.rollouts.upgradeMoments && momentCandidates.length > 0 && (
        <UpgradeMomentDialog candidates={momentCandidates} />
      )}
      {payload.tasteToday && payload.allDone && features.rollouts.hybridOffers && (
        <div className="mb-4">
          <HybridMomentCard
            moment="D"
            done={steps.filter((quest) => quest.completed).length}
            total={steps.length}
          />
        </div>
      )}
      <TodayBox
        payload={payload}
        test={state === "hidden" ? undefined : { state, quest: test }}
        ruleRow={ruleRow}
        cover={features.rollouts.todayCover}
        repeat={features.rollouts.todayRepeat}
      />
    </>
  );
}

/** The weekly sentence test, a card of its own under the boxes (locked until twelve story sentences, then ready; or last week's result as one quiet line). It scales with the boxes above it. */
async function WeeklySlot({ quests }: { quests: Promise<DailyQuestsPayload | null> }) {
  const payload = await quests;
  if (!payload?.weekly || !(isTodayMode(payload.quests) || payload.todayEnd)) return null;
  return (
    <div className="roomy:mt-[clamp(0.75rem,2svh,1.25rem)] roomy:[zoom:var(--home-zoom,1.1)] mt-5">
      <WeeklyLineView line={payload.weekly} className="mt-0" />
    </div>
  );
}

/**
 * Home for a learner who has the new page (permission `newHome`, which needs Today's session): one
 * calm screen — the greeting, Today's three tasks (with the day's self-test at the foot of their
 * box) beside the learner's daily lesson, and under them the weekly test card. Each part that needs the day's data streams in by itself, like the cards of
 * the current Home, so none of them holds back the rest. The banners (guest, subscription ending,
 * payment left open) are drawn by the page and sit between the top bar and the tasks.
 */
export function HomeToday({
  stream,
  user,
  lessonStats,
  sessionCount,
  reviewCount,
  units,
  isPremiumUser,
  hasWeakWords,
  banners,
  mobilePath = false,
  wordDrop = false,
  showPremiumStrip = false,
}: {
  stream: HomeEngagementStream;
  user: CurrentUser;
  lessonStats: LessonStatsMap;
  sessionCount: number | null;
  reviewCount: number;
  units: LessonUnit[];
  isPremiumUser: boolean;
  hasWeakWords: boolean;
  banners?: ReactNode;
  mobilePath?: boolean;
  /** The "wordDrop" permission, resolved for this visitor: a small card that opens the falling-words game. */
  wordDrop?: boolean;
  showPremiumStrip?: boolean;
}) {
  const topBar: TopBarProps = {
    user,
    lessonStats,
    sessionCount,
    reviewCount,
    mobilePath,
    className: "mb-6 max-sm:mb-5 roomy:mb-[clamp(0.75rem,2svh,1.5rem)]",
  };
  return (
    <>
      <Suspense fallback={<HomeTopBar {...topBar} today={stream.todayISO} streak={null} />}>
        <TopBarSlot stream={stream} {...topBar} />
      </Suspense>
      {banners}
      <FitHome>
        <div className="grid gap-5 lg:grid-cols-[1.08fr_1fr] lg:items-stretch">
          <Suspense
            fallback={
              <div
                className="bg-muted/60 min-h-[26rem] animate-pulse rounded-2xl"
                aria-hidden="true"
              />
            }
          >
            <TodayBoxSlot quests={stream.quests} />
          </Suspense>
          <div className="flex flex-col gap-3">
            <HomeLessonCard
              units={units}
              isPremiumUser={isPremiumUser}
              hasWeakWords={hasWeakWords}
              className={mobilePath ? "flex-1 max-md:hidden" : "flex-1"}
            />
            {/* Learners on the free plan keep their counter of starter lessons, small, under the card. */}
            {!isPremiumUser && <StarterPathProgress units={units} />}
            {wordDrop && <WordDropHomeCard />}
          </div>
        </div>
        <Suspense fallback={null}>
          <WeeklySlot quests={stream.quests} />
        </Suspense>
        {/* The Premium strip (permission premiumStrip), last on the page, for a learner without a subscription. */}
        {showPremiumStrip && <PremiumStrip className="mt-5" />}
      </FitHome>
    </>
  );
}
