"use client";

import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Keyboard, Loader2, Mic, RefreshCw, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useProgress } from "@/hooks/use-progress";
import { useOnboardingStepTracking } from "@/hooks/use-onboarding-step-tracking";
import { useGetStartedStep } from "@/components/providers/get-started-step-provider";
import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { waitForLocaleCookie } from "@/lib/i18n/browser-locale";
import { isMarketingHomePath } from "@/lib/i18n/locales";
import { useLearnChoice } from "@/lib/learn-choice";
import { GERMAN_LETTERS_PATH } from "@/lib/german-letters";
import { useGermanLettersDone, useGermanZeroPick } from "@/lib/german-letters-state";
import { difficultyForStartingLevel, openingLessonIdFor } from "@/lib/progress/starting-level";
import { agreedTier } from "@/lib/level-test/levels";
import { readTier } from "@/lib/level-test/saved";
import { useFiveLevels } from "@/lib/level-test/visitor-browser";
import { useWelcomeV2 } from "@/lib/welcome-v2/browser";

/** Permission fiveLevels: what three months bring, in place of the tips. */
const ThreeMonths = dynamic(() => import("@/components/level-test/three-months"), { ssr: false });

const TIPS = [
  { icon: Keyboard, title: "tip1Title", body: "tip1Body" },
  { icon: Volume2, title: "tip2Title", body: "tip2Body" },
  { icon: Mic, title: "tip3Title", body: "tip3Body" },
  { icon: RefreshCw, title: "tip4Title", body: "tip4Body" },
] as const;

/**
 * The short first run's last step before the opening lesson (start page with the language chips ->
 * level -> this -> lesson): the four habits the long run's TutorialOnboarding spreads over four
 * slides, one short line each on a single page as four squares (2x2). "Start the lesson" is the
 * only button (there is no Skip), and it opens the lesson at once — no start card after it either.
 *
 * Same gates as the long run's tutorial (homepage only, a language saved, no lesson finished yet, a
 * level picked), without the country step it waits for there. Opening the lesson waits for the level
 * to be written and the language cookie to land, behind a spinner cover, because the lesson page is
 * a fresh page load that reads both; the cover comes before the gates, which the navigation itself
 * would otherwise open for a moment.
 */
export function FirstRunTips() {
  const welcomeV2 = useWelcomeV2();
  const { locale, t } = useLocale();
  const { isLoaded, completions, startingLevel } = useProgress();
  const {
    pendingDifficulty,
    tutorialStepDone,
    setTutorialStepDone,
    firstRunVariant,
    forceLevelStep,
    setForceLevelStep,
  } = useGetStartedStep();
  const fiveOpen = useFiveLevels();
  const userId = useAuthUserId();
  const pathname = usePathname();
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const language = useLearnChoice() === "de" ? "de" : "en";
  // «From zero» (permission germanZero): the letters lesson opens instead of the opening lesson, and once it was done this page never comes back.
  const zeroPick = useGermanZeroPick() && language === "de";
  const lettersDone = useGermanLettersDone();
  const difficulty = pendingDifficulty ?? difficultyForStartingLevel(startingLevel);
  const isShown =
    firstRunVariant === "short" &&
    isMarketingHomePath(pathname) &&
    Boolean(locale) &&
    isLoaded &&
    completions.length === 0 &&
    difficulty !== null &&
    !(zeroPick && lettersDone) &&
    !tutorialStepDone;
  useOnboardingStepTracking("tutorial", isShown);

  // The cover belongs to the homepage; once the visitor is anywhere else it must be gone, so coming
  // back to the homepage later never starts out stuck on it.
  useEffect(() => {
    if (!isMarketingHomePath(pathname)) setIsNavigating(false);
  }, [pathname]);

  if (isNavigating && isMarketingHomePath(pathname)) {
    return (
      <div
        data-welcome-v2={welcomeV2 ? "" : undefined}
        className="bg-background fixed inset-0 z-100 flex items-center justify-center"
      >
        <LockBodyScroll />
        <Loader2 className="text-muted-foreground size-8 animate-spin" aria-hidden="true" />
      </div>
    );
  }
  if (!isShown || difficulty === null) return null;
  const lessonPath = zeroPick
    ? GERMAN_LETTERS_PATH
    : `/learn/normal/${openingLessonIdFor(difficulty, language)}`;

  async function openLesson() {
    setIsNavigating(true);
    setTutorialStepDone(true);
    await new Promise((resolve) => setTimeout(resolve, 0));
    await waitForLocaleCookie();
    router.push(lessonPath);
  }

  if (fiveOpen && locale === "ar" && language === "en") {
    // Back to the five levels: they stand over this page until one is chosen again.
    const tier = agreedTier(readTier(userId), startingLevel);
    if (forceLevelStep || !tier) return null;
    return (
      <div data-welcome-v2={welcomeV2 ? "" : undefined}>
        <ThreeMonths
          tier={tier}
          onBack={() => setForceLevelStep(true)}
          onStart={() => void openLesson()}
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
      aria-label={t.firstRunTips.eyebrow}
    >
      <LockBodyScroll />
      <div className="flex items-center justify-between">
        <Logo />
        <span className="text-muted-foreground text-sm font-medium tabular-nums" dir="ltr">
          2/2
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full max-w-md flex-col"
        >
          <h1 dir="auto" className="text-center text-2xl font-semibold tracking-tight">
            {t.firstRunTips.eyebrow}
          </h1>

          <ul dir={locale === "ar" ? "rtl" : "ltr"} className="mt-6 grid grid-cols-2 gap-3">
            {TIPS.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                dir="auto"
                className="border-border bg-card flex flex-col items-start rounded-2xl border p-4 text-start"
              >
                <Icon aria-hidden="true" className="text-primary size-[22px]" />
                <span className="mt-2.5 block text-[15px] leading-snug font-semibold">
                  {t.firstRunTips[title]}
                </span>
                <span className="text-muted-foreground mt-1 block text-[13px] leading-relaxed">
                  {t.firstRunTips[body]}
                </span>
              </li>
            ))}
          </ul>

          <Button size="lg" className="mt-7 w-full" onClick={openLesson}>
            {t.firstRunTips.startCta}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
