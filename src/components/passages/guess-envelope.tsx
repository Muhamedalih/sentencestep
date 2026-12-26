import type { ReactNode } from "react";

import styles from "@/components/passages/guess-envelope.module.css";

/**
 * The sealed guess (permission guessEnvelope): one ivory envelope sealed with red wax, the same in every
 * series (reports/series-look-2026-12-26.html, envelope 1), that stays on the screen from the question to
 * the wait. Its steps: 0 open with an empty card, 1 the guess written on it, 2 the card inside, 3 the flap
 * closed, 4 sealed with wax, 5 smaller and tilted above the countdown.
 */
export type EnvelopeStep = 0 | 1 | 2 | 3 | 4 | 5;

/**
 * The same envelope opening in the next episode: 0 sealed as it was left, 1 the wax breaks, 2 the flap
 * opens, 3 the card comes up, 4 the result is written on it.
 */
export type OpeningStep = 0 | 1 | 2 | 3 | 4;

/** The envelope's pictures (about 70 KB together), fetched before the question comes. */
export const ENVELOPE_PICTURES = ["front", "flap", "inner", "back", "wax", "card"].map(
  (name) => `/series-envelope/${name}.webp`,
);

function Picture({ name, className }: { name: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small picture of our own, drawn at its size
    <img src={`/series-envelope/${name}.webp`} alt="" className={className} draggable={false} />
  );
}

/** A guess in its writing's size: a long one is written smaller, so it stays on the card. */
function handwriting(text: string, largest: number) {
  return { fontSize: `${Math.min(largest, 43 / text.length)}em` };
}

/** The envelope's own paper, with the card between its back and its front, and the wax over them. */
function Paper({ children }: { children: ReactNode }) {
  return (
    <>
      <div className={styles.shadow} />
      <Picture name="back" className={`${styles.picture} ${styles.back}`} />
      <div className={styles.flap}>
        <Picture name="flap" className={styles.picture} />
        <Picture name="inner" className={`${styles.picture} ${styles.inner}`} />
      </div>
      {children}
      <Picture name="front" className={`${styles.picture} ${styles.front}`} />
      {/* The wax in two halves, one whole seal until it breaks. */}
      <div className={styles.wax}>
        <Picture name="wax" />
        <Picture name="wax" />
      </div>
    </>
  );
}

export function GuessEnvelope({ step, written }: { step: EnvelopeStep; written: string | null }) {
  return (
    <div className={styles.envelope} data-step={step} aria-hidden="true">
      <Paper>
        <div className={styles.card} data-empty={written ? undefined : ""}>
          <b style={handwriting(written ?? "?", 2.1)}>{written ?? "?"}</b>
        </div>
      </Paper>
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
        <div className={styles.card}>
          <p style={handwriting(written, 2)}>
            {written}
            <svg
              viewBox="0 0 100 8"
              preserveAspectRatio="none"
              className={answer ? styles.struck : styles.underlined}
            >
              <path
                vectorEffect="non-scaling-stroke"
                d={answer ? "M1 6C30 2 65 6 99 2" : "M1 5C25 1 70 1 99 4"}
              />
            </svg>
          </p>
          {answer && (
            <p className={styles.answer} style={handwriting(answer, 2)}>
              {answer}
            </p>
          )}
        </div>
      </Paper>
    </div>
  );
}
