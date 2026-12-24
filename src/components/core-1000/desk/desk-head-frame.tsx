"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import { LaptopHeadEnd } from "@/components/laptop-visual/head-tabs";
import { useFeatures } from "@/components/providers/feature-provider";
import { deskStrings } from "@/lib/core-1000/desk-strings";
import type { SupportLocale } from "@/lib/i18n/locales";

import styles from "./desk.module.css";

export type DeskTab = "road" | "groups" | "series";

const HREF: Record<DeskTab, string> = {
  road: "/learn/word-lists",
  groups: "/learn/word-lists?tab=topics",
  series: "/learn/word-lists?tab=series",
};

/** The head of the laptop's words page: its title, its tabs (plain links) and, on the right, one number. */
export function DeskHeadFrame({
  active,
  series,
  locale,
  notes,
  sum,
  more,
}: {
  active: DeskTab | null;
  /** The learner has the series words. */
  series: boolean;
  locale: SupportLocale | null;
  notes?: Partial<Record<DeskTab, string>>;
  sum?: string | null;
  more?: ReactNode;
}) {
  const s = deskStrings(locale);
  // Permission laptopVisual: the top bar has the tabs, so this page only adds its number and its menu there.
  if (useFeatures().rollouts.laptopVisual)
    return sum || more ? (
      <LaptopHeadEnd>
        <div className={`${styles.desk} ${styles.up}`}>
          {sum && (
            <span className={styles.sum} dir="auto">
              {sum}
            </span>
          )}
          {more}
        </div>
      </LaptopHeadEnd>
    ) : null;
  const labels: Record<DeskTab, string> = {
    road: s.tabRoad,
    groups: s.tabTopics,
    series: s.tabSeries,
  };
  const tabs: DeskTab[] = series ? ["road", "groups", "series"] : ["road", "groups"];
  return (
    <header className={styles.head}>
      <h1 dir="auto">{s.title}</h1>
      <nav className={styles.tabs} aria-label={s.tabsLabel}>
        {tabs.map((tab) => (
          <Link
            key={tab}
            href={HREF[tab]}
            prefetch={false}
            aria-current={tab === active ? "page" : undefined}
          >
            <span dir="auto">{labels[tab]}</span>
            {notes?.[tab] && <small dir="auto">{notes[tab]}</small>}
          </Link>
        ))}
      </nav>
      {sum ? (
        <span className={styles.sum} dir="auto">
          {sum}
        </span>
      ) : (
        <span className={styles.sum} />
      )}
      {more}
    </header>
  );
}
