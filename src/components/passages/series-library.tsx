"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { PassagesMobileTabs } from "@/components/passages/passages-mobile-tabs";
import { GrowingEpisode } from "@/components/passages/growing-episode";
import { PhoneLevelBar } from "@/components/passages/phone-level-bar";
import { SeriesAdminPreview } from "@/components/passages/series-admin-preview";
import { SeriesIntro } from "@/components/passages/series-intro";
import type { SeriesPreview } from "@/components/passages/series-stage-props";
import { useAccountLevel } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { lockedPress } from "@/lib/billing/locked-press";
import { cefrReading } from "@/lib/level-test/reading";
import { useLocale } from "@/components/providers/locale-provider";
import { EPISODE_CROPS, SERIES_ART } from "@/lib/passages/series-art";
import { passageStatus } from "@/lib/passages/progress";
import {
  episodeOf,
  seriesForLearner,
  seriesSectionLabels,
  type SeriesShelfEntry,
} from "@/lib/passages/series";
import { tierOfPassageLevel, tiersPresent, type PassageTier } from "@/lib/passages/tiers";
import type { PassageProgress, PassageSummary } from "@/lib/passages/types";
import { cn } from "@/lib/utils";

import styles from "./series-covers.module.css";

/** A series' drawing, or the part of it `box` looks at. */
function Art({ id, box }: { id: string; box: string }) {
  return (
    <svg
      viewBox={box}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: SERIES_ART[id] ?? "" }}
    />
  );
}

type EpisodeState = "done" | "next" | "later";

/** Each written episode with its place: finished, the one whose turn it is, or still ahead. */
function placed(
  entry: SeriesShelfEntry<PassageSummary>,
  progressById: Map<string, PassageProgress>,
) {
  let turnTaken = false;
  return entry.episodes.map((passage) => {
    let state: EpisodeState = "later";
    if (passageStatus(progressById.get(passage.id), passage.sectionCount) === "done")
      state = "done";
    else if (!turnTaken) {
      state = "next";
      turnTaken = true;
    }
    return { passage, state };
  });
}

/**
 * The «Series» half of the Passages section: a drawn cover per series (the learner's level first),
 * and under them the chosen one's episodes, each a window on its cover saying only «Episode N».
 * On a phone a level bar (Beginner A1–A2, Intermediate B1, Advanced B2) shows one level's series at
 * a time, opening on the learner's own (the first shelf's); a laptop keeps them all.
 */
