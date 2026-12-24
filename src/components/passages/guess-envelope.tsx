import type { ReactNode } from "react";

import styles from "@/components/passages/guess-envelope.module.css";

/**
 * The sealed guess (permission guessEnvelope): one paper envelope that stays on the screen from the
 * question to the wait. Its steps: 0 open with an empty sheet, 1 the guess written on it, 2 the sheet
 * inside, 3 the flap closed, 4 sealed with wax, 5 small and tilted above the countdown.
 */
export type EnvelopeStep = 0 | 1 | 2 | 3 | 4 | 5;

/**
 * The same envelope opening in the next episode: 0 sealed as it was left, 1 the wax breaks, 2 the flap
 * opens, 3 the sheet comes up, 4 the result is written on it.
 */
export type OpeningStep = 0 | 1 | 2 | 3 | 4;

const FLAP = "M7 0H257Q266 1 260 7L145 104Q132 114 119 104L4 7Q-2 1 7 0Z";

/** A guess in its writing's size: a long one is written smaller, so it stays on the sheet. */
function handwriting(text: string, largest: number) {
  return { fontSize: `${Math.min(largest, 38 / text.length)}em` };
}

/** The envelope's own paper, with the sheet between its back and its front. */
function Paper({ children }: { children: ReactNode }) {
  return (
    <>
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
      {children}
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
    </>
  );
}

function Wax() {
  return (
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
  );
}

export function GuessEnvelope({ step, written }: { step: EnvelopeStep; written: string | null }) {
  return (
    <div className={styles.envelope} data-step={step} aria-hidden="true">
      <Paper>
        <div className={styles.sheet} data-empty={written ? undefined : ""}>
          <b style={handwriting(written ?? "?", 2.5)}>{written ?? "?"}</b>
        </div>
      </Paper>
      <Wax />
    </div>
  );
}

/** Pressing the envelope opens it too; the button under it is the one for the keyboard. */
export function OpeningEnvelope({
  step,
  written,
  answer,
  onOpen,
}: {
  step: OpeningStep;
  written: string;
  /** The right answer, written under a wrong guess; null when the guess was right. */
  answer: string | null;
  onOpen: () => void;
}) {
  return (
    <div
      className={styles.envelope}
      data-opening={step}
      aria-hidden="true"
      onClick={step === 0 ? onOpen : undefined}
    >
      <Paper>
        <div className={styles.sheet}>
          <p style={handwriting(written, 2.2)}>
            {written}
            <svg
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              className={answer ? styles.struck : styles.underlined}
            >
              <path
                vectorEffect="non-scaling-stroke"
                d={answer ? "M1 7C30 3 65 7 99 3" : "M1 6C25 2 70 2 99 5"}
              />
            </svg>
          </p>
          {answer && (
            <p className={styles.answer} style={handwriting(answer, 2.2)}>
              {answer}
            </p>
          )}
        </div>
      </Paper>
      <div className={styles.halves}>
        <Wax />
        <Wax />
      </div>
    </div>
  );
}
