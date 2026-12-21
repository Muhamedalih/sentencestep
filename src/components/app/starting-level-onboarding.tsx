"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useProgress } from "@/hooks/use-progress";
import { useOnboardingStepTracking } from "@/hooks/use-onboarding-step-tracking";
import { useGetStartedStep } from "@/components/providers/get-started-step-provider";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { Logo } from "@/components/layout/logo";
import { trackOnboardingLevelAction } from "@/lib/analytics/track-actions";
import { germanLettersStrings } from "@/lib/german-letters";
import { setGermanZeroPick } from "@/lib/german-letters-state";
import { isMarketingHomePath } from "@/lib/i18n/locales";
import { useLearnChoice, useLearnStepDone } from "@/lib/learn-choice";
import { cefrTierCode, tierSupportLabel } from "@/lib/levels";
import { STARTING_LEVEL_TIERS, type PlacementTier } from "@/lib/progress/starting-level";
import { fiveLevel } from "@/lib/level-test/levels";
import { readTier, writeTier } from "@/lib/level-test/saved";
import { useFiveLevels } from "@/lib/level-test/visitor-browser";
import { useWelcomeV2 } from "@/lib/welcome-v2/browser";

/** Permission fiveLevels: loaded only for a visitor who gets it (it carries the series' drawings). */
const LevelChooser = dynamic(() => import("@/components/level-test/level-chooser"), { ssr: false });

const TIER_BODY_KEY = {
  beginner: "beginnerBody",
  intermediate: "intermediateBody",
  advanced: "advancedBody",
} as const;

/** The same three lines written for a learner of German (the visitor chose German in the first step). */
const TIER_BODY_KEY_DE = {
  beginner: "beginnerBodyDe",
  intermediate: "intermediateBodyDe",
  advanced: "advancedBodyDe",
} as const;

/** Matches the reference onboarding's colored placement dots — purely decorative, one fixed color per tier, not theme-derived. Same green/blue/purple progression as every other tier badge in the app (see src/lib/tier-colors.ts). */
/** Permission welcomeV2: a real sentence at each level, so the visitor measures themself against it (English only). */
const TIER_EXAMPLE: Record<PlacementTier, string> = {
  beginner: "I live in a small flat with my sister.",
  intermediate: "She opened her door and saw boxes everywhere.",
  advanced: "If I had known you were in town, I would have called you.",
};

const TIER_DOT_CLASS: Record<PlacementTier, string> = {
  beginner: "bg-emerald-500",
  intermediate: "bg-sky-500",
  advanced: "bg-violet-500",
};

/**
 * The second of the six steps in the homepage's "get started" flow
 * (language -> level -> country -> tutorial -> OnboardingIntroCard -> lesson)
 * FirstTimeLanguagePicker starts (identical minimal-top-bar/step-badge
 * shell, same full-page takeover, no backdrop-blur-through), not a modal
 * popped up later inside the dashboard. Gated on `startingLevel === null`
 * (never asked yet, UNLESS CountryOnboarding's back button set
 * forceLevelStep — same pattern as forceLanguageStep below) AND zero
 * completions, so it can never interrupt a returning learner or one who
 * already has real progress; also gated on isMarketingHomePath(pathname)
 * (true for "/" and its locale-prefixed static variants "/ar"/"/es"/"/tr" —
 * see that helper's own doc comment) — mounted at the root layout (same as
 * FirstTimeLanguagePicker) rather than only the dashboard's, so it must
 * self-scope to the marketing homepage a fresh visitor actually lands on,
 * never intercepting /login, /register, or a deep-linked lesson URL for a
 * guest whose local progress happens to be empty too.
 *
 * Deliberately doesn't navigate anywhere itself: picking a tier calls
 * setStartingLevel(level) (persistence) and setPendingDifficulty(difficulty)
 * (the GetStartedStepProvider context write OnboardingIntroCard actually
 * reacts to — see that context's own doc comment for why a plain
 * setStartingLevel call alone can't reactively reach a sibling component),
 * plus setForceLevelStep(false)/setCountryStepDone(false) so re-picking a
 * tier after using CountryOnboarding's back button falls through to that
 * country step again rather than skipping straight to OnboardingIntroCard
 * with its previous answer still marked done. CountryOnboarding (mounted
 * right after this one in root-html-shell.tsx) takes over as the third
 * step; OnboardingIntroCard is what actually routes into
 * OPENING_LESSON_ID[difficulty] once the learner confirms there. See that
 * component's own doc comment for the `isNavigating`-style loading-spinner
 * treatment this used to need itself.
 *
 * In the short first run (see GetStartedStepProvider's firstRunVariant) this
 * is step 1 of 2 and has no back button (the language step it would go back
 * to doesn't exist there — the language is picked on the start page); picking
 * a tier hands over to FirstRunTips, the one-page tips that open the lesson.
 */
