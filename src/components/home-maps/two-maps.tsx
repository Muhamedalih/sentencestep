"use client";

import { useEffect, useState, type ReactNode } from "react";

import { TabInk } from "@/components/app/tab-ink";
import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { preloadWordProgress } from "@/hooks/use-word-progress";
import { homeMapsStrings } from "@/lib/home-maps/strings";

import styles from "./home-maps.module.css";
import { MapIcon } from "./icons";
import { preloadWordsMap } from "./words-map-slot";

export type MapTab = "series" | "words";

/** How long after Home opens the words' files are fetched, once its own work is done. */
const WARM_WORDS_MS = 2500;

/**
 * The phone's Home as two maps (permission phoneTwoMaps): one tab for the series, one for the words.
 * The open tab is kept in the address (?map=words), so coming back from a round opens the same one. The
 * words are put on the page the first time their tab is opened, so a learner who only follows the
 * series pays nothing for them.
 */
export function TwoMaps({
  initialTab,
  series,
  words,
  banners,
  footer,
}: {
  initialTab: MapTab;
  series: ReactNode;
  words: ReactNode;
  banners?: ReactNode;
  footer?: ReactNode;
}) {
  const { locale } = useLocale();
  const s = homeMapsStrings(locale);
  const userId = useAuthUserId();
  // Permission homeBanners: plain text tabs with a line under the open one.
  const rollouts = useFeatures().rollouts;
  // Permission tabsUnderline: the same text tabs, with the line as one piece that slides (and follows a swipe).
  const ink = rollouts.tabsUnderline;
  const duo = rollouts.homeBanners || ink;
  const [tab, setTab] = useState<MapTab>(initialTab);
  const [wordsOpened, setWordsOpened] = useState(initialTab === "words");

  // On a slow phone those files take seconds, so they come in quietly before the tab is tapped. Not for a
  // guest, whose tap asks to sign up, nor on a laptop, where this whole block is hidden.
  useEffect(() => {
    if (!userId || wordsOpened || !window.matchMedia("(max-width: 767px)").matches) return;
    const timer = window.setTimeout(preloadWordsMap, WARM_WORDS_MS);
    return () => window.clearTimeout(timer);
  }, [userId, wordsOpened]);

  function open(next: MapTab) {
    if (next === tab) return;
    setTab(next);
    if (next === "words") setWordsOpened(true);
    const url = new URL(window.location.href);
    if (next === "words") url.searchParams.set("map", "words");
    else url.searchParams.delete("map");
    window.history.replaceState(window.history.state, "", url);
    window.scrollTo({ top: 0 });
  }

  const button = (id: MapTab, icon: "film" | "words") => (
    <button
      type="button"
      role="tab"
      id={`home-map-tab-${id}`}
      aria-selected={tab === id}
      aria-controls={`home-map-${id}`}
      onClick={() => open(id)}
      // The finger is already on the Words tab: start reading the learner's words now, not after the tap.
      onPointerDown={
        id === "words" && !wordsOpened
          ? () => {
              preloadWordsMap();
              preloadWordProgress(userId);
            }
          : undefined
      }
    >
      <MapIcon name={icon} />
      <span dir="auto">{s.tabs[id]}</span>
    </button>
  );

  return (
    <div className={styles.page}>
      {banners}
      <div
        className={styles.tabs}
        data-duo={duo ? "" : undefined}
        data-ink={ink ? "" : undefined}
        role="tablist"
        data-swipe-tabs=""
        aria-label={s.tabs.label}
      >
        {button("series", "film")}
        {button("words", "words")}
        {ink && <TabInk className={styles.tabInk} />}
      </div>
      <div
        role="tabpanel"
        id="home-map-series"
        aria-labelledby="home-map-tab-series"
        hidden={tab !== "series"}
      >
        {series}
      </div>
      <div
        role="tabpanel"
        id="home-map-words"
        aria-labelledby="home-map-tab-words"
        hidden={tab !== "words"}
      >
        {wordsOpened && words}
      </div>
      {footer}
    </div>
  );
}
