"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

import { StoryCard } from "@/components/app/story-card";
import type { Readiness } from "@/lib/word-bank/readiness";
import { useFeatures } from "@/components/providers/feature-provider";
import { StoryCoverCard } from "@/components/stories/story-cover-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLocale } from "@/components/providers/locale-provider";
import { useProgress } from "@/hooks/use-progress";
import { cefrTierCode, difficultyForLevel, tierSupportLabel, type Difficulty } from "@/lib/levels";
import { staggerChildren } from "@/lib/motion";
import { TIER_DOT_CLASS, TIER_TEXT_CLASS } from "@/lib/tier-colors";
import { cn } from "@/lib/utils";
import type { Lesson } from "@/types/content";

const TIERS: Difficulty[] = ["beginner", "intermediate", "advanced", "expert"];
const PAGE_SIZE = 12;

/** CEFR code shown beside each tier's support-language name in the level
 * selectors — a display-only label for this page's own selector row, not
 * from src/lib/levels.ts (tierLabel's English label is still used elsewhere,
 * e.g. story-card.tsx's corner badge, which this change deliberately leaves
 * untouched). CEFR codes are the same standardized abbreviations regardless
 * of support locale, so this stays a single constant, not translated. */
const CEFR_BY_TIER: Record<Difficulty, string> = {
  beginner: "A1",
  intermediate: "A2–B1",
  advanced: "B2+",
  expert: "C1",
};

/**
 * The Stories Library — the landing page for the sidebar's stories link
 * (see learn-sidebar.tsx), one level below the generic per-mode list used by
 * Normal/Conversation. Kept as its own component (rather than a variant
 * bolted onto LessonListView) because its shape is genuinely different: a
 * single flat, filterable, paginated grid instead of level-grouped sections.
 */
