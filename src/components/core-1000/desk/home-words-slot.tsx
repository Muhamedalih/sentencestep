"use client";

import dynamic from "next/dynamic";

import { useWide } from "@/components/core-1000/use-words-home";
import type { WordGroupSummary } from "@/types/word-lists";

import styles from "./desk.module.css";

const Box = dynamic(() => import("./home-words-box").then((module) => module.HomeWordsBox), {
  ssr: false,
  loading: () => <div className={styles.box} aria-hidden="true" />,
});

/** The words box of the laptop's Home (permission wordsDesk). A phone loads nothing of it. */
export function HomeWordsSlot(props: { groups: WordGroupSummary[]; isPremiumUser: boolean }) {
  return useWide() ? <Box {...props} /> : <div className={styles.box} aria-hidden="true" />;
}
