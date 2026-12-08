"use client";

import type { ReactNode } from "react";
import { AlignLeft, BookOpen, SquarePlay } from "lucide-react";

import { useHeaderTotals } from "@/components/app/home-header-bar";
import type { LessonStatsMap } from "@/components/app/home-hero";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useSharedProgress } from "@/components/providers/progress-provider";
import { learnerLevelSupportLabel } from "@/lib/progress/learner-level";
import { cn } from "@/lib/utils";

import { ACHIEVEMENTS_CARD, PROGRESS_ROW } from "./palette";
import { countFinishedStories } from "./stats";
import { fillText, homeCardsStrings } from "./strings";
import { useCountUp } from "./use-count-up";

interface Count {
  key: keyof typeof ACHIEVEMENTS_CARD.tiles;
  glyph: ReactNode;
  value: number;
  label: string;
}

function CountNumber({ value, ready }: { value: number; ready: boolean }) {
  return <>{useCountUp(value, ready)}</>;
}

function Tile({ children, size }: { children: ReactNode; size: number }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center border"
      style={{
        width: size,
        height: size,
        borderRadius: size > 30 ? 10 : 8,
        borderColor: PROGRESS_ROW.tileEdge,
      }}
    >
      {children}
    </span>
  );
}

/**
 * The progress row at the top of the episode-corner Home (permission episodeCorner), in place of the
 * tall «مستواك» panel: the same level and the same four counts, as one slim row across the page. On a
 * laptop it is one line (a greeting, the level as a small chip, then the counts with hairlines between
 * them); on a phone a small card (the level chip over the four counts in four equal columns). Every
 * number is one the page already holds, as in StatsPanel; the video count is left out when unknown.
 */
