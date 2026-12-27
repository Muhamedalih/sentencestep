import { redirect } from "next/navigation";

import { LaptopSection } from "@/components/laptop-visual/section";
import { PathView } from "@/components/path/path-view";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { PhoneLessons } from "@/components/phone-visual/sections/phone-lessons";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import {
  getDraftLessonSummaries,
  getHomeLessons,
  getLevelNames,
  type LessonCounts,
} from "@/lib/content";
import { withOpeningLessonPlacement } from "@/lib/content-helpers";
import { hasGermanSame } from "@/lib/core-1000/german-road-server";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import type { SupportLocale } from "@/lib/i18n/locales";
import { fetchLessonSentenceStats } from "@/lib/supabase/queries/content";
import { getLocale } from "@/lib/i18n/get-locale";
import { viewerChosenLevel } from "@/lib/progress/chosen-level";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Daily lessons");

/**
 * Reads live content and the viewer's own plan on every request, like the lesson list pages.
 */
export const dynamic = "force-dynamic";

/** The German daily lessons (permission germanSame), counted like the English ones. */
async function germanLessons(locale: SupportLocale | undefined) {
  const units = await getDraftLessonSummaries("normal", locale, "de").catch(() => []);
  const counts = await fetchLessonSentenceStats(units.map((unit) => unit.id));
  const lessonStats: Record<string, LessonCounts> = {};
  for (const unit of units)
    lessonStats[`normal:${unit.id}`] = counts.get(unit.id) ?? { sentences: 0, words: 0 };
  return { units, lessonStats };
}

/**
 * The Path (permission mobilePath): the daily lessons of each level in their order, so a learner
 * sees where they stand and what comes next. Only open to the people the permission is open to;
 * everyone else is sent back to Home.
 */
export default async function LearnPathPage() {
  const features = await getEffectiveFeatures();
  if (!features.rollouts.mobilePath) redirect("/learn");

  const locale = await getLocale();
  const german = await hasGermanSame();
  const [{ units, lessonStats }, levelNames, hasPremium, admin, chosenLevel] = await Promise.all([
    german ? germanLessons(locale ?? undefined) : getHomeLessons(locale ?? undefined),
    getLevelNames("normal", locale ?? undefined),
    hasPremiumAccess(),
    isAdmin(),
    viewerChosenLevel(),
  ]);

  const page = (
    <PathView
      units={withOpeningLessonPlacement(units)}
      lessonStats={lessonStats}
      levelNames={levelNames}
      isPremiumUser={hasPremium || admin}
      initialLevel={chosenLevel}
    />
  );
  if (!features.rollouts.phoneVisual) return page;
  const lessons = {
    units: withOpeningLessonPlacement(units),
    lessonStats,
    isPremiumUser: hasPremium || admin,
    initialLevel: chosenLevel,
  };
  if (!features.rollouts.laptopVisual)
    return <PhonePage phone={<PhoneLessons {...lessons} />} wide={page} />;
  // This page takes the place of the laptop's old list, where an admin also saw the lessons in draft.
  const drafts =
    admin && !german && !(await isLearnerViewOn())
      ? await getDraftLessonSummaries("normal", locale ?? undefined).catch(() => [])
      : [];
  return (
    <PhonePage
      phone={<PhoneLessons {...lessons} />}
      wide={
        <LaptopSection>
          <PhoneLessons {...lessons} units={[...lessons.units, ...drafts]} />
        </LaptopSection>
      }
    />
  );
}
