"use client";

import { GoOnNowLink } from "@/components/passages/go-on-now-link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { taskCopy } from "@/components/today/task-copy";
import type { StreakCalendarData } from "@/lib/features/calendar-actions";
import type { DailyQuest, DailyQuestsPayload } from "@/lib/features/quests";
import { addDays } from "@/lib/features/streak-freeze";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import {
  SeasonTwoPanel,
  seasonTwoGoLabel,
  useSeasonTwoClock,
} from "@/components/passages/season-end-card";
import { seasonEndStrings } from "@/lib/passages/season-end-strings";
import { SEASON_TWO_STARTS } from "@/lib/passages/season-two";
import { SERIES_ART, SERIES_STRIP } from "@/lib/passages/series-art";
import { guessAnsweredBy } from "@/lib/passages/series-guess";
import { holdUntilTasksDone, type TodayEpisode } from "@/lib/today/episode";
import { episodeCornerStrings } from "@/lib/today/episode-strings";
import { requiredQuests } from "@/lib/today/quests";

import { Bell, CORNER_VARS, Countdown, episodeNote, taskName } from "./episode-corner";
import cornerStyles from "./episode-corner.module.css";
import styles from "./episode-top-strip.module.css";
import { EPISODE, EPISODE_TOP } from "./palette";
import { SNOW_STAGE } from "./series-stage-art";

const VARS = {
  ...CORNER_VARS,
  "--ts-night": EPISODE_TOP.night,
  "--ts-sky": EPISODE_TOP.sky,
  "--ts-plain": EPISODE_TOP.plain,
  "--ts-edge": EPISODE_TOP.edge,
  "--ts-glow": EPISODE_TOP.glow,
  "--ts-veil-rtl": EPISODE_TOP.veilRtl,
  "--ts-veil-ltr": EPISODE_TOP.veilLtr,
  "--ts-veil-open-rtl": EPISODE_TOP.veilOpenRtl,
  "--ts-veil-open-ltr": EPISODE_TOP.veilOpenLtr,
  "--ts-veil-narrow": EPISODE_TOP.veilNarrow,
  "--ts-flake": EPISODE_TOP.flake,
  "--ts-pale": EPISODE_TOP.pale,
  "--ts-steel": EPISODE_TOP.steel,
  "--ts-frost": EPISODE_TOP.frost,
  "--ts-chip": EPISODE_TOP.chip,
  "--ts-pill": EPISODE_TOP.pill,
  "--ts-pill-edge": EPISODE_TOP.pillEdge,
  "--ts-pill-now": EPISODE_TOP.pillNow,
  "--ts-cast-edge": EPISODE_TOP.castEdge,
  "--ts-cast-fill": EPISODE_TOP.castFill,
  "--ts-cast-ink": EPISODE_TOP.castInk,
  "--ts-card": EPISODE_TOP.card,
  "--ts-card-edge": EPISODE_TOP.cardEdge,
  "--ts-card-hover": EPISODE_TOP.cardHover,
  "--ts-icon": EPISODE_TOP.icon,
  "--ts-now-card": EPISODE_TOP.nowCard,
  "--ts-now-icon": EPISODE_TOP.nowIcon,
  "--ts-now-ring": EPISODE_TOP.nowRing,
  "--ts-ep-tile": EPISODE_TOP.epTile,
  "--ts-foot-edge": EPISODE_TOP.footEdge,
  "--ts-close-fill": EPISODE_TOP.closeFill,
  "--ts-close-edge": EPISODE_TOP.closeEdge,
  "--ts-close-ink": EPISODE_TOP.closeInk,
  "--ts-button-ink": EPISODE_TOP.buttonInk,
  "--ts-button-note": EPISODE_TOP.buttonNote,
  "--ts-cover-shade": EPISODE_TOP.coverShade,
} as CSSProperties;

type RowState = "done" | "current" | "idle";

const LOCK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

const ICONS: Record<string, ReactNode> = {
  listen: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="5" height="7" rx="2" />
      <rect x="16" y="14" width="5" height="7" rx="2" />
    </svg>
  ),
  story: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  ),
  words: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" />
    </svg>
  ),
};

