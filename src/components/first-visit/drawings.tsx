import type { ReactNode } from "react";

import {
  SPARK_BODY,
  SPARK_CORE,
  SPARK_CORE_PATH,
  SPARK_EYES,
  SPARK_PINK,
} from "@/components/spark/geometry";
import type { SupportLocale } from "@/lib/i18n/locales";
import type { TargetLanguage } from "@/lib/learn-language";
import type { ObjectName } from "@/lib/first-visit/content";
import { cn } from "@/lib/utils";

import styles from "./first-visit.module.css";

/** The drawings of the first visit (permission firstVisit), as in the approved mock-up. */

/** «شرارة» in her 120 × 120 box, standing on y = 108. */
function SparkShape({ happy = false }: { happy?: boolean }) {
  return (
    <>
      <path fill={SPARK_PINK} d={SPARK_BODY.front} />
      <path fill={SPARK_CORE} d={SPARK_CORE_PATH} />
      {happy ? (
        <g fill="none" stroke={SPARK_EYES} strokeLinecap="round">
          <path d="M45 83Q51 73 57 83M63 83Q69 73 75 83" strokeWidth={4.4} />
          <path d="M54 91Q60 97 66 91" strokeWidth={3.4} />
        </g>
      ) : (
        <>
          <g fill={SPARK_EYES}>
            <ellipse cx="51" cy="80" rx="4.6" ry="6.4" />
            <ellipse cx="69" cy="80" rx="4.6" ry="6.4" />
          </g>
          <g fill="#fff">
            <circle cx="52.6" cy="77.4" r="1.6" />
            <circle cx="70.6" cy="77.4" r="1.6" />
          </g>
        </>
      )}
    </>
  );
}

export function Spark() {
  return (
    <svg viewBox="20 8 80 104" aria-hidden="true">
      <SparkShape />
    </svg>
  );
}

/** Where the spark stands with `n` of the five words (0: on the ground). */
const standsAt = (n: number) =>
  n > 0 ? ([17 + (n - 1) * 21 + 9.5, 52 - n * 6] as const) : ([6, 52] as const);

/** The five steps at the top of every screen, one lit for each word. A new `n` makes the spark hop. */
export function FiveStairs({ n, big = false, label }: { n: number; big?: boolean; label: string }) {
  const [x, y] = standsAt(n);
  return (
    <svg
      className={cn(styles.stairs, big && styles.stairsBig)}
      viewBox="0 0 122 54"
      role="img"
      aria-label={label}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={17 + i * 21}
          y={46 - i * 6}
          width={19}
          height={6 + i * 6}
          rx={2.5}
          className={i < n ? styles.lit : undefined}
        />
      ))}
      <g className={styles.climber} style={{ transform: `translate(${x}px, ${y}px)` }}>
        <g key={n} className={styles.hop}>
          <g transform="translate(-15 -27) scale(.25)">
            <SparkShape happy={n > 4} />
          </g>
        </g>
      </g>
    </svg>
  );
}

const BAR_TOPS = [
  [4, 42],
  [13.5, 33],
  [24, 20.25],
  [34.5, 7.5],
] as const;

/** The logo's three bars with the spark on bar `n` (0: on the ground): what stands behind the first screen. */
export function LogoStairs({ n }: { n: 0 | 1 | 2 | 3 }) {
  const [x, y] = BAR_TOPS[n];
  return (
    <svg className={styles.logoStairs} viewBox="-3 -10 54 53" aria-hidden="true">
      <rect x="5" y="33" width="17" height="7.5" rx="3.75" className={n > 0 ? styles.lit : ""} />
      <rect
        x="15.5"
        y="20.25"
        width="17"
        height="7.5"
        rx="3.75"
        className={n > 1 ? styles.lit : ""}
      />
      <rect x="26" y="7.5" width="17" height="7.5" rx="3.75" className={n > 2 ? styles.lit : ""} />
      <g className={styles.climberFast} style={{ transform: `translate(${x}px, ${y}px)` }}>
        <g key={n} className={n > 0 ? styles.hopSmall : undefined}>
          <g transform="translate(-9 -16.2) scale(.15)">
            <SparkShape happy={n > 2} />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className={styles.logo}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#2b3268" />
        <g transform="translate(8 8)" fill="#e3e7ff">
          <rect x="5" y="33" width="17" height="7.5" rx="3.75" />
          <rect x="15.5" y="20.25" width="17" height="7.5" rx="3.75" />
          <rect x="26" y="7.5" width="17" height="7.5" rx="3.75" />
        </g>
      </svg>
      SentenceStep
    </span>
  );
}

