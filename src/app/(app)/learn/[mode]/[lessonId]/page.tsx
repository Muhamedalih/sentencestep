import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preload } from "react-dom";

import { ContentUnavailable } from "@/components/learning/content-unavailable";
import { LessonSession } from "@/components/learning/lesson-session";
import { HybridWall } from "@/components/hybrid/hybrid-wall";
import { LessonIllustration } from "@/components/learning/lesson-illustration";
import { PremiumLocked } from "@/components/learning/premium-locked";
import { ReportProblemButton } from "@/components/app/report-problem-button";
import { LockedOffer } from "@/components/billing/locked-offer";
import { getFromMonthlyPrice } from "@/lib/billing/from-price";
import { getGateLean } from "@/lib/billing/gate-lean-queries";
import { getGatePay } from "@/lib/billing/gate-pay";
import { getGateProgress } from "@/lib/billing/gate-progress";
import { getLockOffer } from "@/lib/billing/lock-offer";
import { getGateFigures } from "@/lib/stats/gate-figures";
import { isAdmin } from "@/lib/admin/access";
import { isGermanOpen, isGermanZeroOpen } from "@/lib/learn-language-server";
import { hasPremiumAccess } from "@/lib/billing/access";
import { findNextLesson, getLessonById, getLessonNav } from "@/lib/content";
import { buildStoryWordQuiz } from "@/lib/content/story-word-quiz";
import { cefrForLevel } from "@/lib/home-plan/plan";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import { viewerTaste } from "@/lib/hybrid/viewer";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLocale } from "@/lib/i18n/get-locale";
import { withMarks } from "@/lib/lessons/marks";
import { storyWordTimes } from "@/lib/lesson-look/story-word-times";
import type { SupportLocale } from "@/lib/i18n/locales";
import { cookies } from "next/headers";

import { OpenerSceneLesson } from "@/components/learning/opener-scene-lesson";
import { getOpenerArms } from "@/lib/opener/arms";
import {
  OPENER_SCENE_COOKIE,
  OPENER_SCENE_IDS,
  isOpenerSceneId,
  openerSceneTier,
  type OpenerSceneId,
  type OpenerSceneTier,
} from "@/lib/opener/scenes";
import { shortOpenerRowId } from "@/lib/opener/shared";
import { GERMAN_OPENING_LESSON_ID } from "@/lib/progress/starting-level";
import { storiesForViewer } from "@/lib/stories/viewer-order";
import {
  fetchLessonSentenceStats,
  fetchOpenerSceneSentences,
  fetchOpenerShortSentences,
} from "@/lib/supabase/queries/content";
import type { Sentence } from "@/types/content";
import { DEFAULT_WPM, estimateStoryMinutes } from "@/lib/today/plan";
import { isLearningMode } from "@/lib/learning-modes";
import { getDefaultNormalLessonVoiceId, getDefaultVoiceId } from "@/lib/admin/voices-queries";
import { createPublicClient } from "@/lib/supabase/public-client";
import { getCurrentUser } from "@/lib/supabase/auth";
import { resolveVoiceId } from "@/lib/voice/resolution";
import { resolveStoryWordVoiceId } from "@/lib/voice/story-voice-generation";
import { resolveWordAudioForText } from "@/lib/voice/isolated-word-audio";
import { lookupCachedAudioUrl } from "@/lib/voice/voice-audio";
import { getSpeakerVoiceMap } from "@/lib/voice/speaker-voices";
import { cn } from "@/lib/utils";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { MODE_PAGE_TITLE } from "@/lib/i18n/page-title";

