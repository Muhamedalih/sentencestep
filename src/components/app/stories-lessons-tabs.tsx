"use client";

import { TabLink } from "@/components/app/stories-mobile-tabs";
import { useLocale } from "@/components/providers/locale-provider";
import { useDeferredPrefetch } from "@/hooks/use-deferred-prefetch";
import { cn } from "@/lib/utils";

/**
 * «Stories / Lessons» at the top of both pages on a phone (permission phoneStoriesTab): the bottom bar's
 * «Stories» tab holds the stories and the daily lessons, the way Passages holds the series and the
 * listening texts (see PassagesMobileTabs). Stories comes first and is where the tab opens.
 */
export function StoriesLessonsTabs({
  active,
  className,
}: {
  active: "stories" | "lessons";
  className?: string;
}) {
  const { t, dir } = useLocale();
  useDeferredPrefetch([active === "stories" ? "/learn/path" : "/learn/stories"], 0);

  return (
    <div
      role="tablist"
      data-swipe-tabs=""
      aria-label={t.nav.stories}
      dir={dir}
      className={cn(
        "bg-muted/60 ring-border/50 grid w-full grid-cols-2 gap-0.5 rounded-2xl p-1 ring-1 md:hidden",
        className,
      )}
    >
      <TabLink href="/learn/stories" active={active === "stories"}>
        {t.nav.stories}
      </TabLink>
      <TabLink href="/learn/path" active={active === "lessons"}>
        {t.mobilePath.navLessons}
      </TabLink>
    </div>
  );
}
