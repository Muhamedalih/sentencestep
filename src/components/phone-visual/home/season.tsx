"use client";

import Link from "next/link";

import { MapIcon } from "@/components/home-maps/icons";
import { useLocale } from "@/components/providers/locale-provider";
import {
  stopStates,
  type EpisodeNodeState,
  type MapSeries,
  type MapStop,
} from "@/lib/home-maps/model";
import { homeMapsStrings } from "@/lib/home-maps/strings";
import { sceneUrl } from "@/lib/phone-visual/scene-url";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import { PvIcon } from "../icons";
import { DoneTick, pv } from "../ui";
import styles from "./home.module.css";

/** How far an episode stands from the middle, in hundredths of the road's width. */
const SWING = 23.5;

type Look = "done" | "now" | "open" | "off";

interface Point {
  /** In hundredths of the width. */
  x: number;
  y: number;
  index: number;
  stop?: MapStop;
}

/** Where every episode and every stop stands, from the top. */
function layOut(count: number, now: number, stops: readonly (MapStop | null)[]) {
  const points: Point[] = [];
  let y = 64;
  for (let index = 0; index < count; index += 1) {
    const side = index % 2 ? 1 : -1;
    const wide = index === now;
    const stop = index < count - 1 ? (stops[index] ?? null) : null;
    if (wide) y += 14;
    points.push({ x: 50 + side * SWING, y, index });
    y += (wide ? 16 : 0) + (stop ? 132 : 106);
    if (stop) points.push({ x: 50 - side * SWING * 0.05, y: y - 68, index, stop });
  }
  return { points, height: y - 46 };
}

/**
 * A season as the road the learner knows (permission phoneVisual): its episodes as round drawings, the
 * finished ones ringed in green, the next one bigger, and the small free stops between them.
 */
export function SeasonRoad({
  series,
  states,
  stops,
  goOnNow = false,
  onPick,
}: {
  series: MapSeries;
  states: readonly EpisodeNodeState[];
  stops: readonly (MapStop | null)[];
  /** A subscriber's next episode opens now instead of tomorrow (TodayEpisode.goOnNow). */
  goOnNow?: boolean;
  onPick: (number: number) => void;
}) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).stage;
  const map = homeMapsStrings(locale);
  const begun = states.some((state) => state === "done" || state === "today");
  const looks = states.map((state): Look => {
    if (state === "done") return "done";
    if (state === "today") return "now";
    if (state === "start") return begun ? "now" : "open";
    return state === "tomorrow" && goOnNow ? "open" : "off";
  });
  const now = looks.indexOf("now");
  const walked = looks.filter((look) => look === "done").length;
  const { points, height } = layOut(series.episodes.length, now, stops);
  const stopLook = stopStates(stops, states);

  const line = (index: number, state: EpisodeNodeState): string => {
    if (state === "done") return s.stateDone;
    if (state === "today") return s.stateToday;
    if (state === "start") return begun ? s.stateNext : map.start;
    if (state === "tomorrow") return goOnNow ? s.stateNow : s.stateTomorrow;
    if (state === "premium") return s.statePremium;
    return index === series.total - 1 ? map.finale : "";
  };

  return (
    <div className={styles.season} style={{ height }}>
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true">
        {points.slice(0, -1).map((a, at) => {
          const b = points[at + 1]!;
          const bend = (b.y - a.y) * 0.5;
          return (
            <path
              key={at}
              d={`M${a.x} ${a.y}C${a.x} ${a.y + bend} ${b.x} ${b.y - bend} ${b.x} ${b.y}`}
              fill="none"
              stroke={a.index < walked && b.index <= walked ? "var(--pv-ok)" : "var(--pv-gt)"}
              strokeWidth="7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      {points.map((point) => {
        if (point.stop) {
          const { stop } = point;
          const look = stopLook[point.index]!;
          const name = map.stop[stop.kind];
          return (
            <span key={`stop-${stop.href}`}>
              <Link
                href={stop.href}
                prefetch={false}
                className={styles.stop}
                data-s={look}
                style={{ left: `${point.x}%`, top: point.y }}
                aria-label={`${name}: ${stop.title}`}
              >
                {look === "done" ? (
                  <PvIcon name="tick" size={21} width={3.2} />
                ) : stop.kind === "text" ? (
                  <PvIcon name="ear" size={21} />
                ) : (
                  <MapIcon name={stop.kind} size={21} />
                )}
              </Link>
              <span
                className={`${styles.label} ${pv.ar}`}
                data-off={look === "now" ? undefined : ""}
                style={{
                  top: point.y - 10,
                  ...(point.x < 50
                    ? { left: `calc(${point.x}% + 34px)` }
                    : { right: `calc(${100 - point.x}% + 34px)` }),
                }}
                aria-hidden="true"
              >
                {name}
              </span>
            </span>
          );
        }
        const episode = series.episodes[point.index]!;
        const state = states[point.index]!;
        const look = looks[point.index]!;
        const small = line(point.index, state);
        const name = s.episode(episode.number, series.total);
        // What is ahead keeps its name to itself; it is the season's own surprise.
        const hidden = state === "later" || (state === "tomorrow" && !goOnNow);
        const title = hidden ? map.episode(episode.number) : episode.title;
        const second = [hidden ? "" : map.episode(episode.number), small]
          .filter(Boolean)
          .join(" · ");
        const reach = look === "now" ? 70 : 58;
        return (
          <span key={episode.passageId}>
            <button
              type="button"
              className={styles.ep}
              data-s={look}
              style={{ left: `${point.x}%`, top: point.y }}
              aria-label={[name, hidden ? "" : episode.title, small].filter(Boolean).join(", ")}
              onClick={() => onPick(episode.number)}
            >
              <span>
                {/* eslint-disable-next-line @next/next/no-img-element -- a small drawn file of our own */}
                <img
                  src={sceneUrl(series.id, episode.number)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </span>
              {look === "done" ? (
                <span className={styles.mark}>
                  <DoneTick label={s.stateDone} />
                </span>
              ) : state === "premium" ? (
                <span className={styles.lock}>
                  <PvIcon name="lock" size={15} width={2} />
                </span>
              ) : null}
            </button>
            <span
              className={styles.label}
              data-off={look === "off" ? "" : undefined}
              style={{
                top: point.y - (second ? 21 : 11),
                width: `calc(${50 + SWING}% - ${reach + 14}px)`,
                ...(point.x < 50
                  ? { left: `calc(${point.x}% + ${reach}px)`, textAlign: "left" }
                  : { right: `calc(${100 - point.x}% + ${reach}px)`, textAlign: "right" }),
              }}
              aria-hidden="true"
            >
              <span dir="auto">{title}</span>
              {second && (
                <small>
                  <bdi dir="auto">{second}</bdi>
                </small>
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}
