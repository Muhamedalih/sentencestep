import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { DailyRuleRunner } from "@/components/today/daily-rule-runner";
import { ladderForLevel, languageOfRuleId, ruleLevelLabel } from "@/lib/daily-rule/levels";
import { loadPracticeVisit, loadRuleVisit } from "@/lib/daily-rule/load";
import { teachFor } from "@/lib/daily-rule/teach";
import { TIMEZONE_COOKIE, localISODateInTimeZone } from "@/lib/features/learner-date";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import { rulesLevel } from "@/lib/level-test/reading";
import { getCurrentUser } from "@/lib/supabase/auth";
import { wordStopFromParam } from "@/lib/word-stops";
import { wordStopStrings } from "@/lib/word-stops/strings";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// What is due changes with every answer, and it is per learner.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Today's session");

/**
 * The rule of the day ("Rule of the day" permission). Three ways in:
 * - `from=<story id>`: the new rule comes from that story (its level picks the ladder), and an earlier
 *   rule that is due may be asked too. Alone, on to the words step; with `daily=1` (the day's last row on
 *   Home, after the words) back to Home.
 * - `daily=1`: the optional row on Home. Without `from=` the new rule comes from the learner's own finished
 *   texts at their level, and an earlier rule that is due may be asked too. Then back to Home.
 * - `recall=1`: from the end of Today, after the last step, when a rule is due and nothing was asked today
 *   yet. Only the earlier-rule question(s), then on to the finish screen.
 * - `redo=1` (with `daily=1`): the repeat button of the day's row once it is answered: what was taught and
 *   asked today, again, from the same texts. Nothing is recorded; then back to Home.
 * - `practice=<rule id>`: from the rule library, a practice of one rule the learner has met: three sentences of
 *   their own finished texts that show it (or three of the rule's prepared sentences when those texts hold fewer),
 *   typed one after the other. Nothing is recorded; then back to the library. A rule with neither goes back to
 *   the rule's page, which says so.
 * Nothing to show (no ladder at this level, a story with no usable text, nothing due), or the permission
 * closed, or signed out: straight on to where the card would have gone, instead of an empty card.
 */
export default async function TodayRulePage({
  searchParams,
}: {
  searchParams: Promise<{
    from?: string;
    recall?: string;
    daily?: string;
    redo?: string;
    practice?: string;
    back?: string;
    stop?: string;
  }>;
}) {
  const [features, user, locale, language] = await Promise.all([
    getEffectiveFeatures(),
    getCurrentUser(),
    getLocale(),
    getLearnLanguage(),
  ]);
  if (!features.rollouts.dailyRule || !features.rollouts.todaySession || !user) redirect("/learn");

  const { from, recall, daily, redo, practice, back, stop } = await searchParams;
  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const todayISO = localISODateInTimeZone(timeZone) ?? todayLocalISODate();

  if (typeof practice === "string" && practice.length > 0) {
    const fromStop = features.rollouts.wordStops ? wordStopFromParam(stop, practice) : null;
    const practiceVisit = await loadPracticeVisit({
      userId: user.id,
      todayISO,
      ruleId: practice,
    });
    const practiceLadder = practiceVisit
      ? ladderForLevel(practiceVisit.level, languageOfRuleId(practice))
      : null;
    if (!practiceVisit || !practiceLadder) {
      redirect(`/learn/rules/${encodeURIComponent(practice)}?practice=none`);
    }
    return (
      <DailyRuleRunner
        visit={practiceVisit}
        todayISO={todayISO}
        locale={locale}
        // A practice opened from a grammar stop of the words map ends back at that stop.
        continueHref={fromStop?.href ?? "/learn/rules"}
        backLabel={fromStop ? wordStopStrings(locale).backToStop : undefined}
        ladderSize={practiceLadder.length}
        levelLabel={ruleLevelLabel(practiceVisit.level, features.rollouts.levelNames)}
        practice
      />
    );
  }

  const progress = await fetchProgressCached(todayISO).catch(() => null);
  // The German course starts at A1 for everyone: the starting level is an English one.
  const level =
    language === "de"
      ? 1
      : rulesLevel(features.rollouts.levelTest, user?.levelTest, progress?.startingLevel);
  const dailyMode = daily === "1";
  const redoMode = redo === "1";
  const fromStory =
    language !== "de" && recall !== "1" && typeof from === "string" && from.length > 0;
  // `back=rules`: the lesson was started from the rule library («التالية» card), so it ends there.
  const onward = dailyMode
    ? back === "rules"
      ? "/learn/rules"
      : "/learn"
    : fromStory
      ? "/learn/today/go?step=words"
      : "/learn/today/end";

  let visit = await loadRuleVisit({
    userId: user.id,
    todayISO,
    storyId: fromStory ? from! : null,
    locale,
    level,
    daily: dailyMode && !fromStory,
    redo: redoMode,
    language,
  });
  // The day's row names the story finished today, whose sentences may not be askable (no stored
  // recording): then the day's rule comes from the learner's own finished texts, as the row does without one.
  if (!visit && dailyMode && fromStory) {
    visit = await loadRuleVisit({
      userId: user.id,
      todayISO,
      storyId: null,
      locale,
      level,
      daily: true,
      redo: redoMode,
      language,
    });
  }
  const ladder = visit ? ladderForLevel(visit.level, language) : null;
  if (!visit || !ladder) redirect(onward);

  return (
    <DailyRuleRunner
      visit={visit}
      todayISO={todayISO}
      locale={locale}
      continueHref={onward}
      learnTeach={visit.learn ? teachFor(visit.learn.ruleId) : undefined}
      ladderSize={ladder.length}
      levelLabel={ruleLevelLabel(visit.level, features.rollouts.levelNames)}
      daily={dailyMode}
      redo={redoMode}
      libraryHref="/learn/rules"
    />
  );
}
