import { GermanHomeSame } from "@/components/german/german-home-same";
import { hasGermanSame, loadGermanTopics } from "@/lib/core-1000/german-road-server";
import { GermanHomeCards } from "@/components/german/german-home-cards";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { cookies } from "next/headers";

import { ClassicHomeSwitch } from "@/components/app/classic-home-switch";
import { FinishPaymentBanner } from "@/components/app/finish-payment-banner";
import { GuestProgressBanner } from "@/components/app/guest-progress-banner";
import { PremiumExpiryBanner } from "@/components/app/premium-expiry-banner";
import { StarterPathProgress } from "@/components/app/starter-path-progress";
import { HomeEngagementSection, HomePassages } from "@/components/app/home-engagement-section";
import {
  HomeHeaderBar,
  HomeHeaderIdentity,
  HomeHeaderStats,
} from "@/components/app/home-header-bar";
import { HomeHero, HomePlan } from "@/components/app/home-older";
import { HomeReviewCard } from "@/components/app/home-review-card";
import { HomeVideoCard } from "@/components/app/home-video-card";
import { HomeCardsPage } from "@/components/home-cards/home-cards-page";
import { NeedsReviewWords } from "@/components/app/needs-review-words";
import { MobileGuestHome } from "@/components/home-today/guest-home";
import { HomeToday } from "@/components/home-today/home-today";
import { VideoNewsLine } from "@/components/home-today/video-news-line";
import { ProgressProvider } from "@/components/providers/progress-provider";
import { isAdmin } from "@/lib/admin/access";
import { getAccessState } from "@/lib/billing/access";
import { REMINDER_WINDOW_DAYS } from "@/lib/billing/expiry-reminders";
import { getOpenCheckout } from "@/lib/billing/open-checkout";
import { getWordsAccess } from "@/lib/core-1000/free-start";
import { getHomeLessons } from "@/lib/content";
import { withOpeningLessonPlacement } from "@/lib/content-helpers";
import { startHomeEngagement } from "@/lib/features/home-engagement";
import { loadHomePlanWords } from "@/lib/home-plan/words";
import { localISODateInTimeZone, TIMEZONE_COOKIE } from "@/lib/features/learner-date";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { minutesForWords } from "@/lib/levels";
import { OPENER_SKIP_COOKIE, parseSkippedOpeners } from "@/lib/opener/shared";
import { startHomePassagesCard } from "@/lib/passages/home-card";
import { getRolloutConfig } from "@/lib/rollouts/queries";
import { storiesForViewer } from "@/lib/stories/viewer-order";
import { getCurrentUser } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createPublicClient } from "@/lib/supabase/public-client";
import { fetchBookProgressAction } from "@/lib/book-progress/actions";
import { fetchFeaturedBooks, fetchFirstPublishedBook } from "@/lib/supabase/queries/library";
import { fetchBookContentCounts } from "@/lib/supabase/queries/book-content";
import { fetchAttemptCount } from "@/lib/supabase/queries/progress";
import { fetchFinishedVideoCount } from "@/lib/supabase/queries/video-finishes";
import { fetchWordCardHints } from "@/lib/supabase/queries/word-hints";
import { GuestTasksLine } from "@/components/home-cards/guest-tasks-line";
import { GuestGate } from "@/components/home-maps/guest-gate";
import { HomeMaps } from "@/components/home-maps/home-maps";
import { LaptopHomeSlot, PhoneHomeSlot } from "@/components/phone-visual/home/home-slot";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { nextStory } from "@/lib/phone-visual/next-story";
import { guestGateEpisode, guestLaptopDay } from "@/lib/home-maps/guest-episode";
import { loadSeriesMap } from "@/lib/home-maps/load";
import { loadMapWordStops } from "@/lib/word-stops/load";
import { loadBankCard } from "@/lib/word-bank/card-load";
import { getWordGroupSummaries } from "@/lib/word-lists";
import { getLearnerToday } from "@/lib/word-mastery/access";
import { fetchWeakWordsAction } from "@/lib/weak-words/actions";
import { countWordsWaitingForReview } from "@/lib/word-mastery/queue";
import { fetchProgressCached } from "@/lib/progress/cached";
import { loadHomeWeek } from "@/lib/progress-page/load";
import { todayLocalISODate } from "@/lib/progress/streak";
import { showsNewHome } from "@/lib/today/home-layout";
import { loadGuestTodayQuests } from "@/lib/today/load";
import { getVideoArrangement } from "@/lib/video-dictation/arrangement-store";
import {
  arrangeVideoLessons,
  getVideoLesson,
  getVideoLessons,
  videoCard,
} from "@/lib/video-dictation/content";
import { VIDEO_NEWS_COOKIE, isVideoNewsSeen } from "@/lib/video-dictation/news";
import { videoHomeCopy, videoStrings } from "@/lib/video-dictation/strings";
import { cn } from "@/lib/utils";
import type { Book } from "@/types/library";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Home");

