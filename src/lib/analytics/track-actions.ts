"use server";

import { after } from "next/server";

import { completedEvent, startedEvent } from "@/lib/analytics/events";
import { track } from "@/lib/analytics/track";
import { getLessonById } from "@/lib/content";
import { isFirstRunVariant, isOnboardingStep } from "@/lib/first-run/variant";
import { isEmbeddedApp } from "@/lib/in-app-strip/exit";
import { isInAppBrowserName, isStripPage, isStripPlatform } from "@/lib/in-app-strip/strip";
import {
  isOpenerLessonId,
  isOpenerStep,
  isOpenerVariant,
  openerStepNeedsSentence,
  parseSentenceNumber,
} from "@/lib/opener/shared";
import { STARTING_LEVEL_TIERS } from "@/lib/progress/starting-level";
import { getCurrentUser } from "@/lib/supabase/auth";
import { isCountryCode } from "@/lib/i18n/country-codes";
import { getAllLessons } from "@/lib/video-dictation/factory-store";
import { parseVideoTrackReport } from "@/lib/video-dictation/tracking";
import { parseWordsRoundReport } from "@/lib/words-round/round";
import type { WordsRoundReport } from "@/lib/words-round/round";
import type { LearningMode } from "@/types/content";

/**
 * Called once per real lesson-page visit from a client-side mount effect
 * (see LessonSession) rather than from the page's Server Component body.
 * That distinction matters: free lessons are statically pre-rendered
 * (generateStaticParams), so a track() call inside the page component only
 * runs once, at build time — never per actual visitor. A small, strongly
 * typed action like this one (not a generic "track any event" endpoint)
 * keeps the client → server boundary narrow: the client can only ever
 * trigger this one specific event, identity is still resolved from the
 * session, never trusted from the caller.
 */
export async function trackLessonViewAction(
  mode: LearningMode,
  lessonId: string,
  level: number,
  isFree: boolean,
): Promise<void> {
  const user = await getCurrentUser();
  const userId = user?.id ?? null;

  await track(startedEvent(mode, lessonId, level), userId);

  if (!isFree) {
    await track(
      { name: "PREMIUM_CONTENT_VIEWED", category: "PREMIUM", properties: { lessonId, mode } },
      userId,
    );
  }
}

/**
 * Called at most once per real lesson session, the first time the learner
 * presses the pronunciation button (see LessonSession's hasTrackedAudioRef)
 * — an aggregate "pronunciation was used" signal, not a per-click or
 * per-replay log. track() never throws, so a failure here can't affect
 * playback, which has already happened by the time this fires.
 */
export async function trackAudioPlayedAction(mode: LearningMode): Promise<void> {
  const user = await getCurrentUser();
  await track(
    { name: "AUDIO_PLAYED", category: "ENGAGEMENT", properties: { mode } },
    user?.id ?? null,
  );
}

/**
 * A guest's counterpart to recordCompletionAction's own LESSON_COMPLETED
 * track() call (src/lib/progress/actions.ts) — that one only ever fires for
 * a signed-in learner, since a guest's completion is recorded entirely
 * client-side (see useProgress's markComplete). Without this, the internal
 * analytics could see a guest *start* a lesson but never see them *finish*
 * one, making it impossible to measure whether a guest completing their
 * first lesson correlates with them signing up. No-ops if the caller turns
 * out to already be signed in (recordCompletionAction owns that case) rather
 * than trusting the client's own guess.
 */
export async function trackGuestLessonCompletionAction(
  mode: LearningMode,
  lessonId: string,
  accuracy: number,
): Promise<void> {
  const user = await getCurrentUser();
  if (user) return;

  const lesson = await getLessonById(mode, lessonId);
  const safeAccuracy = Math.min(1, Math.max(0, accuracy));
  await track(completedEvent(mode, lessonId, lesson?.level ?? 0, safeAccuracy), null);
}

/**
 * Called from the first-run screens (see useOnboardingStepTracking) the first
 * time a visitor is shown one — fire-and-forget, never awaited before they
 * move on. Both values arrive as client input, so each is re-validated against
 * the known ones here and the call silently no-ops otherwise.
 */
