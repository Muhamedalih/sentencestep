"use client";

import type { ReactNode } from "react";

import type { Tier } from "@/lib/level-test/engine";
import { fiveLevel } from "@/lib/level-test/levels";
import { CHOOSE, LEVEL_TEXTS } from "@/lib/level-test/texts";
import { PASSAGE_SERIES } from "@/lib/passages/series";
import { SERIES_ART } from "@/lib/passages/series-art";
import { SPARK_PINK } from "@/components/spark/geometry";

import styles from "./level-test.module.css";

const LINES = {
  word: '<rect x="3.5" y="4" width="17" height="16" rx="4"/><path d="m8.6 16 3.4-8 3.4 8M9.8 13.3h4.4"/>',
  play: '<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m10.3 9.3 4.4 2.7-4.4 2.7z" fill="currentColor"/>',
  day: '<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 15l2.2 2.2L15.5 13"/>',
  speaker:
    '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
  up: '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',
} as const;

export function Line({ name, size = 24 }: { name: keyof typeof LINES; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "up" ? 2.4 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: LINES[name] }}
    />
  );
}

/** Five small steps, as many of them pink as the level. */
export function LevelBars({ tier }: { tier: Tier }) {
  return (
    <svg className={styles.bars} viewBox="0 0 45 34" width={42} height={32} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={(i - 1) * 9.2}
          y={34 - 6 - i * 5.4}
          width={7.2}
          height={6 + i * 5.4}
          rx={2.2}
          style={{ fill: i <= tier ? SPARK_PINK : "var(--l-off)" }}
        />
      ))}
    </svg>
  );
}

/** The top of a screen: a way back or out, and how far along it is. */
export function TopBar({
  segments,
  close,
  onClose,
  closeLabel,
}: {
  /** The length of each part, and how much of it is done (0 to 1). */
  segments: readonly { size: number; done: number }[];
  close: "back" | "x" | null;
  onClose?: () => void;
  closeLabel?: string;
}) {
  return (
    <div className={styles.bar}>
      <button
        type="button"
        className={styles.close}
        aria-label={closeLabel}
        onClick={onClose}
        hidden={close === null}
      >
        <svg
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={close === "x" ? "M6 6l12 12M18 6L6 18" : "m9 5 7 7-7 7"} />
        </svg>
      </button>
      <div className={styles.segments} aria-hidden="true">
        {segments.map((one, i) => (
          <i key={i} style={{ flex: one.size }}>
            <b style={{ width: `${one.done * 100}%` }} />
          </i>
        ))}
      </div>
    </div>
  );
}

function Poster({ id }: { id: string }) {
  const name = PASSAGE_SERIES.find((one) => one.id === id)?.title.ar ?? "";
  return (
    <figure className={styles.poster}>
      <svg
        viewBox="0 0 200 300"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={name}
        // A drawing of our own, from series-art.ts.
        dangerouslySetInnerHTML={{ __html: SERIES_ART[id] ?? "" }}
      />
      <figcaption>{name}</figcaption>
    </figure>
  );
}

export function Grows({ children }: { children: ReactNode }) {
  return (
    <span className={styles.grows}>
      <Line name="up" size={18} />
      {children}
    </span>
  );
}

/** What the site holds at a level: how many sentences, four of its series, and its test later on. */
export function LevelInside({ tier, sentences }: { tier: Tier; sentences: number }) {
  return (
    <>
      <span className={styles.many}>
        <b>{CHOOSE.moreThan(sentences)}</b>
        <Grows>{CHOOSE.grows}</Grows>
      </span>
      <span className={styles.posters}>
        {fiveLevel(tier).series.map((id) => (
          <Poster key={id} id={id} />
        ))}
        <i className={styles.others}>{CHOOSE.andMore}</i>
      </span>
      <small className={styles.what}>{CHOOSE.what}</small>
      <small className={styles.laterTest}>
        <b>{CHOOSE.later}</b> {CHOOSE.laterWhy(LEVEL_TEXTS[tier].test)}
      </small>
    </>
  );
}
