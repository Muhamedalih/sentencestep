"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

import { MapIcon } from "@/components/home-maps/icons";
import mapStyles from "@/components/home-maps/home-maps.module.css";
import path from "@/components/home-maps/words-path.module.css";
import { useLocale } from "@/components/providers/locale-provider";
import { stagePartTones } from "@/components/words/word-cover-scenes-stages";
import { CORE, type CoreSet } from "@/lib/core-1000/model";
import { BOX_STAGES, boxOfStage, type RoadBox, type RoadPlace } from "@/lib/core-1000/one-road";
import { roadStrings } from "@/lib/core-1000/road-strings";
import { wordsPathStrings } from "@/lib/home-maps/path-strings";
import { homeMapsStrings } from "@/lib/home-maps/strings";
import { cefrLevelCode } from "@/lib/levels";

import { useRoadView } from "./use-road-view";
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
  more,
  onStart,
  registerToMine,
}: {
  /** The road under it. */
  root: RefObject<HTMLElement | null>;
  mine: CoreSet | null;
  learned: number;
  setsDone: number;
  parts: readonly TopPart[];
  /** The last rows of the level menu. */
  more: (close: () => void) => ReactNode;
  onStart: () => void;
  registerToMine: (toMine: () => void) => void;
}) {
  const { locale } = useLocale();
  const s = homeMapsStrings(locale);
  const r = roadStrings(locale);
  const p = wordsPathStrings(locale);
  const ar = locale === "ar";
  const dir = ar ? "rtl" : "ltr";
  const top = useRef<HTMLDivElement>(null);
  const place = mine ? `${mine.stage}-${mine.part}-${mine.n}` : "end";
  const { slim, away, part: seenKey, toMine } = useRoadView(root, top, place);
  const [menu, setMenu] = useState(false);
  useEffect(() => registerToMine(toMine), [registerToMine, toMine]);
  useEffect(() => {
    if (!menu) return;
    const key = (event: KeyboardEvent) => event.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [menu]);

  const stageN = mine?.stage ?? CORE.length;
  const own = boxOfStage(stageN);
  const minePart = mine ? CORE[mine.stage - 1]!.parts[mine.part - 1]! : null;
  const partName = (stage: number, part: number) => {
    const one = CORE[stage - 1]!.parts[part - 1]!;
    return ar ? one.titleAr : one.title;
  };

  const books = parts
    .map((one) => ({
      ...one,
      ratio: one.places.filter((spot) => spot.state === "done").length / one.places.length,
    }))
    .filter((one) => one.ratio > 0)
    .slice(-6);

  const seen = parts.find((one) => `${one.stage}-${one.part}` === seenKey) ?? parts[0]!;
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
    const line = root.current?.querySelector(`[data-wr-stage="${BOX_STAGES[box][0]}"]`);
    if (!line) return;
    window.scrollTo({
      top: line.getBoundingClientRect().top + window.scrollY - 70,
      behavior: "instant",
    });
  };

  const chip = (box: RoadBox) => (
    <button
      type="button"
      className={mapStyles.duoChip}
      aria-haspopup="true"
      aria-expanded={menu}
      aria-label={`${s.pickLevel}: ${cefrLevelCode(box)}`}
      onClick={() => setMenu((was) => !was)}
    >
      {cefrLevelCode(box)}
      <MapIcon name="down" size={12} />
    </button>
  );

  return (
    <>
      <div ref={top} className={styles.top} data-slim={slim ? "" : undefined}>
        <section className={`${mapStyles.duo} ${styles.box}`} data-tone="words" dir={dir}>
          <span className={mapStyles.duoShelf} aria-hidden="true">
            {books.map((one) => (
              <i
                key={`${one.stage}-${one.part}`}
                style={{
                  background: stagePartTones(one.stage, one.part).main,
                  height: Math.round(52 + 34 * one.ratio),
                }}
              />
            ))}
          </span>
          <div className={mapStyles.duoRow}>
            <div className={mapStyles.duoText}>
              <div className={`${mapStyles.duoEye} ${styles.eye}`}>
                {chip(own)}
                <span>{r.stageOf(stageN, CORE.length)}</span>
              </div>
              <b className={mapStyles.duoTitle}>
                {!mine
                  ? r.allLearned
                  : learned > 0
                    ? `${learned} ${s.learned(learned)}`
                    : r.startFirst}
              </b>
              <span className={mapStyles.duoSub}>
                {[
                  setsDone > 0 ? s.parts(setsDone) : "",
                  mine && minePart ? s.nextPart(mine.n, partName(mine.stage, mine.part)) : "",
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </div>
            {mine && (
              <button
                type="button"
                className={mapStyles.duoGo}
                aria-label={p.startPart(mine.n)}
                onClick={onStart}
              >
                <MapIcon name="book" size={24} />
              </button>
            )}
          </div>
        </section>
        <div className={styles.slim} dir={dir} aria-hidden={!slim}>
          {chip(boxOfStage(seen.stage))}
          <span>
            {r.stage(seen.stage)} · {partName(seen.stage, seen.part)}
          </span>
          <small>{seenState}</small>
        </div>
        {menu && (
          <>
            <div className={styles.menuVeil} onClick={() => setMenu(false)} aria-hidden="true" />
            <div className={styles.menu} data-slim={slim ? "" : undefined} dir={dir}>
              {([1, 2, 3] as const).map((box) => (
                <button
                  key={box}
                  type="button"
                  aria-current={box === own ? "true" : undefined}
                  onClick={() => toLevel(box)}
                >
                  <bdi dir="ltr">{cefrLevelCode(box)}</bdi>
                  <small>{box === own ? r.box.here : r.fromStage(BOX_STAGES[box][0]!)}</small>
                </button>
              ))}
              {more(() => setMenu(false))}
            </div>
          </>
        )}
      </div>
      {mine && away && (
        <button type="button" className={`${path.jump} ${styles.jump}`} dir={dir} onClick={toMine}>
          {away === "up" ? "↑" : "↓"} {p.jump(mine.n)}
        </button>
      )}
    </>
  );
}