export function SeriesLibrary({
  series,
  startingLevel,
  seriesPreview,
  progress,
  intro,
  opensAll,
}: {
  /** Series episodes (see series.ts). */
  series: PassageSummary[];
  /** The level the learner chose (1-3), which decides the series shown first. */
  startingLevel: number | null;
  /** An admin's quick try of the series stages; null for everyone else. */
  seriesPreview: { userId: string; previews: SeriesPreview[] } | null;
  progress: PassageProgress[];
  /** Whether the first-visit explanation may show (permission seriesIntro). */
  intro: boolean;
  /** Whether Premium episodes open for this viewer; otherwise they carry a lock. */
  opensAll: boolean;
}) {
  const { t, locale } = useLocale();
  const labels = seriesSectionLabels(locale);
  const textDir = locale === "ar" ? "rtl" : "ltr";
  const progressById = new Map(progress.map((entry) => [entry.passageId, entry]));
  const { rollouts } = useFeatures();
  const { tier } = useAccountLevel();
  const shelves = seriesForLearner(series, startingLevel, cefrReading(rollouts, tier));
  const [chosenId, setChosenId] = useState<string | null>(null);
  // Permission microMotion: the episode whose tile has grown to show its title and Start button.
  const [openEpisode, setOpenEpisode] = useState<string | null>(null);
  const tiers = tiersPresent(shelves.map((entry) => entry.series.level));
  const [activeTier, setActiveTier] = useState<PassageTier>(() =>
    shelves[0] ? tierOfPassageLevel(shelves[0].series.level) : "beginner",
  );
  const pickTier = (tier: PassageTier) => {
    setActiveTier(tier);
    // The tab's first series (the nearest to the learner's level) opens with it.
    const first = shelves.find((entry) => tierOfPassageLevel(entry.series.level) === tier);
    if (first) setChosenId(first.series.id);
  };
  const chosen = shelves.find((entry) => entry.series.id === chosenId) ?? shelves[0];
  const episodes = chosen ? placed(chosen, progressById) : [];
  // The explanation's button starts the learner's own level (the first shelf), whatever is chosen.
  const own = shelves[0] ? placed(shelves[0], progressById) : [];
  const turn = own.find((one) => one.state === "next")?.passage ?? own[0]?.passage;
  // Never a locked one: with the free episode finished, the button goes back to it.
  const start = turn && (opensAll || turn.isFree) ? turn : own[0]?.passage;
  // The quick try belongs to the chosen series' own episodes.
  const ids = new Set(chosen?.series.episodes.map((episode) => episode.passageId));
  const previews = seriesPreview?.previews.filter((one) => ids.has(one.ask.guess.after)) ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <PassagesMobileTabs active="series" />
      {intro && start && (
        <SeriesIntro
          href={`/learn/passages/${start.id}`}
          episode={episodeOf(start.id, locale)?.number ?? 1}
        />
      )}
      <header className="mb-6" dir={textDir}>
        <h1 className="mb-1.5 text-[34px] leading-tight font-bold">{labels.series}</h1>
        <p className="text-muted-foreground">{labels.intro}</p>
      </header>
      {!chosen ? (
        <div className="border-border rounded-2xl border border-dashed px-6 py-14 text-center">
          <p className="font-medium">{t.passages.emptyHeading}</p>
        </div>
      ) : (
        <>
          <PhoneLevelBar
            tiers={tiers}
            active={activeTier}
            onSelect={pickTier}
            layoutId="series-level-pill"
            className="mb-5"
          />
          <div className={styles.covers} dir="ltr">
            {shelves.map((entry) => {
              const { id, level, title, total } = entry.series;
              const own = placed(entry, progressById);
              const done = own.filter((one) => one.state === "done").length;
              const translated = title[locale ?? "en"];
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === chosen.series.id}
                  onClick={() => setChosenId(id)}
                  className={cn(
                    styles.cover,
                    id === chosen.series.id && styles.on,
                    // On a phone only the open tab's series show.
                    tiers.length > 1 && tierOfPassageLevel(level) !== activeTier && "max-md:hidden",
                  )}
                >
                  <Art id={id} box="0 0 200 300" />
                  <span className={styles.shade} />
                  <span className={styles.top}>
                    <span className={styles.pill}>{level}</span>
                    <span className={styles.pill}>
                      {done} / {total}
                    </span>
                  </span>
                  <span className={styles.name}>
                    <b>{title.en}</b>
                    {translated !== title.en && (
                      <i>
                        <bdi>{translated}</bdi>
                      </i>
                    )}
                    <span className={styles.seg} aria-hidden="true">
                      {Array.from({ length: total }, (_unused, index) => (
                        <u
                          key={index}
                          className={cn(
                            own[index]?.state === "done" && styles.segDone,
                            own[index]?.state === "next" && styles.segNext,
                          )}
                        />
                      ))}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="border-border mt-[38px] mb-5 flex items-baseline justify-between gap-2.5 border-b pb-3 dark:border-[#1c1f26]"
            dir="ltr"
          >
            <h2 className="text-xl font-bold">{chosen.series.title.en}</h2>
            <span className="text-muted-foreground text-sm" dir={textDir}>
              <bdi>
                {labels.progress(
                  episodes.filter((one) => one.state === "done").length,
                  chosen.series.total,
                )}
              </bdi>
            </span>
          </div>

          {seriesPreview && previews.length > 0 && (
            <SeriesAdminPreview userId={seriesPreview.userId} previews={previews} />
          )}

          <ul className={styles.eps} dir="ltr">
            {episodes.map(({ passage, state }) => {
              const number = episodeOf(passage.id, locale)?.number ?? passage.order;
              const tile = (
                <>
                  <Art
                    id={chosen.series.id}
                    box={EPISODE_CROPS[(number - 1) % EPISODE_CROPS.length]!}
                  />
                  <span className={styles.veil} />
                  <span className={styles.label}>
                    <small>Episode</small>
                    <strong>{number}</strong>
                  </span>
                  {!opensAll && !passage.isFree ? (
                    <span
                      className={cn(styles.mark, styles.locked)}
                      role="img"
                      aria-label="Premium"
                    >
                      <Lock className="size-3.5" aria-hidden="true" />
                    </span>
                  ) : (
                    state !== "later" && (
                      <span className={styles.mark} aria-hidden="true">
                        {state === "done" ? "✓" : "▶"}
                      </span>
                    )
                  )}
                </>
              );
              if (rollouts.microMotion)
                return (
                  <GrowingEpisode
                    key={passage.id}
                    passage={passage}
                    number={number}
                    stateClass={styles[state]!}
                    locked={!opensAll && !passage.isFree}
                    open={openEpisode === passage.id}
                    onToggle={() =>
                      setOpenEpisode((current) => (current === passage.id ? null : passage.id))
                    }
                  >
                    {tile}
                  </GrowingEpisode>
                );
              return (
                <li key={passage.id}>
                  <Link
                    href={`/learn/passages/${passage.id}`}
                    {...lockedPress(
                      !opensAll && !passage.isFree,
                      `/learn/passages/${passage.id}`,
                      passage.title,
                    )}
                    aria-label={`Episode ${number}: ${passage.title}`}
                    className={cn(styles.ep, styles[state])}
                  >
                    {tile}
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
