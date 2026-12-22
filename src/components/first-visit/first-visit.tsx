"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";

import { useGetStartedStep } from "@/components/providers/get-started-step-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useOnboardingStepTracking } from "@/hooks/use-onboarding-step-tracking";
import { useProgress } from "@/hooks/use-progress";
import { hasLocaleCookie, waitForLocaleCookie } from "@/lib/i18n/browser-locale";
import { isMarketingHomePath, type SupportLocale } from "@/lib/i18n/locales";
import { settleLearnLanguage, useLearnChoice } from "@/lib/learn-choice";
import type { TargetLanguage } from "@/lib/learn-language";

import { Opening } from "./opening";
import styles from "./first-visit.module.css";

const loadSteps = () => import("./steps");
const Cover = () => <div className={styles.layer} />;
/** Everything after the first screen, brought in while the visitor looks at it. */
const Steps = dynamic(loadSteps, { ssr: false, loading: Cover });

/**
 * The first visit (permission firstVisit; approved mock-up: reports/one-journey-2026-12-22/index.html): a
 * new visitor opens the site, understands three words by ear, picks one of five levels and checks it with
 * three sentences, hears two sentences of a series at that level and writes a word of them, remembers it,
 * and is asked to save their place. Then the site opens as it always does.
 *
 * It stands in for the first-run steps it wraps, and hands over to them for everyone it is not written
 * for: another interface language, the share of visitors kept out of it. A learner of German has the same
 * visit in German (lib/first-visit/german.ts). The first screen, where both languages are chosen, is the
 * same for all of them, and the only one the site has: it also stands before any other page
 * opened with no language chosen (a shared link, the page after signing out), which then opens as it is.
 * A visitor who comes back half way starts at the level.
 */
export function FirstVisit({ children }: { children: ReactNode }) {
  const { locale, displayLocale, setDisplayLocale, setLocaleForOnboarding } = useLocale();
  const { firstVisit, introContinued, setIntroContinued } = useGetStartedStep();
  const { isLoaded, completions, startingLevel } = useProgress();
  // Whoever chose German here before finds it still chosen.
  const learned = useLearnChoice() ?? "en";
  const router = useRouter();
  const pathname = usePathname();
  // "/learn" only ever is `open` for a new visitor who arrived there from a link (see GetStartedStepProvider).
  const home = isMarketingHomePath(pathname) || pathname === "/learn";
  const [phase, setPhase] = useState<"shut" | "opening" | "inside">("shut");
  const [picked, setPicked] = useState<SupportLocale | null>(null);
  const [pickedLearn, setPickedLearn] = useState<TargetLanguage | null>(null);
  const learn = pickedLearn ?? learned;
  const settled = useRef<Promise<void>>(Promise.resolve());

  const open = firstVisit !== "no";
  const mine = open && home && locale === "ar";
  const unfinished = isLoaded && completions.length === 0 && startingLevel === null;
  // Someone who came straight to /ar has a language from the address but has not been through the door.
  const cameToArabic = mine && unfinished && firstVisit === "yes" && !hasLocaleCookie();
  // The first screen is everyone's who has no language yet, on whatever page they arrived.
  const atDoor = phase === "shut" && ((!locale && !introContinued) || cameToArabic);

  useOnboardingStepTracking("intro", atDoor);
  useEffect(() => {
    if (!atDoor) return;
    const timer = setTimeout(() => void loadSteps().catch(() => undefined), 1200);
    return () => clearTimeout(timer);
  }, [atDoor]);

  if (atDoor || phase === "opening") {
    const language = picked ?? locale ?? displayLocale ?? "ar";
    return (
      <Opening
        language={language}
        learn={learn}
        onLearn={setPickedLearn}
        onLanguage={(next) => {
          setPicked(next);
          setDisplayLocale(next);
        }}
        onOpen={() => {
          setPhase("opening");
          setLocaleForOnboarding(language);
          settled.current = settleLearnLanguage(learn);
          setIntroContinued(true);
        }}
        onOpened={() => {
          setPhase("inside");
          // A page of the app was built before there was a language: once the choice is saved it is asked
          // for again, so its translations come in that language.
          if (firstVisit === "no")
            void Promise.all([waitForLocaleCookie(), settled.current]).then(() => router.refresh());
        }}
      />
    );
  }

  if (mine) {
    if (phase === "inside")
      return firstVisit === "yes" ? <Steps fromDoor learn={learn} /> : <Cover />;
    if (!unfinished) return null;
    return firstVisit === "yes" ? <Steps fromDoor={false} learn={learn} /> : <Cover />;
  }
  // The answer to «who gets it» is still on its way behind a door already open.
  if (phase === "inside" && firstVisit === "maybe") return <Cover />;
  return children;
}