/** The ring of the day's tasks (48px, as in the mock-up). */
function Ring({ done, total }: { done: number; total: number }) {
  const length = 2 * Math.PI * 20;
  const filled = total > 0 ? (length * done) / total : 0;
  return (
    <span className={styles.ring} aria-hidden="true">
      <svg viewBox="0 0 46 46">
        <circle
          cx="23"
          cy="23"
          r="20"
          fill={EPISODE.ringFill}
          stroke={EPISODE.line}
          strokeWidth="3"
        />
        <circle
          cx="23"
          cy="23"
          r="20"
          fill="none"
          stroke={EPISODE.green}
          strokeWidth="3"
          strokeDasharray={`${filled} ${length}`}
          strokeLinecap="round"
        />
      </svg>
      <b dir="ltr">
        {done}/{total}
      </b>
    </span>
  );
}

/** Falling snow, placed the same way on the server and in the browser. */
function Snow({ count }: { count: number }) {
  return (
    <span className={styles.snow} aria-hidden="true">
      {Array.from({ length: count }, (_unused, i) => {
        const far = i % 3 === 0;
        const seconds = (far ? 9 : 6) + (i % 7) * 0.8;
        return (
          <i
            key={i}
            className={far ? styles.far : undefined}
            style={{
              left: `${((i * 37.3) % 100).toFixed(1)}%`,
              animationDuration: `${seconds.toFixed(1)}s`,
              animationDelay: `-${((i * 0.71) % seconds).toFixed(2)}s`,
            }}
          />
        );
      })}
    </span>
  );
}

/** The scene behind the strip: the snow series' inn, or another series' own drawing on its sky. */
function Stage({ seriesId }: { seriesId: string | null }) {
  if (!seriesId) return <span className={styles.scene} data-plain="" />;
  if (seriesId === "seven-days-of-snow") {
    return (
      <>
        <span className={styles.scene}>
          <svg
            viewBox="0 0 1000 460"
            preserveAspectRatio="xMinYMid slice"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: SNOW_STAGE }}
          />
        </span>
        <Snow count={60} />
      </>
    );
  }
  const strip = SERIES_STRIP[seriesId];
  const art = SERIES_ART[seriesId];
  return (
    <span
      className={styles.scene}
      style={strip ? { background: `linear-gradient(180deg, ${strip.sky})` } : undefined}
    >
      {art && strip && (
        <svg
          className={styles.art}
          viewBox={strip.view}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: art }}
        />
      )}
    </span>
  );
}

function Cover({ seriesId }: { seriesId: string }) {
  const art = SERIES_ART[seriesId];
  if (!art) return null;
  return (
    <span className={styles.cov} aria-hidden="true">
      <svg
        viewBox="0 0 200 300"
        preserveAspectRatio="xMidYMid slice"
        dangerouslySetInnerHTML={{ __html: art }}
      />
    </span>
  );
}