/**
 * This route is force-dynamic (see below) — the route that decides premium
 * content access must never be statically cached. generateStaticParams was
 * removed deliberately, not just left unused: a route combining
 * generateStaticParams (covering only free units) with force-dynamic left
 * every non-free lessonId — one not in that static list — falling back to
 * Next's dynamic-params render path, where the streamed response's
 * Suspense-reveal script never ran and the client hung on the loading
 * fallback forever. Same fix applied to /learn/word-lists/[groupId] for the
 * identical bug.
 */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string; lessonId: string }>;
}): Promise<Metadata> {
  const { mode, lessonId } = await params;
  if (!isLearningMode(mode)) return {};
  // Fetches this one lesson directly rather than the whole mode's list (as
  // this used to) — getLessonById is React-cache()'d (see src/lib/content.ts),
  // so when this resolves to the exact same arguments the page component
  // below calls it with (no locale set), the two share one fetch instead of
  // issuing it twice for the same request.
  const unit = await getLessonById(mode, lessonId);
  return unit ? { title: unit.title } : pageMetadata(MODE_PAGE_TITLE[mode]);
}

/**
 * For an opening lesson only (null for every other lesson, with no extra work): which opening-lesson
 * tests this visitor is in, and the short text's sentences when they get it. A short text that cannot
 * be read (rows missing, a database error) quietly leaves the ordinary text in place.
 */
