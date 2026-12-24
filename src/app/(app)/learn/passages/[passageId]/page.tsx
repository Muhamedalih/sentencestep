import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PASSAGE_EXAMS } from "@/data/passages/exams";
import { HybridWall } from "@/components/hybrid/hybrid-wall";
import { PassageLocked, PosterArt } from "@/components/passages/passage-locked";
import { PassageReader } from "@/components/passages/passage-reader";
import { SeriesClosed } from "@/components/passages/series-closed";
import { isAdmin } from "@/lib/admin/access";
import { isGermanOpen } from "@/lib/learn-language-server";
import { isGermanPassage } from "@/lib/passages/german-twin";
import type { SeriesAsk } from "@/components/passages/series-stage-props";
import { LockedOffer } from "@/components/billing/locked-offer";
import { track } from "@/lib/analytics/track";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getFromMonthlyPrice } from "@/lib/billing/from-price";
import { getGateLean } from "@/lib/billing/gate-lean-queries";
import { getGatePay } from "@/lib/billing/gate-pay";
import { getGateProgress } from "@/lib/billing/gate-progress";
import { getLockOffer } from "@/lib/billing/lock-offer";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import { viewerTaste } from "@/lib/hybrid/viewer";
import { getLocale } from "@/lib/i18n/get-locale";
import { pauseMarksFor } from "@/lib/passages/admin-pauses";
import { canOpenPassage, openablePassages } from "@/lib/passages/access";
import { arrangedExam } from "@/lib/passages/exam";
import { localizePassage } from "@/lib/passages/localize";
import { resumeSectionIndex } from "@/lib/passages/progress";
import { fetchPassage, fetchPassageProgress, fetchPassageSummaries } from "@/lib/passages/queries";
import { getCefrReading } from "@/lib/level-test/reading-server";
import { dayEpisodes, episodeOf, episodeStripFor } from "@/lib/passages/series";
import { episodeSaleFor, seriesStagesFor } from "@/lib/passages/series-guess-load";
import { tomorrowPicture } from "@/lib/passages/tomorrow";
import { seasonEndFor } from "@/lib/passages/season-end-load";
import { viewerSeriesEpisodes } from "@/lib/passages/series-viewer";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import { getGateFigures } from "@/lib/stats/gate-figures";
import { getCurrentUser } from "@/lib/supabase/auth";
import { pageMetadata } from "@/lib/i18n/page-metadata";

/**
 * The full-screen passage reader — outside the "(dashboard)" route group, same
 * convention as /learn/[mode]/[lessonId] and the Book reader: no header or
 * sidebar competing with the text. force-dynamic because where a signed-in
 * learner resumes, and whether the section is open to this visitor at all, must
 * never come from a stale cache.
 */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ passageId: string }>;
}): Promise<Metadata> {
  // A title is content: never hand it to a visitor the section is not open to.
  if (!(await getEffectiveFeatures()).passages.enabled) return pageMetadata("Passages");
  const { passageId } = await params;
  const passage = await fetchPassage(passageId);
  return pageMetadata("Passages", {
    name: passage?.status === "published" ? passage.title : undefined,
  });
}

/** Whether this series episode is of the series the learner's day is made of. */
async function isOwnLevelEpisode(passageId: string): Promise<boolean> {
  const [episodes, { startingLevel }, cefrLevels] = await Promise.all([
    viewerSeriesEpisodes(),
    fetchProgressCached(todayLocalISODate()),
    getCefrReading(),
  ]);
  return dayEpisodes(episodes, startingLevel, false, cefrLevels).upcoming.some(
    (one) => one.id === passageId,
  );
}

/** Where the passage's end screen carries on in Today's session, from the address it was opened with; null outside Today. */
async function todayNextLink(
  open: boolean,
  searchParams: Promise<{ today?: string; redo?: string }>,
  /** A scene day (permission dailyScene): the next step is this passage's own lines. */
  scene: boolean,
): Promise<{ href: string; scene: boolean } | null> {
  const query = await searchParams;
  if (!open || query.today !== "1") return null;
  return { href: `/learn/today/go?step=story${query.redo === "1" ? "&redo=1" : ""}`, scene };
}

