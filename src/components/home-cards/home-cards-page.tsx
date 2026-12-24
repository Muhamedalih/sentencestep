import { Suspense } from "react";
import type { ReactNode } from "react";

import { CardSkeleton } from "@/components/app/home-engagement";
import {
  EpisodeCornerSlot,
  EpisodeTopStripSlot,
  HomeEngagementSection,
} from "@/components/app/home-engagement-section";
import type { LessonStatsMap } from "@/components/app/home-hero";
import { StarterPathProgress } from "@/components/app/starter-path-progress";
import { PremiumStrip } from "@/components/home-today/premium-strip";
import type { HomeEngagementStream } from "@/lib/features/home-engagement";
import type { PassagesHomeData } from "@/lib/passages/home-card";
import type { VideoCardData } from "@/lib/video-dictation/content";
import type { WeakWordItem } from "@/lib/weak-words/types";
import type { LessonUnit } from "@/types/content";
import { cn } from "@/lib/utils";

import lap from "@/components/laptop-visual/lap.module.css";

import { ContinueCard } from "./continue-card";
import { PassagesSectionCard, VideoSectionCard } from "./section-cards";
import { ProgressRow } from "./progress-row";
import { StatsPanel } from "./stats-panel";
import type { BankCardData } from "@/lib/word-bank/shelves";

import { HomeWordsSlot } from "@/components/core-1000/desk/home-words-slot";

import { HomeWordsBanner } from "./home-words-banner";
import type { WordGroupSummary } from "@/types/word-lists";

import { WordsSection } from "./words-section";

async function PassagesSlot({
  data,
  className,
}: {
  data: Promise<PassagesHomeData | null>;
  className?: string;
}) {
  const resolved = await data;
  return resolved ? <PassagesSectionCard data={resolved} index={3} className={className} /> : null;
}

/**
 * The classic Home page in its new look (permission "homeCards"; see the card files beside this one):
 * the daily-tasks strip, then «up next» as one «keep learning» card (the story or the daily lesson)
 * beside the achievements panel (level and counts), then the Passages and Video cards, then the words
 * section at the foot. Nearly everything on it is data the classic page already loaded; the route adds
 * two small reads for the homeCards visitor only (the videos finished, the meanings on the word
 * cards). The page around it (banners, the admin's switch) is passed in by the route, so it stays the
 * route's.
 */
