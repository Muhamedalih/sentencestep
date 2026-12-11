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
import { SEASON_TWO_STARTS, startDayLabel } from "@/lib/passages/season-two";
import { countdown, guessAnsweredBy } from "@/lib/passages/series-guess";
import { setSeriesReminderAction } from "@/lib/passages/series-guess-actions";
import { guessStrings } from "@/lib/passages/series-guess-strings";
import {
  clockLabel,
  parseClock,
  reminderTimeAt,
  suggestedReminders,
} from "@/lib/session-end/reminder";
import { holdUntilTasksDone, type TodayEpisode, type TodayEpisodeEntry } from "@/lib/today/episode";
import { episodeCornerStrings, type EpisodeCornerStrings } from "@/lib/today/episode-strings";
import { requiredQuests } from "@/lib/today/quests";

import { EPISODE } from "./palette";
import styles from "./episode-corner.module.css";
import { SeriesPoster } from "./series-poster";

const SEEN_KEY = "ss_episode_corner_seen";

export const CORNER_VARS = {
  "--ep-corner": EPISODE.corner,
  "--ep-corner-edge": EPISODE.cornerEdge,
  "--ep-corner-edge-open": EPISODE.cornerEdgeOpen,
  "--ep-cover": EPISODE.cover,
  "--ep-paper": EPISODE.paper,
  "--ep-card": EPISODE.card,
  "--ep-panel": EPISODE.panel,
  "--ep-line": EPISODE.line,
  "--ep-text": EPISODE.text,
  "--ep-mute": EPISODE.mute,
  "--ep-dim": EPISODE.dim,
  "--ep-body": EPISODE.body,
  "--ep-green": EPISODE.green,
  "--ep-green-soft": EPISODE.greenSoft,
  "--ep-green-edge": EPISODE.greenEdge,
  "--ep-red": EPISODE.red,
  "--ep-red-bright": EPISODE.redBright,
  "--ep-red-soft": EPISODE.redSoft,
  "--ep-red-edge": EPISODE.redEdge,
  "--ep-red-ink": EPISODE.redInk,
  "--ep-red-note": EPISODE.redNote,
} as CSSProperties;

type RowState = "done" | "current" | "idle";

function LockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/** The ring of the day's tasks: done out of all, green as the tasks are done. */
function Ring({ done, total, fill }: { done: number; total: number; fill?: string }) {
  const length = 2 * Math.PI * 23;
  const offset = total > 0 ? length * (1 - done / total) : length;
  return (
    <span className={styles.ring} aria-hidden="true">
      <svg width="54" height="54" viewBox="0 0 54 54">
        <circle
          cx="27"
          cy="27"
          r="23"
          fill={fill ?? "none"}
          stroke={EPISODE.line}
          strokeWidth="5"
        />
        <circle
          className={styles.arc}
          style={{ "--ep-arc": length } as CSSProperties}
          cx="27"
          cy="27"
          r="23"
          fill="none"
          stroke={EPISODE.green}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={offset}
          transform="rotate(-90 27 27)"
        />
      </svg>
      <b dir="ltr">
        {done}/{total}
      </b>
    </span>
  );
}

/** The week's seven days, oldest first: a day with practice is green, today without it has a red ring. */
function Week({
  today,
  streak,
  label,
  dir,
}: {
  today: string;
  streak: StreakCalendarData | null;
  label: string;
  dir: "rtl" | "ltr";
}) {
  if (!streak) return null;
  const days = Array.from({ length: 7 }, (_unused, index) => addDays(today, index - 6));
  return (
    <span className={styles.week} dir={dir}>
      <small>{label}</small>
      <span className="flex gap-[5px]" dir="ltr" aria-hidden="true">
        {days.map((iso) => {
          const kind = streak.days.find((day) => day.day === iso)?.kind ?? "none";
          const shown = kind === "active" ? "done" : iso === today ? "today" : "none";
          return <i key={iso} className={styles.dot} data-kind={shown} />;
        })}
      </span>
    </span>
  );
}

