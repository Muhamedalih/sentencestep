"use client";

import type { ReactNode } from "react";
import { AlignLeft, BookOpen, SquarePlay } from "lucide-react";

import { useHeaderTotals } from "@/components/app/home-header-bar";
import type { LessonStatsMap } from "@/components/app/home-hero";
import { useLocale } from "@/components/providers/locale-provider";
import { useSharedProgress } from "@/components/providers/progress-provider";
import { learnerLevelSupportLabel } from "@/lib/progress/learner-level";

import { PROGRESS_ROW } from "./palette";
import { countFinishedStories, levelPercent } from "./stats";
import { fillText, homeCardsStrings } from "./strings";
import { useCountUp } from "./use-count-up";

interface Count {
  key: string;
  icon: ReactNode;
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
   * The achievements card beside the Words banner (permission seriesTopStrip), as in the approved
   * mock-up (reports/series-top-strip-mockup-2026-11-30.html): on a laptop the greeting with the level
   * chip over the counts as a 2×2 grid of tiles, as tall as the banner. The phone keeps the small card.
   */
  card?: boolean;
  className?: string;
}) {
  const { t, locale } = useLocale();
  const s = homeCardsStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const { isLoaded, completions, learnerLevel } = useSharedProgress();
  const totals = useHeaderTotals(lessonStats, sessionCount);
  const stories = countFinishedStories(completions, lessonStats);
  const percent = levelPercent(learnerLevel.progress, learnerLevel.next !== null);
  const levelName = learnerLevelSupportLabel(learnerLevel.level.name, t);
  const nextName = learnerLevel.next ? learnerLevelSupportLabel(learnerLevel.next.name, t) : null;
  const levelNote = nextName
    ? fillText(s.levelToNext, { n: percent, level: nextName })
    : s.levelTop;
  const first = learnerName?.trim().split(/\s+/)[0] ?? "";
  const hello = first ? fillText(s.hello, { name: first }) : s.helloPlain;

  const icon = (node: ReactNode, video = false) => (
    <span style={{ color: video ? PROGRESS_ROW.videoIcon : PROGRESS_ROW.icon }}>{node}</span>
  );
  const counts: Count[] = [
    {
      key: "stories",
      icon: icon(<BookOpen className="size-[17px]" strokeWidth={1.8} />),
      value: stories,
      label: s.storiesFinished,
    },
    ...(videosFinished !== null
      ? [
          {
            key: "videos",
            icon: icon(<SquarePlay className="size-[17px]" strokeWidth={1.8} />, true),
            value: videosFinished,
            label: s.videosFinished,
          },
        ]
      : []),
    {
      key: "lines",
      icon: icon(<AlignLeft className="size-[17px]" strokeWidth={1.8} />),
      value: totals.sentences,
      label: s.linesTyped,
    },
    {
      key: "words",
      icon: (
        <span className="text-[14px] font-semibold" style={{ color: PROGRESS_ROW.icon }}>
          Aa
        </span>
      ),
      value: totals.words,
      label: s.wordsTyped,
    },
  ];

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
      <small className="text-[12px] font-medium" style={{ color: PROGRESS_ROW.chipSoft }}>
        · {levelNote}
      </small>
    </span>
  );

  return (
    <section aria-label={s.statsLabel} className={className}>
      {card ? (
        <div
          dir={dir}
          className="hidden h-full flex-col gap-4 rounded-[18px] border p-6 text-white lg:flex"
          style={{ background: PROGRESS_ROW.cardBackground, borderColor: PROGRESS_ROW.edge }}
        >
          <div className="flex items-start gap-2.5">
            <span className="min-w-0">
              <b className="block text-[20px] font-bold">{hello}</b>
              <small className="text-[13px]" style={{ color: PROGRESS_ROW.mute }}>
                {s.helloSub}
              </small>
            </span>
            <span className="ms-auto">{chip}</span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            {counts.map((count) => (
              <div
                key={count.key}
                className="flex flex-col justify-between rounded-[14px] border px-4 py-3.5"
                style={{ borderColor: PROGRESS_ROW.tileEdge, background: PROGRESS_ROW.tileFill }}
              >
                <Tile size={34}>{count.icon}</Tile>
                <div>
                  <b
                    dir="ltr"
                    className="mt-2.5 block text-[30px] leading-none font-bold tabular-nums"
                    style={{ textAlign: dir === "rtl" ? "right" : "left" }}
                  >
                    <CountNumber value={count.value} ready={isLoaded} />
                  </b>
                  <span className="text-[12.5px]" style={{ color: PROGRESS_ROW.mute }}>
                    {count.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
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
                <Tile size={34}>{count.icon}</Tile>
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
              <Tile size={28}>{count.icon}</Tile>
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
