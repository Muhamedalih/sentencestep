"use client";

import { useState } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { sentencesOfTier } from "@/lib/level-test/content";
import { TIERS, type Tier } from "@/lib/level-test/engine";
import { isTier } from "@/lib/level-test/levels";
import { CHOOSE, LEVEL_TEXTS, TEST } from "@/lib/level-test/texts";

import { LevelBars, LevelInside, TopBar } from "./bits";
import { Pal, type PalFace } from "./pal";
import { NOTES, buzz, tone } from "./sounds";
import { useKeys } from "./use-keys";
import { useLevelContent } from "./use-level-content";
import styles from "./level-test.module.css";

const FACES: Readonly<Record<Tier, PalFace>> = {
  1: "happy",
  2: "wink",
  3: "proud",
  4: "wow",
  5: "excited",
};

/**
 * The first run's level step (permission firstVisit): five cards, each saying what someone at the level can
 * do. The chosen card opens on the phone; on a laptop its details stand beside the cards. Keys 1 to 5
 * choose, Enter goes on.
 */
export default function LevelChooser({
  chosen,
  onDone,
  onCancel,
}: {
  chosen: Tier | null;
  onDone: (tier: Tier) => void;
  /** Outside the first run (Profile, the words): a way out, and no first-run steps over it. */
  onCancel?: () => void;
}) {
  const [tier, setTier] = useState<Tier | null>(chosen);
  const [beat, setBeat] = useState(0);
  const content = useLevelContent();

  function pick(next: Tier) {
    setTier(next);
    setBeat((n) => n + 1);
    tone(NOTES[next - 1]!);
    buzz(8);
  }

  useKeys(({ digit, code }) => {
    if (isTier(digit)) {
      pick(digit);
      return true;
    }
    if (code !== "Enter" && code !== "NumpadEnter") return false;
    if (tier) onDone(tier);
    return tier !== null;
  });

  return (
    <div
      className={`${styles.root} ${styles.layer}`}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={CHOOSE.ask}
    >
      <LockBodyScroll />
      <TopBar
        close={onCancel ? "x" : null}
        closeLabel={TEST.close}
        onClose={onCancel}
        segments={
          onCancel
            ? []
            : [
                { size: 1, done: 1 },
                { size: 1, done: 0 },
              ]
        }
      />
      <div className={`${styles.screen} ${styles.pick}`}>
        <Pal
          face={tier ? FACES[tier] : "hi"}
          text={tier ? LEVEL_TEXTS[tier].hello : CHOOSE.ask}
          beat={beat}
          jump={tier !== null && tier > 3}
        />
        <div className={styles.cards} role="radiogroup" aria-label={CHOOSE.group}>
          {TIERS.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={n === tier}
              className={styles.card}
              onClick={() => pick(n)}
            >
              <span className={styles.cardTop}>
                <LevelBars tier={n} />
                <b>{LEVEL_TEXTS[n].title}</b>
                <kbd>{n}</kbd>
              </span>
              <span className={styles.cardMore}>
                <span>
                  <small className={styles.can}>{LEVEL_TEXTS[n].can}</small>
                  <LevelInside tier={n} sentences={sentencesOfTier(content, n)} />
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className={styles.side}>
          {tier ? (
            <>
              <h3>{LEVEL_TEXTS[tier].title}</h3>
              <p>{LEVEL_TEXTS[tier].can}.</p>
              <LevelInside tier={tier} sentences={sentencesOfTier(content, tier)} />
            </>
          ) : (
            <p className={styles.sideEmpty}>{CHOOSE.empty}</p>
          )}
        </div>
        <div className={styles.end}>
          <button
            type="button"
            className={styles.go}
            disabled={!tier}
            onClick={() => tier && onDone(tier)}
          >
            {CHOOSE.go}
          </button>
        </div>
      </div>
    </div>
  );
}
