"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { LinkPendingMarker } from "@/components/app/link-pending-marker";
import { useGermanLook } from "@/components/core-1000/german-road-context";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useDeferredPrefetch } from "@/hooks/use-deferred-prefetch";
import { useIntentPrefetch } from "@/hooks/use-intent-prefetch";
import { deskStrings } from "@/lib/core-1000/desk-strings";
import { laptopTabs, type LaptopTabKey } from "@/lib/laptop-visual/tabs";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";
import { progressPageStrings } from "@/lib/progress-page/strings";

import lap from "./lap.module.css";

const END_ID = "laptop-head-end";

function Tab({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  const intent = useIntentPrefetch(href);
  return (
    <Link
      href={href}
      prefetch={false}
      className={lap.tab}
      aria-current={active ? "page" : undefined}
      {...intent}
    >
      {children}
      <LinkPendingMarker />
    </Link>
  );
}

/**
 * The left half of the laptop's top bar (permission laptopVisual): the tabs of the section the learner is
 * in are its title, on every page in the same place; a section with one page has its name there. A page
 * with a head of its own (the saved items, the achievements) leaves it empty.
 */
export function LaptopHeadTabs({ signedIn, series }: { signedIn: boolean; series: boolean }) {
  const { t, locale } = useLocale();
  const { rollouts } = useFeatures();
  const german = useGermanLook();
  const pathname = usePathname();
  const tab = useSearchParams().get("tab");
  const s = phoneVisualStrings(locale);
  const { active, tabs } = laptopTabs(pathname, tab, {
    series,
    seriesWords: signedIn && rollouts.seriesWords && !german,
    rules: signedIn && rollouts.dailyRule,
  });
  const names: Record<LaptopTabKey, string> = {
    home: t.nav.home,
    stories: s.tabs.stories,
    lessons: s.tabs.lessons,
    texts: s.tabs.texts,
    series: s.tabs.series,
    road: s.tabs.road,
    topics: s.tabs.topics,
    seriesWords: deskStrings(locale).tabSeries,
    rules: s.tabs.rules,
    video: s.nav.video,
    progress: progressPageStrings(locale).title,
  };
  useDeferredPrefetch(
    tabs.filter((one) => one.key !== active && one.key !== "rules").map((one) => one.href),
  );
  if (tabs.length < 2)
    return tabs[0] ? (
      <span className={lap.tab} aria-current="page">
        <bdi>{names[tabs[0].key]}</bdi>
      </span>
    ) : null;
  return (
    <nav className={lap.tabs} aria-label={s.levels.section}>
      {tabs.map((one) => (
        <Tab key={one.key} href={one.href} active={one.key === active}>
          <bdi>{names[one.key]}</bdi>
        </Tab>
      ))}
    </nav>
  );
}

/** Where a page puts what belongs to its head but is not a tab (see LaptopHeadEnd). */
export function LaptopHeadPlace() {
  return <div id={END_ID} className="contents" />;
}

const nothing = () => () => {};

/** A page's own number or menu, drawn in the top bar beside the account's buttons. */
export function LaptopHeadEnd({ children }: { children: ReactNode }) {
  const place = useSyncExternalStore(
    nothing,
    () => document.getElementById(END_ID),
    () => null,
  );
  return place ? createPortal(children, place) : null;
}
