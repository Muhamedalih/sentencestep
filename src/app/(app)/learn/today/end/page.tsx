import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { TodayEnd } from "@/components/today/today-end";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { TIMEZONE_COOKIE, localISODateInTimeZone } from "@/lib/features/learner-date";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { fetchProgressCached } from "@/lib/progress/cached";
import { liveStreakDays, todayLocalISODate } from "@/lib/progress/streak";
import { sentenceReviewPending } from "@/lib/sentence-bank/quest";
import { SENTENCE_REVIEW_HREF } from "@/lib/sentence-bank/review";
import { cefrReading } from "@/lib/level-test/reading";
import { loadDayDone } from "@/lib/passages/tomorrow-load";
import { getCurrentUser } from "@/lib/supabase/auth";
import { loadTodayNext, loadTodayWeek } from "@/lib/today/load";
import { hasMoreTodayWords } from "@/lib/today/session-words-load";
import { pageMetadata } from "@/lib/i18n/page-metadata";

// Per learner and per moment: what is waiting tomorrow is read live.
export const dynamic = "force-dynamic";

export const generateMetadata = () => pageMetadata("Today's session");

/**
 * The finish screen of Today's session: how many of the words were remembered, what comes back
 * tomorrow, the reminder card when that is on, and five more words as the extra. Reached after the
 * words step (which adds ?words=1) — or straight from the carry-on route when nothing is left to do.
 * A visit with nothing behind it (no story or passage finished today, no words round just typed) is
 * not a finished session: it goes home instead of recording a day nobody did.
 */
export default async function TodayEndPage({
  searchParams,
}: {
  searchParams: Promise<{ words?: string; episode?: string }>;
}) {
  const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
  if (!features.rollouts.todaySession || !user) redirect("/learn");

  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const todayISO = localISODateInTimeZone(timeZone) ?? todayLocalISODate();
  const [premium, admin, locale, progress] = await Promise.all([
    hasPremiumAccess(),
    isAdmin(),
    getLocale(),
    fetchProgressCached(todayLocalISODate()),
  ]);
  const [next, week, testWaiting, moreWords] = await Promise.all([
    loadTodayNext({
      userId: user.id,
      locale,
      timeZone,
      isPremium: premium,
      admin,
      hybridOffers: features.rollouts.hybridOffers,
      cefrLevels: cefrReading(features.rollouts, user?.fiveLevel),
      passagesEnabled: features.passages.enabled,
      scene: features.rollouts.dailyScene,
    }),
    loadTodayWeek({
      userId: user.id,
      locale,
      timeZone,
      completions: progress?.completions ?? [],
    }),
    // The day's test is dealt here when its row is not there yet: this screen is often reached
    // without Home being rebuilt since the story was finished, and the story's sentences are part
    // of the test.
    features.rollouts.sentenceBank
      ? sentenceReviewPending(user.id, todayISO, {
          context: {
            userId: user.id,
            todayISO,
            timeZone,
            completions: progress?.completions ?? [],
          },
          features,
        }).catch(() => false)
      : Promise.resolve(false),
    // "5 more words" is offered only while today's story and passage still have words the first round left.
    hasMoreTodayWords({
      userId: user.id,
      locale,
      timeZone,
      isPremium: premium,
      admin,
      hybridOffers: features.rollouts.hybridOffers,
      cefrLevels: cefrReading(features.rollouts, user?.fiveLevel),
      passagesEnabled: features.passages.enabled,
    }).catch(() => false),
  ]);

  const { words, episode } = await searchParams;
  if (!week.workToday && words !== "1") redirect("/learn");

  // The day's one finish page over the next episode's picture (permission tomorrowPicture).
  const dayDone =
    features.rollouts.tomorrowPicture && features.rollouts.seriesGuess
      ? await loadDayDone({
          userId: user.id,
          features,
          episode,
          locale,
          isPremium: premium || admin,
          streak: progress ? liveStreakDays(progress.streak, todayISO) : 0,
        })
      : null;

  return (
    <TodayEnd
      dayDone={dayDone}
      weekDays={week.days}
      nextTitle={next.nextTitle}
      // The way on: the series' next episode, or the next stop's text on the path.
      next={
        next.passageId
          ? { href: `/learn/passages/${next.passageId}`, episode: next.nextIsEpisode }
          : null
      }
      // The day's words can be tested again: a scene day replays the scene's words step.
      practiceHref={next.sceneToday ? "/learn/today/words" : null}
      // A scene day's words are the scene's alone: there is no further round of them.
      moreWords={moreWords && !next.sceneToday}
      testHref={testWaiting ? `${SENTENCE_REVIEW_HREF}?flow=1` : null}
    />
  );
}
