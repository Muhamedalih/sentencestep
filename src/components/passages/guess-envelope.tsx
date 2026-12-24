import styles from "@/components/passages/guess-envelope.module.css";

/**
 * The sealed guess (permission guessEnvelope): one paper envelope that stays on the screen from the
 * question to the wait. Its steps: 0 open with an empty sheet, 1 the guess written on it, 2 the sheet
 * inside, 3 the flap closed, 4 sealed with wax, 5 small and tilted above the countdown.
 */
export type EnvelopeStep = 0 | 1 | 2 | 3 | 4 | 5;

const FLAP = "M7 0H257Q266 1 260 7L145 104Q132 114 119 104L4 7Q-2 1 7 0Z";

export function GuessEnvelope({ step, written }: { step: EnvelopeStep; written: string | null }) {
  // A long guess is written smaller, so it stays on the sheet.
  const size = written ? Math.min(2.5, 38 / written.length) : 2.5;
  return (
    <div className={styles.envelope} data-step={step} aria-hidden="true">
      <div className={styles.shadow} />
      <div className={styles.back} />
      <div className={styles.flap}>
        <svg viewBox="0 0 264 112">
          <path d={FLAP} fill="#f8f4ee" />
          <path d="M4 7 119 104Q132 114 145 104L260 7" className={styles.fold} />
        </svg>
        <svg viewBox="0 0 264 112" className={styles.inner}>
          <path d={FLAP} fill="#f4efe8" />
          <path d="M22 0H242L139 90Q132 96 125 90Z" className={styles.lining} />
        </svg>
      </div>
      <div className={styles.sheet} data-empty={written ? undefined : ""}>
        <b style={{ fontSize: `${size}em`, lineHeight: `${3.6 / size}em` }}>{written ?? "?"}</b>
      </div>
      <svg className={styles.front} viewBox="0 0 264 170">
        <path
          d="M0 7Q0 0 6 3L132 98 258 3Q264 0 264 7V161Q264 170 255 170H9Q0 170 0 161Z"
          fill="#ece6dd"
        />
        <path
          d="M3 167 120 82Q132 74 144 82L261 167Q258 170 255 170H9Q6 170 3 167Z"
          fill="#f4efe8"
        />
        <path d="M3 167 120 82Q132 74 144 82L261 167" className={styles.fold} />
      </svg>
      <svg className={styles.wax} viewBox="0 0 68 68">
        <path
          d="M34 3c9-2 15 3 21 8s10 12 9 21 1 14-6 21-14 12-24 11-17-1-24-9S3 42 4 32 8 15 15 10 26 4 34 3Z"
          fill="var(--wax)"
        />
        <circle cx="34" cy="34" r="22" fill="var(--wax-face)" />
        <circle cx="34" cy="34" r="22" className={styles.ring} />
        <path d="M12 24C17 13 28 8 38 9" className={styles.shine} />
        <text x="34" y="45" textAnchor="middle" fill="var(--wax-ink)">
          ?
        </text>
      </svg>
    </div>
  );
}