/** What the corner calls each of the day's tasks: the episode's own words on a series day, else the usual ones. */
export function taskName(
  quest: DailyQuest,
  episode: TodayEpisode | null,
  strings: EpisodeCornerStrings,
  fallback: (quest: DailyQuest) => string,
): string {
  const kind = quest.today?.kind;
  if (episode && kind === "listen") return strings.listen;
  if (episode && kind === "story") return strings.lines;
  if (episode && kind === "words") return strings.words;
  return fallback(quest);
}

/** What the card says about the episode tapped on its rail. */
export function episodeNote(
  entry: TodayEpisodeEntry,
  episode: TodayEpisode,
  strings: EpisodeCornerStrings,
  left: { task: string; minutes: number } | null,
): ReactNode {
  if (entry.state === "done") {
    return (
      <>
        <b>{strings.epDone(entry.number)}</b>
        {entry.summary && (
          <>
            <br />
            {entry.summary}
          </>
        )}
      </>
    );
  }
  if (entry.state === "open") {
    return (
      <>
        <b>{strings.epNow(entry.number)}</b>
        {left && (
          <>
            <br />
            {strings.left(left.task, left.minutes)}
          </>
        )}
      </>
    );
  }
  const news = [
    entry.newFace ? strings.newFace : null,
    entry.newWords > 0 ? strings.newWords(entry.newWords) : null,
    entry.last ? strings.finale : null,
  ].filter(Boolean);
  const when =
    entry.state === "tomorrow"
      ? strings.opensTomorrow
      : entry.number === episode.number + 1
        ? strings.opensAfterToday(episode.number)
        : strings.opensAfter(entry.number - 1);
  return (
    <>
      <b>{strings.epLocked(entry.number)}</b> · {when}
      {news.length > 0 && (
        <>
          <br />
          <span className={styles.news}>
            {strings.newIn}
            {news.join(" · ")}
          </span>
        </>
      )}
    </>
  );
}

/** The rail of the season's episodes; a locked one shakes when tapped, and every tap says why. */
function Rail({
  episode,
  onPick,
}: {
  episode: TodayEpisode;
  onPick: (entry: TodayEpisodeEntry) => void;
}) {
  const [shaking, setShaking] = useState<{ number: number; key: number } | null>(null);
  const { tomorrowTile } = episodeCornerStrings(useLocale().locale);
  return (
    <div className={styles.rail} dir="ltr">
      {episode.episodes.map((entry) => {
        const locked = entry.state === "locked";
        const shake = shaking?.number === entry.number;
        return (
          <button
            key={shake ? `${entry.number}-${shaking.key}` : entry.number}
            type="button"
            className={`${styles.ep} ${shake ? styles.shake : ""}`}
            data-state={entry.state}
            onClick={() => {
              if (locked) setShaking({ number: entry.number, key: Date.now() });
              onPick(entry);
            }}
          >
            {locked ? (
              <>
                <LockIcon />
                <small>{entry.number}</small>
              </>
            ) : entry.state === "tomorrow" ? (
              <>
                {entry.number}
                <small>{tomorrowTile}</small>
              </>
            ) : (
              entry.number
            )}
          </button>
        );
      })}
    </div>
  );
}

/** The season at a glance on the corner itself: where the learner is, and what is still locked. */
function Strip({ episode, dir }: { episode: TodayEpisode; dir: "rtl" | "ltr" }) {
  return (
    <span className={styles.strip} dir={dir} aria-hidden="true">
      {episode.episodes.map((entry, at) => (
        <span
          key={entry.number}
          className={styles.tile}
          data-state={entry.state}
          data-next={entry.number === episode.number + 1 ? "" : undefined}
          style={{ "--ep-i": at } as CSSProperties}
        >
          {entry.state === "locked" ? <LockIcon /> : entry.number}
        </span>
      ))}
    </span>
  );
}

