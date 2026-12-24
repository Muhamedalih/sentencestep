import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, Home, KeyRound, SlidersHorizontal, UserRound } from "lucide-react";

import { AccountSection } from "@/components/settings/account-section";
import { DailyGoalForm } from "@/components/settings/daily-goal-form";
import { DangerZone } from "@/components/settings/danger-zone";
import { LevelProgressCard } from "@/components/settings/level-progress-card";
import { EmailPreferencesForm } from "@/components/settings/email-preferences-form";
import { PasswordForm } from "@/components/settings/password-form";
import { PushNotificationsForm } from "@/components/settings/push-notifications-form";
import { RateAppCard } from "@/components/settings/rate-app-card";
import { SettingsTabs } from "@/components/settings/settings-tabs";
import { StreakFlameTry } from "@/components/streak-flame/streak-flame-try";
import { InstallAppTry } from "@/components/install-app/install-app-try";
import { ReportProblemButton } from "@/components/app/report-problem-button";
import { StartingLevelForm } from "@/components/settings/starting-level-form";
import { BackButton } from "@/components/layout/back-button";
import { phoneBarStrings } from "@/components/app/phone-bar/strings";
import { getRolloutAccess } from "@/lib/rollouts/queries";
import { TwoFactorSettings } from "@/components/settings/two-factor-settings";
import { ProfileView } from "@/components/settings/profile-v2/profile-view";
import { LaptopProfileMenu } from "@/components/settings/profile-v2/laptop-menu";
import { PhonePage } from "@/components/phone-visual/phone-page";
import {
  PhoneProfile,
  type PhoneProfileCounts,
} from "@/components/phone-visual/profile/phone-profile";
import { SettingsHub } from "@/components/settings/profile-v2/settings-hub";
import { PHONE_CARDS, profileV2Strings } from "@/components/settings/profile-v2/strings";
import { SuggestFeatureForm } from "@/components/settings/profile-v2/suggest-feature-form";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { isAdmin } from "@/lib/admin/access";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getAccessState } from "@/lib/billing/access";
import { getEmailPreferences } from "@/lib/email/preferences";
import { loadLevelProgress } from "@/lib/home-plan/level";
import { hasPushSubscription } from "@/lib/push/subscriptions";
import { getCurrentUser } from "@/lib/supabase/auth";
import { isServiceRoleConfigured } from "@/lib/supabase/service-role";
import {
  fetchProfileCountry,
  fetchProfileCreatedAt,
  fetchProfileDailyGoal,
  fetchProfileStartingLevel,
} from "@/lib/supabase/queries/profile";
import {
  fetchAttemptCount,
  fetchStreak,
  fetchUserProgress,
  fetchXp,
} from "@/lib/supabase/queries/progress";
import { fetchFinishedVideoCount } from "@/lib/supabase/queries/video-finishes";
import { fetchWordProgress } from "@/lib/supabase/queries/word-progress";
import { fetchLessonSentenceStats } from "@/lib/supabase/queries/content";
import { knownCoreWords } from "@/lib/core-1000/model";
import { learnedOnRoad } from "@/lib/core-1000/one-road";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { lessonTotals } from "@/lib/progress/honest-numbers";
import { getWordGroupSummaries } from "@/lib/word-lists";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Settings");

