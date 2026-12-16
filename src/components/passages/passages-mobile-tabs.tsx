"use client";

import { phoneTablistClass, TabLink, useUnderlineTabs } from "@/components/app/stories-mobile-tabs";
import { TabInk } from "@/components/app/tab-ink";
import { useLocale } from "@/components/providers/locale-provider";
import { useDeferredPrefetch } from "@/hooks/use-deferred-prefetch";
import { seriesSectionLabels } from "@/lib/passages/series";
import { cn } from "@/lib/utils";

/** The side menu's «Series / Listening texts» for a phone, whose bottom bar has no room for sub-items (as StoriesMobileTabs). */
export function PassagesMobileTabs({ active }: { active: "series" | "texts" }) {
  const { t, locale, dir } = useLocale();
  const labels = seriesSectionLabels(locale);
  const underline = useUnderlineTabs();
  useDeferredPrefetch([active === "series" ? "/learn/passages" : "/learn/passages/series"], 0);

  return (
    <div
      role="tablist"
      data-swipe-tabs=""
      aria-label={t.nav.passages}
      dir={dir}
      className={cn(phoneTablistClass(underline), "mb-6")}
    >
      <TabLink href="/learn/passages" active={active === "texts"} underline={underline}>
        {labels.texts}
      </TabLink>
      <TabLink href="/learn/passages/series" active={active === "series"} underline={underline}>
        {labels.series}
      </TabLink>
      {underline && <TabInk className="text-foreground" />}
    </div>
  );
}
