"use client";

import type { CSSProperties } from "react";

import { MapIcon } from "@/components/home-maps/icons";
import type { StopState } from "@/components/home-maps/path-items";
import {
  FIRST,
  GAP,
  NOW_ATTR,
  NOW_ROOM,
  SWAY,
  WIDTH,
  pct,
} from "@/components/home-maps/words-path";
import { useRoadStrings } from "./use-road-strings";
import path from "@/components/home-maps/words-path.module.css";
import { JumpIcon } from "@/components/road-jump/icons";
import { HOP_ATTR } from "@/components/road-jump/leap";
import { JumpSpot } from "@/components/road-jump/levels";
import levels from "@/components/road-jump/levels.module.css";
import { useLocale } from "@/components/providers/locale-provider";
import { TopicPicture } from "@/components/words/map/map-parts";
import { StagePartArt, stagePartTones } from "@/components/words/word-cover-scenes-stages";
import { freeStrings } from "@/lib/core-1000/free-strings";
import type { CorePart } from "@/lib/core-1000/model";
import type { RoadPlace, RoadStop } from "@/lib/core-1000/one-road";
import { wordsPathStrings } from "@/lib/home-maps/path-strings";
import type { WordGroupSummary } from "@/types/word-lists";

import { useWordsRoad } from "./use-words-road";
import styles from "./words-road.module.css";

export interface PartStop extends RoadStop {
  title: string;
  state: StopState;
}

export interface PartTopic {
  group: WordGroupSummary;
  title: string;
  /** Every word known: learned, or some of them only counted by the test. */
  state: "done" | "skipped" | "open";
}

type RoadItem =
  | { kind: "set"; place: RoadPlace }
  | { kind: "stop"; stop: PartStop; before: RoadPlace }
  | { kind: "topic"; topic: PartTopic; before: RoadPlace }
  | { kind: "cup"; cup: StageCup; before: RoadPlace };

/** The end of a stage (permission wordsJumps): how it was passed, in words. */
export interface StageCup {
  state: "done" | "skip" | "open";
  title: string;
  note: string;
}

/** A jumped stage keeps its own colour, whole, with two arrows and never a tick (permission wordsJumps). */
const ownColours = (tone: string) => ({
  "--wp-skip": `color-mix(in oklab, ${tone} 78%, #fff 4%)`,
  "--wp-skip-edge": `color-mix(in oklab, ${tone} 48%, #07070a)`,
  "--wp-skip-ink": "#fff",
  "--wp-skip-road": `color-mix(in oklab, ${tone} 46%, var(--background))`,
  "--wp-stop-skip": `color-mix(in oklab, ${tone} 26%, var(--background))`,
  "--wp-stop-skip-edge": `color-mix(in oklab, ${tone} 78%, #fff 4%)`,
  "--wp-stop-skip-ink": "var(--foreground)",
});

/**
 * One part of a stage on the phone's words road, drawn as a topic of the winding road is (words-path.tsx,
 * the same measures and classes), after reports/words-map-mockup-2026-12-22: the banner in the colour of
 * the part's own drawing, its five sets of five words, a grammar stop after the second and the fourth, and
 * the topics that share its words as small pictures at the end. A part the level test counted keeps its
 * whole shape, in iris with two arrows.
 */
