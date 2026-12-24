"use client";

import { useState } from "react";

import { SeriesAdminPreview } from "@/components/passages/series-admin-preview";
import { SeriesIntro } from "@/components/passages/series-intro";
import type { SeriesPreview } from "@/components/passages/series-stage-props";
import { useAccountLevel } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { cefrReading } from "@/lib/level-test/reading";
import { cefrTierCode } from "@/lib/levels";
import { passageStatus } from "@/lib/passages/progress";
import { episodeOf, seriesForLearner, type SeriesShelfEntry } from "@/lib/passages/series";
import { PASSAGE_TIERS, tierOfPassageLevel, type PassageTier } from "@/lib/passages/tiers";
import type { PassageProgress, PassageSummary } from "@/lib/passages/types";
import { SCENE_GROUNDS } from "@/lib/phone-visual/scene-grounds";
import { sceneUrl } from "@/lib/phone-visual/scene-url";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import { PvIcon } from "../icons";
import { LevelTiles } from "../levels";
import { Poster } from "../poster";
import { SectionTabs } from "../section-tabs";
import { PvLink } from "../pv-link";
import { Bars, DoneTick, NextHero, pv } from "../ui";
import styles from "./sections.module.css";

type Shelf = SeriesShelfEntry<PassageSummary>;

/** An episode's drawing beside the words, its ground running on under them to the box's edges. */
function Scene({ seriesId, number }: { seriesId: string; number: number }) {
  const [, line, ground] = SCENE_GROUNDS[`${seriesId}-${number}`] ?? [];
  return (
    <span className={styles.scene}>
      {line && ground && (
        <i style={{ height: `${((200 - line) / 200) * 100}%`, background: ground }} />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
      <img src={sceneUrl(seriesId, number)} alt="" />
    </span>
  );
}

/**
 * The series on a phone (permission phoneVisual): the chosen series with its next episode, all its
 * episodes under it, then the level's other series. A tap on another series brings it to the top.
 */
export function PhoneSeries({
  series,
  startingLevel,
  seriesPreview,
  progress,
  intro,
  opensAll,
}: {
  series: PassageSummary[];
  startingLevel: number | null;
  seriesPreview: { userId: string; previews: SeriesPreview[] } | null;
  progress: PassageProgress[];
  intro: boolean;
  opensAll: boolean;
}) {
  const { locale } = useLocale();
  const { rollouts } = useFeatures();
  const { tier: readTier } = useAccountLevel();
  const all = phoneVisualStrings(locale);
  const s = all.series;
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
  const card = (shelf: Shelf, code?: string) => {
    const done = doneOf(shelf);
    const { id, title, total } = shelf.series;
    return (
      <button key={id} type="button" className={pv.card} onClick={() => pick(shelf)}>
        <span className={pv.pic} style={{ aspectRatio: "4/5" }}>
          <Poster seriesId={id} />
          {over(shelf) && <DoneTick label={all.done} />}
        </span>
        <b>{title.en}</b>
        <span className={pv.line}>
          <span dir="auto">{nameOf(shelf)}</span>
          <bdi dir="ltr">{code ?? `${done}/${total}`}</bdi>
        </span>
        <Bars done={done} total={total} now={done > 0} />
      </button>
    );
  };

  const done = chosen ? doneOf(chosen) : 0;
  const finished = chosen ? over(chosen) : false;
  const turn = chosen?.episodes.findIndex((episode) => !isDone(episode)) ?? -1;
  const at = chosen ? (finished || turn < 0 ? 0 : turn) : 0;
  const episode = chosen?.episodes[at];
  const shut = (one: PassageSummary) => !opensAll && !one.isFree && !isDone(one);
  const scene = chosen ? SCENE_GROUNDS[`${chosen.series.id}-${at + 1}`] : undefined;
  // The explanation's button starts the learner's own level, and never a locked episode.
  const own = shelves[0];
  const ownTurn = own?.episodes.find((one) => !isDone(one)) ?? own?.episodes[0];
  const start = ownTurn && !shut(ownTurn) ? ownTurn : own?.episodes[0];
  const ids = new Set(chosen?.series.episodes.map((one) => one.passageId));
  const previews = seriesPreview?.previews.filter((one) => ids.has(one.ask.guess.after)) ?? [];

  return (
    <>
      <SectionTabs active="series" />
      {intro && start && (
        <SeriesIntro
          href={`/learn/passages/${start.id}`}
          episode={episodeOf(start.id, locale)?.number ?? 1}
        />
      )}
      <div className={pv.page}>
        <LevelTiles
          items={PASSAGE_TIERS.flatMap((one) => {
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
          })}
          current={tier}
          label={all.levels.label}
          onPick={(key) => {
            setTier(key as PassageTier);
            setChosenId(null);
          }}
        />
        {chosen && episode && (
          <>
            <NextHero
              key={chosen.series.id}
              label={chosen.series.title.en}
              background={scene?.[0] ?? "#2b2f45"}
              picture={<Scene seriesId={chosen.series.id} number={at + 1} />}
              eye={finished ? s.finished : done > 0 ? s.watching : s.fresh}
              title={chosen.series.title.en}
              sub={nameOf(chosen)}
              bars={<Bars done={done} total={chosen.series.total} now={done > 0 && !finished} />}
              button={
                shut(episode)
                  ? s.premium
                  : finished
                    ? s.again
                    : done > 0
                      ? s.goOn(at + 1)
                      : s.start(at + 1)
              }
              href={`/learn/passages/${episode.id}`}
              upgradeTitle={shut(episode) ? episode.title : undefined}
            />
            {seriesPreview && previews.length > 0 && (
              <div className="mt-3">
                <SeriesAdminPreview userId={seriesPreview.userId} previews={previews} />
              </div>
            )}
            <ol className={styles.episodes} aria-label={s.show}>
              {chosen.episodes.map((one, index) => {
                const state = isDone(one) ? "done" : index === turn ? "now" : "off";
                return (
                  <li key={one.id}>
                    <PvLink href={`/learn/passages/${one.id}`} warm={!shut(one)} data-s={state}>
                      <span>
                        {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
                        <img
                          src={sceneUrl(chosen.series.id, index + 1)}
                          alt=""
                          width={54}
                          height={54}
                          loading="lazy"
                          decoding="async"
                        />
                        {state === "done" ? (
                          <DoneTick label={all.done} />
                        ) : shut(one) ? (
                          <span className={pv.lock} role="img" aria-label={all.locked}>
                            <PvIcon name="lock" size={12} width={2.2} />
                          </span>
                        ) : null}
                      </span>
                      <b dir="ltr">
                        <small>{index + 1}.</small> {one.title}
                      </b>
                    </PvLink>
                  </li>
                );
              })}
            </ol>
          </>
        )}
        <div className={pv.grid}>
          {inTier.filter((shelf) => shelf !== chosen).map((shelf) => card(shelf))}
        </div>
        {elsewhere.length > 0 && (
          <>
            <h2 className={`${styles.more} ${pv.ar}`}>{s.elsewhere}</h2>
            <div className={pv.grid}>
              {elsewhere.map((shelf) => card(shelf, cefrTierCode(tierOf(shelf))))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
