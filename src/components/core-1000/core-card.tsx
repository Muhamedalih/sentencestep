"use client";

import Link from "next/link";

import { useLocale } from "@/components/providers/locale-provider";
import {
  CORE_WORDS,
  coverageOf,
  currentStage,
  knownInStage,
  stageHref,
} from "@/lib/core-1000/model";
import { pctText } from "@/lib/core-1000/strings";

import styles from "./core.module.css";
import { useCoreProgress } from "./use-core-progress";
import { useCoreStrings } from "./use-road-strings";
import { useWordsRoad } from "./use-words-road";

const R = 36;
const LENGTH = 2 * Math.PI * R;

/** The ring: how much of our texts the learner understands. */
export function CoverageRing({ value }: { value: number }) {
  return (
    <div className={styles.ring}>
      <svg width="86" height="86" viewBox="0 0 86 86" aria-hidden="true">
        <circle cx="43" cy="43" r={R} stroke="var(--c-ring-track)" strokeWidth="9" fill="none" />
        <circle
          cx="43"
          cy="43"
          r={R}
          stroke="var(--c-blue)"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={LENGTH}
          strokeDashoffset={LENGTH * (1 - value / 100)}
        />
      </svg>
      <b>{pctText(Math.round(value))}</b>
    </div>
  );
}

/**
 * Screen A of «الأساس» (permission core1000): the card at the top of the words page and of the phone's
 * words map. The ring is the share of our texts' words the learner understands, the bar the words of
 * their stage, the button their stage's path. Drawn from the learner's finished words alone.
 */
export function CoreCard({
  fromSession = false,
  className,
}: {
  fromSession?: boolean;
  className?: string;
}) {
  const { locale } = useLocale();
  const s = useCoreStrings();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const { isLoaded, known } = useCoreProgress({ fromSession });
  const coverage = coverageOf(known);
  const road = useWordsRoad();
  const stage = currentStage(known, road);
  const inStage = stage ? knownInStage(stage, known) : 0;
  const total = stage?.words.length ?? 100;
  const started = CORE_WORDS.some((word) => known.has(word.id));

  return (
    <section
      className={`${styles.root} ${styles.core} ${className ?? ""}`}
      dir={dir}
      aria-busy={!isLoaded}
    >
      <div className={styles.top}>
        <CoverageRing value={isLoaded ? coverage : 0} />
        <div>
          <h3>{s.title}</h3>
          <p>{s.understand(pctText(Math.round(coverage)))}</p>
        </div>
      </div>
      <div className={styles.meta2}>
        <span>{stage ? s.stageOf(stage.n, road.last) : s.allDone}</span>
        {stage && <span>{s.wordsOf(inStage, total)}</span>}
      </div>
      <div className={styles.pb} dir={dir}>
        <i style={{ width: `${stage ? (inStage / total) * 100 : 100}%` }} />
      </div>
      <Link
        href={stageHref(stage?.n ?? road.last)}
        prefetch={false}
        className={styles.btn}
        data-tone="p"
      >
        {!stage ? s.allDone : started ? s.goOn(stage.n) : s.start}
      </Link>
    </section>
  );
}

/** The heading over the topics when «الأساس» stands above them. */
export function CoreTopicsHeading() {
  const { locale } = useLocale();
  const s = useCoreStrings();
  return (
    <div className={`${styles.root} ${styles.sec}`} dir={locale === "ar" ? "rtl" : "ltr"}>
      <b>{s.topics}</b>
      <span>{s.topicsNote}</span>
    </div>
  );
}
