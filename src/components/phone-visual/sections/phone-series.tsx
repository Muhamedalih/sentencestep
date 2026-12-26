"use client";

import { SeriesAdminPreview } from "@/components/passages/series-admin-preview";
import { SeriesIntro } from "@/components/passages/series-intro";
import { useLocale } from "@/components/providers/locale-provider";
import { cefrTierCode } from "@/lib/levels";
import { episodeOf } from "@/lib/passages/series";
import type { PassageTier } from "@/lib/passages/tiers";
import { SCENE_GROUNDS } from "@/lib/phone-visual/scene-grounds";
import { sceneUrl } from "@/lib/phone-visual/scene-url";

import { PvIcon } from "../icons";
import { LevelTiles } from "../levels";
import { Poster } from "../poster";
import { SectionTabs } from "../section-tabs";
import { PvLink } from "../pv-link";
import { Bars, DoneTick, NextHero, pv } from "../ui";
import styles from "./sections.module.css";
import { useSeriesShelves, type SeriesPageProps, type Shelf } from "./use-series-shelves";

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
export function PhoneSeries(props: SeriesPageProps) {
  const { seriesPreview, intro } = props;
  const { locale } = useLocale();
  const {
    all,
    tier,
    tiers,
    inTier,
    elsewhere,
    chosen,
    episode,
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
  } = useSeriesShelves(props);
  const s = all.series;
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

  const scene = chosen ? SCENE_GROUNDS[`${chosen.series.id}-${at + 1}`] : undefined;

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
          items={tiers}
          current={tier}
          label={all.levels.label}
          onPick={(key) => pickTier(key as PassageTier)}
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
              button={button}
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
