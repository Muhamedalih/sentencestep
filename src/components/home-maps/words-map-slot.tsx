"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

import styles from "./home-maps.module.css";

const loadWordsMap = () => import("./words-map");

/** The words map as its own file: it brings the whole road of words, and most visits never open its tab. */
const Lazy = dynamic(() => loadWordsMap().then((module) => module.WordsMap), {
  loading: () => <div className={styles.band} aria-hidden="true" />,
});

/** Starts fetching the map early (the finger is on its tab); a failure is met again, and shown, by the map itself. */
export function preloadWordsMap(): void {
  void loadWordsMap().catch(() => undefined);
}

export function WordsMapSlot(props: ComponentProps<typeof Lazy>) {
  return <Lazy {...props} />;
}