/** The bell under a finished episode: one reminder email tomorrow at the time the learner picks. */
export function Bell({ passageId, strings }: { passageId: string; strings: EpisodeCornerStrings }) {
  const { locale } = useLocale();
  const times = guessStrings(locale);
  const [asking, setAsking] = useState(false);
  const [setFor, setSetFor] = useState<string | null>(null);
  const [manual, setManual] = useState(false);
  const [typed, setTyped] = useState("18:30");
  const [problem, setProblem] = useState<string | null>(null);
  if (setFor) {
    return (
      <p className={styles.note} dir={locale === "ar" ? "rtl" : "ltr"}>
        {times.doneBefore}
        <bdi dir="ltr">{setFor}</bdi>
        {times.doneAfter}{" "}
        <button type="button" className={styles.change} onClick={() => setSetFor(null)}>
          {times.change}
        </button>
      </p>
    );
  }
  if (!asking) {
    return (
      <button
        type="button"
        className={`${styles.btn} ${styles.primary}`}
        onClick={() => setAsking(true)}
      >
        🔔 {strings.remind}
      </button>
    );
  }
  const remind = async (at: Date) => {
    setProblem(null);
    const result = await setSeriesReminderAction(passageId, at.toISOString()).catch(() => ({
      ok: false as const,
      reason: "error" as const,
    }));
    if (result.ok) setSetFor(clockLabel(at));
    else setProblem(result.reason === "unverified" ? strings.unverified : strings.failed);
  };
  const picked = parseClock(typed);
  return (
    <span className="flex flex-col items-end gap-2">
      <span className={styles.hours} dir="ltr">
        {suggestedReminders().map(({ key, at }) => (
          <button
            key={key}
            type="button"
            className={`${styles.btn} ${styles.ghost}`}
            onClick={() => void remind(at)}
          >
            {key === "same" ? <b>{clockLabel(at)}</b> : clockLabel(at)}
          </button>
        ))}
        <button
          type="button"
          className={`${styles.btn} ${styles.ghost}`}
          aria-expanded={manual}
          onClick={() => setManual((open) => !open)}
        >
          {times.otherTime}
        </button>
      </span>
      {manual && (
        <span className={styles.manual} dir="ltr">
          <input
            type="time"
            value={typed}
            aria-label={times.otherTime}
            onChange={(event) => setTyped(event.target.value)}
          />
          <button
            type="button"
            className={styles.set}
            disabled={!picked}
            onClick={() => picked && void remind(reminderTimeAt(picked.hour, picked.minute))}
          >
            {times.setReminder}
          </button>
        </span>
      )}
      {problem && <span className={styles.note}>{problem}</span>}
    </span>
  );
}

/** The countdown to midnight, when the next episode opens. */
export function Countdown() {
  const [midnight] = useState(() => new Date().setHours(24, 0, 0, 0));
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <span className={styles.count} dir="ltr">
      {countdown(midnight, now)}
    </span>
  );
}

/**
 * Home's «مهام اليوم» corner (permission episodeCorner), in the daily-tasks strip's place: the day's
 * three tasks as one clear block (the series' drawn poster with the episode and a ring, the season's
 * strip, the tasks, the week and one button; without a series, a plain head). Tapped, it opens a small card beside it
 * that explains, in a few lines, that the tasks are an episode of a series, with the season's rail
 * (an episode opens only after the one before it, and the day after) and what sets the series apart.
 * Once the episode is finished the card shows the next one's question, the countdown and the bell.
 * Same data and links as the strip; only how it is drawn changed.
 */
