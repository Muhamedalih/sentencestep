import { Suspense } from "react";

import { CardSkeleton } from "@/components/app/home-engagement";
import { GermanRoad } from "@/components/core-1000/german-road";
import { GermanSuggestedCard } from "@/components/german/suggested-card";
import { GermanPassagesSlot } from "@/components/german/passages-slot";
import lap from "@/components/laptop-visual/lap.module.css";
import { GermanWordsBox } from "@/components/phone-visual/home/german-words-box";
import { PhonePage } from "@/components/phone-visual/phone-page";
import { ProgressProvider } from "@/components/providers/progress-provider";
import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import { getDraftLessonSummaries } from "@/lib/content";
import type { GermanTopic } from "@/lib/core-1000/german-road";
import { fallbackDictionary, getDictionary } from "@/lib/i18n/dictionary";
import type { SupportLocale } from "@/lib/i18n/locales";
import { fetchProgressCached } from "@/lib/progress/cached";
import { todayLocalISODate } from "@/lib/progress/streak";
import type { CurrentUser } from "@/lib/supabase/auth";

/**
 * Home for a learner of German in the English look (permission germanSame): the words box with the next
 * words of the German road, then the passage and the story or lesson to go on with. German has no series,
 * no videos and no daily tasks (the owner's decision, 2026-12-28).
 */
export async function GermanHomeSame({
  user,
  locale,
  topics,
}: {
  user: CurrentUser | null;
  locale: SupportLocale | null;
  topics: readonly GermanTopic[];
}) {
  const t = locale ? getDictionary(locale) : fallbackDictionary;
  const [hasPremium, admin, units, storiesUnits, initialProgress] = await Promise.all([
    hasPremiumAccess(),
    isAdmin(),
    getDraftLessonSummaries("normal", locale ?? undefined, "de").catch(() => []),
    getDraftLessonSummaries("stories", locale ?? undefined, "de").catch(() => []),
    user ? fetchProgressCached(todayLocalISODate()).catch(() => undefined) : undefined,
  ]);
  const premium = hasPremium || admin;
  const cards = (
    <>
      <Suspense
        fallback={
          <CardSkeleton
            feature="passages"
            className="min-h-[13.75rem] flex-1 basis-[20rem] xl:min-h-[17rem]"
          />
        }
      >
        <GermanPassagesSlot userId={user?.id ?? null} canOpenPremium={premium} />
      </Suspense>
      <GermanSuggestedCard units={units} storiesUnits={storiesUnits} isPremiumUser={premium} />
    </>
  );
  return (
    <ProgressProvider initialProgress={initialProgress}>
      <h1 className="sr-only">{t.nav.home}</h1>
      <GermanRoad topics={topics}>
        <PhonePage
          phone={
            <>
              <GermanWordsBox isPremiumUser={premium} />
              <div className="flex flex-col gap-4 px-3.5 pt-4 pb-8">{cards}</div>
            </>
          }
          wide={
            <div className={lap.wrap}>
              <GermanWordsBox isPremiumUser={premium} wide />
              <div className="mt-4 flex flex-wrap gap-4">{cards}</div>
            </div>
          }
        />
      </GermanRoad>
    </ProgressProvider>
  );
}
