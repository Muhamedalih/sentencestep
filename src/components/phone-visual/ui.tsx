import type { CSSProperties, ReactNode } from "react";

import { PlayIcon } from "@/components/core-1000/desk/icons";
import { toneOf } from "@/lib/phone-visual/tone";

import { PvIcon } from "./icons";
import { PvLink } from "./pv-link";
import styles from "./ui.module.css";

/** A drawing's own background as the hero's colours (see toneOf). */
export function heroVars(background: string): CSSProperties {
  const tone = toneOf(background);
  return {
    "--h-bg": tone.background,
    "--h-ink": tone.ink,
    "--h-bt": tone.button,
    "--h-btx": tone.buttonInk,
  } as CSSProperties;
}

/** The done mark: one green tick, everywhere. */
export function DoneTick({ label }: { label: string }) {
  return (
    <span className={styles.tick} role="img" aria-label={label}>
      <PvIcon name="tick" size={17} width={3.4} />
    </span>
  );
}

/** What is done of a few equal steps, the next one in the text's colour (`now` false: none is next). */
export function Bars({ done, total, now = true }: { done: number; total: number; now?: boolean }) {
  return (
    <span className={styles.bars} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <i key={index} data-s={index < done ? "done" : now && index === done ? "now" : undefined} />
      ))}
    </span>
  );
}

/**
 * «Up next»: the first thing on every section's page, one cover and one button. `kind` "text" has no
 * picture (a text's first sentence instead), "wide" puts a 16:9 frame above the name.
 */
export function NextHero({
  kind = "side",
  background,
  eye,
  quote,
  title,
  sub,
  bars,
  picture,
  button,
  href,
  label,
  upgradeTitle,
  waiting = false,
}: {
  kind?: "side" | "text" | "wide";
  background: string;
  eye: ReactNode;
  quote?: string | null;
  title: ReactNode;
  sub?: ReactNode;
  bars?: ReactNode;
  picture?: ReactNode;
  button: string;
  href: string;
  /** What this box is, for a screen reader. */
  label: string;
  /** Set when it is behind Premium: the plans open over the page, naming it (see upgrade-modal-host). */
  upgradeTitle?: string;
  /**
   * The learner's own progress is still being read: the likely box keeps its exact room, unseen and out
   * of reach, so nothing under it moves when the real one is drawn. Its picture is not fetched meanwhile.
   */
  waiting?: boolean;
}) {
  return (
    <section
      className={styles.hero}
      data-kind={kind}
      data-wait={waiting ? "" : undefined}
      style={heroVars(background)}
      aria-label={label}
      aria-hidden={waiting || undefined}
      inert={waiting}
    >
      {kind === "wide" && picture && (
        <div className={styles.heroPic}>{waiting ? null : picture}</div>
      )}
      <div className={styles.heroText}>
        <p className={`${styles.eye} ${styles.ar}`}>{eye}</p>
        {quote && <q>{quote}</q>}
        <h2 dir="ltr">{title}</h2>
        {sub && <p className={`${styles.sub} ${styles.ar}`}>{sub}</p>}
        {bars ?? <div className={styles.gap} />}
        <PvLink
          href={href}
          warm={!upgradeTitle && !waiting}
          className={styles.btn}
          data-small=""
          data-upgrade-next={upgradeTitle ? href : undefined}
          data-upgrade-title={upgradeTitle}
        >
          <PlayIcon />
          <span dir="auto">{button}</span>
        </PvLink>
      </div>
      {kind === "side" && picture && (
        <div className={styles.heroPic}>{waiting ? null : picture}</div>
      )}
    </section>
  );
}

/** The one card: the picture with a tick when it is done, the whole English name under it, its Arabic one. */
export function PvCard({
  href,
  picture,
  ratio = "4/3",
  title,
  sub,
  aside,
  done = false,
  locked = false,
  doneLabel,
  lockedLabel,
  below,
  upgradeTitle,
  warm = false,
}: {
  href: string;
  picture: ReactNode;
  ratio?: string;
  title: string;
  sub?: ReactNode;
  aside?: ReactNode;
  done?: boolean;
  locked?: boolean;
  doneLabel: string;
  lockedLabel: string;
  below?: ReactNode;
  upgradeTitle?: string;
  /** Its page's loading screen is fetched as it comes into view (see PvLink); never for a locked one. */
  warm?: boolean;
}) {
  return (
    <PvLink
      href={href}
      warm={warm && !upgradeTitle}
      className={styles.card}
      data-upgrade-next={upgradeTitle ? href : undefined}
      data-upgrade-title={upgradeTitle}
      style={{ "--r": ratio } as CSSProperties}
    >
      <span className={styles.pic}>
        {picture}
        {done ? (
          <DoneTick label={doneLabel} />
        ) : locked ? (
          <span className={styles.lock} role="img" aria-label={lockedLabel}>
            <PvIcon name="lock" size={16} width={2} />
          </span>
        ) : null}
      </span>
      <b>{title}</b>
      {(sub || aside) && (
        <span className={styles.line}>
          <span dir="auto">{sub}</span>
          {aside && <bdi>{aside}</bdi>}
        </span>
      )}
      {below}
    </PvLink>
  );
}

export { styles as pv };