export default async function PassageReaderPage({
  params,
  searchParams,
}: {
  params: Promise<{ passageId: string }>;
  searchParams: Promise<{ today?: string; redo?: string; preview?: string; open?: string }>;
}) {
  const features = await getEffectiveFeatures();
  if (!features.passages.enabled) notFound();

  const { passageId } = await params;
  const [fetched, summaries, user, locale, isAdminUser] = await Promise.all([
    fetchPassage(passageId),
    fetchPassageSummaries(),
    getCurrentUser(),
    getLocale(),
    isAdmin(),
  ]);
  if (!fetched || fetched.sections.length === 0) notFound();
  // The Arabic fields of the passage and of its exam are swapped for the learner's own language when it
  // is Spanish or Turkish (see lib/passages/localize.ts); `translationAvailable` says whether any exists.
  const {
    passage,
    exam: examSeed,
    available: translationAvailable,
  } = localizePassage(fetched, PASSAGE_EXAMS[fetched.id], locale);
  // A draft is an admin's preview: nobody else can open it, nor learn it exists.
  // A German passage (permission germanTrack, id "de-…") is a draft too, open to everyone German is open to.
  if (
    passage.status !== "published" &&
    !isAdminUser &&
    !(isGermanPassage(passage.id) && (await isGermanOpen()))
  )
    notFound();

  // A Premium passage is for subscribers and admins; everyone else gets the lock screen. The
  // subscription is only looked up when it matters — this passage or a suggested next one is
  // Premium — so a free passage opens with no extra work.
  const learnerView = await isLearnerViewOn();
  const previewFinish = isAdminUser && (await searchParams).preview === "finish";
  const canOpenPremium =
    (isAdminUser && !learnerView) ||
    (passage.isFree && !summaries.some((summary) => !summary.isFree)) ||
    (await hasPremiumAccess());
  // The hybrid offers (see lib/hybrid): a signed-in free learner's taste of the day is open today, and
  // a locked passage shows the new lock screen, with a way back to the taste.
  const hybrid = !canOpenPremium && user !== null && features.rollouts.hybridOffers;
  const taste = hybrid
    ? await viewerTaste({ userId: user.id, locale, withPassages: true, withStories: true })
    : null;
  const tasteOpen = Boolean(taste?.picks.passageIsTaste && taste.picks.passage?.id === passage.id);
  if (!canOpenPassage(passage, canOpenPremium, tasteOpen ? passage.id : null)) {
    // The same offer as the pop-up a press on the locked card opens (permission subscribePopupV2).
    const offer = await getLockOffer(`/learn/passages/${passage.id}`, {
      kind: "passage",
      passageId: passage.id,
    });
    if (offer) {
      return (
        <div className="lesson-shell bg-background text-foreground min-h-svh w-full">
          <div className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 py-8 sm:px-6">
            <LockedOffer
              data={offer}
              kind="passage"
              title={passage.title}
              backHref="/learn/passages"
            />
          </div>
        </div>
      );
    }
    const [fromPrice, figures, pay, progress, lean] = await Promise.all([
      getFromMonthlyPrice(),
      getGateFigures(locale),
      getGatePay(),
      getGateProgress(),
      getGateLean(locale),
    ]);
    return (
      <div className="lesson-shell bg-background text-foreground min-h-svh w-full">
        <div className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 pt-8 pb-28 sm:px-6 sm:py-14">
          {hybrid ? (
            <HybridWall
              poster={
                <PosterArt
                  tone={passage.tone}
                  order={passage.order}
                  posterUrl={passage.posterUrl}
                />
              }
              title={locale === "ar" ? passage.titleAr : passage.title}
              level={passage.level}
              minutes={passage.estimatedMinutes}
              kind="passage"
              progress={progress}
              tasteToday={Boolean(taste?.picks.passageIsTaste || taste?.picks.storyIsTaste)}
              ctaHref={`/upgrade?next=${encodeURIComponent(`/learn/passages/${passage.id}`)}`}
              backHref="/learn"
            />
          ) : (
            <PassageLocked
              passageId={passage.id}
              tone={passage.tone}
              order={passage.order}
              posterUrl={passage.posterUrl}
              title={passage.title}
              titleAr={translationAvailable ? passage.titleAr : ""}
              summary={passage.summary}
              summaryAr={translationAvailable ? passage.summaryAr : ""}
              fromPrice={fromPrice}
              pay={pay}
              progress={progress}
              figures={figures}
              lean={lean}
            />
          )}
        </div>
      </div>
    );
  }

  const allProgress = user ? await fetchPassageProgress(user.id) : [];
  const progress = allProgress.find((entry) => entry.passageId === passage.id);

  // «What happens next?» (permission seriesGuess): a series episode asks at its end, opens the last
  // guess on the way, and opens only the day after the episode before it was finished.
  // Permission seriesAskAgain: at every finish, and in an admin's learner view too, as learners get it.
  const askAgain = features.rollouts.seriesAskAgain;
  const stages =
    user && features.rollouts.seriesGuess && (askAgain || !learnerView)
      ? await seriesStagesFor({ passageId: passage.id, locale, progress: allProgress, askAgain })
      : null;
  // The next episode's first page instead of the wait (permission episodeLockSale), when it is Premium
  // and this learner has no subscription. An admin counts as one without, so the page can be seen.
  const saleNext = stages?.after?.guess.next;
  const sale =
    stages?.after &&
    saleNext &&
    features.rollouts.episodeLockSale &&
    (isAdminUser || !canOpenPremium) &&
    summaries.some((summary) => summary.id === saleNext && !summary.isFree)
      ? episodeSaleFor(saleNext, locale, await getFromMonthlyPrice())
      : null;
  const sold =
    stages && stages.after && sale ? { ...stages, after: { ...stages.after, sale } } : stages;
  // A subscriber need not wait for tomorrow either: the wait offers «Continue to episode N now», which
  // comes back here with ?open=now. Only the very next episode is ever closed (the one before it was
  // finished today), so this never skips ahead. The subscription is looked up only when there is a wait.
  const subscriber =
    sold && (sold.closed || sold.after?.tomorrow)
      ? isAdminUser || (await hasPremiumAccess())
      : false;
  const goOn = <Ask extends SeriesAsk>(ask: Ask | null): Ask | null =>
    ask && subscriber && !ask.sale ? { ...ask, goOnNow: true } : ask;
  // An admin's own «Open now» stays too; it comes back the same way, its envelope worded as it is the
  // next day. A subscriber's opens as the same day.
  const openNow =
    (await searchParams).open === "now" && (isAdminUser || (subscriber && Boolean(sold?.closed)));
  if (openNow && !isAdminUser && sold?.closed && user) {
    await track(
      { name: "SERIES_GO_ON_NOW", category: "LEARNING", properties: { passageId: passage.id } },
      user.id,
    );
  }
  const series = sold && {
    after: goOn(
      sold.after && {
        ...sold.after,
        ...(isAdminUser ? { adminOpenNow: true } : {}),
        picture: features.rollouts.tomorrowPicture ? tomorrowPicture(passage.id) : null,
      },
    ),
    answers:
      sold.answers && (isAdminUser ? { ...sold.answers, asIfTomorrow: openNow } : sold.answers),
    closed: openNow
      ? null
      : goOn(isAdminUser && sold.closed ? { ...sold.closed, adminOpenNow: true } : sold.closed),
  };
  if (series?.closed) {
    return (
      <div className="lesson-shell bg-background text-foreground min-h-svh w-full">
        <SeriesClosed userId={user!.id} {...series.closed} />
      </div>
    );
  }

  // The next passage in list order — a suggestion on the end screen, never a requirement, and
  // never one this viewer can't open.
  const openable = openablePassages(
    summaries,
    canOpenPremium,
    taste?.picks.passageIsTaste ? (taste.picks.passage?.id ?? null) : null,
  );
  const position = openable.findIndex((summary) => summary.id === passage.id);
  const next = position >= 0 ? openable[position + 1] : undefined;

  // "Practice these words": the real Word Lists page once the lesson is published (the
  // Passages switch is On); until then only an admin gets a way in, the admin preview of
  // that same lesson — a learner is never sent to a page that would 404 for them.
  const wordsLink = passage.wordGroupId
    ? passage.wordGroupStatus === "published"
      ? { href: `/learn/word-lists/${passage.wordGroupId}`, adminPreview: false }
      : isAdminUser
        ? { href: `/admin/word-lists/${passage.wordGroupId}/preview`, adminPreview: true }
        : null
    : null;

  // Where the narrator will pause: shown to an admin as small dots between the words, to nobody else —
  // it is computed here, from the stored lines, and never sent to a learner's browser.
  const pauseMarks = isAdminUser ? await pauseMarksFor(passage.id) : undefined;

  return (
    <div className="lesson-shell bg-background text-foreground min-h-svh w-full">
      <PassageReader
        passage={passage}
        // The full exam after the last part (the "passageExam" permission): five new questions,
        // read from the code on the server, so only this passage's five ever reach the browser.
        exam={features.rollouts.passageExam ? arrangedExam(passage.id, examSeed) : []}
        pauseMarks={pauseMarks}
        initialSectionIndex={resumeSectionIndex(progress, passage.sections.length)}
        // Arabic, Spanish and Turkish translations are written (see PassageSentence.ar).
        translationAvailable={translationAvailable}
        nextPassage={next ? { id: next.id, title: next.title } : null}
        // The taste of the day finished: the end screen offers the full plan (see lib/hybrid/moments.ts).
        hybridMoment={
          tasteOpen && taste
            ? { passages: taste.premiumPassages, stories: taste.premiumStories }
            : null
        }
        // A step of Today's session (opened from Home): the end screen carries on to the story.
        // (`redo=1`, from "Redo today's lessons", keeps the story that follows today's own.)
        todayNext={
          // A series episode goes on to its own lines: while it is the day's, the scene is it. For
          // someone who opens only the free ones, that is their own level's (see dayEpisodes).
          features.rollouts.passageSeries &&
          features.rollouts.dailyScene &&
          user &&
          episodeOf(passage.id, locale) &&
          (canOpenPremium || (await isOwnLevelEpisode(passage.id)))
            ? { href: "/learn/today/scene", scene: true }
            : await todayNextLink(
                features.rollouts.todaySession,
                searchParams,
                features.rollouts.dailyScene && passage.wordGroupId !== null,
              )
        }
        wordsLink={wordsLink}
        series={series}
        // The series explained to whoever opens an episode first, without passing the Series page
        // (permission seriesIntro).
        introEpisode={
          features.rollouts.seriesIntro && !learnerView
            ? (episodeOf(passage.id, locale)?.number ?? null)
            : null
        }
        // A strip of the series' cover at the top of an episode's page (permission episodeStrip).
        episodeStrip={
          features.rollouts.episodeStrip && !learnerView
            ? episodeStripFor(passage.id, passage.title, allProgress)
            : null
        }
        // The last episode of a season ends on season two (permission seasonEnd).
        seasonEnd={features.rollouts.seasonEnd ? seasonEndFor(passage.id, locale) : null}
        // An admin opens the finish page straight away with ?preview=finish.
        startComplete={previewFinish}
      />
    </div>
  );
}
