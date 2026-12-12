"use client";

import { TabLink } from "@/components/app/stories-mobile-tabs";
import { useLocale } from "@/components/providers/locale-provider";
import { useDeferredPrefetch } from "@/hooks/use-deferred-prefetch";
import { seriesSectionLabels } from "@/lib/passages/series";

/** The side menu's «Series / Listening texts» for a phone, whose bottom bar has no room for sub-items (as StoriesMobileTabs). */
export function PassagesMobileTabs({ active }: { active: "series" | "texts" }) {
  const { t, locale, dir } = useLocale();
  const labels = seriesSectionLabels(locale);
  useDeferredPrefetch([active === "series" ? "/learn/passages" : "/learn/passages/series"], 0);

  return (
    <div
      role="tablist"
      data-swipe-tabs=""
      aria-label={t.nav.passages}
      dir={dir}
      className="bg-muted/60 ring-border/50 mb-6 grid w-full grid-cols-2 gap-0.5 rounded-2xl p-1 ring-1 md:hidden"
    >
      <TabLink href="/learn/passages/series" active={active === "series"}>
        {labels.series}
      </TabLink>
      <TabLink href="/learn/passages" active={active === "texts"}>
        {labels.texts}
      </TabLink>
    </div>
  );
}
