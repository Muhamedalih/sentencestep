"use client";

import { useFeatures } from "@/components/providers/feature-provider";
import { stageReadingAction } from "@/lib/core-1000/actions";
import { useEffect, useState } from "react";
import Link from "next/link";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { useLocale } from "@/components/providers/locale-provider";
import { CORE_STAGE_QUOTES } from "@/data/word-lists/core-1000-meta";
import { stageHref } from "@/lib/core-1000/model";
import { pctText } from "@/lib/core-1000/strings";
import { isLastOfLevel } from "@/lib/road-jump/place";

import { useCoreStrings } from "./use-road-strings";
import { useWordsRoad } from "./use-words-road";
import styles from "./core.module.css";

/** The line's words, each wrapped, the ones of this stage marked (punctuation stays outside). */
function Line({ en, learned }: { en: string; learned: readonly string[] }) {
  const marked = new Set(learned);
  const parts = en.split(/([A-Za-z]+(?:['’][A-Za-z]+)?)/);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} data-s={marked.has(part.toLowerCase()) ? "" : undefined}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/**
 * Screen D of «الأساس» (permission core1000): a stage is finished. The share of our texts' words the
 * learner understands grows in front of them (from what it was before the stage), and a real line of one
 * of our passages, every word of it now known, leads to that passage.
 */
export function CoreFinish({
  stage,
  before,
  after,
  onClose,
}: {
  stage: number;
  before: number;
  after: number;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const s = useCoreStrings();
  const ar = locale === "ar";
  const road = useWordsRoad();
  const quote = CORE_STAGE_QUOTES.find((one) => one.stage === stage);
  const [shown, setShown] = useState(before);
  // Step 3 (permission wordsOneRoad): the passage's opening lines, read here before opening it.
  const { rollouts } = useFeatures();
  const [reading, setReading] = useState<string[] | null>(null);
  useEffect(() => {
    if (!quote || !rollouts.wordsOneRoad) return;
    let live = true;
    void stageReadingAction(quote.passageId, quote.en).then((lines) => {
      if (live && lines.length > 1) setReading(lines);
    });
    return () => {
      live = false;
    };
  }, [quote, rollouts.wordsOneRoad]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(after);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round((before + (after - before) * eased) * 10) / 10);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [before, after]);

  const source = quote ? s.realLine(quote.passageTitle, quote.level) : null;

  return (
    <div className={`${styles.root} ${styles.layer}`} role="dialog" aria-modal="true">
      <LockBodyScroll />
      <div className={styles.fin} dir={ar ? "rtl" : "ltr"}>
        <div className={styles.k}>{s.finished(stage)}</div>
        <div className={styles.big}>{pctText(shown)}</div>
        <div className={styles.was}>
          {s.fromTexts} · {s.was} <bdi dir="ltr">{pctText(before)}</bdi>
        </div>
        <div className={styles.meter}>
          <i style={{ width: `${before}%` }} />
          <u style={{ left: `${before}%`, width: `${Math.max(0, shown - before)}%` }} />
        </div>
        {quote && source && (
          <div className={styles.quote}>
            <div className={styles.src}>
              {source.before}
              <bdi dir="ltr">{source.title}</bdi>
              {source.after}
              <bdi>{source.level}</bdi>
            </div>
            <div className={styles.en}>
              {reading ? (
                reading.map((one, index) => (
                  <p key={index} className={styles.read}>
                    <Line en={one} learned={quote.learned} />
                  </p>
                ))
              ) : (
                <Line en={quote.en} learned={quote.learned} />
              )}
            </div>
            {ar && !reading && <div className={styles.ar}>{quote.ar}</div>}
            <div className={styles.note}>{s.everyWord}</div>
          </div>
        )}
        <div className={styles.sp} />
        {quote && (
          <Link
            href={`/learn/passages/${quote.passageId}`}
            prefetch={false}
            className={styles.btn}
            data-tone="p"
          >
            {s.readPassage}
          </Link>
        )}
        {stage < road.last && !rollouts.wordsJumps ? (
          <Link
            href={stageHref(stage + 1)}
            prefetch={false}
            className={styles.btn}
            data-tone="o"
            onClick={onClose}
          >
            {s.nextStage(stage + 1)}
          </Link>
        ) : (
          <button type="button" className={styles.btn} data-tone="o" onClick={onClose}>
            {rollouts.wordsJumps && stage < road.last && !isLastOfLevel(stage, road)
              ? s.nextStage(stage + 1)
              : s.backToPath}
          </button>
        )}
      </div>
    </div>
  );
}
