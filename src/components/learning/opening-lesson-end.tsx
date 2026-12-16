"use client";

import { useState } from "react";

import { GlowFinish, type GlowWord } from "@/components/glow-finish/glow-finish";
import { glowStrings } from "@/components/glow-finish/strings";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { OnboardingLessonComplete } from "@/components/learning/onboarding-lesson-complete";
import { SignupPrompt } from "@/components/learning/signup-prompt";
import { readFirstRunVariantNow } from "@/lib/first-run/browser";

/**
 * What follows the opening lesson: the short first run's sign-up page (SignupPrompt), or the long
 * run's OnboardingLessonComplete for everyone else. The lesson page sits outside the first run's
 * step provider (see root-html-shell.tsx), so the version is read from where the browser keeps it —
 * once, when this mounts, which is only ever on the client, after the last sentence.
 */
export function OpeningLessonEnd({
  words,
  accuracy,
  german = false,
  targetWords,
}: {
  words: number;
  accuracy: number;
  /** The opening lesson was the German one: the headline names German, not English. */
  german?: boolean;
  /** The lesson's target words, for the glow finish page (permission glowFinish). */
  targetWords?: GlowWord[];
}) {
  const [variant] = useState(() => readFirstRunVariantNow());
  const glowOn = useFeatures().rollouts.glowFinish;
  const { t, locale } = useLocale();
  const userId = useAuthUserId();
  // Permission glowFinish: «لحظة التوهّج», the stairs emblem, once after a visitor's first lesson.
  if (glowOn) {
    const gs = glowStrings(locale);
    return (
      <GlowFinish
        emblem="stairs"
        title={german ? t.onboardingComplete.headlineDe : t.onboardingComplete.headline}
        sub={t.onboardingComplete.eyebrow}
        tiles={[
          { label: gs.words, tone: "ice", icon: "words", value: words },
          {
            label: gs.accuracy,
            tone: "mint",
            icon: "acc",
            value: Math.round(accuracy * 100),
            suffix: "%",
            best: true,
          },
        ]}
        words={targetWords}
        wordsLang={german ? "de-DE" : "en-US"}
        primary={
          userId
            ? { label: t.onboardingComplete.cta, href: "/learn" }
            : { label: t.onboardingComplete.ctaSignup, href: "/register" }
        }
        side={
          userId
            ? null
            : { icon: "home", label: t.onboardingComplete.ctaGuestContinue, href: "/learn" }
        }
        footer={userId ? null : <span>{t.onboardingComplete.ctaSignupHelper}</span>}
      />
    );
  }
  if (variant === "short")
    return <SignupPrompt words={words} accuracy={accuracy} german={german} />;
  return <OnboardingLessonComplete german={german} />;
}