export function StoriesLibrary({
  lessons,
  isPremiumUser,
  openTodayId = null,
  readiness = {},
  coverTitles = {},
  initialTier = "beginner",
}: {
  lessons: Lesson[];
  isPremiumUser: boolean;
  /** The story that is today's taste of the day for this free learner, if any (see lib/hybrid). */
  openTodayId?: string | null;
  /** How much of each unfinished story the learner has typed before, by story id (see readinessByLesson). Empty for everyone the words bank is closed to. */
  readiness?: Record<string, Readiness>;
  /** The English title whose drawing a story wears, by story id: a German story (id "de-…") wears its English twin's cover. */
  coverTitles?: Record<string, string>;
  /** The level the learner chose: its tab is the one open at first (beginner for a guest). */
  initialTier?: Difficulty;
}) {
  const { rollouts } = useFeatures();
  const { isCompleted, isLoaded } = useProgress();
  const { locale, dir, t } = useLocale();
  // The phone list header of the mobilePhoneUx permission (below md: only): one title line, no icon tile or intro, one-line level tabs.
  const phoneUx = rollouts.mobilePhoneUx;
  const [activeTier, setActiveTier] = useState<Difficulty>(initialTier);
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => [...lessons].sort((a, b) => a.order - b.order), [lessons]);

  // The Expert tab (Stories level 4) only appears once the viewer can see a lesson in it, so while
  // its lessons are drafts (visible to admins only) learners never see an empty tab.
  const visibleTiers = useMemo(
    () =>
      TIERS.filter(
        (tier) =>
          tier !== "expert" || sorted.some((lesson) => difficultyForLevel(lesson.level) === tier),
      ),
    [sorted],
  );

  const filtered = useMemo(
    () => sorted.filter((lesson) => difficultyForLevel(lesson.level) === activeTier),
    [sorted, activeTier],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Same "you're on X" / count / bar block as LessonListView's overall
  // progress (Ordinary Lessons), but scoped to the active tier instead of
  // the whole mode: this page browses one tier at a time via the tabs below,
  // so a single mode-wide percentage would silently describe lessons the
  // learner isn't even looking at. Recomputed from `filtered` (already the
  // active tier's lessons) on every tier switch, but always rendered in this
  // same spot in the JSX below the tabs — only the numbers change.
  const tierCompletedCount = isLoaded
    ? filtered.filter((lesson) => isCompleted("stories", lesson.id)).length
    : 0;
  const tierPercent =
    filtered.length === 0 ? 0 : Math.round((tierCompletedCount / filtered.length) * 100);

  function selectTier(tier: Difficulty) {
    setActiveTier(tier);
    setPage(1);
  }

  if (rollouts.storyCovers) {
    return (
      <div>
        {rollouts.phoneStoriesTab && (
          // Same heading as the daily lessons beside it (PathView), on a phone.
          <div className="md:hidden">
            <h1 className="text-2xl font-bold tracking-tight" dir={dir}>
              {t.nav.stories}
            </h1>
            <p className="text-primary mt-1 text-base font-semibold" dir={dir}>
              {t.library.storiesFocus}
            </p>
          </div>
        )}
        <div
          className={cn(
            "mb-6 flex items-center gap-4",
            rollouts.phoneStoriesTab && "max-md:hidden",
          )}
        >
          <div
            aria-hidden="true"
            className="from-primary/15 text-primary flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br to-transparent sm:size-14"
          >
            <BookOpen className="size-6 sm:size-7" />
          </div>
          <div>
            <h1
              className="from-foreground to-foreground/70 bg-gradient-to-r bg-clip-text py-1 text-3xl leading-[1.4] font-semibold tracking-tight text-transparent sm:text-4xl"
              dir={dir}
            >
              {t.library.storiesHeading}
            </h1>
            <p className="text-muted-foreground mt-2 text-lg" dir={dir}>
              {t.library.storiesSubtitle}
            </p>
          </div>
        </div>

        <div className="bg-muted mt-5 flex rounded-[10px] p-[3px] md:inline-flex">
          {visibleTiers.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => selectTier(tier)}
              aria-pressed={tier === activeTier}
              className={cn(
                "relative flex-1 rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-150 md:flex-none md:px-4",
                tier === activeTier
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tier === activeTier && (
                <motion.span
                  layoutId="stories-level-pill"
                  aria-hidden="true"
                  className="bg-brand-muted absolute inset-0 rounded-lg"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span dir="auto" className="relative">
                {locale ? tierSupportLabel(tier, locale) : tier}
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <p className="font-medium">{t.library.storiesEmptyHeading}</p>
            <p className="text-muted-foreground text-sm">{t.library.checkBackSoon}</p>
          </div>
        ) : (
          <motion.div
            key={activeTier}
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
            className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-[22px] sm:gap-x-5 sm:gap-y-[26px] lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((lesson) => (
              <StoryCoverCard
                key={lesson.id}
                lesson={lesson}
                completed={isLoaded && isCompleted("stories", lesson.id)}
                isPremiumUser={isPremiumUser}
                openToday={lesson.id === openTodayId}
                coverTitle={coverTitles[lesson.id]}
              />
            ))}
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className={cn("mb-6 flex items-center gap-4", phoneUx && "max-md:mb-3")}>
        <div
          aria-hidden="true"
          className={cn(
            "from-primary/15 text-primary flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br to-transparent sm:size-14",
            phoneUx && "max-md:hidden",
          )}
        >
          <BookOpen className="size-6 sm:size-7" />
        </div>
        <div>
          {/* leading-[1.4] + py-1 (not the default tight heading
              line-height): background-clip: text paints strictly within the
              line box, and Arabic glyphs' actual vertical extent (tall
              ascenders/descenders, especially with diacritics) is taller
              than this line-height would normally need for Latin text —
              tight enough that the bottom of "القصص" was visibly clipped. */}
          <h1
            className={cn(
              "from-foreground to-foreground/70 bg-gradient-to-r bg-clip-text py-1 text-3xl leading-[1.4] font-semibold tracking-tight text-transparent sm:text-4xl",
              phoneUx && "max-md:text-xl",
            )}
            dir={dir}
          >
            {t.library.storiesHeading}
          </h1>
          <p
            className={cn("text-muted-foreground mt-2 text-lg", phoneUx && "max-md:hidden")}
            dir={dir}
          >
            {t.library.storiesSubtitle}
          </p>
        </div>
      </div>

      {/* Editorial underline tabs, deliberately not the filled/ringed pill
          style Word Lists' tier badges use (see WordGroupCard/
          word-lists-library.tsx) — this library reads as a bookshelf, not a
          practice-utility list, so its own section nav gets its own,
          quieter language: a sliding underline rather than a colored fill. */}
      <div
        role="tablist"
        aria-label={t.library.levelTabsAriaLabel}
        className="border-border flex items-center gap-1 border-b"
      >
        {visibleTiers.map((tier) => {
          const label = locale ? tierSupportLabel(tier, locale) : tier;
          const isActive = tier === activeTier;
          return (
            <button
              key={tier}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => selectTier(tier)}
              className={cn(
                "focus-visible:ring-ring focus-visible:ring-offset-background relative flex min-w-0 flex-1 flex-col items-center gap-0.5 px-2 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:flex-none sm:flex-row sm:gap-1.5 sm:px-4 sm:py-3",
                phoneUx &&
                  "max-md:h-11 max-md:flex-row max-md:justify-center max-md:gap-1 max-md:px-1 max-md:py-0 max-md:whitespace-nowrap",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span dir={dir} className="font-semibold">
                {label}
              </span>
              <span
                dir="ltr"
                className={cn(
                  "text-xs",
                  phoneUx && "max-md:text-[11px]",
                  TIER_TEXT_CLASS[tier],
                  isActive ? "font-semibold" : "opacity-80",
                )}
              >
                {rollouts.cefrLevels ? cefrTierCode(tier) : CEFR_BY_TIER[tier]}
              </span>
              {isActive && (
                <motion.span
                  layoutId="stories-tier-underline"
                  className={cn(
                    "absolute inset-x-3 -bottom-px h-0.5 rounded-full",
                    TIER_DOT_CLASS[tier],
                  )}
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 &&
        (isLoaded ? (
          <div className={cn("mt-6 mb-2 flex flex-col gap-2", phoneUx && "max-md:mt-3")}>
            <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm font-medium">
              <span>
                {tierCompletedCount > 0
                  ? t.lesson.youAreOn.replace(
                      "{unit}",
                      locale ? tierSupportLabel(activeTier, locale) : activeTier,
                    )
                  : t.lesson.readyToStart}
              </span>
              <span>
                {t.lesson.completeCount
                  .replace("{completed}", String(tierCompletedCount))
                  .replace("{total}", String(filtered.length))}
              </span>
            </div>
            <Progress value={tierPercent} className={cn(phoneUx && "max-md:h-1")} />
          </div>
        ) : (
          // Progress hasn't loaded yet — same neutral pulse as LessonListView's
          // own skeleton, for the same reason: avoids a flash of "Ready to
          // start" / 0% before a returning learner's real tier progress loads.
          <div
            className={cn("mt-6 mb-2 flex flex-col gap-2", phoneUx && "max-md:mt-3")}
            aria-hidden="true"
          >
            <div className="bg-muted h-5 w-40 animate-pulse rounded" />
            <div className="bg-muted h-2 w-full animate-pulse rounded-full" />
          </div>
        ))}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <div className="bg-brand-muted text-primary flex size-14 items-center justify-center rounded-full">
            <BookOpen className="size-7" aria-hidden="true" />
          </div>
          <div>
            <p className="font-medium">{t.library.storiesEmptyHeading}</p>
            <p className="text-muted-foreground mt-1 text-sm">{t.library.checkBackSoon}</p>
          </div>
        </div>
      ) : (
        <>
          <motion.div
            key={activeTier + page}
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
            className={cn(
              "mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4",
              phoneUx && "max-md:mt-4",
            )}
          >
            {pageItems.map((lesson) => (
              <StoryCard
                key={lesson.id}
                lesson={lesson}
                completed={isLoaded && isCompleted("stories", lesson.id)}
                isPremiumUser={isPremiumUser}
                openToday={lesson.id === openTodayId}
                readiness={readiness[lesson.id]}
              />
            ))}
          </motion.div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="icon"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label={t.library.previousPage}
              >
                <ChevronLeft aria-hidden="true" className={cn(dir === "rtl" && "rotate-180")} />
              </Button>
              <span className="text-muted-foreground text-sm font-medium tabular-nums" dir="ltr">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label={t.library.nextPage}
              >
                <ChevronRight aria-hidden="true" className={cn(dir === "rtl" && "rotate-180")} />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
