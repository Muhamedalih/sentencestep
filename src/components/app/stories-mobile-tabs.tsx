"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import { LinkPendingMarker } from "@/components/app/link-pending-marker";
import { TabInk } from "@/components/app/tab-ink";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useDeferredPrefetch } from "@/hooks/use-deferred-prefetch";
import { useIntentPrefetch } from "@/hooks/use-intent-prefetch";
import { cn } from "@/lib/utils";

/**
 * Simple Stories/Longer Stories switch for the Stories pages, shown only
 * below md: — same gap and same fix as LibraryMobileTabs (see that
 * component's own doc comment): the sidebar's own Stories sub-nav (see
 * learn-sidebar.tsx) only renders on the md:+ desktop sidebar, so mobile had
 * no way to reach "Longer Stories" (/learn/normal) at all — the "Stories"
 * tab always opened Simple Stories. This is the mobile equivalent, rendered
 * at the top of each page instead of in the nav shell.
 *
 * Built so a tap never feels ignored: the OTHER tab's route is warmed
 * immediately on mount (this switch is the one thing a learner does next on
 * either page — it used to wait for the sidebar's ~1s background warm-up, so a
 * quick tap landed on a cold route), it's warmed again on finger-down, and a
 * pressed tab lights up at once while the next page loads.
 */
export function StoriesMobileTabs({
  active,
  className,
}: {
  active: "simplified" | "longer";
  className?: string;
}) {
  const { t, dir } = useLocale();
  const underline = useUnderlineTabs();
  useDeferredPrefetch([active === "longer" ? "/learn/stories" : "/learn/normal"], 0);

  return (
    <div
      role="tablist"
      data-swipe-tabs=""
      aria-label={t.nav.stories}
      dir={dir}
      className={cn(phoneTablistClass(underline), className)}
    >
      <TabLink href="/learn/normal" active={active === "longer"} underline={underline}>
        {t.storiesHub.longerTab}
      </TabLink>
      <TabLink href="/learn/stories" active={active === "simplified"} underline={underline}>
        {t.storiesHub.simplifiedTab}
      </TabLink>
      {underline && <TabInk className="text-foreground" />}
    </div>
  );
}

/** Permission tabsUnderline: the phone's two-tab switches take the look of Home's tabs (text, and a line that slides). */
export function useUnderlineTabs(): boolean {
  return useFeatures().rollouts.tabsUnderline;
}

/** The tablist of a phone two-tab switch: the grey box with a raised tab, or (tabsUnderline) Home's text tabs over a thin rule. */
export function phoneTablistClass(underline: boolean): string {
  return underline
    ? "border-border/70 relative grid w-full grid-cols-2 border-b md:hidden"
    : "bg-muted/60 ring-border/50 grid w-full grid-cols-2 gap-0.5 rounded-2xl p-1 ring-1 md:hidden";
}

export function TabLink({
  href,
  active,
  underline = false,
  children,
}: {
  href: string;
  active: boolean;
  /** Permission tabsUnderline: plain text; the line under the open tab is the tablist's TabInk. */
  underline?: boolean;
  children: ReactNode;
}) {
  const intent = useIntentPrefetch(href);

  if (underline) {
    return (
      <Link
        href={href}
        prefetch={false}
        role="tab"
        aria-selected={active}
        {...intent}
        className={cn(
          "focus-visible:ring-ring flex min-h-11 items-center justify-center px-2 py-1.5 text-center text-[15px] leading-snug font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset",
          // Pressed: the text lights at once while the next page loads (the line is already sliding over).
          "has-[[data-pending]]:text-foreground",
          active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {children}
        <LinkPendingMarker />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      role="tab"
      aria-selected={active}
      {...intent}
      className={cn(
        "focus-visible:ring-ring focus-visible:ring-offset-background flex min-h-11 items-center justify-center rounded-xl px-2 py-1.5 text-center text-sm leading-snug font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        // Pressed: look selected right away and pulse until the page swaps (see LinkPendingMarker).
        "has-[[data-pending]]:bg-background has-[[data-pending]]:text-primary has-[[data-pending]]:animate-pulse has-[[data-pending]]:shadow-sm",
        active
          ? "bg-background text-primary shadow-sm"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
      <LinkPendingMarker />
    </Link>
  );
}