async function loadOpenerVariant(
  lessonId: string,
  locale: SupportLocale | undefined,
): Promise<{
  skip: boolean;
  sentences: Sentence[] | null;
  scenes: {
    tier: OpenerSceneTier;
    sentences: Record<OpenerSceneId, Sentence[]>;
    initial: OpenerSceneId | null;
  } | null;
} | null> {
  const shortRowId = shortOpenerRowId(lessonId);
  if (!shortRowId) return null;
  const arms = await getOpenerArms();
  // «مشهدك» (permission openerScenes): all four scenes' stories for this tier, in one read. It takes
  // the short text's place; only when every scene can be read, else the lesson goes on as before.
  const tier = openerSceneTier(lessonId);
  if (arms.scenes && tier) {
    try {
      const [found, cookieStore] = await Promise.all([
        fetchOpenerSceneSentences(tier, locale),
        cookies(),
      ]);
      if (OPENER_SCENE_IDS.every((scene) => (found[scene]?.length ?? 0) > 0)) {
        const saved = cookieStore.get(OPENER_SCENE_COOKIE)?.value;
        return {
          skip: arms.skip,
          sentences: null,
          scenes: {
            tier,
            sentences: found as Record<OpenerSceneId, Sentence[]>,
            initial: isOpenerSceneId(saved) ? saved : null,
          },
        };
      }
    } catch (error) {
      console.error("[opener] couldn't read the opening scenes; ordinary lesson served", error);
    }
  }
  let sentences: Sentence[] | null = null;
  if (arms.short) {
    try {
      const rows = await fetchOpenerShortSentences(shortRowId, locale);
      if (rows.length > 0) sentences = rows;
    } catch (error) {
      console.error("[opener] couldn't read the short opening text; ordinary text served", error);
    }
  }
  return { skip: arms.skip, sentences, scenes: null };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ mode: string; lessonId: string }>;
}) {
  const { mode, lessonId } = await params;
  if (!isLearningMode(mode)) notFound();

  const locale = await getLocale();
  // getLessonNav, not getLessons: finding the next lesson only needs every
  // published lesson's id/level/order, never their full sentence bodies —
  // see fetchLessonNav's doc comment for why the previous full-list fetch
  // here was the single most expensive call on this page after
  // fetchLessonById's own.
  // An admin may also open a lesson that is still a draft (their own preview inside the real
  // player); everyone else gets only published lessons, exactly as before.
  const adminViewer = await isAdmin();
  // A German lesson (permission germanTrack, id "de-…") is still a draft in the table, so it opens as one
  // for everyone German is open to; the lessons rule is the second lock and the lesson's own free/Premium flag decides the rest.
  const draftAllowed = adminViewer || (lessonId.startsWith("de-") && (await isGermanOpen()));
  const [lessonNav, baseUnit, user, opener] = await Promise.all([
    getLessonNav(mode),
    getLessonById(mode, lessonId, locale ?? undefined, draftAllowed),
    getCurrentUser(),
    // Only the three opening lessons (First Steps) ever ask: which of the two opening-lesson tests this
    // visitor is in (the short text, the skip button) and, for the short text, its sentences.
    mode === "normal" ? loadOpenerVariant(lessonId, locale ?? undefined) : Promise.resolve(null),
  ]);
  if (!baseUnit) notFound();
  // The short opening text swaps only the sentences: the lesson keeps its own id, so everything keyed
  // on it (progress, the resume point, the level read back at sign-up) is exactly as before.
  const unit = opener?.sentences ? { ...baseUnit, sentences: opener.sentences } : baseUnit;
  // The German opening lessons (Erste Schritte) get the «Skip lesson» button for every level (permission germanZero); the English openers keep their own test (openerSkip).
  const germanOpenerSkip =
    mode === "normal" &&
    Object.values(GERMAN_OPENING_LESSON_ID).includes(lessonId) &&
    (await isGermanZeroOpen());

  // This route sits outside the (dashboard) layout (see this file's own
  // doc comment) on purpose, so it never gets that layout's default-size
  // floating pill — reused across every return below instead of repeating
  // the user?.email guest check (same one that layout applies) three times.
  // size="compact" is what makes it safe to keep on mobile here, unlike
  // that default pill — see ReportProblemButton's own doc comment.
  const reportProblemButton = user?.email ? (
    <ReportProblemButton
      variant="floating"
      size="compact"
      // Permission phoneVisual: a phone's lesson has it in its row of tools instead.
      // With laptopVisual a laptop's lesson has it in its settings.
      className="md:[body:has([data-laptop-lesson])_&]:hidden max-md:[body:has([data-phone-lesson])_&]:hidden"
    />
  ) : null;

  // Admins can open any lesson regardless of the normal subscription gate
  // (see the Phase 2 redesign) — this only ever adds isAdmin() as an
  // alternative "yes", never removes the isFree/hasPremiumAccess checks a
  // real subscriber or free learner is still held to. Run in parallel
  // (matching every other hasPremiumAccess()+isAdmin() call site) rather
  // than a sequential `||` await chain — the sequential form left the
  // client stuck on the route's loading fallback forever for any non-free
  // unit, since the response's streaming reveal never completed. Stories
  // lessons go through this same isFree/premium check as every other mode
  // now that Stories is open to every learner, not just admins.
  // Asked at most once per request, and still as one parallel pair (see above):
  // the finish screen also needs it, to say when the next lesson is Premium.
  // An admin sees every lock open unless they asked for the learner's view (see learner-view.ts).
  const learnerView = await isLearnerViewOn();
  let viewerAccess: Promise<boolean> | undefined;
  const viewerHasAccess = () =>
    (viewerAccess ??= Promise.all([hasPremiumAccess(), isAdmin()]).then(
      ([premium, admin]) => premium || (admin && !learnerView),
    ));
  const features = await getEffectiveFeatures();
  const openForViewer = unit.isFree || (await viewerHasAccess());
  // The hybrid offers (see lib/hybrid): a signed-in free learner's taste of the day is open today, and
  // a locked story shows the new lock screen, with a way back to the taste.
  const hybrid = !openForViewer && user !== null && features.rollouts.hybridOffers;
  const taste = hybrid
    ? await viewerTaste({ userId: user.id, locale, withPassages: true, withStories: true })
    : null;
  const tasteOpen = Boolean(taste?.picks.storyIsTaste && taste.picks.story?.id === unit.id);
  const canAccess = openForViewer || tasteOpen;
  if (!canAccess) {
    // The same offer as the pop-up a press on the locked card opens (permission subscribePopupV2).
    const offer = await getLockOffer(`/learn/${mode}/${unit.id}`, {
      kind: "lesson",
      mode,
      lessonId: unit.id,
    });
    if (offer) {
      return (
        <div className="lesson-shell bg-background text-foreground min-h-svh">
          <div className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 py-8 sm:px-6">
            <LockedOffer
              data={offer}
              kind="lesson"
              title={unit.title}
              backHref={`/learn/${mode}`}
            />
          </div>
          {reportProblemButton}
        </div>
      );
    }
    const [fromPrice, figures, pay, progress, lean, storyStats] = await Promise.all([
      getFromMonthlyPrice(),
      getGateFigures(locale),
      getGatePay(),
      getGateProgress(),
      getGateLean(locale),
      hybrid && mode === "stories"
        ? fetchLessonSentenceStats([unit.id])
        : Promise.resolve(new Map<string, { sentences: number; words: number }>()),
    ]);
    const counts = storyStats.get(unit.id);
    const storyMinutes = estimateStoryMinutes({
      words: counts?.words ?? 64,
      sentences: counts?.sentences ?? 8,
      wpm: DEFAULT_WPM,
    });
    return (
      <div className="lesson-shell bg-background text-foreground min-h-svh">
        <div className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 pt-8 pb-28 sm:px-6 sm:py-14">
          {hybrid && mode === "stories" ? (
            <HybridWall
              poster={
                <LessonIllustration
                  mode={mode}
                  lessonId={unit.id}
                  title={unit.title}
                  illustrationUrl={unit.illustrationUrl}
                  className="aspect-auto h-full w-full rounded-none border-0 lg:aspect-auto lg:h-full"
                />
              }
              title={unit.supportTitle ?? unit.title}
              level={cefrForLevel(unit.level, features.rollouts.cefrLevels)}
              minutes={storyMinutes}
              kind="story"
              progress={progress}
              tasteToday={Boolean(taste?.picks.passageIsTaste || taste?.picks.storyIsTaste)}
              ctaHref={`/upgrade?next=${encodeURIComponent(`/learn/${mode}/${lessonId}`)}`}
              backHref="/learn"
            />
          ) : (
            <PremiumLocked
              mode={mode}
              lessonId={unit.id}
              title={unit.title}
              titleAr={unit.titleAr}
              supportTitle={unit.supportTitle}
              description={unit.description}
              supportDescription={unit.supportDescription}
              illustrationUrl={unit.illustrationUrl}
              fromPrice={fromPrice}
              pay={pay}
              progress={progress}
              figures={figures}
              lean={lean}
            />
          )}
        </div>
        {reportProblemButton}
      </div>
    );
  }

  // canAccess only confirms the page-level gate; the sentences themselves
  // are separately protected by the database's own row-level security (see
  // fetchLessonById's doc comment in src/lib/supabase/queries/content.ts),
  // which can come back empty even when canAccess is true. Render that
  // honestly instead of a broken "Sentence 1 of 0" typing session.
  if (unit.sentences.length === 0) {
    return (
      <div className="lesson-shell bg-background text-foreground mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <ContentUnavailable mode={mode} title={unit.title} />
        {reportProblemButton}
      </div>
    );
  }

  // The stories are followed in the order this viewer meets them (permission storiesOrder).
  const nextLesson = findNextLesson(
    mode === "stories"
      ? await storiesForViewer(lessonNav, { isPremium: viewerHasAccess })
      : lessonNav,
    unit.id,
  );
  // Only when the next lesson is Premium is the viewer's access worth asking
  // about: then the finish screen says so on its button instead of leading to
  // a lock page by surprise.
  const nextLessonLocked =
    nextLesson !== undefined && nextLesson.isFree === false ? !(await viewerHasAccess()) : false;
  // Normal lessons fall back to their own admin-configurable default
  // (tts_settings.default_normal_lesson_voice_id) — never the shared
  // tts_settings.default_voice_id, which is Stories/Conversation's own
  // setting and must stay completely unaffected by Normal lessons'
  // resolution.
  const [defaultVoiceId, speakerVoiceMap, storyNarratorVoice] = await Promise.all([
    mode === "normal" ? getDefaultNormalLessonVoiceId() : getDefaultVoiceId(),
    // Only Conversation lessons have per-speaker voices at all — every
    // other mode gets an empty map, which correctly falls through to
    // resolvedVoiceId everywhere it's consulted (see TypingSentence).
    mode === "conversation" ? getSpeakerVoiceMap(unit.id) : Promise.resolve({}),
    // StoryWordsPanel's own Replay button needs the story's *actual*
    // ElevenLabs narrator voice — deliberately resolveStoryNarratorVoice,
    // never resolveVoiceId(unit.voiceId, defaultVoiceId) below: that one
    // reads tts_settings.default_voice_id, an older, separate setting that
    // can drift from elevenlabs_settings.default_story_voice_id (the
    // setting sentence narration actually resolves through — see
    // resolveStoryNarratorVoice's own doc comment), which would make a
    // story's vocabulary words sound like a different narrator than its
    // sentences. Skipped entirely outside Stories, and when this lesson has
    // no target vocabulary at all, to avoid two extra queries for nothing.
    mode === "stories" && unit.vocabulary && unit.vocabulary.length > 0
      ? resolveStoryWordVoiceId(createPublicClient(), unit.voiceId ?? null)
      : Promise.resolve(null),
  ]);
  const resolvedVoiceId = resolveVoiceId(unit.voiceId, defaultVoiceId);
  const storyNarratorVoiceId = storyNarratorVoice ?? null;

  // Pre-resolves the first sentence's pronunciation URL here, server-side,
  // if it's already been generated for this voice before — the measured
  // root cause of "every sentence has a noticeable pronunciation delay,
  // even ones already generated" was that PronunciationButton's on-demand
  // resolve, while correctly cache-hitting, still cost a full client→server
  // round trip plus two sequential Supabase queries before the audio URL
  // was even known, on every single sentence mount. Handing the result in
  // as the sentence's ordinary `audioUrl` reuses PronunciationButton's
  // existing "already have a URL, play it directly" path unchanged — see
  // its own priority-order doc comment — so only this one call site
  // changes. Cache-only: never triggers Kokoro generation, so a miss here
  // just leaves the sentence to resolve on demand exactly as before. Only
  // the first sentence, not the whole lesson — deliberately not bulk
  // pre-resolving every sentence's audio up front.
  //
  // The first sentence's individual WORDS get the same head start (the
  // measured root cause of "the first sentence's word clicks take 10-20+
  // seconds, every lesson"): no earlier sentence exists to have loaded them
  // while the learner typed, so they must already be known when the page
  // arrives. They were being looked up under the narrator's own voice id —
  // but an isolated word never lives there (a Cartesia/ElevenLabs narrator
  // never pays for a single word; its clips sit under a free gender-matched
  // Edge-TTS voice), so for every paid-narrator lesson that lookup missed
  // every single time, leaving the very first words to be fetched cold. The
  // same fix Books already has: resolveWordAudioForText looks under the voice
  // the words really live under, and under both spellings a word may be
  // cached as. Word click only exists in Normal/Stories (see TypingSentence's
  // own enableWordClick scope), so Conversation skips it. Both lookups are
  // cache-only (never generate) and run side by side rather than one after
  // the other, so together they add one round trip to the page instead of two;
  // a failed word lookup just leaves those words to load on the client.
  const firstSentence = unit.sentences[0];
  const wordAudioWanted = mode === "normal" || mode === "stories";
  const [firstSentenceAudioUrl, firstSentenceWordAudio] = await Promise.all([
    firstSentence && !firstSentence.audioUrl && resolvedVoiceId
      ? lookupCachedAudioUrl(firstSentence.en, resolvedVoiceId).catch((error: unknown) => {
          // A head start that failed must never take the lesson down with it.
          console.error("[lesson page] first-sentence audio lookup failed", error);
          return null;
        })
      : Promise.resolve(firstSentence?.audioUrl ?? null),
    firstSentence && resolvedVoiceId && wordAudioWanted
      ? resolveWordAudioForText({
          sentenceId: firstSentence.id,
          text: firstSentence.en,
          voiceId: resolvedVoiceId,
          lessonId: unit.id,
        })
          .then((result) => result?.urls)
          .catch((error: unknown) => {
            console.error("[lesson page] first-sentence word audio lookup failed", error);
            return undefined;
          })
      : Promise.resolve(undefined),
  ]);
  const spoken =
    firstSentence && !firstSentence.audioUrl && resolvedVoiceId
      ? [{ ...firstSentence, audioUrl: firstSentenceAudioUrl }, ...unit.sentences.slice(1)]
      : unit.sentences;
  // Permission lessonMarks: a daily lesson's sentences with their punctuation, to show only.
  const sentences = mode === "normal" && features.rollouts.lessonMarks ? withMarks(spoken) : spoken;

  // Starts downloading those word clips with the HTML itself (a <link
  // rel="preload"> in the head), before the page's JavaScript has even
  // loaded — the word-audio preloader then finds them already on their way.
  // crossOrigin matches the preloader's own fetch() (credentials omitted for a
  // cross-origin request) so the browser reuses the response instead of
  // downloading it twice.
  for (const url of new Set(Object.values(firstSentenceWordAudio ?? {}))) {
    preload(url, { as: "fetch", crossOrigin: "anonymous" });
  }

  // The Stories word quiz — asked only when the admin "Word quiz" switch (Admin -> Features) is open
  // for this visitor (Off: nobody, Admin preview: admins, On: everyone), so a closed feature ships
  // nothing to the browser. Asked in the learner's support language: the curated target words carry
  // Arabic, Spanish and Turkish glosses (a word without one in that language is simply not asked).
  // getEffectiveFeatures is already cached for this request by the /learn layout.
  const wordQuiz =
    mode === "stories" && (await getEffectiveFeatures()).wordQuiz.enabled
      ? buildStoryWordQuiz(unit, locale ?? "ar")
      : undefined;

  // Permission lessonLook: when each word is said in this story's clips, for whoever has the look only.
  const wordTimes =
    mode === "stories" && (await getEffectiveFeatures()).rollouts.lessonLook
      ? await storyWordTimes(sentences.map((sentence) => sentence.id))
      : undefined;

  return (
    <div
      className={cn(
        "lesson-shell bg-background text-foreground h-app w-full",
        mode === "stories" && "lesson-shell-stories",
      )}
    >
      {opener?.scenes ? (
        // «مشهدك» (permission openerScenes): the scene picker first, then the chosen scene's story
        // in this same opening lesson. The first sentence's word clips belong to the ordinary text.
        <OpenerSceneLesson
          scenes={opener.scenes.sentences}
          tier={opener.scenes.tier}
          initialScene={opener.scenes.initial}
          unit={unit}
          nextLesson={nextLesson}
          nextLessonLocked={nextLessonLocked}
          resolvedVoiceId={resolvedVoiceId}
          defaultVoiceId={defaultVoiceId}
          storyNarratorVoiceId={storyNarratorVoiceId}
          speakerVoiceMap={speakerVoiceMap}
          openerVariant="scene"
          openerSkip={opener.skip}
        />
      ) : (
        <LessonSession
          unit={{ ...unit, sentences }}
          nextLesson={nextLesson}
          nextLessonLocked={nextLessonLocked}
          resolvedVoiceId={resolvedVoiceId}
          defaultVoiceId={defaultVoiceId}
          storyNarratorVoiceId={storyNarratorVoiceId}
          speakerVoiceMap={speakerVoiceMap}
          firstSentenceWordAudio={firstSentenceWordAudio}
          wordQuiz={wordQuiz}
          wordTimes={wordTimes}
          canReport={Boolean(user?.email)}
          coverTitle={
            mode === "stories" && unit.id.startsWith("de-")
              ? lessonNav.find((lesson) => lesson.id === unit.id.slice(3))?.title
              : undefined
          }
          openerVariant={opener ? (opener.sentences ? "short" : "classic") : undefined}
          openerSkip={opener?.skip === true || germanOpenerSkip}
          // Today's taste story: its completion offers the full plan at 90% or more (see lib/hybrid).
          hybridStar={
            tasteOpen && taste
              ? { passages: taste.premiumPassages, stories: taste.premiumStories }
              : null
          }
        />
      )}
      {reportProblemButton}
    </div>
  );
}
