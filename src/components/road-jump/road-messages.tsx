"use client";

import { useEffect, useId, type CSSProperties } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import core from "@/components/core-1000/core.module.css";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import { MapIcon } from "@/components/home-maps/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { SPARK_DEEP, SPARK_PINK, SPARK_SOFT } from "@/components/spark/geometry";
import type { RoadBox } from "@/lib/core-1000/one-road";
import { roadLevelCode } from "@/lib/levels";
import { levelAfter } from "@/lib/road-jump/place";
import { jumpStrings, levelName } from "@/lib/road-jump/strings";

import { Spark, SparkAlone, SparkFill } from "./climb";
import jump from "./jump.module.css";
import styles from "./levels.module.css";
import { WithLevels } from "./levels";

/**
 * The new road, said once to those the old level test had placed further on: where theirs begins, that
 * their words are kept, and that they can jump as soon as they like. Never what it was before.
 */
export function NewRoadSheet({
  level,
  words,
  onStart,
  onJump,
}: {
  level: RoadBox;
  /** Words they have learned. */
  words: number;
  onStart: () => void;
  /** Absent when no jump is left for them. */
  onJump?: () => void;
}) {
  const { locale } = useLocale();
  const j = jumpStrings(locale);
  const id = `nr${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const code = roadLevelCode(level);
  const title = j.backSheetTitle(code);
  useEffect(() => {
    const key = (event: KeyboardEvent) => event.key === "Escape" && onStart();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onStart]);
  const wordsRoad = useWordsRoad();
  const { levels } = wordsRoad;
  const above = levelAfter(level, wordsRoad);
  // The steps fill the same picture, however many the levels are.
  const wide = 300 / levels.length;
  const heights = levels.map((_level, i) => 84 - (56 * i) / (levels.length - 1));
  const z = 0.65;
  return (
    <div className={core.root} data-new-road="">
      <LockBodyScroll />
      <div className={core.veil} onClick={onStart} aria-hidden="true" />
      <div
        className={core.sheet}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <div className={core.grab} />
        <svg className={styles.three} viewBox="0 0 300 128" aria-hidden="true">
          <defs>
            <SparkFill id={id} />
            <linearGradient id={`${id}p`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor={SPARK_DEEP} />
              <stop offset=".55" stopColor={SPARK_PINK} />
              <stop offset="1" stopColor={SPARK_SOFT} />
            </linearGradient>
          </defs>
          {levels.map((box, i) => {
            const y = heights[i]!;
            const on = box === level;
            return (
              <g key={box} data-on={on ? "" : undefined}>
                <rect
                  x={3 + i * wide}
                  y={y}
                  width={wide - 6}
                  height={126 - y}
                  rx={12}
                  style={on ? { fill: `url(#${id}p)` } : undefined}
                />
                <text x={wide / 2 + i * wide} y={118}>
                  {roadLevelCode(box)}
                </text>
              </g>
            );
          })}
          <g className={styles.wait}>
            <g
              transform={`translate(${wide / 2 + (level - 1) * wide - 60 * z} ${heights[level - 1]! - 108 * z}) scale(${z})`}
            >
              <Spark fill={`url(#${id})`} face="idle" shape="front" />
            </g>
          </g>
        </svg>
        <div className={styles.said}>
          <h2>
            <WithLevels text={title} />
          </h2>
          <p>{j.backSheet}</p>
        </div>
        {words > 0 ? (
          <div className={styles.keep}>
            <MapIcon name="check" size={18} />
            <span>{j.kept(words)}</span>
          </div>
        ) : (
          <div className={styles.space} />
        )}
        <button type="button" className={core.btn} data-tone="p" data-start="" onClick={onStart}>
          <span>
            <WithLevels text={j.startFrom(code)} />
          </span>
        </button>
        {onJump && (
          <button type="button" className={core.btn} data-tone="q" data-jump="" onClick={onJump}>
            <span>
              <WithLevels text={above ? j.mastered(roadLevelCode(above)) : j.masteredLast} />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/** A level is finished: from now on the words open on the next one. */
export function LevelDone({ level, onClose }: { level: RoadBox; onClose: () => void }) {
  const { locale } = useLocale();
  const j = jumpStrings(locale);
  const { levels } = useWordsRoad();
  const [done, next] = [roadLevelCode(level), roadLevelCode((level + 1) as RoadBox)];
  useEffect(() => {
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);
  return (
    <div
      className={jump.layer}
      role="dialog"
      aria-modal="true"
      aria-label={j.levelDone(done)}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-level-done={level}
    >
      <LockBodyScroll />
      <div className={jump.quiz}>
        <div className={jump.end}>
          <div className={jump.proud}>
            <SparkAlone face="proud" width={112} />
          </div>
          <h2>
            <WithLevels text={j.levelDone(done)} />
          </h2>
          <p>
            <WithLevels text={j.levelDoneNote(next, done)} />
          </p>
          <div className={jump.three} style={{ "--levels": levels.length } as CSSProperties}>
            {levels.map((box) => (
              <span
                key={box}
                data-s={box <= level ? "done" : box === level + 1 ? "now" : undefined}
              >
                <b>{roadLevelCode(box)}</b>
                {levelName(j, box, levels.length)}
              </span>
            ))}
          </div>
          <div className={jump.acts}>
            <button type="button" className={jump.btn} onClick={onClose}>
              <span>
                <WithLevels text={j.start(next)} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