export function ProgressRow({
  lessonStats,
  sessionCount,
  videosFinished,
  learnerName,
  card = false,
  className,
}: {
  lessonStats: LessonStatsMap;
  sessionCount: number | null;
  videosFinished: number | null;
  /** The learner's display name; the greeting uses its first word. */
  learnerName: string | null;
  /**
   * The achievements card beside the Words banner (permission seriesTopStrip), as the reference the
   * owner chose on 2026-11-30: on a laptop the level as a small tag over one row per count, each with
   * a flat tile in its own hue, as tall as the banner (ACHIEVEMENTS_CARD). The phone keeps the small card.
   */
  card?: boolean;
  className?: string;
}) {
  const { t, locale } = useLocale();
  const s = homeCardsStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const { isLoaded, completions, learnerLevel } = useSharedProgress();
  // The phone bar (permission phoneProfileBar): the streak flame sits in the top bar, so the box leaves phones (below md).
  const phoneBar = useFeatures().rollouts.phoneProfileBar;
  const totals = useHeaderTotals(lessonStats, sessionCount);
  const stories = countFinishedStories(completions, lessonStats);
  // The level alone («متقدم»), with no «· أعلى مستوى» or «to the next level» note after it (owner, 2026-11-30).
  const levelName = learnerLevelSupportLabel(learnerLevel.level.name, t);
  const first = learnerName?.trim().split(/\s+/)[0] ?? "";
  const hello = first ? fillText(s.hello, { name: first }) : s.helloPlain;

  // The glyphs take the colour of where they are drawn (currentColor): the row's own icon colours
  // through `icon`, the achievements card's tile inks through its tile.
  const counts: Count[] = [
    {
      key: "stories",
      glyph: <BookOpen className="size-[17px]" strokeWidth={1.8} />,
      value: stories,
      label: s.storiesFinished,
    },
    ...(videosFinished !== null
      ? [
          {
            key: "videos" as const,
            glyph: <SquarePlay className="size-[17px]" strokeWidth={1.8} />,
            value: videosFinished,
            label: s.videosFinished,
          },
        ]
      : []),
    {
      key: "lines",
      glyph: <AlignLeft className="size-[17px]" strokeWidth={1.8} />,
      value: totals.sentences,
      label: s.linesTyped,
    },
    {
      key: "words",
      glyph: <span className="text-[14px] font-semibold">Aa</span>,
      value: totals.words,
      label: s.wordsTyped,
    },
  ];
  const icon = (count: Count) => (
    <span style={{ color: count.key === "videos" ? PROGRESS_ROW.videoIcon : PROGRESS_ROW.icon }}>
      {count.glyph}
    </span>
  );

  const chip = (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap"
      style={{
        background: PROGRESS_ROW.chip,
        borderColor: PROGRESS_ROW.chipEdge,
        color: PROGRESS_ROW.chipInk,
      }}
    >
      <i className="size-[7px] rounded-full" style={{ background: PROGRESS_ROW.chipDot }} />
      {levelName}
    </span>
  );

  return (
    <section aria-label={s.statsLabel} className={cn(className, phoneBar && "max-md:hidden")}>
      {card ? (
        // As the reference (2026-11-30): 214px wide, as tall as the banner (340px), 20px / 22px inside,
        // the level tag on top, then one row per count: a 44px flat tile, the number and its label.
        // Left to right in every language, like the rest of the app's chrome; Arabic words read right to left.
        <div
          dir="ltr"
          className="hidden h-full flex-col justify-between rounded-[8px] px-5 py-[22px] text-white lg:flex"
          style={{ background: ACHIEVEMENTS_CARD.background }}
        >
          <span
            dir="auto"
            className="self-start rounded-[4px] px-2 py-[3px] text-[12.5px] leading-[1.1] font-bold"
            style={{ background: ACHIEVEMENTS_CARD.tag, color: ACHIEVEMENTS_CARD.tagInk }}
          >
            {levelName}
          </span>
          {counts.map((count) => {
            const tile = ACHIEVEMENTS_CARD.tiles[count.key];
            return (
              <div key={count.key} className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-[4px]"
                  style={{ background: tile.fill, color: tile.ink }}
                >
                  {count.glyph}
                </span>
                <span className="min-w-0 text-left">
                  <b className="block text-[23px] leading-none font-extrabold tabular-nums">
                    <CountNumber value={count.value} ready={isLoaded} />
                  </b>
                  <span
                    dir="auto"
                    className="mt-1 block truncate text-left text-[12.5px]"
                    style={{ color: ACHIEVEMENTS_CARD.mute }}
                  >
                    {count.label}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div
          dir={dir}
          className="hidden min-h-16 items-center rounded-[14px] border px-[18px] py-3 text-white lg:flex"
          style={{ background: PROGRESS_ROW.background, borderColor: PROGRESS_ROW.edge }}
        >
          <span className="me-[14px] text-[15px] font-bold whitespace-nowrap">
            {hello}
            <small
              className="mt-0.5 block text-[12px] font-medium"
              style={{ color: PROGRESS_ROW.mute }}
            >
              {s.helloSub}
            </small>
          </span>
          {chip}
          {counts.map((count) => (
            <span key={count.key} className="contents">
              <span
                aria-hidden="true"
                className="mx-[18px] h-[30px] w-px shrink-0"
                style={{ background: PROGRESS_ROW.hairline }}
              />
              <span className="flex min-w-0 flex-1 items-center gap-2.5">
                <Tile size={34}>{icon(count)}</Tile>
                <span className="min-w-0">
                  <b
                    dir="ltr"
                    className="block text-[19px] leading-[1.1] font-bold tabular-nums"
                    style={{ textAlign: dir === "rtl" ? "right" : "left" }}
                  >
                    <CountNumber value={count.value} ready={isLoaded} />
                  </b>
                  <span
                    className="block text-[12px] whitespace-nowrap"
                    style={{ color: PROGRESS_ROW.mute }}
                  >
                    {count.label}
                  </span>
                </span>
              </span>
            </span>
          ))}
        </div>
      )}

      {/* Phone and tablet: a small card, the level over the counts in equal columns. */}
      <div
        dir={dir}
        className="rounded-[14px] border px-3 pt-3 pb-3.5 text-white lg:hidden"
        style={{ background: PROGRESS_ROW.phoneBackground, borderColor: PROGRESS_ROW.phoneEdge }}
      >
        <div className="mb-3 flex items-center justify-between">
          {chip}
          <small className="text-[11px]" style={{ color: PROGRESS_ROW.dim }}>
            {s.progressLabel}
          </small>
        </div>
        <div
          className="grid"
          style={{ gridTemplateColumns: `repeat(${counts.length}, minmax(0, 1fr))` }}
        >
          {counts.map((count, index) => (
            <div
              key={count.key}
              className="flex flex-col items-center gap-[5px] px-0.5 text-center"
              style={
                index > 0 ? { borderInlineStart: `1px solid ${PROGRESS_ROW.hairline}` } : undefined
              }
            >
              <Tile size={28}>{icon(count)}</Tile>
              <b className="text-[17px] leading-none font-bold tabular-nums" dir="ltr">
                <CountNumber value={count.value} ready={isLoaded} />
              </b>
              <span className="text-[10.5px] leading-[1.3]" style={{ color: PROGRESS_ROW.mute }}>
                {count.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
