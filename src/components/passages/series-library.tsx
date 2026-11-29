"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { LevelBadge } from "@/components/passages/level-badge";
import { PassageCard } from "@/components/passages/passage-card";
import { PassagesMobileTabs } from "@/components/passages/passages-mobile-tabs";
import { SeriesAdminPreview } from "@/components/passages/series-admin-preview";
import type { SeriesPreview } from "@/components/passages/series-stage-props";
import { useLocale } from "@/components/providers/locale-provider";
import { passageStatus } from "@/lib/passages/progress";
import {
  episodeOf,
  seriesForLearner,
  seriesLabels,
  seriesSectionLabels,
  type SeriesShelfEntry,
} from "@/lib/passages/series";
import type { PassageProgress, PassageSummary } from "@/lib/passages/types";
import { cn } from "@/lib/utils";

/**
 * One series (permission passageSeries): its name, how far the season is, and its written episodes.
 * The first one (the learner's level, or the nearest) is open; the others are one row each that
 * opens on a press.
 */
function SeriesShelf({
  entry,
  collapsible,
  progressById,
  preview,
}: {
  entry: SeriesShelfEntry<PassageSummary>;
  collapsible: boolean;
  progressById: Map<string, PassageProgress>;
  preview: { userId: string; previews: SeriesPreview[] } | null;
}) {
  const { locale } = useLocale();
  const labels = seriesLabels(locale);
  const [open, setOpen] = useState(false);
  const { series, episodes, yours } = entry;
  const done = episodes.filter(
    (passage) => passageStatus(progressById.get(passage.id), passage.sectionCount) === "done",
  ).length;
  const name = (
    <>
      <span className="border-primary/25 bg-primary/10 text-primary rounded-full border px-3 py-0.5 text-xs">
        {labels.series}
      </span>
      <LevelBadge level={series.level} />
      <bdi>{series.title[locale ?? "en"]}</bdi>
      {yours && <span className="text-primary text-[13px] font-semibold">{labels.yours}</span>}
    </>
  );
  // The quick try belongs to this series' own episodes.
  const ids = new Set(series.episodes.map((episode) => episode.passageId));
  const previews = preview?.previews.filter((one) => ids.has(one.ask.guess.after)) ?? [];
  return (
    <section className={collapsible ? "mb-3" : "mb-10"}>
      {collapsible ? (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "border-border bg-card hover:border-primary/50 flex w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border px-4 py-3.5 text-start",
            open && "mb-6",
          )}
        >
          <span className="flex flex-wrap items-center gap-2.5 text-lg font-semibold">{name}</span>
          <span className="text-muted-foreground flex items-center gap-1 text-sm whitespace-nowrap tabular-nums">
            <bdi>{labels.episodes(series.total)}</bdi> · {done} / {series.total}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-4 transition-transform", open && "rotate-180")}
            />
          </span>
        </button>
      ) : (
        <div className="border-border mb-6 flex items-center justify-between gap-4 border-b pb-3">
          <h2 className="flex flex-wrap items-center gap-3 text-lg font-semibold">{name}</h2>
          <span className="text-muted-foreground text-sm whitespace-nowrap tabular-nums">
            {done} / {series.total}
          </span>
        </div>
      )}
      {(!collapsible || open) && (
        <div className={collapsible ? "mb-8" : undefined}>
          {preview && previews.length > 0 && (
            <SeriesAdminPreview userId={preview.userId} previews={previews} />
          )}
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {episodes.map((passage) => {
              const episode = episodeOf(passage.id, locale);
              return (
                <li key={passage.id}>
                  {episode && (
                    <p className="text-primary mb-2 text-sm font-semibold">
                      <bdi>{labels.episode(episode.number, episode.total)}</bdi>
                    </p>
                  )}
                  <PassageCard
                    passage={passage}
                    status={passageStatus(progressById.get(passage.id), passage.sectionCount)}
                    isUpNext={false}
                    locked={false}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

/** The «Series» half of the Passages section: one shelf per series, the learner's level first. */
export function SeriesLibrary({
  series,
  startingLevel,
  seriesPreview,
  progress,
}: {
  /** Series episodes (see series.ts). */
  series: PassageSummary[];
  /** The level the learner chose (1-3), which decides the series shown first. */
  startingLevel: number | null;
  /** An admin's quick try of the series stages; null for everyone else. */
  seriesPreview: { userId: string; previews: SeriesPreview[] } | null;
  progress: PassageProgress[];
}) {
  const { t, locale } = useLocale();
  const labels = seriesSectionLabels(locale);
  const progressById = new Map(progress.map((entry) => [entry.passageId, entry]));

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10">
      <PassagesMobileTabs active="series" />
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{labels.series}</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">{labels.intro}</p>
      </header>
      {series.length === 0 ? (
        <div className="border-border rounded-2xl border border-dashed px-6 py-14 text-center">
          <p className="font-medium">{t.passages.emptyHeading}</p>
        </div>
      ) : (
        seriesForLearner(series, startingLevel).map((entry, index) => (
          <SeriesShelf
            key={entry.series.id}
            entry={entry}
            collapsible={index > 0}
            preview={seriesPreview}
            progressById={progressById}
          />
        ))
      )}
    </div>
  );
}