export async function trackOnboardingStepAction(
  step: string,
  variant: string,
  seconds?: number,
): Promise<void> {
  if (!isOnboardingStep(step) || !isFirstRunVariant(variant)) return;
  const timed = typeof seconds === "number" && seconds >= 0 && seconds < 86_400;
  const user = await getCurrentUser();
  await track(
    {
      name: "ONBOARDING_STEP_VIEWED",
      category: "ENGAGEMENT",
      properties: { step, variant, ...(timed ? { seconds: Math.round(seconds) } : {}) },
    },
    user?.id ?? null,
  );
}

/** Called once when a visitor taps a tier on the first-run level step (see StartingLevelOnboarding); same fire-and-forget and re-validation as trackOnboardingStepAction. */
export async function trackOnboardingLevelAction(level: number, variant: string): Promise<void> {
  if (!STARTING_LEVEL_TIERS.some((tier) => tier.level === level) || !isFirstRunVariant(variant)) {
    return;
  }
  const user = await getCurrentUser();
  await track(
    { name: "ONBOARDING_LEVEL_SELECTED", category: "ENGAGEMENT", properties: { level, variant } },
    user?.id ?? null,
  );
}

/**
 * Called once from CountryOnboarding's fire-and-forget click handler when a
 * guest picks a country — never awaited before advancing to the next
 * onboarding step, so a slow or failed write (track() never throws anyway)
 * can't delay or block onboarding. `countryCode` is re-validated against the
 * known COUNTRY_CODES list here (silently no-ops otherwise) since it arrives
 * as client input, even though it can currently only ever be one this
 * component's own list produced.
 */
export async function trackOnboardingCountryAction(countryCode: string): Promise<void> {
  if (!isCountryCode(countryCode)) return;
  const user = await getCurrentUser();
  await track(
    { name: "ONBOARDING_COUNTRY_SELECTED", category: "ENGAGEMENT", properties: { countryCode } },
    user?.id ?? null,
  );
}

/**
 * Called from the opening lesson (see LessonSession): a phone's «tap to start» card was pressed, the
 * first letter was typed, a sentence was finished (`n`), or the «تخطّي الدرس» button was pressed on
 * sentence `n`. Fire-and-forget like the onboarding ones; the write is left until the response is sent
 * (after()), so a keystroke's screen is never held up by it. Everything arrives as client input, so
 * each value is re-validated (a known step, a known variant, one of the three opening lesson ids, a
 * whole sentence number in range, a sentence number only where one belongs) and the call silently
 * no-ops otherwise. Counts only: nothing typed ever reaches this. A guest is recorded too, with no
 * account.
 */
export async function trackOpenerStepAction(
  step: string,
  variant: string,
  lessonId: string,
  n?: number,
): Promise<void> {
  try {
    if (!isOpenerStep(step) || !isOpenerVariant(variant) || !isOpenerLessonId(lessonId)) return;
    const sentenceNumber = n === undefined ? null : parseSentenceNumber(n);
    if (openerStepNeedsSentence(step) ? sentenceNumber === null : n !== undefined) return;
    const user = await getCurrentUser();
    const userId = user?.id ?? null;
    after(() =>
      track(
        {
          name: "OPENER_STEP",
          category: "ENGAGEMENT",
          properties: {
            step,
            variant,
            lessonId,
            ...(sentenceNumber !== null ? { n: sentenceNumber } : {}),
          },
        },
        userId,
      ),
    );
  } catch (error) {
    console.error("[analytics] trackOpenerStepAction failed", error);
  }
}

/**
 * Called from the open in browser strip (see InAppStripSlot): the sign-up or sign-in page was seen
 * by a visitor in Facebook's or Instagram's browser (`shown`), or the strip's open or copy button
 * was tapped. Fire-and-forget like the onboarding ones, and every value arrives as client input, so
 * each is re-validated against the known ones and the call silently no-ops otherwise.
 */
