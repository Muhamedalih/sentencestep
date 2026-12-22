"use client";

import { useMemo, useState } from "react";

import type { Tier } from "@/lib/level-test/engine";
import { PACES, PLAN_DAYS, planGoal, tierOfStage, type Pace } from "@/lib/level-test/levels";
import { boxOfStage, type TestReport as Report } from "@/lib/level-test/run";
import { LEVEL_TEXTS, REPORT } from "@/lib/level-test/texts";

import { NOTES, tone } from "./sounds";
import { Stairs } from "./stairs";
import { useKeys } from "./use-keys";
import styles from "./level-test.module.css";

const BOX = { 1: "A1–A2", 2: "B1", 3: "B2" } as const;

/** The day three months from now, or `days` from now ("23 مارس"). */
function dayAfter(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toLocaleDateString("ar-EG-u-nu-latn", {
    day: "numeric",
    month: "long",
  });
}

/**
 * The result: the spark climbs to the learner's stage and the steps after it stay empty, with the one
 * three months at 5 or 10 words a day reaches outlined; how many of the 1,000 words they know, and each
 * skill apart. What one or two questions can say is said as that.
 */
export function TestReport({
  report,
  tier,
  onMove,
  onRoad,
}: {
  report: Report;
  /** The level they said, which the site works at. */
  tier: Tier;
  /** Moves the whole site to the level that fits; answers whether it worked. */
  onMove: (tier: Tier) => Promise<boolean>;
  onRoad: () => void;
}) {
  const { startAt, passed, words } = report;
  const all = passed === 10;
  const [pace, setPace] = useState<Pace>(5);
  const goal = planGoal(startAt, pace);
  const finishes = pace * PLAN_DAYS >= (11 - startAt) * 100;
  const from = Math.min(10, report.lo + 1);
  const to = Math.min(10, report.hi + 1);
  const fits = tierOfStage(startAt);
  const day = dayAfter(finishes ? Math.ceil(((11 - startAt) * 100) / pace) : 91);
  const [moved, setMoved] = useState<"no" | "busy" | "yes" | "failed">("no");
  const kinds = useMemo(
    () => (!all && goal > startAt ? { [goal]: "goal" as const } : {}),
    [all, goal, startAt],
  );

  useKeys(({ code }) => {
    if (code !== "Enter" && code !== "NumpadEnter") return false;
    onRoad();
    return true;
  });

  const skills: { name: string; text: string; meter?: boolean }[] = [
    { name: REPORT.words, text: REPORT.wordsRange(words.lo, words.hi), meter: true },
    {
      name: REPORT.grammar,
      text:
        report.grammar === null
          ? REPORT.grammarNone
          : REPORT.grammarFrom(report.grammar, report.grammarRight, report.grammarAsked),
    },
  ];
  if (report.written)
    skills.push({
      name: REPORT.writing,
      text:
        report.written.first && report.written.known === report.written.words
          ? REPORT.wroteFirst
          : REPORT.wrote(report.written.known, report.written.words),
    });
  if (report.speaking)
    skills.push({
      name: REPORT.speaking,
      text: report.said ? REPORT.said(report.said.known, report.said.words) : REPORT.saidNot,
    });

  async function move() {
    setMoved("busy");
    setMoved((await onMove(fits)) ? "yes" : "failed");
  }

  return (
    <div className={`${styles.screen} ${styles.report}`}>
      <div className={styles.reportTop}>
        <p>{REPORT.yours}</p>
        <h2>{all ? REPORT.all : REPORT.start(startAt)}</h2>
        <p>
          {REPORT.level} <b className={styles.en}>{BOX[boxOfStage(startAt)]}</b> {REPORT.about}
          {from === to ? "." : REPORT.range(from, to)}
        </p>
      </div>
      <div className={styles.big}>
        <Stairs
          at={1}
          mark="over"
          kinds={kinds}
          flag={!all && goal - startAt >= 2 ? { step: goal, text: day } : undefined}
          climb={{ from: 1, to: startAt, lit: 1, party: true }}
        />
      </div>
      <div className={styles.text}>
        {!all && (
          <>
            <div className={styles.pace} role="radiogroup" aria-label={REPORT.paceLabel}>
              {PACES.map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={n === pace}
                  onClick={() => {
                    setPace(n);
                    tone(NOTES[n > 5 ? 6 : 4]!);
                  }}
                >
                  {REPORT.pace(n)}
                </button>
              ))}
            </div>
            <p className={styles.date} aria-live="polite">
              {finishes ? REPORT.finishes(pace, day) : REPORT.reaches(pace, goal, day)}
            </p>
          </>
        )}
        {skills.map((skill) => (
          <div key={skill.name} className={styles.skill}>
            <b>{skill.name}</b>
            <span>{skill.text}</span>
            {skill.meter && (
              <div className={styles.meter} aria-hidden="true">
                <i
                  style={{
                    left: `${words.lo / 10}%`,
                    width: `${Math.max(2, (words.hi - words.lo) / 10)}%`,
                  }}
                />
              </div>
            )}
          </div>
        ))}
        {(fits !== tier || moved === "yes") && (
          <div className={styles.tell} aria-live="polite">
            {moved === "yes" ? (
              REPORT.moved(LEVEL_TEXTS[fits].title)
            ) : (
              <>
                {REPORT.other(LEVEL_TEXTS[tier].title, LEVEL_TEXTS[fits].title)}{" "}
                {moved === "failed" ? (
                  REPORT.notMoved
                ) : (
                  <button type="button" disabled={moved === "busy"} onClick={() => void move()}>
                    {REPORT.move}
                  </button>
                )}
              </>
            )}
          </div>
        )}
        {report.missed.length > 0 && (
          <div className={styles.again}>
            <b>{REPORT.again}</b>
            <div className={styles.againWords}>
              {report.missed.map(([word, meaning]) => (
                <span key={word}>
                  <b className={styles.en}>{word}</b> {meaning}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className={styles.end}>
        <button type="button" className={styles.go} onClick={onRoad}>
          {REPORT.road}
        </button>
      </div>
    </div>
  );
}
