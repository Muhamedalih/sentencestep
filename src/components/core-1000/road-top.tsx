"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { MapIcon } from "@/components/home-maps/icons";
import mapStyles from "@/components/home-maps/home-maps.module.css";
import path from "@/components/home-maps/words-path.module.css";
import { useLocale } from "@/components/providers/locale-provider";
import { LevelInfo, LevelTabs, WithLevels } from "@/components/road-jump/levels";
import type { RoadJumps } from "@/components/road-jump/use-road-jumps";
import { stagePartTones } from "@/components/words/word-cover-scenes-stages";
import type { CoreSet } from "@/lib/core-1000/model";
import { boxOfStage, firstOfBox, type RoadBox, type RoadPlace } from "@/lib/core-1000/one-road";
import { wordsPathStrings } from "@/lib/home-maps/path-strings";
import { homeMapsStrings } from "@/lib/home-maps/strings";
import { roadLevelCode } from "@/lib/levels";
import { stagesBefore } from "@/lib/road-jump/place";
import { jumpStrings } from "@/lib/road-jump/strings";

import { useRoadView } from "./use-road-view";
import { useWordsRoad } from "./use-words-road";
import { useRoadStrings } from "./use-road-strings";
import "./words-road-pin.css";
import styles from "./words-road.module.css";

/** A part of the road and its five places, for the line that names the part on screen. */
export interface TopPart {
  stage: number;
  part: number;
  places: readonly RoadPlace[];
}

/**
 * The top of the phone's words road: the green box of the older words map (level chip, words learned, the
 * begun parts as books, the next set), whole while the learner is at their place; one green line naming the
 * stage and part on screen while they look around; and «موضعك», which brings them back. The level chip
 * opens a small menu that moves along the same road.
 */
