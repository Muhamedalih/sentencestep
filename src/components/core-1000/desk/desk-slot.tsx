"use client";

import { createContext, useContext } from "react";
import dynamic from "next/dynamic";

import { useWide } from "@/components/core-1000/use-words-home";
import { useLocale } from "@/components/providers/locale-provider";
import type { MapWordStops } from "@/lib/word-stops/load";
import type { WordGroupSummary } from "@/types/word-lists";

import { DeskHeadFrame, type DeskTab } from "./desk-head-frame";
import styles from "./desk.module.css";

export interface WordsDeskProps {
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  wordStops: MapWordStops | null;
  /** By stop: its first example (see stopExamples in lib/word-stops). */
  stopExamples: Record<string, string>;
  /** Admins only: whether they look at the road as someone who has not paid. */
  freeView: boolean | null;
  /** profiles.starting_level: where the level test begins. */
  startingLevel: number | null;
  /** The learner has the series words. */
  series: boolean;
}

const Desk = dynamic(() => import("./desk").then((module) => module.WordsDesk), {
  ssr: false,
  loading: () => <DeskWait />,
});
const Head = dynamic(() => import("./desk-head").then((module) => module.DeskHead), { ssr: false });

/** Whether the learner has the series words, for the head drawn while the page's own code loads. */
const SeriesContext = createContext(false);

/** The page before the road is here: the same head and the two empty panels, so nothing jumps. */
function DeskWait() {
  const { locale } = useLocale();
  const series = useContext(SeriesContext);
  return (
    <div className={styles.desk}>
      <DeskHeadFrame active="road" series={series} locale={locale} />
      <div className={styles.page} aria-hidden="true">
        <div className={styles.cols}>
          <div className={styles.map} />
          <div className={styles.guide} />
        </div>
      </div>
    </div>
  );
}

/** The laptop's words page (permission wordsDesk): the road and its guide. A phone loads nothing of it. */
export function WordsDeskSlot(props: WordsDeskProps) {
  const wide = useWide();
  return (
    <SeriesContext.Provider value={props.series}>
      {wide ? <Desk {...props} /> : <DeskWait />}
    </SeriesContext.Provider>
  );
}

/** The same head over the topics and the series words. */
export function DeskHeadSlot(props: {
  /** Null on a page of the words that has no tab of its own (the old map). */
  active: DeskTab | null;
  series: boolean;
  groups: WordGroupSummary[];
}) {
  const { locale } = useLocale();
  const wide = useWide();
  return (
    <div className={styles.desk}>
      {wide ? (
        <Head {...props} />
      ) : (
        <DeskHeadFrame active={props.active} series={props.series} locale={locale} />
      )}
    </div>
  );
}
