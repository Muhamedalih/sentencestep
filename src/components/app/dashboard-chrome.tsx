"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

/** The pages whose phone head is their own (permission phoneVisual): the tabs of the section, or its name. */
const OWN_PHONE_HEAD: ReadonlySet<string> = new Set([
  "/learn/word-lists",
  "/learn/rules",
  "/learn/word-drop",
  "/learn/passages",
  "/learn/passages/series",
  "/learn/stories",
  "/learn/path",
  "/learn/video",
  "/learn/settings",
  "/learn/progress",
]);

/**
 * Wraps the dashboard's header/sidebar so /learn/settings can hide both of
 * them at md:+ only — desktop gets a focused, full-width settings screen
 * with no competing left-nav/top-bar chrome; the fixed bottom tab bar and
 * compact top bar below md: (see LearnSidebar/AppHeader's own responsive
 * classes) are untouched, since neither of those two components' own markup
 * changes here, only whether this wrapper renders them at all above md:.
 * Needs the current pathname, which only a Client Component can read, hence
 * this split from the (still async Server Component) layout itself.
 */
export function DashboardChrome({
  header,
  sidebar,
  children,
}: {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const { t } = useLocale();
  // The side menu runs the full height of the window (the logo is at its top) and the top bar sits above the page only, beside it.
  const focusedDesktopScreen = pathname === "/learn/settings";
  // The grey look of Home (permission "greyCalm") colours the cards only (see use-grey-home.ts): the page and the side menu stay black, so no data-grey-calm is set here any more (the rules in globals.css are left, unused).
  // A slightly lighter black page on Home (permission "softPage"): set on the top bar and the page only, so the side menu stays black (globals.css).
  const { rollouts } = useFeatures();
  const softPage = rollouts.softPage && pathname === "/learn";
  // Permission phoneVisual: on a phone a section's own tabs are its head, so the top bar stays on Home alone.
  const ownPhoneHead = rollouts.phoneVisual && OWN_PHONE_HEAD.has(pathname);

  return (
    <>
      <a
        href="#main-content"
        className="bg-background text-foreground ring-ring sr-only text-sm font-medium shadow-lg focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-md focus:px-4 focus:py-2 focus:ring-2"
      >
        {t.nav.skipToContent}
      </a>
      <div className="flex flex-1 flex-col md:flex-row">
        <div className={focusedDesktopScreen ? "md:hidden" : undefined}>{sidebar}</div>
        <div className="flex min-w-0 flex-1 flex-col" data-soft-page={softPage ? "" : undefined}>
          {/* data-app-bar: the phone's words road pins this bar while the learner is at their place (words-road.module.css). */}
          <div
            data-app-bar=""
            className={
              focusedDesktopScreen ? "md:hidden" : ownPhoneHead ? "max-md:hidden" : undefined
            }
          >
            {header}
          </div>
          <main
            id="main-content"
            tabIndex={-1}
            className={cn(
              "min-w-0 flex-1 pb-16 outline-none md:pb-0",
              rollouts.phoneVisual && "max-md:pb-[calc(67px+env(safe-area-inset-bottom,0px))]",
            )}
          >
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