function Bars() {
  return (
    <span className={styles.bars} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

/** The week's seven days, oldest first: a day with practice is green, today without it has a red ring. */
function Week({
  today,
  streak,
  label,
}: {
  today: string;
  streak: StreakCalendarData | null;
  label: string;
}) {
  if (!streak) return null;
  const days = Array.from({ length: 7 }, (_unused, index) => addDays(today, index - 6));
  return (
    <span className={styles.week}>
      {label}
      {days.map((iso) => {
        const kind = streak.days.find((day) => day.day === iso)?.kind ?? "none";
        const shown = kind === "active" ? "done" : iso === today ? "today" : "none";
        return <i key={iso} data-kind={shown} />;
      })}
    </span>
  );
}

/**
 * Home's series strip at the very top (permission seriesTopStrip), in the place of the progress row:
 * folded, one wide band over the series' living scene with the episode, its three tasks, the ring and
 * «افتح الحلقة»; tapped, it opens in place (the scene grows, the episode's title and line come up, then
 * the three tasks as cards, the season's seven episodes, the episode before, what is new, and the two
 * ways in: «أكمل الحلقة» and «اسمع الحلقة»). Once the episode is finished it shows the next episode's
 * question, the countdown and the reminder bell. Same data and links as the corner; nothing new is read.
 * Built as the approved mock-up (reports/series-top-strip-mockup-2026-11-30.html).
 */
export function EpisodeTopStrip({
  today,
  quests,
  streak,
  className,
}: {
  today: string;
  quests: DailyQuestsPayload;
  streak: StreakCalendarData | null;
  className?: string;
}) {
  const { t, locale } = useLocale();
  const { rollouts } = useFeatures();
  const strings = episodeCornerStrings(locale);
  const top = strings.top;
  // The page's chrome stays left to right in every language; the strip's Arabic reads right to left.
  const dir = locale === "ar" ? "rtl" : "ltr";
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<ReactNode>(null);
  const [shaking, setShaking] = useState<{ number: number; key: number } | null>(null);
  const more = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (more.current) more.current.inert = !open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);

  const required = requiredQuests(quests.quests);
  const done = required.filter((quest) => quest.completed).length;
  const episode: TodayEpisode | null = quests.episode
    ? holdUntilTasksDone(quests.episode, done < required.length)
    : null;
  const series = episode ? PASSAGE_SERIES.find((entry) => entry.id === episode.seriesId) : null;
  const seriesTitle = series ? series.title[locale ?? "en"] : "";
  const detail = episode?.detail ?? null;
  const current = required.find((quest) => !quest.completed) ?? null;
  const minutes = required.reduce((sum, quest) => sum + (quest.today?.minutes ?? 0), 0);
  const name = (quest: DailyQuest) =>
    taskName(quest, episode, strings, (one) =>
      one.today
        ? taskCopy(t.today, one.today, { locale, tidy: rollouts.todayTidy }).title
        : one.type,
    );
  const rowState = (quest: DailyQuest): RowState =>
    quest.completed ? "done" : quest === current ? "current" : "idle";
  const minutesOf = (quest: DailyQuest) =>
    quest.today ? t.today.minutes.replace("{n}", String(quest.today.minutes)) : "";
  const finished = Boolean(episode?.finished) || (!episode && quests.allDone);
  const nextNumber = episode ? episode.number + 1 : 0;
  const canRemind =
    rollouts.seriesGuess &&
    Boolean(episode?.nextPassageId) &&
    Boolean(episode && guessAnsweredBy(episode.nextPassageId!));
  const listenQuest = episode
    ? (required.find((quest) => quest.today?.kind === "listen") ?? null)
    : null;
  const left = current?.today ? { task: name(current), minutes: current.today.minutes } : null;
  const nextEntry = episode?.episodes.find((entry) => entry.number === nextNumber) ?? null;
  const previous = episode?.episodes.find((entry) => entry.number === episode.number - 1) ?? null;
  const title = detail ? (locale === "ar" ? detail.titleAr : detail.title) : "";
  const epLine = episode ? strings.epOf(episode.number, episode.total) : strings.about(minutes);

  // The season is over (permission seasonEnd): the strip counts down to season two instead.
  const seasonClock = useSeasonTwoClock(
    episode ? (SEASON_TWO_STARTS[episode.seriesId] ?? null) : null,
  );
  const seasonTwo = Boolean(rollouts.seasonEnd && episode?.finished && !episode.nextPassageId);
  const seasonText = seasonEndStrings(locale);

  let openLabel = top.open;
  if (!current?.today && episode?.finished) {
    openLabel = episode.nextPassageId
      ? episode.goOnNow
        ? strings.goNow(nextNumber)
        : strings.goTomorrow(nextNumber)
      : seasonTwo
        ? seasonTwoGoLabel(seasonText, seasonClock)
        : strings.seasonOver;
  }

  // The state line under each task card: done, now, next, then.
  let idleSeen = 0;
  const stateLine = (state: RowState) => {
    if (state === "done") return strings.done;
    if (state === "current") return top.now;
    idleSeen += 1;
    return current && idleSeen === 1 ? top.next : top.after;
  };
  const thisEntry = episode?.episodes[episode.number - 1] ?? null;
  // The line under the season's rail before any tile is tapped: when the next episode opens, nothing more.
  const railNote = nextEntry
    ? `${strings.epLocked(nextEntry.number)} · ${strings.opensAfterToday(episode!.number)}`
    : strings.pick;

  const pills = required.map((quest, index) => {
    const state = rowState(quest);
    return (
      <span key={quest.slot} className={styles.pill} data-state={state}>
        <span className={styles.n}>{state === "done" ? "✓" : index + 1}</span>
        {name(quest)}
        <small>{state === "done" ? strings.done : minutesOf(quest)}</small>
      </span>
    );
  });

  return (
    <div className={`${styles.wrap} ${className ?? ""}`} style={VARS}>
      <section className={styles.ser} data-open={open ? "" : undefined} data-dir={dir}>
        <div className={styles.inner}>
          <div className={styles.top}>
            <Stage seriesId={episode?.seriesId ?? null} />
            <span className={styles.veil} />
            {!open && (
              <button
                type="button"
                className={styles.opener}
                onClick={() => setOpen(true)}
                aria-expanded={false}
                aria-label={strings.openLabel}
              />
            )}
            <div className={styles.row} dir={dir} aria-hidden={open}>
              <div className={styles.id}>
                {episode && <Cover seriesId={episode.seriesId} />}
                <div className="min-w-0">
                  <span className={styles.chip}>
                    <Bars />
                    {episode ? top.chip : strings.chip}
                  </span>
                  <h2>{episode ? seriesTitle : strings.title}</h2>
                  <small>
                    {epLine}
                    {title && (
                      <>
                        {" · "}
                        <em dir="ltr">{detail?.title}</em>
                      </>
                    )}
                    {episode && ` · ${strings.about(minutes)}`}
                  </small>
                </div>
              </div>
              <div className={styles.pills}>{pills}</div>
              <div className={styles.act}>
                <Ring done={done} total={required.length} />
                <span className={styles.openbtn}>
                  {openLabel} <i>⌄</i>
                </span>
              </div>
              <div className={styles.minirow}>{pills}</div>
            </div>
            <div className={styles.hero} dir={dir} aria-hidden={!open}>
              <span className={styles.chip}>
                <Bars />
                {episode ? strings.badge : strings.chip}
              </span>
              <div className={styles.eyebrow}>
                <b>{strings.chip}</b> · {episode ? `${epLine} · ` : ""}
                {strings.about(minutes)}
              </div>
              <h2>{episode ? seriesTitle : strings.title}</h2>
              {episode && detail && (
                <div className={styles.epEn}>
                  {top.episodeEn(episode.number)} · <em>{detail.title}</em>
                  {locale === "ar" && detail.titleAr ? ` — ${detail.titleAr}` : ""}
                </div>
              )}
              <p className={styles.hook}>
                {detail ? detail.hook : episode ? strings.intro(seriesTitle) : strings.plainIntro}
              </p>
              {detail && detail.cast.length > 0 && (
                <div className={styles.cast} dir="ltr">
                  {detail.cast.map((person, at) => (
                    <span key={person}>
                      <i style={{ background: EPISODE_TOP.cast[at % EPISODE_TOP.cast.length] }}>
                        {person.replace(/^(Mrs?|Ms|Dr)\.\s*/, "").charAt(0)}
                      </i>
                      {person}
                    </span>
                  ))}
                  {thisEntry?.newFace && (
                    <span className={styles.more} dir="auto">
                      {top.newFace}
                    </span>
                  )}
                  {(thisEntry?.newWords ?? 0) > 0 && (
                    <span className={styles.more} dir="auto">
                      {strings.newWords(thisEntry!.newWords)}
                    </span>
                  )}
                </div>
              )}
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpen(false)}
              aria-label={top.fold}
              tabIndex={open ? 0 : -1}
            >
              ⌃
            </button>
          </div>

          <div className={styles.moreWrap} ref={more}>
            <div>
              <div className={styles.body} dir={dir}>
                <h4>
                  {episode ? top.tasks : strings.title}
                  <span>{top.count(done, required.length)}</span>
                </h4>
                <div className={styles.tasks}>
                  {required.map((quest, index) => {
                    const state = rowState(quest);
                    const kind = quest.today?.kind ?? "words";
                    const line = stateLine(state);
                    const inside = (
                      <>
                        <span className={styles.top2}>
                          <span className={styles.ic}>{ICONS[kind] ?? ICONS.words}</span>
                          <span className={styles.num} dir="ltr">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {quest.today && state !== "done" && (
                            <span className={styles.go} aria-hidden="true">
                              {dir === "rtl" ? "←" : "→"}
                            </span>
                          )}
                        </span>
                        <b>
                          {name(quest)}
                          {state === "current" && kind === "listen" && (
                            <span className={styles.wave} aria-hidden="true">
                              <i style={{ height: 6 }} />
                              <i style={{ height: 12 }} />
                              <i style={{ height: 8 }} />
                              <i style={{ height: 13 }} />
                              <i style={{ height: 5 }} />
                            </span>
                          )}
                        </b>
                        <span className={styles.state}>
                          {line}
                          <i />
                          {state === "done"
                            ? ""
                            : quest.today
                              ? minutesOf(quest)
                              : `${quest.progress}/${quest.target}`}
                        </span>
                      </>
                    );
                    return quest.today ? (
                      <Link
                        key={quest.slot}
                        href={quest.today.href}
                        className={styles.task}
                        data-state={state}
                      >
                        {inside}
                      </Link>
                    ) : (
                      <div key={quest.slot} className={styles.task} data-state={state}>
                        {inside}
                      </div>
                    );
                  })}
                </div>

                {episode && (
                  <div className={styles.cols}>
                    <div>
                      <h4>{strings.season(episode.total)}</h4>
                      <div className={styles.eps} dir="ltr">
                        {episode.episodes.map((entry) => (
                          <button
                            key={
                              shaking?.number === entry.number
                                ? `${entry.number}-${shaking.key}`
                                : entry.number
                            }
                            type="button"
                            data-state={entry.state}
                            data-shake={shaking?.number === entry.number ? "" : undefined}
                            aria-label={strings.epOf(entry.number, episode.total)}
                            onClick={() => {
                              if (entry.state === "locked") {
                                setShaking({ number: entry.number, key: Date.now() });
                              }
                              setNote(episodeNote(entry, episode, strings, left));
                            }}
                          >
                            {entry.state === "locked" ? LOCK : entry.number}
                          </button>
                        ))}
                      </div>
                      <p className={styles.small}>{note ?? railNote}</p>
                    </div>
                    {finished && seasonTwo ? (
                      <SeasonTwoPanel
                        seriesId={episode.seriesId}
                        seriesTitle={seriesTitle}
                        clock={seasonClock}
                        heading="h4"
                      />
                    ) : finished ? (
                      <div>
                        <h4>
                          {episode.nextPassageId
                            ? strings.finishedHeading(episode.number)
                            : strings.seasonOver}
                        </h4>
                        {episode.nextPassageId && (
                          <p className={styles.small}>{strings.finishedSub(nextNumber)}</p>
                        )}
                        <p className={cornerStyles.question}>{episode.next[locale ?? "en"]}</p>
                        {episode.nextPassageId && (
                          <div className={cornerStyles.tomorrow}>
                            {open && <Countdown />}
                            <span className={cornerStyles.note}>
                              {strings.countdownTo(nextNumber)}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : previous?.summary ? (
                      <div>
                        <h4>{top.before}</h4>
                        <div className={styles.prev}>
                          <small>
                            {top.beforeLabel(
                              previous.number,
                              locale === "ar"
                                ? (detail?.prevTitleAr ?? "")
                                : (detail?.prevTitle ?? ""),
                            )}
                          </small>
                          {previous.summary}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h4>{strings.heading}</h4>
                        <div className={styles.prev}>{strings.intro(seriesTitle)}</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className={styles.foot} dir={dir}>
                {current?.today && (
                  <Link href={current.today.href} className={styles.btn1}>
                    {episode ? strings.goEp : strings.go}
                    {episode && <small>{top.fromWhere}</small>}
                    <span className={styles.arrow} aria-hidden="true">
                      {dir === "rtl" ? "←" : "→"}
                    </span>
                  </Link>
                )}
                {listenQuest?.today && (
                  <Link href={listenQuest.today.href} className={styles.btn2}>
                    <span className={styles.pl}>▶</span>
                    {strings.listen}
                    <small>{top.listenOnly(listenQuest.today.minutes)}</small>
                  </Link>
                )}
                {finished && canRemind && episode?.nextPassageId && (
                  <Bell passageId={episode.nextPassageId} strings={strings} />
                )}
                {finished && episode?.goOnNow && episode.nextPassageId && (
                  <GoOnNowLink
                    passageId={episode.nextPassageId}
                    number={nextNumber}
                    className={styles.btn2}
                  />
                )}
                <Week today={today} streak={streak} label={strings.week} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
