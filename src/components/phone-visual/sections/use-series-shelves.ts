"use client";

import { useState } from "react";

import type { SeriesPreview } from "@/components/passages/series-stage-props";
import { useAccountLevel } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { cefrReading } from "@/lib/level-test/reading";
import { cefrTierCode } from "@/lib/levels";
import { passageStatus } from "@/lib/passages/progress";
import { seriesForLearner, type SeriesShelfEntry } from "@/lib/passages/series";
import { PASSAGE_TIERS, tierOfPassageLevel, type PassageTier } from "@/lib/passages/tiers";
import type { PassageProgress, PassageSummary } from "@/lib/passages/types";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

export type Shelf = SeriesShelfEntry<PassageSummary>;

export interface SeriesPageProps {
  series: PassageSummary[];
  startingLevel: number | null;
  seriesPreview: { userId: string; previews: SeriesPreview[] } | null;
  progress: PassageProgress[];
  intro: boolean;
  opensAll: boolean;
}

/**
 * What the series page shows, for both of its looks (PhoneSeries and SeriesLook): the level's series in
 * their order, the chosen one with its next episode, and the ones started at other levels.
 */
export function useSeriesShelves({
  series,
  startingLevel,
  seriesPreview,
  progress,
  opensAll,
}: SeriesPageProps) {
  const { locale } = useLocale();
  const { rollouts } = useFeatures();
  const { tier: readTier } = useAccountLevel();
  const all = phoneVisualStrings(locale);
  const shelves = seriesForLearner(series, startingLevel, cefrReading(rollouts, readTier));
  const [tier, setTier] = useState<PassageTier>(() =>
    shelves[0] ? tierOfPassageLevel(shelves[0].series.level) : "beginner",
  );
  const [chosenId, setChosenId] = useState<string | null>(null);

  const byId = new Map(progress.map((entry) => [entry.passageId, entry]));
  const isDone = (episode: PassageSummary) =>
    passageStatus(byId.get(episode.id), episode.sectionCount) === "done";
  const doneOf = (shelf: Shelf) => shelf.episodes.filter(isDone).length;
  const over = (shelf: Shelf) => doneOf(shelf) >= shelf.series.total;
  /** Started first, then the new ones, the finished ones last. */
  const rank = (shelf: Shelf) => (over(shelf) ? 2 : doneOf(shelf) > 0 ? 0 : 1);
  const tierOf = (shelf: Shelf) => tierOfPassageLevel(shelf.series.level);
  const nameOf = (shelf: Shelf) => {
    const { title } = shelf.series;
    const own = title[locale ?? "en"];
    return own === title.en ? undefined : own;
  };

  const inTier = shelves
    .filter((shelf) => tierOf(shelf) === tier)
    .sort((a, b) => rank(a) - rank(b));
  const chosen = inTier.find((shelf) => shelf.series.id === chosenId) ?? inTier[0];
  const elsewhere = shelves.filter((shelf) => tierOf(shelf) !== tier && rank(shelf) === 0);

  const pick = (shelf: Shelf) => {
    setTier(tierOf(shelf));
    setChosenId(shelf.series.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const pickTier = (key: PassageTier) => {
    setTier(key);
    setChosenId(null);
  };

  const done = chosen ? doneOf(chosen) : 0;
  const finished = chosen ? over(chosen) : false;
  const turn = chosen?.episodes.findIndex((episode) => !isDone(episode)) ?? -1;
  const at = chosen ? (finished || turn < 0 ? 0 : turn) : 0;
  const episode = chosen?.episodes[at];
  const shut = (one: PassageSummary) => !opensAll && !one.isFree && !isDone(one);
  // The explanation's button starts the learner's own level, and never a locked episode.
  const own = shelves[0];
  const ownTurn = own?.episodes.find((one) => !isDone(one)) ?? own?.episodes[0];
  const start = ownTurn && !shut(ownTurn) ? ownTurn : own?.episodes[0];
  const ids = new Set(chosen?.series.episodes.map((one) => one.passageId));
  const previews = seriesPreview?.previews.filter((one) => ids.has(one.ask.guess.after)) ?? [];
  const tiers = PASSAGE_TIERS.flatMap((one) => {
    const list = shelves.filter((shelf) => tierOf(shelf) === one);
    return list.length === 0
      ? []
      : [
          {
            key: one,
            name: all.levels[(PASSAGE_TIERS.indexOf(one) + 1) as 1 | 2 | 3],
            code: cefrTierCode(one),
            done: list.reduce((sum, shelf) => sum + doneOf(shelf), 0),
            total: list.reduce((sum, shelf) => sum + shelf.series.total, 0),
          },
        ];
  });

  const s = all.series;
  /** The words on the chosen series' main button. */
  const button = !episode
    ? ""
    : shut(episode)
      ? s.premium
      : finished
        ? s.again
        : done > 0
          ? s.goOn(at + 1)
          : s.start(at + 1);

  return {
    all,
    tier,
    tiers,
    inTier,
    elsewhere,
    chosen,
    episode,
    /** The chosen series: how many of its episodes are done, whether all are, whose turn it is. */
    done,
    finished,
    turn,
    at,
    button,
    start,
    previews,
    isDone,
    doneOf,
    over,
    shut,
    tierOf,
    nameOf,
    pick,
    pickTier,
  };
}