export function EpisodeCorner({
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
  // The page's chrome stays left-to-right in every language; the corner's Arabic text reads right to
  // left, as in the approved mock-up.
  const dir = locale === "ar" ? "rtl" : "ltr";
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(true);
  const [note, setNote] = useState<ReactNode>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setSeen(window.localStorage.getItem(SEEN_KEY) === "1");
    } catch {
      // Storage blocked: no first-visit dot.
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (box.current && !box.current.contains(event.target as Node)) setOpen(false);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const required = requiredQuests(quests.quests);
  const done = required.filter((quest) => quest.completed).length;
  const episode = quests.episode
    ? holdUntilTasksDone(quests.episode, done < required.length)
    : null;
  const series = episode ? PASSAGE_SERIES.find((entry) => entry.id === episode.seriesId) : null;
  const seriesTitle = series ? series.title[locale ?? "en"] : "";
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
  const finished = Boolean(episode?.finished) || (!episode && quests.allDone);
  const nextNumber = episode ? episode.number + 1 : 0;
  const canRemind =
    rollouts.seriesGuess &&
    Boolean(episode?.nextPassageId) &&
    Boolean(episode && guessAnsweredBy(episode.nextPassageId!));

  const toggle = () => {
    setOpen((value) => !value);
    setNote(null);
    if (!seen) {
      setSeen(true);
      try {
        window.localStorage.setItem(SEEN_KEY, "1");
      } catch {
        // Storage blocked: the dot comes back next visit.
      }
    }
  };

  const left = current?.today ? { task: name(current), minutes: current.today.minutes } : null;
  // The season is over (permission seasonEnd): the corner counts down to season two instead.
  const seasonClock = useSeasonTwoClock(
    episode ? (SEASON_TWO_STARTS[episode.seriesId] ?? null) : null,
  );
  const seasonTwo = Boolean(rollouts.seasonEnd && episode?.finished && !episode.nextPassageId);
  const seasonText = seasonEndStrings(locale);

  let goLabel: string | null = null;
  if (current?.today) goLabel = strings.go;
  else if (episode?.finished) {
    goLabel = episode.nextPassageId
      ? episode.goOnNow
        ? strings.goNow(nextNumber)
        : strings.goTomorrow(nextNumber)
      : seasonTwo
        ? seasonTwoGoLabel(seasonText, seasonClock)
        : strings.seasonOver;
  }

  return (
    <div ref={box} className={`${styles.wrap} ${className ?? ""}`} style={CORNER_VARS}>
      {!seen && <span className={styles.pulse} aria-hidden="true" />}
      <section className={styles.corner} data-open={open ? "" : undefined}>
        <button
          type="button"
          className={styles.opener}
          onClick={toggle}
          aria-expanded={open}
          aria-label={strings.openLabel}
        />
        {episode ? (
          <>
            <SeriesPoster seriesId={episode.seriesId}>
              <span className={styles.badge} dir={dir}>
                <span className={styles.eq} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {strings.badge}
              </span>
              <span className={styles.ptext} dir={dir}>
                <span className="min-w-0">
                  <small>
                    {seasonTwo
                      ? seasonClock
                        ? seasonText.cornerSub(startDayLabel(seasonClock.at, locale))
                        : seasonText.cornerSoon
                      : strings.epOf(episode.number, episode.total)}
                  </small>
                  <b>{seriesTitle}</b>
                </span>
                <Ring done={done} total={required.length} fill={EPISODE.ringFill} />
              </span>
            </SeriesPoster>
            <Strip episode={episode} dir={dir} />
          </>
        ) : (
          <span className={styles.head} dir={dir}>
            <span className="min-w-0 flex-1">
              <span className={styles.chip}>
                <i />
                {strings.chip}
              </span>
              <span className={styles.title}>{strings.title}</span>
              <span className={styles.sub}>{strings.about(minutes)}</span>
            </span>
            <Ring done={done} total={required.length} />
          </span>
        )}
        <span className={styles.tasks} dir={dir}>
          {required.map((quest, index) => {
            const state = rowState(quest);
            return (
              <span key={quest.slot} className={styles.task} data-state={state}>
                <span className={styles.ic}>{state === "done" ? "✓" : index + 1}</span>
                {name(quest)}
                <span className={styles.min}>
                  {state === "done"
                    ? strings.done
                    : quest.today
                      ? t.today.minutes.replace("{n}", String(quest.today.minutes))
                      : `${quest.progress}/${quest.target}`}
                </span>
              </span>
            );
          })}
        </span>
        <span className={styles.foot} dir="ltr">
          {goLabel &&
            (current?.today ? (
              <Link href={current.today.href} className={styles.go}>
                {dir === "rtl" ? "← " : ""}
                <span dir={dir}>{episode ? strings.goEp : goLabel}</span>
                {dir === "rtl" ? "" : " →"}
              </Link>
            ) : (
              <button type="button" className={styles.go} onClick={toggle}>
                <span dir={dir}>{goLabel}</span>
              </button>
            ))}
          <Week today={today} streak={streak} label={strings.week} dir={dir} />
        </span>
      </section>

      {open && (
        <div className={styles.pop} dir={dir} role="dialog" aria-label={strings.title}>
          {episode && finished && seasonTwo ? (
            <>
              <SeasonTwoPanel
                seriesId={episode.seriesId}
                seriesTitle={seriesTitle}
                clock={seasonClock}
              />
              <div className={styles.acts} dir="ltr">
                <button
                  type="button"
                  className={`${styles.btn} ${styles.ghost}`}
                  onClick={() => setOpen(false)}
                >
                  {strings.close}
                </button>
              </div>
            </>
          ) : episode && finished ? (
            <>
              <h3>
                {episode.nextPassageId
                  ? strings.finishedHeading(episode.number)
                  : strings.seasonOver}
              </h3>
              {episode.nextPassageId && (
                <p className={styles.lead}>{strings.finishedSub(nextNumber)}</p>
              )}
              <p className={styles.question}>{episode.next[locale ?? "en"]}</p>
              {episode.nextPassageId && (
                <div className={styles.tomorrow}>
                  <Countdown />
                  <span className={styles.note}>{strings.countdownTo(nextNumber)}</span>
                </div>
              )}
              <Rail episode={episode} onPick={() => undefined} />
              <div className={styles.acts} dir="ltr">
                <button
                  type="button"
                  className={`${styles.btn} ${styles.ghost}`}
                  onClick={() => setOpen(false)}
                >
                  {strings.close}
                </button>
                {canRemind && <Bell passageId={episode.nextPassageId!} strings={strings} />}
                {episode.goOnNow && episode.nextPassageId && (
                  <GoOnNowLink
                    passageId={episode.nextPassageId}
                    number={nextNumber}
                    className={`${styles.btn} ${styles.ghost}`}
                  />
                )}
              </div>
            </>
          ) : (
            <>
              <h3>{episode ? strings.heading : strings.plainHeading}</h3>
              <p className={styles.lead}>
                {episode ? strings.intro(seriesTitle) : strings.plainIntro}
              </p>
              <div className={styles.steps}>
                {required.map((quest, index) => {
                  const state = rowState(quest);
                  return (
                    <div key={quest.slot} className={styles.step} data-state={state}>
                      <span className={styles.ic}>{state === "done" ? "✓" : index + 1}</span>
                      {name(quest)}
                      <span className={styles.min}>
                        {state === "done"
                          ? strings.done
                          : quest.today
                            ? t.today.minutes.replace("{n}", String(quest.today.minutes))
                            : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
              {episode && (
                <>
                  <p className={styles.label}>{strings.season(episode.total)}</p>
                  <Rail
                    episode={episode}
                    onPick={(entry) => setNote(episodeNote(entry, episode, strings, left))}
                  />
                  <div className={styles.why}>{note ?? strings.pick}</div>
                  <div className={styles.feats}>
                    {strings.feats.map((line) => (
                      <div key={line} className={styles.feat}>
                        <i />
                        {line}
                      </div>
                    ))}
                  </div>
                </>
              )}
              <div className={styles.acts} dir="ltr">
                <button
                  type="button"
                  className={`${styles.btn} ${styles.ghost}`}
                  onClick={() => setOpen(false)}
                >
                  {strings.later}
                </button>
                {current?.today && (
                  <Link href={current.today.href} className={`${styles.btn} ${styles.primary}`}>
                    {dir === "rtl" ? "← " : ""}
                    <span dir={dir}>
                      {episode ? strings.continueEp(episode.number) : strings.go}
                    </span>
                    {dir === "rtl" ? "" : " →"}
                  </Link>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
