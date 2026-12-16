"use client";

import { phoneTablistClass, TabLink, useUnderlineTabs } from "@/components/app/stories-mobile-tabs";
import { TabInk } from "@/components/app/tab-ink";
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
  const underline = useUnderlineTabs();
  useDeferredPrefetch([active === "stories" ? "/learn/path" : "/learn/stories"], 0);

  return (
    <div
      role="tablist"
      data-swipe-tabs=""
      aria-label={t.nav.stories}
      dir={dir}
      className={cn(phoneTablistClass(underline), className)}
    >
      <TabLink href="/learn/stories" active={active === "stories"} underline={underline}>
        {t.nav.stories}
      </TabLink>
      <TabLink href="/learn/path" active={active === "lessons"} underline={underline}>
        {t.mobilePath.navLessons}
      </TabLink>
      {underline && <TabInk className="text-foreground" />}
    </div>
  );
}
