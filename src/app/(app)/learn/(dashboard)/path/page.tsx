import { redirect } from "next/navigation";

import { LaptopSection } from "@/components/laptop-visual/section";
import { PathView } from "@/components/path/path-view";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { PhoneLessons } from "@/components/phone-visual/sections/phone-lessons";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getDraftLessonSummaries, getHomeLessons, getLevelNames } from "@/lib/content";
import { withOpeningLessonPlacement } from "@/lib/content-helpers";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import { getLocale } from "@/lib/i18n/get-locale";
import { viewerChosenLevel } from "@/lib/progress/chosen-level";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () => pageMetadata("Daily lessons");

/**
 * Reads live content and the viewer's own plan on every request, like the lesson list pages.
 */
export const dynamic = "force-dynamic";

/**
 * The Path (permission mobilePath): the daily lessons of each level in their order, so a learner
 * sees where they stand and what comes next. Only open to the people the permission is open to;
 * everyone else is sent back to Home.
 */
export default async function LearnPathPage() {
  const features = await getEffectiveFeatures();
  if (!features.rollouts.mobilePath) redirect("/learn");

  const locale = await getLocale();
  const [{ units, lessonStats }, levelNames, hasPremium, admin, chosenLevel] = await Promise.all([
    getHomeLessons(locale ?? undefined),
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
    admin && !(await isLearnerViewOn())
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