/**
 * Reads live content/progress on every request — same "no build-time cache
 * over admin CMS changes or a real subscriber's unlocked state" reasoning as
 * /upgrade and the [mode] list pages.
 */
export const dynamic = "force-dynamic";

/**
 * The Home dashboard, split out of /learn/normal (Home dashboard/Ordinary
 * Lessons separation): this route used to redirect straight into the
 * Ordinary Lessons list, with the actual greeting/stats/"up next" dashboard
 * bolted onto the top of that list page — one page serving two different
 * intents ("show me my progress" vs "let me browse a specific lesson"),
 * which is exactly what made Home feel crowded. Ordinary Lessons is now its
 * own sibling route (/learn/normal, structurally consistent with /learn/
 * stories, /learn/word-lists, /learn/library — see learn-sidebar.tsx's own
 * nav order), and this page is purely the dashboard: nothing here scrolls
 * into a lesson catalog any more.
 */
export default async function LearnHomePage({
  searchParams,
}: {
  searchParams: Promise<{ classic?: string | string[]; map?: string | string[] }>;
}) {
  const locale = await getLocale();
  const t = locale ? getDictionary(locale) : fallbackDictionary;
  // `?classic=1` is the way back to the current Home while the new page ("newHome") is open for you.
  const params = await searchParams;
  const classicRequested = params.classic === "1";
  // The phone-only layout of the mobilePath permission (see the Path page and HomeToday's phone pieces).
  const features = await getEffectiveFeatures();
  const mobilePath = features.rollouts.mobilePath;

  // An admin who chose German (permission germanTrack) gets the German track's own Home; the rest of
  // this page is English-only and is skipped entirely for them.
  if ((await getLearnLanguage()) === "de") {
    const germanUser = await getCurrentUser();
    // Permission germanSame: the English look, on the German road. Without its topics the page below stays.
    const topics = (await hasGermanSame()) ? await loadGermanTopics(locale ?? null) : [];
    if (topics.length > 0)
      return <GermanHomeSame user={germanUser} locale={locale ?? null} topics={topics} />;
    return <GermanHomeCards user={germanUser} locale={locale ?? null} />;
  }

  // The lesson catalog comes from getHomeLessons — lesson cards plus per-lesson
  // sentence/word counts, never the sentence bodies themselves (see that
  // function's doc comment: Home used to pull every sentence of every mode,
  // with word translations, and ship them all to the browser).
  //
  // Every fetch below is independent of every other (the only real
  // dependency in this whole page is book counts/progress needing to know
  // which book got recommended first — see further down), so they all fire
  // in one single batch rather than two sequential ones. This used to be
  // split into two separate `await Promise.all([...])` calls — a leftover
  // from when the second batch was added later and just tacked on below the
  // first — which meant the second batch's four queries didn't even start
  // until every query in the first batch had already finished, adding a
  // full extra network round-trip of pure waiting to every load. That's
  // what made Home noticeably slower to open than /learn/normal (etc.),
  // which does the equivalent of just one such batch. attemptCount is the
  // only entry that genuinely depends on another value here (the signed-in
  // user's id) — chaining it off userPromise instead of awaiting user first
  // lets it still join this same parallel batch instead of forcing its own
  // sequential stage.
  //
  // fetchFirstPublishedBook (the `fallbackBook` entry below) also joins this
  // same batch unconditionally now, rather than only being fetched after learning
  // featuredBooks came back empty: measured production timing showed each
  // Supabase round trip on this page costs ~200-500ms, so a sequential
  // "fetch featured, then fetch fallback" second stage was adding a full
  // extra round trip specifically on every load with no explicitly featured
  // book yet (the common state until an admin marks one — see
  // fetchFirstPublishedBook's doc comment). Firing it in parallel instead
  // means it's hidden entirely under whichever other query in this batch
  // takes longest, at the cost of
  // one extra always-issued, cheap, indexed single-row query that goes
  // unused whenever a featured book already exists. That trade is worth it
  // here: the discarded query is a `select("*") ... limit(1)`, not a scan,
  // while the round trip it replaces was a real, measured, guaranteed delay.
  const supabase = isSupabaseConfigured() ? createPublicClient() : undefined;
  const userPromise = getCurrentUser();
  const attemptCountPromise = userPromise.then((user) =>
    user ? fetchAttemptCount(user.id) : null,
  );
  // Prefetches the same data useProgress() would otherwise only fetch
  // client-side after hydration (see ProgressProvider below) — folded into
  // this same parallel batch rather than a separate round trip once the
  // page reaches the browser, which is what used to leave HomeHeaderBar/
  // HomeHero stuck on their skeleton state for a full extra network hop on
  // every load. `todayISO` here is the SERVER's local calendar date, not
  // this learner's own (see fetchProgressAction's own doc comment on why
  // that distinction normally matters) — accepted here because the only
  // field it affects is dailyProgress's "goal met today" ring on
  // HomeHeaderBar, which self-corrects the moment this learner completes a
  // lesson (recordCompletionAction always recomputes it from their real
  // local date) or reloads this page after their own midnight has passed.
  // Getting the learner's true local date would need a second client-side
  // fetch to reconcile it, which would just reintroduce the extra Supabase
  // round trip this exists to remove.
  const todayISO = todayLocalISODate();
  const progressPromise = userPromise.then((user) =>
    user ? fetchProgressCached(todayISO) : undefined,
  );
  // A payment link this learner left open, for the "finish your payment" note.
  const openCheckoutPromise = userPromise.then((user) => (user ? getOpenCheckout(user.id) : null));
  // The engagement cards (today's session, quests, streak strip) load HERE,
  // alongside everything above, instead of in the browser after hydration —
  // there they were three separate Server Actions that Next queues one behind
  // the other, each re-resolving features and the session, which is what made
  // Home feel slow the moment they were added. They are keyed by the learner's
  // LOCAL date, which the server derives from the time zone the browser left
  // in a cookie (see TimezoneCookie); without that cookie yet (first ever
  // visit) the cards fall back to one browser request. Each card streams in
  // through its own <Suspense> slot (see HomeEngagementSection), so a slow one
  // never holds back the rest of the page or the other cards. weakWordsPromise
  // is shared so the session count doesn't redo it.
  const timeZone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const learnerToday = localISODateInTimeZone(timeZone);
  const weakWordsPromise = fetchWeakWordsAction();
  // The same number the Word Lists hero shows (see countWordsWaitingForReview) —
  // only what is actually up for review, not every word that was ever weak.
  const reviewWaitingPromise = weakWordsPromise.then(countWordsWaitingForReview);
  // Whether this visit wants the new Home page (permission "newHome", see HomeToday): decided before
  // anything else starts, so the reads only the current Home needs — the "Today's session" card, the
  // passage card, the admin plan's words — are not even started for a visit that will not draw them.
  const wantsNewHome = Promise.all([userPromise, getEffectiveFeatures()])
    .then(([signedIn, features]) =>
      showsNewHome({
        signedIn: signedIn !== null,
        newHome: features.rollouts.newHome,
        todaySession: features.rollouts.todaySession,
        hasEngagement: true,
        classic: classicRequested,
      }),
    )
    .catch(() => false);
  const engagement = startHomeEngagement({
    todayISO: learnerToday,
    features: getEffectiveFeatures(),
    user: userPromise,
    // Swallowed here only for the count: the page's own await below still surfaces a real failure.
    weakWordCount: weakWordsPromise.then((words) => words.length).catch(() => 0),
    skipDailySession: wantsNewHome,
  });
  // The new page also needs the day's cards: a browser's very first visit has no time zone yet, so
  // they were not started and the current Home is drawn that once.
  const newHomePromise = wantsNewHome.then((wanted) => wanted && engagement !== null);
  // The Passages card needs no time zone, so unlike the cards above it starts on every visit and
  // always renders under the "Up next" heading, whichever way the other cards were loaded.
  const passages = startHomePassagesCard({
    user: userPromise,
    features: getEffectiveFeatures(),
    skip: newHomePromise,
  });
  // Admin preview of "Today's plan" (HomePlan): its Word Lists reads only run for an admin.
  const isAdminPromise = isAdmin();
  const planWordsPromise = Promise.all([
    isAdminPromise,
    userPromise,
    progressPromise,
    getEffectiveFeatures(),
    newHomePromise,
  ]).then(([admin, signedIn, progress, effectiveFeatures, newHomeVisit]) =>
    admin && signedIn && !newHomeVisit
      ? loadHomePlanWords({
          userId: signedIn.id,
          locale: locale ?? undefined,
          timeZone,
          isPremiumUser: true,
          startingLevel: progress?.startingLevel ?? null,
          floor: effectiveFeatures.rollouts.levelFloor,
        })
      : null,
  );
  const [
    { units, storiesUnits: catalogStories, lessonStats },
    access,
    isAdminUser,
    user,
    attemptCount,
    featuredBooks,
    fallbackBook,
    weakWords,
    reviewWaiting,
    initialProgress,
    openCheckout,
    planWords,
    newHome,
  ] = await Promise.all([
    getHomeLessons(locale ?? undefined),
    getAccessState(),
    isAdminPromise,
    userPromise,
    attemptCountPromise,
    fetchFeaturedBooks(supabase, locale),
    fetchFirstPublishedBook(supabase, locale),
    weakWordsPromise,
    reviewWaitingPromise,
    progressPromise,
    openCheckoutPromise,
    planWordsPromise,
    newHomePromise,
  ]);

  // The Book recommendation card: the first featured, published book, or
  // the Library's first published book at all if none is explicitly marked
  // featured yet (see fetchFirstPublishedBook's doc comment for why that's
  // its own lightweight query rather than reusing the Library homepage's
  // full category-scan). Null only when the Library has no published books
  // whatsoever, in which case HomeHero simply omits that card rather than
  // showing empty/fake data.
  const recommendedBook: Book | null = featuredBooks[0] ?? fallbackBook;

  let bookSectionCount = 0;
  let bookSentenceCount = 0;
  let bookProgressPercent: number | undefined;
  // The Library (and this book-recommendation card into it) is admin-only
  // for now — skip its extra queries for a regular learner, who'd never see
  // the card HomeHero renders from them anyway. Admins now see the plan instead
  // of HomeHero (admin preview), so they skip these queries too.
  // The classic Home permission shows an admin the page exactly as a learner gets it, without the plan preview.
  const showHomePlan = isAdminUser && !features.rollouts.classicHome;
  if (recommendedBook && isAdminUser && !showHomePlan) {
    // countsPromise is shared with fetchBookProgressAction below (instead of
    // each independently calling fetchBookContentCounts) — see that
    // function's own doc comment for why it used to redundantly re-run the
    // exact same book_sections/book_sentences count query a second time.
    const countsPromise = fetchBookContentCounts(recommendedBook.id, supabase);
    const [counts, progress] = await Promise.all([
      countsPromise,
      fetchBookProgressAction(recommendedBook.id, countsPromise),
    ]);
    bookSectionCount = counts.sectionCount;
    bookSentenceCount = counts.sentenceCount;
    bookProgressPercent =
      counts.sentenceCount > 0
        ? Math.min(100, (progress.completedSentenceCount / counts.sentenceCount) * 100)
        : undefined;
  }

  const isPremiumUser = access.isPremium || isAdminUser;
  const storiesUnits = await storiesForViewer(catalogStories, {
    isPremium: isPremiumUser,
    history: initialProgress,
  });
  // Only a real, dated paid period can end — the sitewide free-access promotion
  // and the dev override have no end date, so they never get the banner.
  const expiryEndsAt =
    access.isPremium &&
    access.expiresAt &&
    new Date(access.expiresAt).getTime() > Date.now() &&
    new Date(access.expiresAt).getTime() - Date.now() <= REMINDER_WINDOW_DAYS * 86_400_000
      ? access.expiresAt
      : null;

  // The review card sits under the Stories card inside "Up next", drawn like it (HomeReviewCard) —
  // in the admin preview it stays the Word Lists page's own full-width card, under the plan.
  const reviewWords = weakWords.filter((word) => word.dueNow);

  // The new Home page (permission "newHome"): Today's tasks, the learner's lesson and the self-test on
  // one calm screen instead of the strip, the passage card, the plan and the three-card grid.
  if (newHome && engagement && user) {
    // The «جديد» line that announces Video dictation (the "videoNews" permission): only for a learner who
    // has not closed it or opened the section yet, decided here from one cookie so it is never drawn and
    // taken back after the page loads.
    const videoNewsOpen =
      features.rollouts.videoNews &&
      !isVideoNewsSeen((await cookies()).get(VIDEO_NEWS_COOKIE)?.value);
    return (
      <ProgressProvider initialProgress={initialProgress}>
        <div className="roomy:max-w-7xl roomy:pt-[clamp(0.75rem,2svh,2rem)] roomy:pb-[clamp(0.75rem,2svh,4rem)] mx-auto max-w-5xl px-6 pt-4 pb-12 sm:pt-8 sm:pb-16">
          <h1 className="sr-only">{t.nav.home}</h1>
          <HomeToday
            stream={engagement}
            user={user}
            lessonStats={lessonStats}
            sessionCount={attemptCount}
            reviewCount={reviewWaiting.count}
            units={units}
            isPremiumUser={isPremiumUser}
            hasWeakWords={reviewWaiting.count > 0}
            mobilePath={mobilePath}
            wordDrop={features.rollouts.wordDrop}
            showPremiumStrip={features.rollouts.premiumStrip && !access.isPremium}
            banners={
              <>
                {expiryEndsAt && <PremiumExpiryBanner endsAt={expiryEndsAt} className="mb-6" />}
                {openCheckout && !isPremiumUser && (
                  <FinishPaymentBanner
                    reference={openCheckout.reference}
                    url={openCheckout.url}
                    className="mb-6"
                  />
                )}
                {videoNewsOpen && (
                  <VideoNewsLine className="roomy:mb-[clamp(0.75rem,2svh,1.5rem)] mb-6 max-sm:mb-5" />
                )}
              </>
            }
          />
        </div>
      </ProgressProvider>
    );
  }

  // A visitor without an account on a phone (mobilePath) gets the calmer first screen; the classic
  // page below stays exactly as it is for tablets and laptops (and for signed-in learners).
  const phoneGuest = mobilePath && !user;
  const classicHome = features.rollouts.classicHome;
  // The admin's switch at the foot of the classic Home needs who has it now (a cached read, admins only).
  const classicForEveryone =
    classicHome && isAdminUser ? (await getRolloutConfig()).classicHome.mode === "everyone" : false;
  // The classic Home's merged strip: from xl up the greeting and the totals move into the daily-tasks
  // strip and the header above is hidden there. Only with a stream, so the strip is surely drawn.
  const mergedHeader = classicHome && engagement !== null;
  // Its Video box: the first video of the library as it is arranged (one cached read shared by everyone).
  const firstVideoId =
    classicHome && features.rollouts.videoDictation
      ? arrangeVideoLessons(getVideoLessons(), await getVideoArrangement())[0]?.ids[0]
      : undefined;
  const homeVideo = firstVideoId ? getVideoLesson(firstVideoId) : undefined;
  // The Home cards (permission "homeCards", open only while the classic Home is): the classic page in its
  // new look, for a signed-in learner — and for a visitor without an account once "guestCards" is open,
  // instead of the classic page. It uses the data loaded above, so it adds no read.
  if (features.rollouts.homeCards && (user || features.rollouts.guestCards)) {
    // The two small reads only a learner's page needs: the videos they have finished (a count) and the
    // Arabic meanings on the first four word cards (an Arabic learner only). Either one failing just
    // leaves its piece out; neither can take the page down. A visitor has neither.
    // A third read for a learner the words bank («كلماتي») is open to: their own words, so the words
    // card can show today's round instead of the review queue (null on a day with none, or closed).
    // The words-first order (permission "homeWordsFirst") needs the word-list titles for its banner; its
    // words card replaces the one at the foot, so the meanings and the words bank are not read for it.
    const wordsFirst = features.rollouts.homeWordsFirst;
    // Permission wordsFreeStart: what the words road opens (an admin may look as a learner who has not paid).
    const wordsAccess = features.rollouts.wordsFreeStart ? await getWordsAccess() : null;
    const [videosFinished, wordHints, wordsBank, wordsFirstGroups] = await Promise.all([
      user ? fetchFinishedVideoCount(user.id) : Promise.resolve(null),
      user && locale === "ar" && !wordsFirst
        ? fetchWordCardHints(reviewWords.slice(0, 4).map((word) => word.wordId))
        : Promise.resolve({}),
      user && features.rollouts.wordBank && !wordsFirst
        ? getLearnerToday().then((today) => loadBankCard(user.id, today))
        : Promise.resolve(null),
      wordsFirst
        ? getWordGroupSummaries(locale ?? undefined).catch(() => [])
        : Promise.resolve(null),
    ]);
    const banners = (
      <>
        {expiryEndsAt && <PremiumExpiryBanner endsAt={expiryEndsAt} className="mb-6" />}
        {openCheckout && !isPremiumUser && (
          <FinishPaymentBanner
            reference={openCheckout.reference}
            url={openCheckout.url}
            className="mb-6"
          />
        )}
      </>
    );
    const footer = isAdminUser ? (
      <div className="mt-6">
        <ClassicHomeSwitch everyone={classicForEveryone} />
      </div>
    ) : undefined;
    // The phone's Home as two maps (permission phoneTwoMaps), below 768px only: the page under it is
    // the same as ever from there up. A browser's very first visit has no day yet (no time zone), so it
    // gets the usual page once. The map's own read streams in with the day.
    const finishedStoryIds = (initialProgress?.completions ?? [])
      .filter((completion) => completion.mode === "stories")
      .map((completion) => completion.lessonId);
    const learnerMap = (userId: string) =>
      loadSeriesMap({
        userId,
        locale: locale ?? null,
        startingLevel: initialProgress?.startingLevel ?? null,
        stories: storiesUnits,
        finishedStoryIds,
        videosOpen: features.rollouts.videoDictation,
        stopsOpen: features.rollouts.mapStops,
      });
    const storyAfterDay = nextStory(storiesUnits, {
      level: initialProgress?.startingLevel ?? 1,
      finished: new Set(finishedStoryIds),
      opensAll: isPremiumUser,
    });
    // The phone's new Home (permission phoneVisual) instead of the two maps: the words have their own tab.
    const visualHome =
      features.rollouts.phoneVisual && user && engagement && wordsFirstGroups
        ? {
            stream: engagement,
            map: learnerMap(user.id),
            groups: wordsFirstGroups,
            isPremiumUser: wordsAccess ? wordsAccess.premium : isPremiumUser,
            story: storyAfterDay ? { id: storyAfterDay.id, title: storyAfterDay.title } : null,
            // Nothing about a week before the very first lesson.
            week:
              features.rollouts.progressPage && initialProgress?.streak.longestStreak
                ? loadHomeWeek(user.id, locale ?? null, engagement.streak)
                : null,
          }
        : null;
    const phoneVisualHome = visualHome && (
      <PhoneHomeSlot
        {...visualHome}
        toWords={params.map === "words"}
        banners={banners}
        footer={footer}
      />
    );
    const twoMaps =
      !phoneVisualHome &&
      features.rollouts.phoneTwoMaps &&
      user &&
      engagement &&
      wordsFirstGroups ? (
        <div className="md:hidden">
          <HomeMaps
            stream={engagement}
            map={learnerMap(user.id)}
            groups={wordsFirstGroups}
            isPremiumUser={wordsAccess ? wordsAccess.premium : isPremiumUser}
            freeView={wordsAccess?.adminView ?? null}
            startingLevel={initialProgress?.startingLevel ?? null}
            // The grammar stops between the word parts: a finished stop is a rule of the rule course.
            wordStops={
              features.rollouts.wordStops && features.rollouts.dailyRule
                ? loadMapWordStops(
                    user.id,
                    wordsFirstGroups.map((group) => group.id),
                  )
                : null
            }
            initialTab={params.map === "words" ? "words" : "series"}
            banners={banners}
            footer={footer}
          />
        </div>
      ) : null;
    // A visitor without an account gets the same day as a new learner, built from today's tasks (nothing is
    // written for them): on a phone the two maps (permission guestSeriesHome), on a laptop the top of the
    // learner's Home (permission laptopVisual). A first visit with no time zone yet takes the server's date.
    const guestOnPhone =
      !user && features.rollouts.guestSeriesHome && features.rollouts.phoneTwoMaps;
    const guestOnLaptop = !user && features.rollouts.laptopVisual;
    const guestDay = learnerToday ?? todayISO;
    const guestHome =
      (guestOnPhone || guestOnLaptop) && wordsFirstGroups
        ? {
            stream: {
              todayISO: guestDay,
              dailySession: Promise.resolve(null),
              quests: loadGuestTodayQuests({ todayISO: guestDay, features }),
              streak: Promise.resolve(null),
            },
            map: loadSeriesMap({
              userId: null,
              locale: locale ?? null,
              startingLevel: null,
              stories: storiesUnits,
              finishedStoryIds: [],
              videosOpen: features.rollouts.videoDictation,
              stopsOpen: features.rollouts.mapStops,
            }),
            groups: wordsFirstGroups,
            isPremiumUser: false,
          }
        : null;
    // On a phone nothing in the maps opens before signing up: the first tap opens the sign-up sheet (GuestGate).
    const guestMaps =
      guestHome && guestOnPhone ? (
        <div className="md:hidden">
          <GuestGate
            episode={guestHome.stream.quests.then((day) => guestGateEpisode(day, locale ?? null))}
          >
            <HomeMaps {...guestHome} wordStops={null} initialTab="series" banners={banners} />
          </GuestGate>
        </div>
      ) : null;
    // The laptop's: the first episode and the first five words open at once, as they do from their own
    // pages; the day's later steps ask for an account, and the free-account line stays under the two.
    const laptopTop = !features.rollouts.laptopVisual ? null : visualHome ? (
      <LaptopHomeSlot {...visualHome} />
    ) : guestHome ? (
      <>
        <LaptopHomeSlot
          {...guestHome}
          stream={{ ...guestHome.stream, quests: guestHome.stream.quests.then(guestLaptopDay) }}
          story={null}
        />
        <div className="mt-4">
          <GuestTasksLine />
        </div>
      </>
    ) : null;
    const phoneMaps = twoMaps ?? guestMaps;
    const page = (
      <HomeCardsPage
        engagement={engagement}
        heading={t.progress.upNextLabel}
        banners={banners}
        premiumStrip={features.rollouts.premiumStrip && !access.isPremium}
        footer={footer}
        units={units}
        storiesUnits={storiesUnits}
        isPremiumUser={isPremiumUser}
        lessonStats={lessonStats}
        sessionCount={attemptCount}
        reviewCount={reviewWaiting.count}
        dueWords={reviewWords}
        passages={passages}
        video={
          homeVideo
            ? {
                card: videoCard(homeVideo),
                heading: videoStrings(locale).navLabel,
                cta: videoHomeCopy(locale).cta,
              }
            : undefined
        }
        videosFinished={videosFinished}
        wordHints={wordHints}
        wordsBank={wordsBank}
        calm={features.rollouts.homeCalm}
        wordsFirst={wordsFirstGroups}
        episodeCorner={features.rollouts.episodeCorner}
        seriesTopStrip={features.rollouts.seriesTopStrip}
        learnerName={user?.displayName ?? null}
        wordsDesk={
          features.rollouts.wordsDesk
            ? { isPremiumUser: wordsAccess ? wordsAccess.premium : isPremiumUser }
            : null
        }
        top={laptopTop}
      />
    );
    return (
      <ProgressProvider initialProgress={initialProgress}>
        <h1 className="sr-only">{t.nav.home}</h1>
        {phoneVisualHome ? (
          <PhonePage phone={phoneVisualHome} wide={page} />
        ) : (
          <>
            {phoneMaps}
            {phoneMaps ? <div className="max-md:hidden">{page}</div> : page}
          </>
        )}
      </ProgressProvider>
    );
  }
  // An opening lesson this browser skipped (the «تخطّي الدرس» button, see lib/opener) is not the
  // first lesson any more: the card points at the first real free lesson instead.
  const skippedOpeners = parseSkippedOpeners((await cookies()).get(OPENER_SKIP_COOKIE)?.value);
  const firstLesson =
    withOpeningLessonPlacement(units).find(
      (unit) => unit.isFree && !skippedOpeners.includes(unit.id),
    ) ?? null;
  return (
    <ProgressProvider initialProgress={initialProgress}>
      {phoneGuest && (
        <MobileGuestHome
          firstLesson={firstLesson}
          minutes={
            firstLesson ? minutesForWords(lessonStats[`normal:${firstLesson.id}`]?.words ?? 0) : 1
          }
          passagesEnabled={features.passages.enabled}
        />
      )}
      <div className={phoneGuest ? "max-md:hidden" : undefined}>
        {/* The classic Home uses the width a wide screen has (from 1280 px) instead of leaving it empty
          beside the content, so its strip and lesson cards grow into it. */}
        <div
          className={cn(
            "mx-auto max-w-5xl px-6 pt-4 pb-12 max-sm:flex max-sm:flex-col sm:pt-6 sm:pb-16",
            classicHome && "xl:max-w-7xl",
          )}
        >
          <h1 className="sr-only">{t.nav.home}</h1>
          <HomeHeaderBar
            user={user}
            lessonStats={lessonStats}
            sessionCount={attemptCount}
            className={cn("mb-10 max-sm:order-1 max-sm:mb-6", mergedHeader && "xl:hidden")}
          />
          <div className="max-sm:order-4">
            <GuestProgressBanner isGuest={!user} className="mb-6" />
            {expiryEndsAt && <PremiumExpiryBanner endsAt={expiryEndsAt} className="mb-6" />}
            {openCheckout && !isPremiumUser && (
              <FinishPaymentBanner
                reference={openCheckout.reference}
                url={openCheckout.url}
                className="mb-6"
              />
            )}
          </div>
          {/* A direct child of the page (not nested in the wrappers around it) so that on a phone
            (max-sm) today's streak + quests sit right under the greeting/stats header and above
            "up next". From sm: up it stays exactly where it was in the DOM flow, between the
            banners and "up next". */}
          <HomeEngagementSection
            stream={engagement}
            quiet={classicHome}
            lead={mergedHeader ? <HomeHeaderIdentity user={user} /> : undefined}
            trail={
              mergedHeader ? (
                <HomeHeaderStats lessonStats={lessonStats} sessionCount={attemptCount} />
              ) : undefined
            }
            className="mb-6 max-sm:order-2"
          />
          <div className="max-sm:order-3">
            {showHomePlan ? (
              <>
                <HomePassages data={passages} className="mb-6" />
                <HomePlan
                  units={units}
                  storiesUnits={storiesUnits}
                  words={planWords}
                  isPremiumUser={isPremiumUser}
                />
              </>
            ) : (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h2 className="text-lg font-semibold tracking-tight">{t.progress.upNextLabel}</h2>
                  {!isPremiumUser && <StarterPathProgress units={units} />}
                </div>
                {!classicHome && <HomePassages data={passages} className="mb-4" />}
                <HomeHero
                  units={units}
                  storiesUnits={storiesUnits}
                  book={recommendedBook}
                  bookSectionCount={bookSectionCount}
                  bookSentenceCount={bookSentenceCount}
                  bookProgressPercent={bookProgressPercent}
                  isPremiumUser={isPremiumUser}
                  hasWeakWords={reviewWaiting.count > 0}
                  isAdminUser={isAdminUser}
                  review={
                    <HomeReviewCard
                      words={reviewWords}
                      count={reviewWaiting.count}
                      smart={reviewWaiting.smart}
                      bar={classicHome}
                    />
                  }
                  passage={classicHome ? <HomePassages data={passages} /> : undefined}
                  video={
                    homeVideo ? (
                      <HomeVideoCard
                        card={videoCard(homeVideo)}
                        heading={videoStrings(locale).navLabel}
                        {...videoHomeCopy(locale)}
                      />
                    ) : undefined
                  }
                />
              </>
            )}
          </div>
          {classicHome && isAdminUser && (
            <div className="max-sm:order-5">
              <ClassicHomeSwitch everyone={classicForEveryone} />
            </div>
          )}
          {showHomePlan && (
            <div className="max-sm:order-4">
              <NeedsReviewWords
                words={reviewWords}
                count={reviewWaiting.count}
                smart={reviewWaiting.smart}
              />
            </div>
          )}
        </div>
      </div>
    </ProgressProvider>
  );
}
