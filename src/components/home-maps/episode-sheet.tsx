"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import Link from "next/link";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { Bell, CORNER_VARS, Countdown } from "@/components/home-cards/episode-corner";
import { SeasonTwoPanel, useSeasonTwoClock } from "@/components/passages/season-end-card";
import { GoOnNowLink } from "@/components/passages/go-on-now-link";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import type { EpisodeNodeState, MapSeries } from "@/lib/home-maps/model";
import { homeMapsStrings } from "@/lib/home-maps/strings";
import { SEASON_TWO_STARTS } from "@/lib/passages/season-two";
import { answersGuess } from "@/lib/passages/series-guess-local";
import { guessStrings } from "@/lib/passages/series-guess-strings";
import type { TodayEpisode } from "@/lib/today/episode";
import { episodeCornerStrings } from "@/lib/today/episode-strings";

import styles from "./home-maps.module.css";
import { MapIcon } from "./icons";

export interface SheetTask {
  key: string;
  name: string;
  href: string | null;
  minutes: number | null;
  state: "done" | "now" | "idle";
}

/**
 * What a tap on an episode opens, from the bottom of the phone: its name, its three tasks and one
 * button. The day's own episode (or a day of usual tasks, `series` null) lists the real tasks, each a
 * link; once it is finished the sheet keeps what the strip of the other Home said: the question, the
 * countdown and the reminder bell. A locked one says when it opens, or leads to the plans.
 */