export function RoadTop({
  root,
  mine,
  learned,
  setsDone,
  parts,
  passed,
  jumps,
  after,
  more,
  onStart,
  registerToMine,
}: {
  /** The road under it. */
  root: HTMLElement | null;
  mine: CoreSet | null;
  learned: number;
  setsDone: number;
  parts: readonly TopPart[];
  /** Stages counted for the learner. */
  passed: number;
  /** Permission wordsJumps: the levels stand on top, and no menu opens. */
  jumps: RoadJumps;
  /** The topic to go on with after the stages. */
  after: string | null;
  /** The last rows of the level menu. */
  more: (close: () => void) => ReactNode;
  onStart: () => void;
  registerToMine: (toMine: () => void) => void;
}) {
  const { locale } = useLocale();
  const wordsRoad = useWordsRoad();
  const s = homeMapsStrings(locale);
  const r = useRoadStrings();
  const p = wordsPathStrings(locale);
  const ar = locale === "ar";
  const dir = ar ? "rtl" : "ltr";
  const top = useRef<HTMLDivElement>(null);
  const elsewhere = jumps.open && jumps.view !== jumps.own;
  const place = elsewhere
    ? `level-${jumps.view}`
    : mine
      ? `${mine.stage}-${mine.part}-${mine.n}`
      : "end";
  const { slim, away, part: seenKey, toMine } = useRoadView(root, top, place, elsewhere);
  const j = jumpStrings(locale);
  const [menu, setMenu] = useState(false);
  useEffect(() => registerToMine(toMine), [registerToMine, toMine]);
  useEffect(() => {
    if (!menu) return;
    const key = (event: KeyboardEvent) => event.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [menu]);

  const stageN = mine?.stage ?? wordsRoad.last;
  const own = boxOfStage(stageN, wordsRoad);
  const minePart = mine ? wordsRoad.stages[mine.stage - 1]!.parts[mine.part - 1]! : null;
  const partName = (stage: number, part: number) => {
    const one = wordsRoad.stages[stage - 1]!.parts[part - 1]!;
    return ar ? one.titleAr : one.title;
  };

  // Jumped over inside the learner's own level: what they chose to start from is not a jump.
  const jumped = jumps.open ? Math.max(0, passed - stagesBefore(own, wordsRoad)) * 100 : 0;

  const books = parts
    .map((one) => ({
      ...one,
      ratio: one.places.filter((spot) => spot.state === "done").length / one.places.length,
    }))
    .filter((one) => one.ratio > 0)
    .slice(-6);

  const seen =
    parts.find((one) => `${one.stage}-${one.part}` === seenKey) ??
    parts.find((one) => !jumps.open || boxOfStage(one.stage, wordsRoad) === jumps.view)!;
  const seenAfter = seenKey === "after";
  const known = seen.places.every((spot) => spot.state === "done" || spot.state === "skip");
  const seenState = known
    ? seen.places.some((spot) => spot.state === "skip")
      ? r.box.skipped
      : r.partDone
    : seen.places.some((spot) => spot.state === "now")
      ? r.box.here
      : seen.places.every((spot) => spot.locked)
        ? p.premium
        : r.box.later;

  const toLevel = (box: RoadBox) => {
    setMenu(false);
    if (box === own) return toMine();
    const line = root?.querySelector(`[data-wr-stage="${firstOfBox(box, wordsRoad)}"]`);
    if (!line) return;
    window.scrollTo({
      top: line.getBoundingClientRect().top + window.scrollY - 70,
      behavior: "instant",
    });
  };

  const chip = (box: RoadBox) =>
    jumps.open ? (
      <b className={`${mapStyles.duoChip} ${styles.level}`}>{roadLevelCode(box)}</b>
    ) : (
      <button
        type="button"
        className={mapStyles.duoChip}
        aria-haspopup="true"
        aria-expanded={menu}
        aria-label={`${s.pickLevel}: ${roadLevelCode(box)}`}
        onClick={() => setMenu((was) => !was)}
      >
        {roadLevelCode(box)}
        <MapIcon name="down" size={12} />
      </button>
    );

  return (
    <>
      <div ref={top} className={styles.top} data-slim={slim ? "" : undefined}>
        <div className={styles.full}>
          {jumps.open && (
            <LevelTabs
              view={jumps.view}
              own={jumps.own}
              finished={jumps.finished}
              onPick={(box) => (box === jumps.view && !elsewhere ? toMine() : jumps.setView(box))}
            />
          )}
          {elsewhere ? (
            <LevelInfo
              view={jumps.view}
              own={jumps.own}
              oneStageLeft={jumps.oneStageLeft}
              onJump={jumps.jumpLevel}
            />
          ) : (
            <section className={mapStyles.duo} data-tone="words" dir={dir}>
              <span className={mapStyles.duoShelf} aria-hidden="true">
                {books.map((one) => (
                  <i
                    key={`${one.stage}-${one.part}`}
                    style={{
                      background: stagePartTones(one.stage, one.part, wordsRoad.order).main,
                      height: Math.round(52 + 34 * one.ratio),
                    }}
                  />
                ))}
              </span>
              <div className={mapStyles.duoRow}>
                <div className={mapStyles.duoText}>
                  <div className={`${mapStyles.duoEye} ${styles.eye}`}>
                    {!jumps.open && chip(own)}
                    <span>
                      {!jumps.open
                        ? r.stageOf(stageN, wordsRoad.last)
                        : mine
                          ? `${r.stageOf(stageN, wordsRoad.last)} · ${ar ? wordsRoad.stages[stageN - 1]!.titleAr : wordsRoad.stages[stageN - 1]!.title}`
                          : j.topics}
                    </span>
                  </div>
                  <b className={mapStyles.duoTitle}>
                    {!mine && !jumps.open
                      ? r.allLearned
                      : learned > 0
                        ? `${learned} ${s.learned(learned)}`
                        : jumped > 0
                          ? j.jumped(jumped)
                          : r.startFirst}
                  </b>
                  <span className={mapStyles.duoSub}>
                    {[
                      setsDone > 0 ? s.parts(setsDone) : "",
                      mine && minePart
                        ? s.nextPart(mine.n, partName(mine.stage, mine.part))
                        : after
                          ? j.nextTopic(after)
                          : "",
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </div>
                {(mine || after) && (
                  <button
                    type="button"
                    className={mapStyles.duoGo}
                    aria-label={mine ? p.startPart(mine.n) : j.nextTopic(after!)}
                    onClick={onStart}
                  >
                    <MapIcon name="book" size={24} />
                  </button>
                )}
              </div>
            </section>
          )}
          {jumps.notice}
        </div>
        <div className={styles.slim} dir={dir} aria-hidden={!slim}>
          {chip(boxOfStage(seen.stage, wordsRoad))}
          <span>
            {seenAfter
              ? j.afterTitle
              : `${r.stage(seen.stage)} · ${partName(seen.stage, seen.part)}`}
          </span>
          <small>{seenAfter ? j.topics : seenState}</small>
        </div>
        {menu && (
          <>
            <div className={styles.menuVeil} onClick={() => setMenu(false)} aria-hidden="true" />
            <div className={styles.menu} data-slim={slim ? "" : undefined} dir={dir}>
              {wordsRoad.levels.map((box) => (
                <button
                  key={box}
                  type="button"
                  aria-current={box === own ? "true" : undefined}
                  onClick={() => toLevel(box)}
                >
                  <bdi dir="ltr">{roadLevelCode(box)}</bdi>
                  <small>
                    {box === own ? r.box.here : r.fromStage(firstOfBox(box, wordsRoad))}
                  </small>
                </button>
              ))}
              {more(() => setMenu(false))}
            </div>
          </>
        )}
      </div>
      {elsewhere && (
        <button
          type="button"
          className={`${path.jump} ${styles.jump}`}
          dir={dir}
          data-back-to-mine=""
          onClick={() => jumps.setView(jumps.own)}
        >
          <WithLevels text={j.backTo(roadLevelCode(jumps.own))} />
        </button>
      )}
      {mine && away && !elsewhere && (
        <button type="button" className={`${path.jump} ${styles.jump}`} dir={dir} onClick={toMine}>
          {away === "up" ? "↑" : "↓"} {p.jump(mine.n)}
        </button>
      )}
    </>
  );
}
