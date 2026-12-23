"use client";

import Link from "next/link";

import { LinkPendingMarker } from "@/components/app/link-pending-marker";
import { useLocale } from "@/components/providers/locale-provider";
import { useIntentPrefetch } from "@/hooks/use-intent-prefetch";
import { phoneVisualStrings } from "@/lib/phone-visual/strings";

import { PvIcon, type PvIconName } from "./icons";
import styles from "./phone-bar.module.css";

export interface PhoneBarTab {
  key: "home" | "words" | "texts" | "stories" | "video";
  href: string;
}

const ICONS: Record<PhoneBarTab["key"], PvIconName> = {
  home: "home",
  words: "list",
  texts: "ear",
  stories: "book",
  video: "play",
};

function Tab({ tab, name, active }: { tab: PhoneBarTab; name: string; active: boolean }) {
  const intent = useIntentPrefetch(tab.href);
  return (
    <Link href={tab.href} prefetch={false} aria-current={active ? "page" : undefined} {...intent}>
      <span className={styles.icon}>
        <PvIcon name={ICONS[tab.key]} size={24} />
      </span>
      <span dir="auto">{name}</span>
      <LinkPendingMarker />
    </Link>
  );
}

/**
 * The bottom bar of the phone look (permission phoneVisual): every section is one tap away, so there is
 * no «More». The rules and Word Drop are tabs of the words, and «Contact us» is in the side menu.
 */
export function PhoneVisualBar({
  tabs,
  active,
}: {
  tabs: readonly PhoneBarTab[];
  active: PhoneBarTab["key"] | null;
}) {
  const { locale } = useLocale();
  const s = phoneVisualStrings(locale).nav;
  return (
    <div
      className={`${styles.bar} md:hidden`}
      style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}
    >
      {tabs.map((tab) => (
        <Tab key={tab.key} tab={tab} name={s[tab.key]} active={tab.key === active} />
      ))}
    </div>
  );
}