// Reads live account state (profile fields, plan, service-role availability)
// on every request — same reasoning as /upgrade's own dynamic export.
export const dynamic = "force-dynamic";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>;
}) {
  const [user, locale, query] = await Promise.all([getCurrentUser(), getLocale(), searchParams]);
  const askedTab = typeof query.tab === "string" ? query.tab : undefined;
  const t = locale ? getDictionary(locale) : fallbackDictionary;

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-6 py-16 sm:py-24">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{t.settings.signInHeading}</CardTitle>
            <CardDescription>{t.settings.signInSubtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/login?next=/learn/settings">{t.common.signIn}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Admin preview: the level card (Home's plan keeps its words, the Profile shows the level).
  const wordsPromise = fetchWordProgress(user.id);
  const levelProgressPromise = isAdmin().then(async (admin) =>
    admin
      ? loadLevelProgress({
          locale: locale ?? undefined,
          completedWordIds: await wordsPromise,
          floor: (await getEffectiveFeatures()).rollouts.levelFloor,
        })
      : null,
  );

  const [
    preferences,
    pushEnabled,
    dailyGoal,
    startingLevel,
    createdAt,
    country,
    access,
    xp,
    streak,
    sessionCount,
    wordsLearned,
    levelProgress,
  ] = await Promise.all([
    getEmailPreferences(user.id),
    hasPushSubscription(user.id),
    fetchProfileDailyGoal(user.id),
    fetchProfileStartingLevel(user.id),
    fetchProfileCreatedAt(user.id),
    fetchProfileCountry(user.id),
    getAccessState(),
    fetchXp(user.id),
    fetchStreak(user.id),
    fetchAttemptCount(user.id),
    wordsPromise,
    levelProgressPromise,
  ]);

  const tabs: Parameters<typeof SettingsTabs>[0]["tabs"] = [
    {
      id: "profile",
      label: t.settings.tabProfile,
      icon: <UserRound />,
      content: (
        <>
          <AccountSection
            t={t}
            locale={locale}
            userId={user.id}
            displayName={user.displayName}
            email={user.email}
            access={access}
            memberSince={createdAt}
            country={country}
            xp={xp}
            streak={streak}
            sessionCount={sessionCount}
            wordsLearnedCount={wordsLearned.length}
          />
          {levelProgress && (
            <LevelProgressCard
              locale={locale}
              level={levelProgress.level}
              counts={levelProgress.counts}
              cefrLevels={(await getEffectiveFeatures()).rollouts.cefrLevels}
            />
          )}
        </>
      ),
    },
    {
      id: "security",
      label: t.settings.tabSecurity,
      icon: <KeyRound />,
      content: (
        <>
          <PasswordForm />
          <TwoFactorSettings />
        </>
      ),
    },
    {
      id: "preferences",
      label: t.settings.tabPreferences,
      icon: <SlidersHorizontal />,
      content: (
        <>
          <DailyGoalForm dailyGoal={dailyGoal} />
          <StartingLevelForm startingLevel={startingLevel} />
          <EmailPreferencesForm preferences={preferences} />
          <PushNotificationsForm
            initialEnabled={pushEnabled}
            vapidPublicKey={process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? null}
          />
          <RateAppCard />
          <div className="sm:hidden">
            <ReportProblemButton variant="inline" />
          </div>
        </>
      ),
    },
    {
      id: "danger-zone",
      label: t.settings.tabDangerZone,
      icon: <AlertTriangle />,
      tone: "danger",
      content: <DangerZone canDeleteAccount={isServiceRoleConfigured()} />,
    },
  ];

  // The phone side menu (permission phoneProfileBar) opens one section alone: ?tab=<id> shows that
  // section on its own page under a back arrow and its name, without the tab row.
  const rolloutAccess = await getRolloutAccess();
  // Admins: cards to try the streak flame and the install invite on demand (Settings page).
  const flameTry = (await isAdmin()) ? (
    <div className="flex flex-col gap-4">
      <StreakFlameTry />
      <InstallAppTry />
    </div>
  ) : null;
  // Permission profileLaptop: on a laptop the same pages sit beside a fixed menu column, and Settings
  // with no tab opens the Profile page.
  const laptop = rolloutAccess.profileV2 && rolloutAccess.profileLaptop;

  // Permission profileV2: the phone menu's new pages. «profile» draws its own top (back arrow and the
  // settings gear) like the owner's reference; the others keep the back arrow and their name.
  const v2Tab = askedTab ?? (laptop ? "profile" : undefined);
  if (v2Tab && ((rolloutAccess.phoneProfileBar && rolloutAccess.profileV2) || laptop)) {
    const s2 = profileV2Strings(locale);
    const frame = (body: ReactNode) =>
      laptop ? (
        <div className="w-full md:grid md:min-h-dvh md:grid-cols-[300px_minmax(0,1fr)]">
          <div className="hidden md:block">
            <LaptopProfileMenu tab={v2Tab} />
          </div>
          <div className="min-w-0 md:px-12 md:pt-10 md:pb-16">{body}</div>
        </div>
      ) : (
        body
      );
    if (v2Tab === "profile") {
      const learnLanguage = await getLearnLanguage();
      // A learner of English picks the level from the Profile's level row (its own sheet), so the Edit
      // sheet no longer repeats it; German keeps the form there and the XP level in the row.
      const levelInRow = learnLanguage === "en";
      const editExtras = (
        <>
          {!levelInRow && <StartingLevelForm startingLevel={startingLevel} />}
          <DailyGoalForm dailyGoal={dailyGoal} />
        </>
      );
      const wide = (counts?: PhoneProfileCounts) =>
        frame(
          <div className="w-full px-[26px] pt-1 pb-16 md:px-0 md:pt-2">
            <ProfileView
              userId={user.id}
              email={user.email}
              displayName={user.displayName}
              avatarUrl={user.avatarUrl}
              bio={user.bio ?? null}
              learnLanguage={learnLanguage}
              xp={xp}
              chosenLevel={levelInRow ? startingLevel : undefined}
              isPremium={access.isPremium}
              wide={laptop}
              account={laptop ? { memberSince: createdAt, country } : undefined}
              counts={counts}
              editExtras={editExtras}
            />
          </div>,
        );
      if (!rolloutAccess.phoneVisual) return wide();
      // Permission phoneVisual: a phone's profile has its own look. Its extra numbers are read only here,
      // and each is counted the way Home counts it, so the two never disagree.
      const [road, progress, videos, topics] = await Promise.all([
        getWordsRoad(),
        fetchUserProgress(user.id),
        fetchFinishedVideoCount(user.id),
        getWordGroupSummaries(locale ?? undefined).catch(() => []),
      ]);
      const finished = progress.filter((row) => row.completed_at);
      const stats = await fetchLessonSentenceStats([
        ...new Set(finished.map((row) => row.lesson_id)),
      ]).catch(() => null);
      const known = new Set(wordsLearned);
      const counts: PhoneProfileCounts = {
        stories: finished.filter((row) => row.mode === "stories").length,
        videos,
        sentences: stats
          ? lessonTotals(
              finished.map((row) => ({ mode: row.mode, lessonId: row.lesson_id })),
              Object.fromEntries(
                finished.map((row) => [`${row.mode}:${row.lesson_id}`, stats.get(row.lesson_id)]),
              ),
            ).sentences
          : null,
        words: learnedOnRoad(known, knownCoreWords(known, 0, road), topics, road),
      };
      return (
        <PhonePage
          phone={
            <PhoneProfile
              userId={user.id}
              email={user.email}
              displayName={user.displayName}
              avatarUrl={user.avatarUrl}
              bio={user.bio ?? null}
              isPremium={access.isPremium}
              chosenLevel={levelInRow ? startingLevel : undefined}
              learnLanguage={learnLanguage}
              streak={streak}
              counts={counts}
              editExtras={editExtras}
            />
          }
          wide={wide(rolloutAccess.laptopVisual ? counts : undefined)}
        />
      );
    }
    const pages: Record<string, { label: string; content: ReactNode; wide?: string }> = {
      security: {
        label: t.settings.tabSecurity,
        wide: "md:max-w-[1000px] md:gap-6",
        content: (
          <>
            <PasswordForm look="phone" />
            <TwoFactorSettings look="phone" />
          </>
        ),
      },
      settings: {
        label: s2.settings,
        content: (
          <>
            <SettingsHub />
            {flameTry}
          </>
        ),
      },
      preferences: {
        wide: "md:max-w-[1000px] md:[&_[data-slot=card]]:gap-7 md:[&_[data-slot=card]]:py-9 md:[&_[data-slot=card-header]]:px-9 md:[&_[data-slot=card-content]]:px-9 md:[&_[data-slot=card-footer]]:px-9 md:[&_[data-slot=card-title]]:text-[22px] md:[&_[data-slot=card-description]]:text-[16px] md:[&_.text-sm]:text-[16px] md:[&_.text-xs]:text-[14px] md:[&_button[type=submit]]:h-12 md:[&_button[type=submit]]:rounded-full md:[&_button[type=submit]]:px-8 md:[&_button[type=submit]]:text-[16px]",
        label: t.settings.tabPreferences,
        content: <EmailPreferencesForm preferences={preferences} />,
      },
      notifications: {
        wide: "md:max-w-[1000px] md:[&_[data-slot=card]]:gap-7 md:[&_[data-slot=card]]:py-9 md:[&_[data-slot=card-header]]:px-9 md:[&_[data-slot=card-content]]:px-9 md:[&_[data-slot=card-footer]]:px-9 md:[&_[data-slot=card-title]]:text-[22px] md:[&_[data-slot=card-description]]:text-[16px] md:[&_.text-sm]:text-[16px] md:[&_.text-xs]:text-[14px] md:[&_button[type=submit]]:h-12 md:[&_button[type=submit]]:rounded-full md:[&_button[type=submit]]:px-8 md:[&_button[type=submit]]:text-[16px]",
        label: s2.notifications,
        content: (
          <PushNotificationsForm
            initialEnabled={pushEnabled}
            vapidPublicKey={process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? null}
          />
        ),
      },
      suggest: { label: s2.suggestTitle, content: <SuggestFeatureForm /> },
    };
    const page = pages[v2Tab];
    if (page) {
      return frame(
        <div
          className={
            laptop
              ? "w-full px-4 pt-2 pb-16 sm:px-6 md:px-0 md:pt-0"
              : "w-full px-4 pt-2 pb-16 sm:px-6"
          }
        >
          <div
            className={
              laptop ? "mb-5 flex items-center gap-2 md:hidden" : "mb-5 flex items-center gap-2"
            }
          >
            <BackButton
              label={phoneBarStrings(locale).back}
              fallbackHref="/learn"
              className="-ms-2 text-[15px]"
            />
          </div>
          <h1 className="mb-6 text-[1.75rem] font-bold tracking-tight md:mb-8 md:text-[2rem]">
            {page.label}
          </h1>
          <div className={cn("flex flex-col gap-4", PHONE_CARDS, laptop && page.wide)}>
            {page.content}
          </div>
        </div>,
      );
    }
  }

  const single = askedTab ? tabs.find((tab) => tab.id === askedTab) : undefined;
  if (single && rolloutAccess.phoneProfileBar) {
    return (
      <div className="w-full px-4 pt-2 pb-16 sm:px-6 md:px-10 md:pt-6">
        <div className="mb-5 flex items-center gap-2">
          <BackButton
            label={phoneBarStrings(locale).back}
            fallbackHref="/learn"
            className="-ms-2 text-[15px]"
          />
        </div>
        <h1
          className={
            single.tone === "danger"
              ? "text-danger mb-6 text-[1.75rem] font-bold tracking-tight"
              : "mb-6 text-[1.75rem] font-bold tracking-tight"
          }
        >
          {single.label}
        </h1>
        <div className="flex flex-col gap-6">{single.content}</div>
      </div>
    );
  }

  return (
    <div className="relative w-full px-6 py-16 sm:py-24 md:px-10 md:pt-6 md:pb-16">
      {/* Only shown at md:+, where DashboardChrome hides the header/sidebar
          for this one route (a focused desktop screen) — below md: the
          header's own logo already links home, so this would be redundant. */}
      <Link
        href="/learn"
        className="border-border/60 bg-card/80 text-foreground hover:border-primary/40 absolute top-6 right-6 hidden items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-sm backdrop-blur-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 md:inline-flex"
      >
        <Home className="size-4" aria-hidden="true" />
        {t.settings.backToHome}
      </Link>

      <div className="mb-10 md:mb-8">
        <h1 className="text-[1.6875rem] font-semibold tracking-tight sm:text-[2.025rem] md:text-[2.7rem]">
          {t.settings.heading}
        </h1>
      </div>

      <SettingsTabs defaultTab="profile" tabs={tabs} />
      {flameTry && <div className="mt-8 max-w-xl">{flameTry}</div>}
    </div>
  );
}