export function HomeCardsPage({
  engagement,
  heading,
  banners,
  footer,
  premiumStrip = false,
  units,
  storiesUnits,
  isPremiumUser,
  lessonStats,
  sessionCount,
  reviewCount,
  dueWords,
  passages,
  video,
  videosFinished,
  wordHints,
  wordsBank = null,
  calm = false,
  wordsFirst = null,
  episodeCorner = false,
  seriesTopStrip = false,
  learnerName = null,
  wordsDesk = null,
  top = null,
}: {
  engagement: HomeEngagementStream | null;
  /** «Up next». */
  heading: string;
  banners?: ReactNode;
  footer?: ReactNode;
  /** The Premium strip (permission premiumStrip) at the foot of the page, before the admin switch. */
  premiumStrip?: boolean;
  units: LessonUnit[];
  storiesUnits: LessonUnit[];
  isPremiumUser: boolean;
  lessonStats: LessonStatsMap;
  sessionCount: number | null;
  reviewCount: number;
  dueWords: WeakWordItem[];
  passages: Promise<PassagesHomeData | null>;
  video?: { card: VideoCardData; heading: string; cta: string };
  /** Videos the learner has finished, or null when it cannot be read (the tile is then left out). */
  videosFinished: number | null;
  /** The Arabic meaning of the due words' cards, by word id. */
  wordHints: Record<string, string>;
  /** Today's words of the learner's words bank («كلماتي»), or null: the words card then shows the review queue. */
  wordsBank?: BankCardData | null;
  /** The calm look (permission "homeCalm"): tabs above the story card instead of a heading, a narrower centred page, no lift under the pointer. */
  calm?: boolean;
  /**
   * The words-first order (permission "homeWordsFirst"): the word-list titles for the Words banner. Row 1 is
   * the banner beside a level panel 35% narrower (20.75rem to 13.5rem); row 2 is Passages beside the keep-learning
   * card, both 25% taller than that card was (19.75rem to 24.7rem); row 3 is the Video card across the page with
   * a large player. The Words section at the foot gives way to the banner.
   */
  wordsFirst?: WordGroupSummary[] | null;
  /**
   * The episode corner (permission episodeCorner), on the words-first page only: the daily-tasks strip
   * leaves the top, the Words banner is 20% narrower, and the freed width goes to the column beside it,
   * where the «مهام اليوم» corner sits, as tall as the banner. The «مستواك» panel gives way to the
   * progress row across the top of the page (ProgressRow). On a phone the order is the progress row,
   * the corner, then the banner. Needs the stream (a first visit without the time-zone cookie keeps
   * the strip and the panel).
   */
  episodeCorner?: boolean;
  /**
   * The series strip at the very top (permission seriesTopStrip, with the episode corner): the day's
   * tasks leave the corner and sit first on the page as one wide folded strip that opens in place;
   * under it the Words banner and the achievements card beside it (ProgressRow card).
   */
  seriesTopStrip?: boolean;
  /** The learner's display name, for the progress row's greeting (episode corner only). */
  learnerName?: string | null;
  /**
   * The words box of the laptop's Home (permission wordsDesk), in the banner's place from 768px up: the
   * day's review answered in the box, then the next words of the road. Null: the banner stays.
   */
  wordsDesk?: { isPremiumUser: boolean } | null;
  /**
   * Permission laptopVisual: today's series and the words, each across the page. They take the place of
   * the tasks, the banner and the learner's numbers (now on the profile); the three boxes under them stay.
   */
  top?: ReactNode;
}) {
  if (wordsFirst) {
    const corner = episodeCorner && engagement !== null;
    const topStrip = corner && seriesTopStrip;
    return (
      <div
        className={
          top
            ? lap.wrap
            : cn(
                "mx-auto max-w-5xl px-6 pt-4 pb-12 sm:pt-6 sm:pb-16 xl:max-w-7xl",
                calm && "max-w-7xl pt-3 sm:pt-3",
              )
        }
        data-calm-home={calm ? "" : undefined}
      >
        {banners}
        {top ?? (
          <>
            <HomeEngagementSection
              stream={engagement}
              quiet
              cards
              calm={calm}
              corner={corner}
              className="hc-rise"
            />
            {!calm && (
              <div className="mt-4 mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h2 className="text-lg font-semibold tracking-tight">{heading}</h2>
                {!isPremiumUser && <StarterPathProgress units={units} />}
              </div>
            )}
            {topStrip && (
              // On a phone the achievements card comes first, then the series strip, then the Words banner
              // (owner, 2026-11-30); on a laptop it stays beside the banner (the card in the grid below).
              <ProgressRow
                lessonStats={lessonStats}
                sessionCount={sessionCount}
                videosFinished={videosFinished}
                learnerName={learnerName}
                className={cn("hc-rise lg:hidden", calm && "mt-5")}
              />
            )}
            {topStrip && engagement && (
              <div className={cn("hc-rise", calm && "mt-5 max-lg:mt-4")}>
                <EpisodeTopStripSlot stream={engagement} />
              </div>
            )}
            {corner && !topStrip && (
              <ProgressRow
                lessonStats={lessonStats}
                sessionCount={sessionCount}
                videosFinished={videosFinished}
                learnerName={learnerName}
                className={cn("hc-rise", calm && "mt-5")}
              />
            )}
            <div
              className={cn(
                "grid gap-4",
                topStrip
                  ? // As the reference the owner chose (2026-11-30): the achievements card 214px wide, the
                    // banner the rest of the row, both 340px tall.
                    "mt-4 lg:grid-cols-[minmax(0,1fr)_13.375rem] lg:items-stretch"
                  : corner
                    ? // The banner keeps 80% of the width it had beside the 13.5rem panel (100% - 13.5rem - the 1rem gap);
                      // the corner beside it sets the row's height and the banner stretches to it.
                      "mt-4 lg:grid-cols-[calc((100%-14.5rem)*0.8)_minmax(0,1fr)] lg:items-stretch"
                    : "lg:grid-cols-[minmax(0,1fr)_13.5rem]",
                calm && !corner && "mt-5",
              )}
            >
              {wordsDesk && (
                <div className="hc-rise hidden min-w-0 md:block xl:h-[21.25rem]">
                  <HomeWordsSlot groups={wordsFirst} isPremiumUser={wordsDesk.isPremiumUser} />
                </div>
              )}
              <HomeWordsBanner
                groups={wordsFirst}
                isPremiumUser={isPremiumUser}
                reviewHref="/learn/word-lists/review"
                className={cn(
                  "min-w-0 xl:min-h-0",
                  wordsDesk && "md:hidden",
                  topStrip
                    ? // 340px from xl up; below xl the banner stacks (it needs about 380px) and sets the row's height.
                      "xl:h-[21.25rem]"
                    : corner
                      ? "lg:h-full"
                      : calm
                        ? "xl:h-[17.78rem]"
                        : "xl:h-[19.75rem]",
                )}
                lively
              />
              {topStrip ? (
                <ProgressRow
                  lessonStats={lessonStats}
                  sessionCount={sessionCount}
                  videosFinished={videosFinished}
                  learnerName={learnerName}
                  card
                  className="hc-rise min-w-0 max-lg:hidden"
                />
              ) : corner && engagement ? (
                <div className="flex min-w-0 flex-col gap-3 max-lg:order-first">
                  <EpisodeCornerSlot stream={engagement} />
                </div>
              ) : (
                <StatsPanel
                  lessonStats={lessonStats}
                  sessionCount={sessionCount}
                  videosFinished={videosFinished}
                  narrow
                  short={calm}
                />
              )}
            </div>
          </>
        )}
        <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:items-end">
          <Suspense
            fallback={
              <CardSkeleton
                feature="passages"
                className={cn(
                  "min-h-[13.75rem]",
                  calm ? "lg:min-h-[17.78rem] xl:h-[19.73rem]" : "lg:min-h-[22rem] xl:h-[24.7rem]",
                )}
              />
            }
          >
            <PassagesSlot
              data={passages}
              className={
                calm ? "lg:min-h-[17.78rem] xl:h-[19.73rem]" : "lg:min-h-[22rem] xl:h-[24.7rem]"
              }
            />
          </Suspense>
          <div className="flex min-w-0 flex-col gap-3">
            <ContinueCard
              units={units}
              storiesUnits={storiesUnits}
              isPremiumUser={isPremiumUser}
              hasWeakWords={reviewCount > 0}
              extra={calm && !isPremiumUser ? <StarterPathProgress units={units} /> : null}
              tall
            />
          </div>
        </div>
        {video && (
          <div className="mt-4 flex">
            <VideoSectionCard
              card={video.card}
              heading={video.heading}
              cta={video.cta}
              index={4}
              wide
            />
          </div>
        )}
        {premiumStrip && <PremiumStrip className="mt-4" />}
        {footer}
      </div>
    );
  }
  return (
    <div
      className={cn(
        "mx-auto max-w-5xl px-6 pt-4 pb-12 sm:pt-6 sm:pb-16 xl:max-w-7xl",
        calm && "max-w-7xl pt-3 sm:pt-3",
      )}
      data-calm-home={calm ? "" : undefined}
    >
      {banners}
      <HomeEngagementSection stream={engagement} quiet cards calm={calm} className="hc-rise" />
      {!calm && (
        <div className="mt-4 mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <h2 className="text-lg font-semibold tracking-tight">{heading}</h2>
          {!isPremiumUser && <StarterPathProgress units={units} />}
        </div>
      )}
      <div
        className={cn("grid gap-4 lg:grid-cols-[minmax(0,1fr)_20.75rem]", calm && "mt-5 gap-y-4")}
      >
        <ContinueCard
          units={units}
          storiesUnits={storiesUnits}
          isPremiumUser={isPremiumUser}
          hasWeakWords={reviewCount > 0}
          extra={calm && !isPremiumUser ? <StarterPathProgress units={units} /> : null}
        />
        <StatsPanel
          lessonStats={lessonStats}
          sessionCount={sessionCount}
          videosFinished={videosFinished}
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-4 empty:hidden">
        <Suspense
          fallback={
            <CardSkeleton feature="passages" className="min-h-[13.75rem] flex-1 basis-[20rem]" />
          }
        >
          <PassagesSlot data={passages} />
        </Suspense>
        {video && (
          <VideoSectionCard card={video.card} heading={video.heading} cta={video.cta} index={4} />
        )}
      </div>
      <WordsSection reviewCount={reviewCount} words={dueWords} hints={wordHints} bank={wordsBank} />
      {premiumStrip && <PremiumStrip className="mt-4" />}
      {footer}
    </div>
  );
}
