"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { PlayIcon } from "@/components/core-1000/desk/icons";
import { SeriesAdminPreview } from "@/components/passages/series-admin-preview";
import { SeriesIntro } from "@/components/passages/series-intro";
import { useLocale } from "@/components/providers/locale-provider";
import { cefrTierCode } from "@/lib/levels";
import { episodeOf } from "@/lib/passages/series";
import { sceneUrl } from "@/lib/phone-visual/scene-url";
import { sceneVars } from "@/lib/phone-visual/scene-vars";

import { PvIcon } from "../icons";
import { SectionTabs } from "../section-tabs";
import { PvLink } from "../pv-link";
import { Bars, DoneTick, pv } from "../ui";
import styles from "./series-look.module.css";
import { useSeriesShelves, type SeriesPageProps, type Shelf } from "./use-series-shelves";

/** An episode's drawing, its background and its ground run on to the box's edges. */
function Scene({ seriesId, number }: { seriesId: string; number: number }) {
  return (
    <span className={styles.scene} aria-hidden="true">
      <i />
      {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
      <img src={sceneUrl(seriesId, number)} alt="" />
    </span>
  );
}

/**
 * The series page (permission seriesLook, reports/series-look-2026-12-26.html): the chosen series' next
 * episode and the list of its episodes in one panel (on a phone the episodes are a sliding row of drawings
 * under it), then «All series» with the levels beside the heading. A tap on a series brings it to the top.
 */
export function SeriesLook(props: SeriesPageProps) {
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
    shut,
    tierOf,
    nameOf,
    pick,
    pickTier,
  } = useSeriesShelves(props);
  const s = all.series;
  const chosenId = chosen?.series.id;

  // The sliding row starts with the episode whose turn it is in its middle.
  const rowRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const row = rowRef.current;
    const now = row?.querySelector<HTMLElement>('[data-s="now"]');
    if (!row) return;
    row.scrollLeft = now ? now.offsetLeft - (row.clientWidth - now.offsetWidth) / 2 : 0;
  }, [chosenId]);

  const card = (shelf: Shelf, code?: string) => {
    const count = doneOf(shelf);
    const { id, title, total } = shelf.series;
    return (
      <button
        key={id}
        type="button"
        className={styles.card}
        aria-pressed={id === chosenId}
        style={sceneVars(id, 1)}
        onClick={() => pick(shelf)}
      >
        <Scene seriesId={id} number={1} />
        <b dir="ltr">{title.en}</b>
        <small>
          <span dir="auto">{nameOf(shelf)}</span>
          <bdi dir="ltr">{code ?? `${count}/${total}`}</bdi>
        </small>
        <Bars done={count} total={total} now={count > 0} />
      </button>
    );
  };

  return (
    <>
      <SectionTabs active="series" />
      {intro && start && (
        <SeriesIntro
          href={`/learn/passages/${start.id}`}
          episode={episodeOf(start.id, locale)?.number ?? 1}
        />
      )}
      <div className={styles.page}>
        {chosen && episode && (
          <>
            <div className={styles.panel}>
              <section
                className={styles.hero}
                style={sceneVars(chosen.series.id, at + 1)}
                aria-label={chosen.series.title.en}
              >
                <Scene seriesId={chosen.series.id} number={at + 1} />
                <div className={styles.text}>
                  <p className={`${styles.eye} ${pv.ar}`}>
                    {finished
                      ? s.finished
                      : done > 0
                        ? `${s.watching} · ${s.of(at + 1, chosen.series.total)}`
                        : s.fresh}
                  </p>
                  <h2 dir="ltr">{chosen.series.title.en}</h2>
                  {nameOf(chosen) && <p className={`${styles.sub} ${pv.ar}`}>{nameOf(chosen)}</p>}
                  <Bars done={done} total={chosen.series.total} now={done > 0 && !finished} />
                  <PvLink
                    href={`/learn/passages/${episode.id}`}
                    warm={!shut(episode)}
                    className={pv.btn}
                    data-upgrade-next={shut(episode) ? `/learn/passages/${episode.id}` : undefined}
                    data-upgrade-title={shut(episode) ? episode.title : undefined}
                  >
                    <PlayIcon />
                    <span dir="auto">{button}</span>
                  </PvLink>
                </div>
              </section>
              <ol className={styles.episodes} aria-label={s.show} ref={rowRef}>
                {chosen.episodes.map((one, index) => {
                  const state = isDone(one) ? "done" : index === turn ? "now" : "off";
                  return (
                    <li key={one.id} data-s={state}>
                      <PvLink href={`/learn/passages/${one.id}`} warm={!shut(one)}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
                        <img
                          src={sceneUrl(chosen.series.id, index + 1)}
                          alt=""
                          width={62}
                          height={62}
                          loading="lazy"
                          decoding="async"
                        />
                        <span dir="ltr" className={styles.name}>
                          {index + 1}
                          <span>. {one.title}</span>
                        </span>
                        {state === "done" ? (
                          <DoneTick label={all.done} />
                        ) : shut(one) ? (
                          <span className={styles.lock} role="img" aria-label={all.locked}>
                            <PvIcon name="lock" size={13} width={2.2} />
                          </span>
                        ) : state === "now" ? (
                          <span className={styles.play} aria-hidden="true">
                            <PlayIcon />
                          </span>
                        ) : null}
                      </PvLink>
                    </li>
                  );
                })}
              </ol>
            </div>
            {seriesPreview && previews.length > 0 && (
              <div className="mt-3">
                <SeriesAdminPreview userId={seriesPreview.userId} previews={previews} />
              </div>
            )}
          </>
        )}
        <div className={styles.shelf} dir={locale === "ar" ? "rtl" : "ltr"}>
          <h2>{s.everySeries}</h2>
          {tiers.length > 1 && (
            <div
              className={styles.levels}
              role="group"
              aria-label={all.levels.label}
              style={{ "--n": tiers.length } as CSSProperties}
            >
              {tiers.map((one) => (
                <button
                  key={one.key}
                  type="button"
                  aria-pressed={one.key === tier}
                  onClick={() => pickTier(one.key)}
                >
                  {one.name}
                  <bdi dir="ltr">{one.code}</bdi>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={styles.cards}>{inTier.map((shelf) => card(shelf))}</div>
        {elsewhere.length > 0 && (
          <>
            <div className={styles.shelf} dir={locale === "ar" ? "rtl" : "ltr"}>
              <h2>{s.elsewhere}</h2>
            </div>
            <div className={styles.cards}>
              {elsewhere.map((shelf) => card(shelf, cefrTierCode(tierOf(shelf))))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