export function StartingLevelOnboarding() {
  const welcomeV2 = useWelcomeV2();
  const { locale, t, dir } = useLocale();
  const { isLoaded, completions, startingLevel, setStartingLevel } = useProgress();
  const {
    forceLanguageStep,
    setForceLanguageStep,
    forceLevelStep,
    setForceLevelStep,
    setPendingDifficulty,
    firstRunVariant,
    introContinued,
  } = useGetStartedStep();
  const pathname = usePathname();
  const fiveOpen = useFiveLevels();
  const userId = useAuthUserId();
  // A visitor who chose German in the first step gets the same questions and opening as an English learner, worded for German.
  const germanChoice = useLearnChoice() === "de";
  // The "cefrLevels" permission: each English level shows its CEFR code (A1–A2 / B1 / B2).
  // The marketing pages carry no permissions, so it comes with the same read as «From zero» below.
  const [cefrOpen, setCefrOpen] = useState(false);
  const showCefr = (useFeatures().rollouts.cefrLevels || cefrOpen) && !germanChoice;
  // The «what do you want to learn?» step (FirstTimeLearnPicker) comes before the level questions: they wait for it.
  const learnStepDone = useLearnStepDone();
  const waitingForLearnStep = introContinued && !learnStepDone;
  const isShort = firstRunVariant === "short";
  // The fourth level, «From zero» (permission germanZero): asked once, only for a learner of German, and only when the permission is open to them.
  const [zeroOpen, setZeroOpen] = useState(false);
  const zeroStrings = germanLettersStrings(locale);
  const Chevron = dir === "rtl" ? ChevronLeft : ChevronRight;
  const BackIcon = dir === "rtl" ? ChevronRight : ChevronLeft;

  const isShown =
    !forceLanguageStep &&
    isMarketingHomePath(pathname) &&
    Boolean(locale) &&
    isLoaded &&
    completions.length === 0 &&
    (startingLevel === null || forceLevelStep);
  useOnboardingStepTracking("level", isShown && !waitingForLearnStep);
  useEffect(() => {
    // Only while the level step is on screen: no read on any other page or for anyone past it.
    if (waitingForLearnStep || !isShown) return;
    let cancelled = false;
    fetch("/api/learn-language", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { zero: false }))
      .then((body: { zero?: boolean; cefrLevels?: boolean }) => {
        if (cancelled) return;
        setZeroOpen(germanChoice && body.zero === true);
        setCefrOpen(body.cefrLevels === true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [germanChoice, waitingForLearnStep, isShown]);

  if (waitingForLearnStep) return null;
  if (!isMarketingHomePath(pathname)) return null;
  if (forceLanguageStep) return null; // back button below sent them to the language step instead
  if (!locale || !isLoaded || completions.length > 0) return null;
  if (startingLevel !== null && !forceLevelStep) return null;

  function handleSelect(difficulty: PlacementTier, level: number, fromZero = false) {
    setGermanZeroPick(fromZero);
    setStartingLevel(level);
    setPendingDifficulty(difficulty);
    if (firstRunVariant) void trackOnboardingLevelAction(level, firstRunVariant).catch(() => {});
    setForceLevelStep(false);
  }

  // Permission fiveLevels: five levels said in what the learner can do, over the same three stored ones.
  if (fiveOpen && isShort && locale === "ar" && !germanChoice) {
    return (
      <div data-welcome-v2={welcomeV2 ? "" : undefined}>
        <LevelChooser
          chosen={forceLevelStep ? readTier(userId) : null}
          onDone={(tier) => {
            const { difficulty, startingLevel: level } = fiveLevel(tier);
            writeTier(userId, tier);
            handleSelect(difficulty, level);
          }}
        />
      </div>
    );
  }

  return (
    <div
      data-welcome-v2={welcomeV2 ? "" : undefined}
      className="bg-background fixed inset-0 z-100 flex flex-col p-6 max-md:overflow-y-auto max-md:overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={t.onboarding.heading}
    >
      <LockBodyScroll />
      <div className="flex items-center justify-between">
        <Logo />
        <span className="text-muted-foreground text-sm font-medium tabular-nums" dir="ltr">
          {isShort ? "1/2" : "2/4"}
        </span>
      </div>

      {!isShort && (
        <button
          type="button"
          dir={dir}
          onClick={() => setForceLanguageStep(true)}
          className="text-muted-foreground hover:text-foreground mt-6 flex w-fit items-center gap-1 text-sm font-medium transition-colors pointer-coarse:min-h-11"
        >
          <BackIcon aria-hidden="true" className="size-4" />
          {t.onboarding.back}
        </button>
      )}

      <div className="flex flex-1 items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          dir={dir}
          className="w-full max-w-xl text-center"
        >
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {t.onboarding.heading}
          </h1>
          <p className="text-muted-foreground mt-2 text-sm text-balance">{t.onboarding.subtitle}</p>

          <div className="mt-10 flex flex-col gap-4">
            {germanChoice && zeroOpen && (
              <motion.button
                type="button"
                onClick={() => handleSelect("beginner", 1, true)}
                whileHover={welcomeV2 ? undefined : { scale: 1.02 }}
                whileTap={welcomeV2 ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                data-wv2-press={welcomeV2 ? "" : undefined}
                className="border-border bg-card hover:border-primary hover:shadow-primary/10 focus-visible:ring-ring focus-visible:ring-offset-background flex items-center gap-4 rounded-2xl border px-6 py-5 text-start transition-colors outline-none hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
              >
                <Chevron aria-hidden="true" className="text-muted-foreground size-5 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold">{zeroStrings.zeroName}</span>
                  <span className="text-muted-foreground mt-0.5 block text-sm">
                    {zeroStrings.zeroBody}
                  </span>
                </span>
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-slate-400" />
              </motion.button>
            )}
            {STARTING_LEVEL_TIERS.map(({ difficulty, level }) => (
              <motion.button
                key={difficulty}
                type="button"
                onClick={() => handleSelect(difficulty, level)}
                whileHover={welcomeV2 ? undefined : { scale: 1.02 }}
                whileTap={welcomeV2 ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                data-wv2-press={welcomeV2 ? "" : undefined}
                className="border-border bg-card hover:border-primary hover:shadow-primary/10 focus-visible:ring-ring focus-visible:ring-offset-background flex items-center gap-4 rounded-2xl border px-6 py-5 text-start transition-colors outline-none hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2"
              >
                <Chevron aria-hidden="true" className="text-muted-foreground size-5 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2 text-lg font-semibold">
                    {tierSupportLabel(difficulty, locale)}
                    {showCefr && (
                      <span
                        dir="ltr"
                        className="text-muted-foreground border-border rounded-md border px-1.5 text-xs font-medium tabular-nums"
                      >
                        {cefrTierCode(difficulty)}
                      </span>
                    )}
                  </span>
                  <span className="text-muted-foreground mt-0.5 block text-sm">
                    {t.onboarding[(germanChoice ? TIER_BODY_KEY_DE : TIER_BODY_KEY)[difficulty]]}
                  </span>
                  {welcomeV2 && !germanChoice && (
                    <span dir="ltr" className="mt-2.5 block text-left font-serif text-base">
                      {TIER_EXAMPLE[difficulty]}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className={`size-2.5 shrink-0 rounded-full ${TIER_DOT_CLASS[difficulty]}`}
                />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
