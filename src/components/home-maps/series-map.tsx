"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";

import { taskName } from "@/components/home-cards/episode-corner";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { taskCopy } from "@/components/today/task-copy";
import type { DailyQuestsPayload } from "@/lib/features/quests";
import type { SeriesMapData } from "@/lib/home-maps/load";
import {
  MAP_LEVELS,
  episodeStates,
  levelSeries,
  stopStates,
  type EpisodeNodeState,
  type MapLevel,
  type MapSeries,
  type MapStop,
} from "@/lib/home-maps/model";
import { homeMapsStrings, stopsEditorStrings, type HomeMapsStrings } from "@/lib/home-maps/strings";
import { cefrLevelCode } from "@/lib/levels";
import { SERIES_ART } from "@/lib/passages/series-art";
import { holdUntilTasksDone } from "@/lib/today/episode";
import { episodeCornerStrings } from "@/lib/today/episode-strings";
import { requiredQuests } from "@/lib/today/quests";

import { EpisodeSheet, type SheetTask } from "./episode-sheet";
import styles from "./home-maps.module.css";
import { MapIcon } from "./icons";
import { StopsEditor } from "./stops-editor";

/** The drawing is made on a map 342 wide; on a wider or narrower phone the places stretch with it. */
const WIDTH = 342;
const X = [62, 262, 78, 274, 62, 262, 165];
const FIRST_Y = 58;
const PITCH_WITH_STOPS = 172;
const PITCH = 122;
const pct = (x: number) => `${((x / WIDTH) * 100).toFixed(2)}%`;

/** The drawn scene of an episode, one small file each, so the page's own code does not carry them. */
export const sceneUrl = (seriesId: string, number: number) =>
  `/series-scenes/${seriesId}-${number}.svg`;

export function Cover({ seriesId, view = "20 60 160 220" }: { seriesId: string; view?: string }) {
  return (
    <svg
      viewBox={view}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: SERIES_ART[seriesId] ?? "" }}
    />
  );
}

/** The ring around an episode: one piece per task of the day. */
function TaskRing({ size, done, color }: { size: number; done: number; color: string }) {
  const radius = size / 2 - 3;
  const length = 2 * Math.PI * radius;
  const piece = length / 3;
  const gap = 9;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <circle
          key={index}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeLinecap="round"
          strokeWidth="5"
          stroke={index < done ? color : "var(--m-ring)"}
          strokeDasharray={`${(piece - gap).toFixed(2)} ${(length - piece + gap).toFixed(2)}`}
          strokeDashoffset={(-index * piece - gap / 2).toFixed(2)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      ))}
    </svg>
  );
}

function nodeText(
  series: MapSeries,
  index: number,
  state: EpisodeNodeState,
  tasksDone: number,
  s: HomeMapsStrings,
  goOnNow: boolean,
): { title: string; line: string } {
  const episode = series.episodes[index]!;
  const name = s.episode(episode.number);
  // A subscriber need not wait for tomorrow: the next episode opens now (TodayEpisode.goOnNow).
  const wait = goOnNow ? s.openNow : s.tomorrow;
  if (state === "done") return { title: episode.title, line: `${name} · ${s.finished}` };
  if (state === "today")
    return { title: episode.title, line: `${name} · ${s.tasksLeft(3 - tasksDone)}` };
  if (state === "start") return { title: episode.title, line: `${name} · ${s.tasksLeft(3)}` };
  if (state === "premium") return { title: episode.title, line: `${name} · ${s.premium}` };
  if (episode.number === series.total)
    return { title: s.finale, line: state === "tomorrow" ? wait : name };
  return { title: name, line: state === "tomorrow" ? wait : "" };
}