export function EpisodeSheet({
  series,
  number,
  state,
  dayTasks,
  day,
  subscriberNext = false,
  onPlans,
  onClose,
}: {
  series: MapSeries | null;
  number: number;
  state: EpisodeNodeState;
  dayTasks: SheetTask[] | null;
  day: TodayEpisode | null;
  /**
   * A subscriber on the series of the day's episode (TodayEpisode.goOnNow): its next episode opens
   * now. Given by the map for any episode tapped, the same rule its circle follows («open for you
   * now»), since `day` reaches only the sheet of the day's own episode.
   */
  subscriberNext?: boolean;
  /**
   * A press on a Premium button: the map closes this sheet and opens the upgrade pop-up over Home,
   * with this episode (`passage`, null for none) as the page paying leads back to.
   */
  onPlans: (passage: string | null, href: string) => void;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const { rollouts } = useFeatures();
  const s = homeMapsStrings(locale);
  const corner = episodeCornerStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const close = useRef<HTMLButtonElement>(null);
  const clock = useSeasonTwoClock(day ? (SEASON_TWO_STARTS[day.seriesId] ?? null) : null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      before?.focus?.({ preventScroll: true });
    };
    // The sheet is opened afresh for every episode, so this runs once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const episode = series?.episodes.find((one) => one.number === number) ?? null;
  const hidden = state === "later" || state === "tomorrow";
  const title = !episode
    ? corner.title
    : hidden
      ? episode.number === series!.total
        ? s.finale
        : s.episode(number)
      : episode.title;
  const tasks: SheetTask[] =
    dayTasks ??
    s.tasks.map((name, index) => ({
      key: name,
      name,
      href: null,
      minutes: null,
      state: state === "done" ? "done" : state === "start" && index === 0 ? "now" : "idle",
    }));
  const now = dayTasks?.find((task) => task.state === "now") ?? null;
  const passage = episode ? `/learn/passages/${episode.passageId}` : null;
  // The plans page is only the fallback (a press with Ctrl, or the pop-up closed): a plain press closes
  // this sheet and opens the upgrade pop-up (onPlans), whose payment leads back to this episode.
  const plansHref = passage ? `/upgrade?next=${encodeURIComponent(passage)}` : "/upgrade";
  const openPlans = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    onPlans(passage, plansHref);
  };
  const finished = Boolean(day?.finished);
  // A subscriber's next episode opens now instead of tomorrow (TodayEpisode.goOnNow).
  const goOnNow = state === "tomorrow" && subscriberNext;
  const seasonTwo = Boolean(rollouts.seasonEnd && day?.finished && !day.nextPassageId);
  const canRemind = Boolean(
    rollouts.seriesGuess && day?.nextPassageId && answersGuess(day.nextPassageId),
  );

  return (
    <>
      <LockBodyScroll />
      <div className={styles.veil} onClick={onClose} />
      <div
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        dir={dir}
        style={CORNER_VARS}
      >
        <button
          ref={close}
          type="button"
          className={styles.close}
          aria-label={s.close}
          onClick={onClose}
        >
          <MapIcon name="close" size={18} />
        </button>
        <div className={styles.sheetHead}>
          {series && (
            <span className={styles.cov}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
              <img src={`/series-scenes/${series.id}-${number}.svg`} alt="" />
            </span>
          )}
          <div>
            {series && (
              <p>
                {series.title} · {s.episodeOf(number, series.total)}
              </p>
            )}
            <h3>{title}</h3>
          </div>
        </div>
        <div className={styles.tasks}>
          {tasks.map((task, index) => {
            const inside = (
              <>
                <b>{task.state === "done" ? "✓" : index + 1}</b>
                {task.name}
                {task.minutes !== null && task.state !== "done" && (
                  <small>{s.minutes(task.minutes)}</small>
                )}
              </>
            );
            return task.href ? (
              <Link key={task.key} href={task.href} className={styles.task} data-state={task.state}>
                {inside}
              </Link>
            ) : (
              <div key={task.key} className={styles.task} data-state={task.state}>
                {inside}
              </div>
            );
          })}
        </div>

        {finished && day && (
          <div className={styles.after}>
            {seasonTwo && series ? (
              <SeasonTwoPanel seriesId={day.seriesId} seriesTitle={series.title} clock={clock} />
            ) : (
              <>
                <p>{day.next[locale ?? "en"]}</p>
                {day.nextPassageId && (
                  <p>
                    <Countdown /> {corner.countdownTo(day.number + 1)}
                  </p>
                )}
                {canRemind && <Bell passageId={day.nextPassageId!} strings={corner} />}
                {day.goOnNow && day.nextPassageId && !goOnNow && (
                  <GoOnNowLink
                    passageId={day.nextPassageId}
                    number={day.number + 1}
                    className={styles.goOn}
                  />
                )}
              </>
            )}
          </div>
        )}

        {now?.href ? (
          <Link href={now.href} className={styles.big}>
            {dayTasks?.some((task) => task.state === "done")
              ? s.goOn(now.name)
              : s.startWith(now.name)}
          </Link>
        ) : state === "premium" ? (
          <a href={plansHref} className={styles.big} data-no-upgrade-modal="" onClick={openPlans}>
            {s.unlock}
          </a>
        ) : goOnNow && passage ? (
          <>
            <Link href={`${passage}?open=now`} prefetch={false} className={styles.big}>
              {guessStrings(locale).goOnNow.replace("{n}", String(number))}
            </Link>
            <p className={styles.bigNote}>{s.orTomorrow}</p>
          </>
        ) : state === "tomorrow" && passage ? (
          // A free learner whose next episode is free tomorrow: it can open now with Premium.
          <>
            <a href={plansHref} className={styles.big} data-no-upgrade-modal="" onClick={openPlans}>
              {s.openNowPremium(number)}
            </a>
            <p className={styles.bigNote}>{s.orTomorrowFree}</p>
          </>
        ) : state === "tomorrow" ? (
          <span className={styles.big} data-waiting="">
            {s.opensTomorrow}
          </span>
        ) : state === "later" ? (
          <span className={styles.big} data-waiting="">
            {s.opensAfter(number - 1)}
          </span>
        ) : passage ? (
          <Link href={passage} className={styles.big}>
            {state === "done" ? s.again : s.openEpisode}
          </Link>
        ) : null}
      </div>
    </>
  );
}