export async function trackInAppStripAction(details: {
  kind: string;
  app: string;
  platform: string;
  page: string;
  shown?: boolean;
  forced?: boolean;
  bucket?: number | null;
}): Promise<void> {
  const { kind, app, platform, page } = details;
  if (!isInAppBrowserName(app) || !isStripPlatform(platform) || !isStripPage(page)) return;
  const bucket =
    typeof details.bucket === "number" &&
    Number.isInteger(details.bucket) &&
    details.bucket >= 0 &&
    details.bucket <= 99
      ? details.bucket
      : undefined;
  const base = { app, platform, page, ...(bucket !== undefined ? { bucket } : {}) };
  const user = await getCurrentUser();
  const userId = user?.id ?? null;

  if (kind === "shown") {
    await track(
      {
        name: "IN_APP_STRIP_SHOWN",
        category: "AUTH",
        properties: { ...base, shown: details.shown === true, forced: details.forced === true },
      },
      userId,
    );
  } else if (kind === "open") {
    await track({ name: "IN_APP_STRIP_OPEN_CLICKED", category: "AUTH", properties: base }, userId);
  } else if (kind === "copy") {
    await track({ name: "IN_APP_STRIP_COPY_CLICKED", category: "AUTH", properties: base }, userId);
  }
}

/** Called when the site tries to open the visitor's own browser from inside an app, and when that browser opens it (see APP_EXIT). Re-validated like the strip's above. */
export async function trackAppExitAction(details: {
  step: string;
  app: string;
  platform: string;
  tapped: boolean;
}): Promise<void> {
  const { step, app, platform } = details;
  if (step !== "tried" && step !== "arrived") return;
  if (!isEmbeddedApp(app) || !isStripPlatform(platform)) return;
  const user = await getCurrentUser();
  await track(
    {
      name: "APP_EXIT",
      category: "AUTH",
      properties: { step, app, platform, tapped: details.tapped === true },
    },
    user?.id ?? null,
  );
}

/**
 * Called from the screens that ask a round of words (see useWordsRoundTracking): once when the first
 * word of a round is shown and once when the round runs to its end. Fire-and-forget like the
 * onboarding ones and, like trackSentenceReviewAction, the write is left until the response is sent
 * so a screen that moves straight on after the last word is never held up by it. The whole report
 * arrives as client input, so it is re-validated (a known source, whole numbers in range, a finish
 * whose outcomes add up) and the call silently no-ops otherwise. Counts only: no word, no ids. A
 * guest's round is recorded too, with no account.
 */
export async function trackWordsRoundAction(report: WordsRoundReport): Promise<void> {
  try {
    const parsed = parseWordsRoundReport(report);
    if (!parsed) return;
    const user = await getCurrentUser();
    const userId = user?.id ?? null;
    if (parsed.event === "started") {
      const { source, count } = parsed;
      after(() =>
        track(
          { name: "WORDS_ROUND_STARTED", category: "ENGAGEMENT", properties: { source, count } },
          userId,
        ),
      );
    } else {
      const { source, count, clean, assisted, missed } = parsed;
      after(() =>
        track(
          {
            name: "WORDS_ROUND_FINISHED",
            category: "ENGAGEMENT",
            properties: { source, count, clean, assisted, missed },
          },
          userId,
        ),
      );
    }
  } catch (error) {
    console.error("[analytics] trackWordsRoundAction failed", error);
  }
}

/**
 * Called from Video dictation's practice screen (see VideoSession): once when a video is opened and
 * once each time its finish screen is reached. Fire-and-forget, and the write is left until the
 * response is sent, like trackWordsRoundAction. The report arrives as client input, so the video id
 * is checked against the library and the accuracy against 0–1 (see parseVideoTrackReport); the
 * number of sentences is read here, never taken from the browser. A guest's video is recorded too,
 * with no account. Nothing else is sent: no typed text, no YouTube data.
 */
export async function trackVideoAction(report: unknown): Promise<void> {
  try {
    const lessons = await getAllLessons();
    const parsed = parseVideoTrackReport(report, new Set(lessons.map((lesson) => lesson.id)));
    if (!parsed) return;
    const { videoId } = parsed;
    const sentences = lessons.find((lesson) => lesson.id === videoId)?.sentences.length ?? 0;
    const user = await getCurrentUser();
    const userId = user?.id ?? null;
    if (parsed.event === "started") {
      after(() =>
        track(
          { name: "VIDEO_STARTED", category: "ENGAGEMENT", properties: { videoId, sentences } },
          userId,
        ),
      );
    } else {
      const { accuracy } = parsed;
      after(() =>
        track(
          {
            name: "VIDEO_FINISHED",
            category: "ENGAGEMENT",
            properties: { videoId, sentences, accuracy },
          },
          userId,
        ),
      );
    }
  } catch (error) {
    console.error("[analytics] trackVideoAction failed", error);
  }
}
