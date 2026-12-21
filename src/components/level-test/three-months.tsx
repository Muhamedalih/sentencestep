"use client";

import { useMemo, useState } from "react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { sentencesInThreeMonths } from "@/lib/level-test/content";
import type { Tier } from "@/lib/level-test/engine";
import { PACES, PLAN_DAYS, fiveLevel, planGoal, type Pace } from "@/lib/level-test/levels";
import { CHOOSE, PLAN } from "@/lib/level-test/texts";

import { Line, TopBar } from "./bits";
import { Pal } from "./pal";
import { Stairs, type StepKind } from "./stairs";
import { useKeys } from "./use-keys";
import { useLevelContent } from "./use-level-content";
import styles from "./level-test.module.css";

/**
 * The first run's last step (permission fiveLevels), in place of the tips: what three months bring at 5 or
 * 10 words a day. It promises words, sentences and a habit, never a new level: Cambridge counts about 200
 * hours between two levels, and a quarter of an hour a day is 16 of them in three months.
 */
export default function ThreeMonths({
  tier,
  onBack,
  onStart,
}: {
  tier: Tier;
  onBack: () => void;
  onStart: () => void;
}) {
  const [pace, setPace] = useState<Pace>(5);
  const [beat, setBeat] = useState(0);
  const content = useLevelContent();
  const { stage } = fiveLevel(tier);
  const goal = planGoal(stage, pace);
  const words = pace * PLAN_DAYS;
  const left = 1000 - (stage - 1) * 100;
  const kinds = useMemo(() => {
    const before: Partial<Record<number, StepKind>> = {};
    for (let n = 1; n < stage; n += 1) before[n] = "had";
    return before;
  }, [stage]);

  useKeys(({ code }) => {
    if (code !== "Enter" && code !== "NumpadEnter") return false;
    onStart();
    return true;
  });

  return (
    <div
      className={`${styles.root} ${styles.layer}`}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={PLAN.title}
    >
      <LockBodyScroll />
      <TopBar
        close="back"
        closeLabel={CHOOSE.back}
        onClose={onBack}
        segments={[
          { size: 1, done: 1 },
          { size: 1, done: 1 },
        ]}
      />
      <div className={`${styles.screen} ${styles.plan}`}>
        <Pal face={pace > 5 ? "excited" : "proud"} text={PLAN.title} beat={beat} jump={pace > 5} />
        <div className={styles.big}>
          <Stairs
            at={stage}
            kinds={kinds}
            climb={{ from: stage, to: goal, lit: stage }}
            beat={beat}
          />
        </div>
        <div className={styles.text}>
          <div className={styles.pace} role="radiogroup" aria-label={PLAN.paceLabel}>
            {PACES.map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={n === pace}
                onClick={() => {
                  setPace(n);
                  setBeat((b) => b + 1);
                }}
              >
                {PLAN.pace(n)}
              </button>
            ))}
          </div>
          <ul className={styles.gain}>
            <li>
              <Line name="word" />
              <span>
                <b>{PLAN.words(words)}</b>
                <small>{words > left ? PLAN.finishes : PLAN.stages(stage, goal)}</small>
              </span>
            </li>
            <li>
              <Line name="play" />
              <span>
                <b>{PLAN.sentences(sentencesInThreeMonths(tier))}</b>
                <small>{PLAN.sentencesNote}</small>
              </span>
            </li>
            <li>
              <Line name="day" />
              <span>
                <b>{PLAN.habit}</b>
                <small>{PLAN.habitNote}</small>
              </span>
            </li>
          </ul>
          <p className={styles.whole}>
            <Line name="up" size={18} />
            <span>
              <b>{PLAN.part}</b> {PLAN.whole(content.allSentences, content.words)}
            </span>
          </p>
        </div>
        <div className={styles.end}>
          <p className={styles.tiny}>{PLAN.tiny}</p>
          <button type="button" className={styles.go} onClick={onStart}>
            {PLAN.go}
          </button>
        </div>
      </div>
    </div>
  );
}