/** Five small steps, `n` of them pink. */
export function LevelSteps({ n }: { n: number }) {
  return (
    <svg className={styles.mini} viewBox="0 0 45 34" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={(i - 1) * 9.2}
          y={28 - i * 5.4}
          width={7.2}
          height={6 + i * 5.4}
          rx={2.2}
          className={i <= n ? styles.lit : undefined}
        />
      ))}
    </svg>
  );
}

export function SpeakerIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4zM15.5 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11" />
    </svg>
  );
}

/** The three things of the listening game: `moves` is the part that swings open. */
const OBJECT_DRAWINGS: Readonly<Record<ObjectName, ReactNode>> = {
  book: (
    <>
      <rect x="22" y="18" width="58" height="76" rx="4" fill="#f6efe2" />
      <path
        d="M34 38h34M34 50h34M34 62h22"
        stroke="#b9ae9b"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g className={cn(styles.moves, styles.fromBook)}>
        <rect x="20" y="16" width="60" height="80" rx="4" fill="#b23a48" />
        <rect x="20" y="16" width="10" height="80" rx="3" fill="#8e2b38" />
        <rect
          x="40"
          y="32"
          width="30"
          height="20"
          rx="2"
          fill="none"
          stroke="#f3dcd2"
          strokeWidth="3"
        />
      </g>
    </>
  ),
  door: (
    <>
      <rect x="20" y="10" width="60" height="90" rx="4" fill="#5f3f33" />
      <rect x="26" y="16" width="48" height="84" fill="#f2cdbb" />
      <path d="M26 100 44 78h16l14 22z" fill="#e2a98f" />
      <g className={cn(styles.moves, styles.fromDoor)}>
        <rect x="26" y="16" width="48" height="84" fill="#8a6150" />
        <rect x="33" y="24" width="34" height="28" rx="2" fill="#774f40" />
        <rect x="33" y="60" width="34" height="30" rx="2" fill="#774f40" />
        <circle cx="68" cy="57" r="3.4" fill="#f3dcd2" />
      </g>
    </>
  ),
  window: (
    <>
      <rect x="12" y="16" width="76" height="78" rx="4" fill="#dfe5ee" />
      <rect x="18" y="22" width="64" height="66" fill="#243150" />
      <circle cx="62" cy="40" r="8" fill="#e9eef7" />
      <path d="M18 88V72q20-14 34-4t30-6v26z" fill="#17302f" />
      <g className={cn(styles.moves, styles.fromLeft)}>
        <rect x="18" y="22" width="32" height="66" fill="#8fb3d9" />
        <path d="M18 22h32v66H18zM18 55h32" fill="none" stroke="#dfe5ee" strokeWidth="4" />
      </g>
      <g className={cn(styles.moves, styles.fromRight)}>
        <rect x="50" y="22" width="32" height="66" fill="#8fb3d9" />
        <path d="M50 22h32v66H50zM50 55h32" fill="none" stroke="#dfe5ee" strokeWidth="4" />
      </g>
    </>
  ),
};

export function ObjectDrawing({ name }: { name: ObjectName }) {
  return (
    <svg viewBox="0 0 100 110" aria-hidden="true">
      {OBJECT_DRAWINGS[name]}
    </svg>
  );
}

/** The flag beside a language: files of ours, so the first screen's own HTML stays small. */
export function Flag({ of }: { of: SupportLocale | TargetLanguage }) {
  return (
    <span className={styles.flag} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- a small SVG of our own, nothing to optimise */}
      <img src={`/first-visit/flag-${of}.svg`} alt="" width={48} height={36} draggable={false} />
    </span>
  );
}

/** A cover or a story's picture from public/first-visit. */
export function Picture({ file, title = "" }: { file: string; title?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- already small, and never on the first screen
  return <img src={`/first-visit/${file}`} alt={title} draggable={false} />;
}