export function RoadPart({
  part,
  places,
  stops,
  topics,
  jump,
  cup,
  onSet,
  onList,
  onStop,
  onTopic,
}: {
  part: CorePart;
  places: readonly RoadPlace[];
  stops: readonly PartStop[];
  topics: readonly PartTopic[];
  /** Permission wordsJumps: its first set is where the learner may jump to. */
  jump?: { label: string; onJump: () => void };
  /** Permission wordsJumps, on a stage's last part. Null on the others; absent while it is closed. */
  cup?: StageCup | null;
  onSet: (place: RoadPlace) => void;
  onList: () => void;
  onStop: (stop: PartStop) => void;
  onTopic: (topic: PartTopic) => void;
}) {
  const { locale } = useLocale();
  const s = wordsPathStrings(locale);
  const r = useRoadStrings();
  const { order } = useWordsRoad();
  const ar = locale === "ar";
  const dir = ar ? "rtl" : "ltr";

  const items: RoadItem[] = [];
  for (const place of places) {
    items.push({ kind: "set", place });
    for (const stop of stops)
      if (stop.after === place.set.n) items.push({ kind: "stop", stop, before: place });
  }
  const end = places.at(-1)!;
  for (const topic of topics) items.push({ kind: "topic", topic, before: end });
  if (cup) items.push({ kind: "cup", cup, before: end });

  let y = FIRST - GAP;
  const spots = items.map((item, index) => {
    // The learner's place has a bubble over it: more room, and more still right under the banner.
    const now = item.kind === "set" && item.place.state === "now";
    const room = now ? (index === 0 ? 92 : NOW_ROOM) : jump && index === 0 ? 80 : 0;
    y += GAP + room;
    return { x: WIDTH / 2 + (item.kind === "cup" ? 0 : SWAY[index % SWAY.length]!), y };
  });
  const height = (spots.at(-1)?.y ?? 0) + 62;

  const known = places.filter((place) => place.state === "done" || place.state === "skip").length;
  const skipped = places.some((place) => place.state === "skip");
  const now = places.find((place) => place.state === "now") ?? null;
  const shut = places.every((place) => place.locked);
  const freeFirst = !shut && places.some((place) => place.locked);
  const line =
    known === places.length
      ? skipped
        ? r.partSkipped
        : s.topicDone
      : now
        ? s.partOfTopic(now.set.n, places.length)
        : r.partCount(places.length);
  const name = ar ? part.titleAr : part.title;
  const tones = stagePartTones(part.stage, part.n, order);

  return (
    <section
      className={path.topic}
      style={
        {
          "--tc": tones.main,
          ...(cup !== undefined ? ownColours(tones.main) : {}),
        } as CSSProperties
      }
      data-wr-part={`${part.stage}-${part.n}`}
    >
      <header
        className={path.unit}
        data-part=""
        data-locked={shut && known < places.length ? "" : undefined}
        dir={dir}
      >
        {shut && known < places.length ? (
          <span className={path.chip}>{s.premium}</span>
        ) : freeFirst ? (
          <span className={path.chip}>{r.freeWords}</span>
        ) : null}
        <span className={path.cover}>
          <StagePartArt stage={part.stage} part={part.n} order={order} />
        </span>
        <div className={path.unitText}>
          <b className={styles.partTitle} dir="ltr">
            {part.title}
          </b>
          <small>
            <bdi>{line}</bdi>
            {ar && <span dir="rtl"> · {part.titleAr}</span>}
          </small>
          <span className={path.bar} data-skip={skipped && cup === undefined ? "" : undefined}>
            <i style={{ width: `${(known / places.length) * 100}%` }} />
          </span>
        </div>
        <button
          type="button"
          className={path.unitGo}
          aria-label={`${s.wordList}: ${name}`}
          onClick={onList}
        >
          {shut && known < places.length ? (
            <MapIcon name="lock" size={18} />
          ) : (
            <MapIcon name="words" size={20} />
          )}
        </button>
      </header>

      <div className={path.road} style={{ height }}>
        <svg viewBox={`0 0 ${WIDTH} ${height}`} preserveAspectRatio="none" aria-hidden="true">
          {spots.slice(1).map((to, index) => {
            const from = spots[index]!;
            const item = items[index]!;
            // A stretch of road takes the colour of the set it leaves.
            const state = (item.kind === "set" ? item.place : item.before).state;
            const mid = (from.y + to.y) / 2;
            return (
              <path
                key={index}
                d={`M${from.x} ${from.y}C${from.x} ${mid} ${to.x} ${mid} ${to.x} ${to.y}`}
                className={path.track}
                data-lit={state === "done" ? "" : undefined}
                data-skip={state === "skip" ? "" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {items.map((item, index) => {
          const { x, y: top } = spots[index]!;
          const at = { left: pct(x), top };
          // A label stands on the side of the road with more room (in the middle, away from the next bend).
          const right = x < WIDTH / 2 || (x === WIDTH / 2 && SWAY[(index + 1) % SWAY.length]! < 0);
          const label = (title: string, note: string, english: boolean) => (
            <span
              className={styles.label}
              style={
                right
                  ? { left: `calc(${pct(x)} + 42px)`, right: 0, top, textAlign: "left" }
                  : { right: `calc(${pct(WIDTH - x)} + 42px)`, left: 0, top, textAlign: "right" }
              }
              dir={dir}
              aria-hidden="true"
            >
              <b dir={english ? "ltr" : undefined}>{title}</b>
              {note}
            </span>
          );

          if (item.kind === "stop") {
            const { stop, before } = item;
            const look =
              before.state === "skip" && stop.state !== "done" && stop.state !== "off"
                ? "passed"
                : stop.state;
            return (
              <span key={`stop-${stop.topicId}-${stop.n}`}>
                <button
                  type="button"
                  className={path.stop}
                  data-state={look}
                  style={at}
                  aria-label={`${s.stopTitle}: ${stop.title}`}
                  onClick={() => onStop(stop)}
                >
                  <span>Aa</span>
                </button>
                {label(
                  stop.title,
                  stop.state === "done"
                    ? `${s.stopTitle} ✓`
                    : stop.state === "off"
                      ? s.stopAfter(stop.after)
                      : s.stopTitle,
                  true,
                )}
              </span>
            );
          }

          if (item.kind === "cup") {
            const { state, title, note } = item.cup;
            return (
              <span key="cup">
                <span className={levels.cup} data-state={state} style={at} {...{ [HOP_ATTR]: "" }}>
                  <JumpIcon name="cup" size={36} />
                </span>
                {label(title, note, !ar)}
              </span>
            );
          }

          if (item.kind === "topic") {
            const { group, title, state } = item.topic;
            const note =
              state === "done"
                ? r.stationDone
                : state === "skipped"
                  ? r.stationSkipped
                  : r.extraTopic;
            return (
              <span key={group.id}>
                <button
                  type="button"
                  className={styles.topicPic}
                  style={at}
                  aria-label={`${title}: ${note}`}
                  onClick={() => onTopic(item.topic)}
                >
                  <span className={path.face}>
                    <TopicPicture
                      topic={{
                        title: group.title,
                        level: group.level,
                        coverUrl: group.coverUrl ?? null,
                      }}
                    />
                  </span>
                </button>
                {label(title, note, !ar)}
              </span>
            );
          }

          const { place } = item;
          const { set, state } = place;
          if (jump && index === 0)
            return (
              <JumpSpot
                key={set.n}
                left={pct(x)}
                top={top}
                tone={tones.main}
                label={jump.label}
                onJump={jump.onJump}
              />
            );
          return (
            <span key={set.n}>
              <button
                type="button"
                className={path.node}
                data-state={state}
                data-shut={place.locked ? "" : undefined}
                style={at}
                aria-label={`${name}, ${s.part(set.n)}: ${set.words
                  .map((word) => word.word)
                  .join(", ")}`}
                onClick={() => onSet(place)}
                {...{ [HOP_ATTR]: "" }}
                {...(state === "now" ? { [NOW_ATTR]: String(set.n) } : {})}
              >
                {state === "done" ? (
                  <MapIcon name="check" size={30} />
                ) : state === "skip" ? (
                  <MapIcon name="skip" size={28} />
                ) : state === "locked" ? (
                  <MapIcon name="lock" size={24} />
                ) : state === "now" ? (
                  <>
                    <span className={path.face}>
                      <StagePartArt stage={part.stage} part={part.n} order={order} />
                    </span>
                    <span className={path.badge}>
                      {place.locked ? <MapIcon name="lock" size={14} /> : set.n}
                    </span>
                  </>
                ) : (
                  set.n
                )}
              </button>
              {state === "now" && (
                <span className={path.bubble} style={{ left: pct(x), top: top - 58 }} dir={dir}>
                  {place.locked
                    ? r.yourPlace
                    : freeFirst
                      ? freeStrings(locale).bubble
                      : place.fresh.length < set.words.length
                        ? s.goOn
                        : s.start}
                  <small>{place.locked ? r.premium : s.partWords(set.n, place.fresh.length)}</small>
                </span>
              )}
            </span>
          );
        })}
      </div>
    </section>
  );
}