/** One series as a path: seven drawn circles, with a small free stop between each two when there are any. */
function SeriesPath({
  series,
  states,
  stops,
  tasksDone,
  opensAll,
  goOnNow = false,
  onPick,
}: {
  series: MapSeries;
  states: EpisodeNodeState[];
  stops: (MapStop | null)[];
  tasksDone: number;
  opensAll: boolean;
  goOnNow?: boolean;
  onPick: (number: number) => void;
}) {
  const { locale } = useLocale();
  const s = homeMapsStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const pitch = stops.length > 0 ? PITCH_WITH_STOPS : PITCH;
  const y = (index: number) => FIRST_Y + index * pitch;
  const count = series.episodes.length;
  const height = y(count - 1) + 104;
  const stopState = stopStates(stops, states);

  return (
    <div className={styles.map} style={{ height }}>
      <svg viewBox={`0 0 ${WIDTH} ${height}`} preserveAspectRatio="none" aria-hidden="true">
        {series.episodes.slice(1).map((episode, index) => (
          <path
            key={episode.passageId}
            d={`M${X[index]} ${y(index)}C${X[index]} ${y(index) + pitch * 0.62} ${X[index + 1]} ${y(index + 1) - pitch * 0.62} ${X[index + 1]} ${y(index + 1)}`}
            fill="none"
            stroke={states[index] === "done" ? "var(--m-ok)" : "var(--m-dots)"}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1 10"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {stops.slice(0, count - 1).map((stop, index) => {
        if (!stop) return null;
        const middle = (X[index]! + X[index + 1]!) / 2;
        const top = y(index) + pitch / 2;
        const state = stopState[index]!;
        const note =
          state === "now"
            ? ` · ${s.today}`
            : state === "done" || opensAll || !stop.isFree
              ? ""
              : ` · ${s.free}`;
        const side: CSSProperties =
          X[index]! < X[index + 1]!
            ? { left: `calc(${pct(middle)} + 36px)` }
            : { right: `calc(${pct(WIDTH - middle)} + 36px)` };
        return (
          <span key={stop.href}>
            <Link
              href={stop.href}
              prefetch={false}
              className={styles.stop}
              data-state={state}
              style={{ left: pct(middle), top }}
              aria-label={`${s.stop[stop.kind]}: ${stop.title}`}
            >
              <MapIcon name={state === "done" ? "check" : stop.kind} />
            </Link>
            <span
              className={styles.pathStopLabel}
              dir={dir}
              style={{ top, ...side }}
              aria-hidden="true"
            >
              {s.stop[stop.kind]}
              {note}
            </span>
          </span>
        );
      })}
      {series.episodes.map((episode, index) => {
        const state = states[index]!;
        const open = state === "today" || state === "start";
        const locked =
          state === "premium" || state === "later" || (state === "tomorrow" && !goOnNow);
        const size = open || state === "premium" ? 106 : 90;
        const text = nodeText(series, index, state, tasksDone, s, goOnNow);
        const center = X[index] === 165;
        const left = X[index]! < 165;
        const place: CSSProperties = center
          ? { left: pct(X[index]!), top: y(index) + size / 2 + 7 }
          : left
            ? { left: `calc(${pct(X[index]!)} + ${open ? 74 : 64}px)`, top: y(index) - 5 }
            : { right: `calc(${pct(WIDTH - X[index]!)} + ${open ? 74 : 64}px)`, top: y(index) - 5 };
        return (
          <span key={episode.passageId}>
            <button
              type="button"
              className={styles.node}
              data-off={locked ? "" : undefined}
              style={{ left: pct(X[index]!), top: y(index), width: size, height: size }}
              aria-label={[...new Set([s.episode(episode.number), text.title, text.line])]
                .filter(Boolean)
                .join(", ")}
              onClick={() => onPick(episode.number)}
            >
              {open && <span className={styles.halo} />}
              <TaskRing
                size={size}
                done={state === "done" ? 3 : state === "today" ? tasksDone : 0}
                color={state === "done" ? "var(--m-ok)" : "var(--m-red)"}
              />
              <span className={styles.pic}>
                {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
                <img
                  src={sceneUrl(series.id, episode.number)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </span>
              {locked && (
                <span className={styles.lock}>
                  <MapIcon name="lock" size={19} />
                </span>
              )}
              {state === "done" && (
                <span className={styles.tick}>
                  <MapIcon name="check" size={14} />
                </span>
              )}
              {open && (
                <em className={styles.pill} data-red="">
                  {state === "today" ? s.today : s.start}
                </em>
              )}
            </button>
            <span
              className={styles.label}
              dir={dir}
              data-side={center ? "center" : left ? "left" : "right"}
              data-off={locked ? "" : undefined}
              style={place}
              aria-hidden="true"
            >
              <b>{text.title}</b>
              <span>{text.line}</span>
            </span>
          </span>
        );
      })}
    </div>
  );
}

/**
 * The series half of the phone's Home (permission phoneTwoMaps): the day's box, with the level picker
 * inside it, then the level's series as a path. The learner's own level (from Settings) is always what
 * opens; another level picked in the box is only looked at, and nothing is saved. Tapping the box or an
 * episode opens its sheet (its three tasks and one button). The day's tasks and links are the ones the
 * strip on the other Home shows.
 */
export function SeriesMap({
  quests,
  data,
}: {
  /** The day's tasks, or null on a day without Today's tasks (the page then shows the usual tasks box above). */
  quests: DailyQuestsPayload | null;
  data: SeriesMapData;
}) {
  const { t, locale } = useLocale();
  const { rollouts } = useFeatures();
  const s = homeMapsStrings(locale);
  const corner = episodeCornerStrings(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";
  const [level, setLevel] = useState<MapLevel>(data.own);
  const [picking, setPicking] = useState(false);
  const [unfolded, setUnfolded] = useState<string | null>(null);
  const [editing, setEditing] = useState<MapSeries | null>(null);
  const [sheet, setSheet] = useState<{ seriesId: string; number: number } | "day" | null>(null);

  const required = requiredQuests(quests?.quests ?? []);
  const tasksDone = required.filter((quest) => quest.completed).length;
  const current = required.find((quest) => !quest.completed) ?? null;
  const episode = quests?.episode
    ? holdUntilTasksDone(quests.episode, tasksDone < required.length)
    : null;
  const own = level === data.own;
  const day = own ? episode : null;
  const { active, rest } = levelSeries(data.series, level, day?.seriesId ?? null);
  const states = active ? episodeStates(active, day, data.opensAll) : [];
  const dayBox = own && quests !== null;

  const tasks: SheetTask[] = required.map((quest) => ({
    key: String(quest.slot),
    name: taskName(quest, episode, corner, (one) =>
      one.today
        ? taskCopy(t.today, one.today, { locale, tidy: rollouts.todayTidy }).title
        : one.type,
    ),
    href: quest.today?.href ?? null,
    minutes: quest.today?.minutes ?? null,
    state: quest.completed ? "done" : quest === current ? "now" : "idle",
  }));
  const minutes = required.reduce((sum, quest) => sum + (quest.today?.minutes ?? 0), 0);

  // What the box is about: the day, or (a level being looked at) the next episode of its first series.
  const turn = Math.max(
    0,
    states.findIndex((state) => state !== "done"),
  );
  const shown = active?.episodes[turn] ?? null;
  const title = dayBox && !day ? corner.title : (active?.title ?? corner.title);
  let line = "";
  if (day) {
    const name = active?.episodes[day.number - 1]?.title ?? "";
    line = [
      s.episodeOf(day.number, day.total),
      name,
      day.finished
        ? day.nextPassageId
          ? day.goOnNow
            ? corner.goNow(day.number + 1)
            : corner.goTomorrow(day.number + 1)
          : corner.seasonOver
        : corner.about(minutes),
    ]
      .filter(Boolean)
      .join(" · ");
  } else if (dayBox) line = corner.about(minutes);
  else if (shown && active) {
    line = `${s.episodeOf(shown.number, active.total)} · ${
      states[turn] === "premium" ? s.premium : shown.title
    }`;
  }
  const pills: { name: string; state: "done" | "now" | "idle" }[] = dayBox
    ? tasks
    : s.tasks.map((name, index) => ({
        name,
        state: index === 0 && states[turn] === "start" ? "now" : "idle",
      }));
  const ringDone = dayBox ? tasksDone : 0;
  const ringTotal = dayBox ? required.length : 3;
  const ringLength = 2 * Math.PI * 18;

  const openBox = () => {
    if (dayBox) setSheet("day");
    else if (active && shown) setSheet({ seriesId: active.id, number: shown.number });
  };
  const choose = (next: MapLevel) => {
    setLevel(next);
    setPicking(false);
    setUnfolded(null);
  };
  const pickEpisode = (series: MapSeries) => (number: number) =>
    setSheet(
      day && day.seriesId === series.id && day.number === number
        ? "day"
        : { seriesId: series.id, number },
    );

  const sheetSeries =
    sheet === "day"
      ? day
        ? active
        : null
      : sheet
        ? (data.series.find((series) => series.id === sheet.seriesId) ?? null)
        : null;
  const sheetNumber = sheet === "day" ? (day?.number ?? 0) : (sheet?.number ?? 0);

  const arrange = (series: MapSeries) =>
    data.canArrange && (
      <button type="button" className={styles.arrange} dir={dir} onClick={() => setEditing(series)}>
        {stopsEditorStrings(locale).open}
      </button>
    );

  const finishedCount = (series: MapSeries) => series.episodes.filter((one) => one.done).length;
  const heading = (series: MapSeries) =>
    !own && finishedCount(series) === 0 && series.episodes[0]?.isFree && !data.opensAll
      ? s.firstFree
      : s.finishedOf(states.filter((state) => state === "done").length, series.total);

  const levelPick = picking && (
    <div className={styles.pick} role="group" aria-label={s.pickLevel}>
      {MAP_LEVELS.map((one) => (
        <button key={one} type="button" aria-pressed={one === level} onClick={() => choose(one)}>
          <b>{cefrLevelCode(one)}</b>
          <small dir="auto">
            {one === data.own
              ? s.yourLevel
              : s.seriesCount(data.series.filter((series) => series.level === one).length)}
          </small>
        </button>
      ))}
    </div>
  );

  // Permission homeBanners: the day's box as one coloured banner (option C of the 2026-12-16 mock-up).
  const tag = own ? (day ? corner.top.chip : corner.chip) : s.browsing;
  const bannerEpisode = day
    ? day.finished && day.nextPassageId
      ? day.number + 1
      : day.number
    : (shown?.number ?? null);
  const banner = (
    <section className={styles.duo} data-tone="series" dir={dir}>
      {active && (
        <span className={styles.duoArt}>
          <Cover seriesId={active.id} view="22 130 156 117" />
        </span>
      )}
      <div className={styles.duoRow}>
        <div className={styles.duoText}>
          <div className={styles.duoEye}>
            <button
              type="button"
              className={styles.duoChip}
              aria-expanded={picking}
              aria-label={`${s.pickLevel}: ${cefrLevelCode(level)}`}
              onClick={() => setPicking((was) => !was)}
            >
              {cefrLevelCode(level)}
              <MapIcon name="down" size={12} />
            </button>
            <span className={styles.tag}>{tag}</span>
            {active && bannerEpisode ? (
              <span>{s.episodeOf(bannerEpisode, active.total)}</span>
            ) : null}
          </div>
          <button type="button" className={styles.duoMain} onClick={openBox}>
            <b className={styles.duoTitle}>{title}</b>
            <span className={styles.duoSub} aria-hidden="true">
              {pills.map((pill, index) => (
                <span key={`${index}-${pill.name}`} data-state={pill.state}>
                  <i>{pill.state === "done" ? <MapIcon name="check" size={10} /> : index + 1}</i>
                  {pill.name}
                </span>
              ))}
            </span>
          </button>
        </div>
        <button
          type="button"
          className={styles.duoGo}
          aria-label={[title, line].filter(Boolean).join(", ")}
          onClick={openBox}
        >
          <MapIcon name="book" size={24} />
        </button>
      </div>
      {levelPick}
    </section>
  );

  return (
    <>
      {rollouts.homeBanners ? (
        banner
      ) : (
        <section className={styles.strip} dir={dir} data-browsing={own ? undefined : ""}>
          {active && (
            <span className={styles.art}>
              <Cover seriesId={active.id} view="22 130 156 117" />
            </span>
          )}
          <div className={styles.head}>
            <span className={styles.tag}>
              {own ? (day ? corner.top.chip : corner.chip) : s.browsing}
            </span>
            <button
              type="button"
              className={styles.levelChip}
              aria-expanded={picking}
              aria-label={`${s.pickLevel}: ${cefrLevelCode(level)}`}
              onClick={() => setPicking((was) => !was)}
            >
              <MapIcon name="down" size={14} />
              {cefrLevelCode(level)}
            </button>
          </div>
          {levelPick}
          <button type="button" className={styles.row} onClick={openBox}>
            {active && (
              <span className={styles.cov}>
                <Cover seriesId={active.id} />
              </span>
            )}
            <span className={styles.meta}>
              <b>{title}</b>
              <span>{line}</span>
            </span>
            <span className={styles.dayRing} dir="ltr">
              <svg viewBox="0 0 42 42" aria-hidden="true">
                <circle
                  cx="21"
                  cy="21"
                  r="18"
                  fill="none"
                  stroke="var(--lu-strip-ring-track,#34363d)"
                  strokeWidth="3"
                />
                {ringDone > 0 && (
                  <circle
                    cx="21"
                    cy="21"
                    r="18"
                    fill="none"
                    stroke="#4cb868"
                    strokeWidth="3"
                    strokeDasharray={`${((ringLength * ringDone) / Math.max(1, ringTotal)).toFixed(1)} ${ringLength.toFixed(1)}`}
                    transform="rotate(-90 21 21)"
                  />
                )}
              </svg>
              <span style={{ position: "relative" }}>
                {ringDone}/{ringTotal}
              </span>
            </span>
          </button>
          <div className={styles.pills} aria-hidden="true">
            {pills.map((pill, index) => (
              <span key={`${index}-${pill.name}`} data-state={pill.state}>
                <b>{pill.state === "done" ? "✓" : index + 1}</b>
                <em>{pill.name}</em>
              </span>
            ))}
          </div>
        </section>
      )}

      {!own && (
        <button type="button" className={styles.back} dir={dir} onClick={() => choose(data.own)}>
          {s.back} <bdi dir="ltr">{cefrLevelCode(data.own)}</bdi>
        </button>
      )}

      {active && (
        <>
          <div className={styles.unit} dir={dir}>
            <span className={styles.cov}>
              <Cover seriesId={active.id} />
            </span>
            <span>
              <b>{active.title}</b>
              <small>{heading(active)}</small>
            </span>
            <span className={styles.cefr}>{active.cefr}</span>
          </div>
          {arrange(active)}
          <SeriesPath
            series={active}
            states={states}
            stops={data.stops[active.id] ?? []}
            tasksDone={day ? tasksDone : 0}
            opensAll={data.opensAll}
            goOnNow={Boolean(day?.goOnNow && day.seriesId === active.id)}
            onPick={pickEpisode(active)}
          />
        </>
      )}
      {rest.map((series) => {
        const open = unfolded === series.id;
        const finished = finishedCount(series) === series.episodes.length;
        return (
          <div key={series.id}>
            <button
              type="button"
              className={`${styles.unit} ${styles.folded}`}
              dir={dir}
              aria-expanded={open}
              onClick={() => setUnfolded(open ? null : series.id)}
            >
              <span className={styles.cov}>
                <Cover seriesId={series.id} />
              </span>
              <span>
                <b>{series.title}</b>
                <small>{finished ? s.seriesDone : s.episodes(series.total)}</small>
              </span>
              <span className={styles.cefr}>{series.cefr}</span>
              <i>
                <MapIcon name="down" size={16} />
              </i>
            </button>
            {open && arrange(series)}
            {open && (
              <SeriesPath
                series={series}
                states={episodeStates(series, null, data.opensAll)}
                stops={data.stops[series.id] ?? []}
                tasksDone={0}
                opensAll={data.opensAll}
                onPick={pickEpisode(series)}
              />
            )}
          </div>
        );
      })}

      {editing && <StopsEditor series={editing} onClose={() => setEditing(null)} />}
      {sheet && (
        <EpisodeSheet
          series={sheetSeries}
          number={sheetNumber}
          state={
            sheetSeries
              ? (episodeStates(
                  sheetSeries,
                  day && day.seriesId === sheetSeries.id ? day : null,
                  data.opensAll,
                )[sheetSeries.episodes.findIndex((one) => one.number === sheetNumber)] ?? "later")
              : "today"
          }
          dayTasks={sheet === "day" ? tasks : null}
          day={sheet === "day" ? day : null}
          onClose={() => setSheet(null)}
        />
      )}
    </>
  );
}
