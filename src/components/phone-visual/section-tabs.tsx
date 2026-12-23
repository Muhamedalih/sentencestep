"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import { LinkPendingMarker } from "@/components/app/link-pending-marker";
import { TabInk } from "@/components/app/tab-ink";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useDeferredPrefetch } from "@/hooks/use-deferred-prefetch";
import { useIntentPrefetch } from "@/hooks/use-intent-prefetch";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import styles from "./ui.module.css";

export type SectionTab =
  "stories" | "lessons" | "texts" | "series" | "road" | "topics" | "rules" | "drop";

function Tab({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  const intent = useIntentPrefetch(href);
  return (
    <Link href={href} prefetch={false} role="tab" aria-selected={active} {...intent}>
      {children}
      <LinkPendingMarker />
    </Link>
  );
}

/**
 * The one head of a section on a phone (permission phoneVisual): its tabs are its title, so there is no
 * other heading above them. Stories and the daily lessons; the texts and the series; the words road, its
 * topics, the rules and Word Drop. A sideways swipe changes the tab, as everywhere (PhoneSwipeTabs).
 */
export function SectionTabs({ active }: { active: SectionTab }) {
  const { locale } = useLocale();
  const { rollouts } = useFeatures();
  const s = phoneVisualStrings(locale).tabs;
  const group: { key: SectionTab; href: string; name: string }[] =
    active === "stories" || active === "lessons"
      ? [
          { key: "stories", href: "/learn/stories", name: s.stories },
          { key: "lessons", href: "/learn/path", name: s.lessons },
        ]
      : active === "texts" || active === "series"
        ? [
            { key: "texts", href: "/learn/passages", name: s.texts },
            { key: "series", href: "/learn/passages/series", name: s.series },
          ]
        : [
            { key: "road", href: "/learn/word-lists", name: s.road },
            { key: "topics", href: "/learn/word-lists?tab=topics", name: s.topics },
            ...(rollouts.dailyRule
              ? [{ key: "rules" as const, href: "/learn/rules", name: s.rules }]
              : []),
            ...(rollouts.wordDrop
              ? [{ key: "drop" as const, href: "/learn/word-drop", name: s.drop }]
              : []),
          ];
  useDeferredPrefetch(
    group.filter((tab) => tab.key !== active).map((tab) => tab.href),
    0,
  );
  return (
    <div
      className={`${styles.tabs} md:hidden`}
      role="tablist"
      data-swipe-tabs=""
      aria-label={group.find((tab) => tab.key === active)?.name ?? s.road}
    >
      {group.map((tab) => (
        <Tab key={tab.key} href={tab.href} active={tab.key === active}>
          <span dir="auto">{tab.name}</span>
        </Tab>
      ))}
      <TabInk className="text-foreground" />
    </div>
  );
}

/** The head of a section that has only one page (the videos): its name, in the same place. */
export function SectionName({ children }: { children: ReactNode }) {
  return (
    <h1 className={`${styles.name} md:hidden`}>
      <bdi>{children}</bdi>
    </h1>
  );
}
