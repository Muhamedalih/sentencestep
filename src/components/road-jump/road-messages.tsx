"use client";

import { useEffect, useId } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import core from "@/components/core-1000/core.module.css";
import { MapIcon } from "@/components/home-maps/icons";
import { useLocale } from "@/components/providers/locale-provider";
import { SPARK_DEEP, SPARK_PINK, SPARK_SOFT } from "@/components/spark/geometry";
import type { RoadBox } from "@/lib/core-1000/one-road";
import { cefrLevelCode } from "@/lib/levels";
import { LEVELS } from "@/lib/road-jump/place";
import { jumpStrings } from "@/lib/road-jump/strings";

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
  const code = cefrLevelCode(level);
  const title = j.backSheetTitle(code);
  useEffect(() => {
    const key = (event: KeyboardEvent) => event.key === "Escape" && onStart();
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onStart]);
  const heights = [84, 56, 28];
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
          {LEVELS.map((box, i) => {
            const y = heights[i]!;
            const on = box === level;
            return (
              <g key={box} data-on={on ? "" : undefined}>
                <rect
                  x={6 + i * 98}
                  y={y}
                  width={92}
                  height={126 - y}
                  rx={12}
                  style={on ? { fill: `url(#${id}p)` } : undefined}
                />
                <text x={52 + i * 98} y={118}>
                  {cefrLevelCode(box)}
                </text>
              </g>
            );
          })}
          <g className={styles.wait}>
            <g
              transform={`translate(${52 + (level - 1) * 98 - 60 * z} ${heights[level - 1]! - 108 * z}) scale(${z})`}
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
              <WithLevels
                text={
                  level < 3 ? j.mastered(cefrLevelCode((level + 1) as RoadBox)) : j.masteredLast
                }
              />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/** A level is finished: from now on the words open on the next one. */
export function LevelDone({ level, onClose }: { level: 1 | 2; onClose: () => void }) {
  const { locale } = useLocale();
  const j = jumpStrings(locale);
  const [done, next] = [cefrLevelCode(level), cefrLevelCode((level + 1) as RoadBox)];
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
          <div className={jump.three}>
            {LEVELS.map((box) => (
              <span
                key={box}
                data-s={box <= level ? "done" : box === level + 1 ? "now" : undefined}
              >
                <b>{cefrLevelCode(box)}</b>
                {j.levelNames[box]}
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
