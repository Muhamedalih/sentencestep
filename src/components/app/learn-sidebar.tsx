"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookMarked,
  Headphones,
  Home,
  Keyboard,
  LayoutGrid,
  Library,
  Lightbulb,
  ListChecks,
  Lock,
  NotebookText,
  Play,
  Route,
  type LucideIcon,
} from "lucide-react";

import { LinkPendingMarker } from "@/components/app/link-pending-marker";
import { useWide } from "@/components/core-1000/use-words-home";
import { Logo } from "@/components/layout/logo";
import { PhoneVisualBar, type PhoneBarTab } from "@/components/phone-visual/phone-bar";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { useDeferredPrefetch } from "@/hooks/use-deferred-prefetch";
import { useIntentPrefetch } from "@/hooks/use-intent-prefetch";
import { usePhoneMoreSeen } from "@/hooks/use-phone-more-seen";
import { useVideoNew, useWordsNew } from "@/hooks/use-video-new";
import {
  INSTAGRAM_DM_URL,
  INSTAGRAM_HANDLE,
  contactStrings,
  type ContactStrings,
} from "@/lib/contact/instagram";
import { ruleStrings } from "@/lib/daily-rule/strings";
import { seriesSectionLabels } from "@/lib/passages/series";
import { learnLanguageStrings } from "@/lib/learn-language-strings";
import { videoNewLabel, videoStrings } from "@/lib/video-dictation/strings";
import { wordDropStrings } from "@/lib/word-drop/strings";
import { wordsHubStrings } from "@/lib/words-hub/strings";
import { cn } from "@/lib/utils";

/**
 * Persistent primary navigation for the learning app. Home (the dashboard,
 * at the bare /learn route) is nav item #1, Stories is nav item #2. Stories
 * and Ordinary Lessons (Stories/Ordinary Lessons merge) collapse into a
 * single "Stories" item pointing at /learn/normal (Daily Lessons opens by
 * default; the learner can still switch to General Stories from the sub-nav
 * right beneath it). Once that item is the active section (current route
 * under /learn/stories or /learn/normal), it grows two indented sub-links
 * right beneath it — "Longer Stories" i.e. Daily Lessons (/learn/normal),
 * shown first, then "Simple Stories" (/learn/stories) — same route split as
 * before, just reached from inside the sidebar itself instead of a second
 * top-level nav item. "Library" gets the identical treatment for admins: once
 * active (under /learn/library), it grows "Books" (/learn/library) and
 * "Novels" (/learn/library/novels) beneath it — this replaced the old
 * top-of-page Books/Novels pill toggle (formerly LibraryTypeToggle) both
 * pages used to render, same reasoning as the Stories merge: the split now
 * lives in the sidebar itself. Regular learners never see the Library item
 * at all (still admin-only — see (dashboard)/library/page.tsx's isAdmin()
 * gate). Both sub-navs are desktop-only (see their own `hidden md:flex`):
 * the mobile bottom tab bar has no room for a nested sub-list, so there
 * "Stories"/"Library" stay single plain buttons, same as every other mobile
 * tab. Both switches reappear on mobile a different way —
 * LibraryMobileTabs and StoriesMobileTabs, rendered at the top of each of
 * their pages instead of in this nav shell (see those components' own doc
 * comments). Same `NotebookText`/`Library` icons already used everywhere
 * else (see learning-modes.ts's modeMeta). Conversation (also a
 * LEARNING_MODE — see @/lib/learning-modes) is deliberately NOT listed here
 * — off the current roadmap for now (product call, not a removed feature:
 * /learn/conversation and its content are untouched, this just stops
 * linking to it from primary nav). Re-add its NAV_ITEMS entry to bring it
 * back.
 * Renders as a fixed bottom tab bar (even-width icon+label buttons) on
 * small screens — the standard mobile-app nav pattern, replacing an earlier
 * horizontal scrollable strip that clipped off-screen items with no visible
 * hint — and switches to a fixed vertical sidebar at md: — one component,
 * two responsive layouts, so there's no risk of the two ever drifting apart.
 * Labels come from the active learner-support locale (see useLocale) —
 * previously hardcoded to Arabic regardless of the chosen language, which
 * was one of the confirmed localization gaps.
 *
 * The streak/XP reminder that used to live at the top of this sidebar moved
 * to AppHeader's own center HUD (header/account-menu redesign, round 2) —
 * that one is visible on every viewport, not just md:+, so keeping a second
 * copy here would just be the same numbers shown twice.
 */
export function LearnSidebar({
  isAdminUser = false,
  libraryOpen,
  passagesEnabled = false,
  seriesSection = false,
  passagesTextsFirst = false,
  mobilePath = false,
  storiesTab = false,
  rulesEnabled = false,
  videoEnabled = false,
  videoLocked = false,
  wordDropEnabled = false,
  contactInstagram = false,
  wordBankEnabled = false,
  wordsHub = false,
  wordsSecond = false,
  storiesFirst = false,
  phoneVisual = false,
  laptopVisual = false,
}: {
  isAdminUser?: boolean;
  /** Whether the Library's menu item exists for this visitor: admins, and subscribers once the "libraryGift" permission is open for them. Defaults to isAdminUser. */
  libraryOpen?: boolean;
  /** The "passages" feature switch, resolved for this visitor — the nav item exists only while it is open to them (Admin preview: admins only). */
  passagesEnabled?: boolean;
  /** The Passages section is split for this visitor (see viewerHasSeriesSection): «Passages» opens the series and grows «Series» and «Listening texts» beneath it. */
  seriesSection?: boolean;
  /** The "passagesTextsFirst" permission: with the split section, «Passages» opens the Listening texts instead of the Series. */
  passagesTextsFirst?: boolean;
  /** The mobilePath permission, resolved for this visitor: below md: the bottom bar becomes Path, Passages, Stories, Lessons and More, whose sheet holds Words, the rule library, the Library and Video (the desktop sidebar is unchanged). */
  mobilePath?: boolean;
  /** The "phoneStoriesTab" permission (with mobilePath): the phone's «Stories» tab also holds the daily Lessons (/learn/path, reached by a switch at the top of both pages), and «Video» takes the Lessons tab's place in the bar. */
  storiesTab?: boolean;
  /** The "dailyRule" permission, resolved for this visitor (and signed in): the rule library, «قواعدي», is a menu item from md: up, and a tile in the phone's More sheet. */
  rulesEnabled?: boolean;
  /** The "videoDictation" permission, resolved for this visitor: «فيديو» is a menu item from md: up, and a tile in the phone's More sheet. */
  videoEnabled?: boolean;
  /** German is the chosen learning language (permission germanTrack, Admins only): «فيديو» stays in the md: sidebar but locked (dimmed, a lock, «soon», not a link), and is left out of the phone's More sheet, because German has no videos yet. */
  videoLocked?: boolean;
  /** The "wordDrop" permission, resolved for this visitor: «Word Drop» (the falling-words typing game) is a menu item from md: up, and a tile in the phone's More sheet. */
  wordDropEnabled?: boolean;
  /** The "contactInstagram" permission, resolved for this visitor: the «تواصل معنا» box at the foot of the md: sidebar, and the last tile of the phone's More sheet. */
  contactInstagram?: boolean;
  /** The "wordBank" permission or the saved words ("Personal word cards"), resolved for this visitor (and signed in): «كلماتي» is a menu item right before Word Lists from md: up, and a tile in the phone's More sheet. */
  wordBankEnabled?: boolean;
  /** The "wordsPage" permission, resolved for this visitor: «كلماتي» and Word Lists are ONE menu item, «الكلمات», and one row of the phone's More sheet; every page under /learn/words lights it up. */
  wordsHub?: boolean;
  /** The "wordsDesk" permission: from md: up the words stand second, right after Home, as «المفردات». */
  wordsSecond?: boolean;
  /** The "todayTidy" permission: on md: up, «Stories» opens General Stories, as the phone's tab does (Daily Lessons stays in its sub-menu). */
  storiesFirst?: boolean;
  /** The "phoneVisual" permission: below md: the bar is Home, Words, Texts, Stories and Video, with no «More» (see PhoneVisualBar). */
  phoneVisual?: boolean;
  /** The "laptopVisual" permission: from md: up a section's pages are tabs of the top bar, so the menu has no sub-lists and no «قواعدي» (a tab of the words). */
  laptopVisual?: boolean;
}) {
  const pathname = usePathname();
  const { t, dir, locale } = useLocale();
  // Until the learner has opened «فيديو» once, its button wears a small «new» word (see useVideoNew).
  const videoIsNew =
    useVideoNew(pathname.startsWith("/learn/video")) && videoEnabled && !videoLocked;
  const newLabel = videoNewLabel(locale);
  const lockedStrings = learnLanguageStrings(locale);
  // Same small «new» word on Words, until it has been opened once.
  const wordsIsNew = useWordsNew(pathname.startsWith("/learn/word-lists"));
  const showLibrary = false; // the Library section is hidden from everyone
  // Home is an exact match (not a prefix) — "/learn" is a short enough
  // prefix that /learn/settings, /learn/saved, and every other non-nav
  // route under it would otherwise light up Home too. Every other item
  // stays a prefix match, no catch-all fallback: /learn/settings and
  // /learn/saved (reached via the account menu, not this sidebar) used to
  // fall through to "library" by default and light up a nav item the
  // learner never clicked, which also would have mislabeled any future
  // non-Library route added under /learn the same way.
  const active =
    pathname === "/learn"
      ? "home"
      : pathname.startsWith("/learn/path")
        ? storiesTab
          ? "stories"
          : "path"
        : pathname.startsWith("/learn/normal")
          ? "stories"
          : pathname.startsWith("/learn/conversation")
            ? "conversation"
            : pathname.startsWith("/learn/stories")
              ? "stories"
              : pathname.startsWith("/learn/passages")
                ? "passages"
                : pathname.startsWith("/learn/video")
                  ? "video"
                  : pathname.startsWith("/learn/word-drop")
                    ? "word-drop"
                    : pathname.startsWith("/learn/word-lists")
                      ? "word-lists"
                      : pathname.startsWith("/learn/words")
                        ? wordsHub
                          ? "word-lists"
                          : "words"
                        : pathname.startsWith("/learn/library")
                          ? "library"
                          : pathname.startsWith("/learn/rules")
                            ? "rules"
                            : null;

  // Stories and Ordinary Lessons collapse into one "Stories" nav item, which
  // opens on /learn/normal (Daily Lessons) by default — see the
  // Stories/Library sub-navs rendered right below their parent items
  // further down. Order is Home, Stories, Library, Word Lists.
  // Library is admin-only for now (see (dashboard)/library/page.tsx and its
  // sibling pages, which enforce this same gate server-side) — a regular
  // learner never sees the nav item to it.
  // Passages sits right after Stories (the two reading-flavoured sections) and, like
  // Library, only exists while the section is open to this visitor — see
  // passagesEnabled (the "passages" feature switch: Admin preview = admins only).
  // Permission passagesTextsFirst: «Passages» opens the Listening texts; the Series stay a tab away.
  const passagesHref =
    seriesSection && !passagesTextsFirst ? "/learn/passages/series" : "/learn/passages";
  const NAV_ITEMS = [
    { key: "home", href: "/learn", label: t.nav.home, icon: Home },
    {
      key: "stories",
      href: storiesFirst || laptopVisual ? "/learn/stories" : "/learn/normal",
      label: t.nav.stories,
      icon: NotebookText,
    },
    { key: "passages", href: passagesHref, label: t.nav.passages, icon: Headphones },
    { key: "video", href: "/learn/video", label: videoStrings(locale).navLabel, icon: Play },
    { key: "library", href: "/learn/library", label: t.nav.library, icon: Library },
    { key: "words", href: "/learn/words", label: t.myWords.title, icon: BookMarked },
    {
      key: "word-lists",
      href: "/learn/word-lists",
      label:
        wordsSecond && locale === "ar"
          ? "المفردات"
          : wordsHub
            ? wordsHubStrings(locale).title
            : t.nav.wordLists,
      icon: ListChecks,
    },
    { key: "rules", href: "/learn/rules", label: ruleStrings(locale).myRules, icon: Lightbulb },
    {
      key: "word-drop",
      href: "/learn/word-drop",
      label: wordDropStrings(locale).navLabel,
      icon: Keyboard,
    },
  ].filter(
    (item) =>
      (item.key !== "library" || showLibrary) &&
      (item.key !== "passages" || passagesEnabled) &&
      (item.key !== "video" || videoEnabled) &&
      (item.key !== "word-drop" || wordDropEnabled) &&
      (item.key !== "rules" || (rulesEnabled && !laptopVisual)) &&
      (item.key !== "words" || (wordBankEnabled && !wordsHub)),
  );
  if (wordsSecond) {
    const at = NAV_ITEMS.findIndex((item) => item.key === "word-lists");
    NAV_ITEMS.splice(1, 0, ...NAV_ITEMS.splice(at, 1));
  }

  // The phone bar of the mobilePath permission: one tab per kind of content (Path, Passages, Stories and
  // the daily Lessons, named short here: the page it opens carries the full title) and «More», which
  // holds the sections that are not content tabs. Only drawn below md:, the desktop sidebar above keeps
  // its own items.
  const PHONE_ITEMS: PhoneMoreItem[] | null = phoneVisual
    ? []
    : mobilePath
      ? [
          { key: "home", href: "/learn", label: t.mobilePath.navPath, icon: Home },
          ...(passagesEnabled
            ? [{ key: "passages", href: passagesHref, label: t.nav.passages, icon: Headphones }]
            : []),
          { key: "stories", href: "/learn/stories", label: t.nav.stories, icon: NotebookText },
          ...(!storiesTab
            ? [{ key: "path", href: "/learn/path", label: t.mobilePath.navLessons, icon: Route }]
            : videoEnabled && !videoLocked
              ? [
                  {
                    key: "video",
                    href: "/learn/video",
                    label: videoStrings(locale).navLabel,
                    icon: Play,
                  },
                ]
              : []),
        ]
      : null;

  // What «More» holds, in this order: the rule library (a signed-in learner with dailyRule open), Words,
  // the Library (admins, and subscribers once libraryGift is open) and Video dictation (while its
  // permission is open). A visitor with only Words left (a guest) gets it as a plain tab instead.
  const MORE_ITEMS: PhoneMoreItem[] =
    mobilePath && !phoneVisual
      ? [
          ...(rulesEnabled
            ? [
                {
                  key: "rules",
                  href: "/learn/rules",
                  label: ruleStrings(locale).myRules,
                  icon: Lightbulb,
                },
              ]
            : []),
          ...(wordBankEnabled && !wordsHub
            ? [{ key: "words", href: "/learn/words", label: t.myWords.title, icon: BookMarked }]
            : []),
          {
            key: "word-lists",
            href: "/learn/word-lists",
            label: wordsHub ? wordsHubStrings(locale).title : t.mobilePath.navWords,
            icon: ListChecks,
            ...(wordsIsNew ? { tag: newLabel } : {}),
          },
          ...(showLibrary
            ? [
                {
                  key: "library",
                  href: "/learn/library",
                  label: t.nav.library,
                  icon: Library,
                  tag: t.mobilePath.moreSubscribers,
                },
              ]
            : []),
          ...(wordDropEnabled
            ? [
                {
                  key: "word-drop",
                  href: "/learn/word-drop",
                  label: wordDropStrings(locale).navLabel,
                  icon: Keyboard,
                },
              ]
            : []),
          ...(videoEnabled && !videoLocked && !storiesTab
            ? [
                {
                  key: "video",
                  href: "/learn/video",
                  label: videoStrings(locale).navLabel,
                  icon: Play,
                  ...(videoIsNew ? { tag: newLabel } : {}),
                },
              ]
            : []),
        ]
      : [];
  const showMore = MORE_ITEMS.length > 1;
  const phoneTabs = PHONE_ITEMS && !showMore ? [...PHONE_ITEMS, ...MORE_ITEMS] : PHONE_ITEMS;

  const wide = useWide();
  // Every route this sidebar links to, present on every /learn/* page —
  // warmed in the background instead of through each Link's own default
  // prefetch (see this file's Links below, all `prefetch={false}`) so they
  // don't all fire the instant this persistent nav mounts, competing with
  // whatever the current page itself needs to load. See
  // useDeferredPrefetch's own doc comment for why router.prefetch() (not a
  // <link> tag) is the right mechanism here.
  //
  // The sub-nav routes go first and don't wait out the usual startup delay:
  // the only thing a learner does next from Daily Lessons is tap General
  // Stories (or back), and queued behind the four primary routes that tap
  // landed on a cold route for about a second after every arrival — the
  // intermittent "button didn't respond" lag.
  const subNavHrefs =
    active === "stories"
      ? storiesTab
        ? ["/learn/stories", "/learn/path", "/learn/normal"]
        : ["/learn/stories", "/learn/normal"]
      : active === "passages" && seriesSection
        ? ["/learn/passages/series", "/learn/passages"]
        : active === "library" && showLibrary
          ? ["/learn/library", "/learn/library/novels"]
          : [];
  // Permission phoneVisual: the rules and Word Drop are tabs of the words, so they light that tab.
  const visualTabs: PhoneBarTab[] = [
    { key: "home", href: "/learn" },
    { key: "words", href: "/learn/word-lists" },
    ...(passagesEnabled ? [{ key: "texts" as const, href: passagesHref }] : []),
    { key: "stories", href: "/learn/stories" },
    ...(videoEnabled && !videoLocked ? [{ key: "video" as const, href: "/learn/video" }] : []),
  ];
  // On a phone with that bar only its own tabs are warmed: the others are behind a tab of theirs, which warms
  // them itself (SectionTabs), and a phone should not carry pages nobody asked for.
  const phoneBarOnly = phoneVisual && !wide;
  useDeferredPrefetch(phoneBarOnly ? [] : subNavHrefs, 0);
  useDeferredPrefetch(
    phoneBarOnly
      ? visualTabs.map((tab) => tab.href)
      : [...NAV_ITEMS, ...(PHONE_ITEMS ?? [])].map((item) => item.href),
  );
  const visualActive: PhoneBarTab["key"] | null =
    active === "home" || active === "stories" || active === "video"
      ? active
      : active === "passages"
        ? "texts"
        : active === "path"
          ? "stories"
          : active !== null && ["word-lists", "words", "rules", "word-drop"].includes(active)
            ? "words"
            : null;

  return (
    <nav
      aria-label={t.nav.ariaLabel}
      data-learn-side=""
      className={cn(
        "border-border/60 bg-background/95 fixed inset-x-0 bottom-0 z-40 border-t backdrop-blur-md",
        "md:bg-background/80 md:sticky md:top-0 md:bottom-auto md:h-svh md:border-t-0 md:border-r-0",
        laptopVisual ? "md:w-[220px]" : "md:w-[15.5rem]",
      )}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div
        className={cn(
          "group/bar flex items-stretch justify-around px-1 py-1.5",
          "md:h-full md:flex-col md:items-stretch md:justify-start md:gap-1 md:px-4 md:pt-6 md:pb-5",
          phoneVisual && "max-md:p-0",
          laptopVisual && "md:gap-[3px] md:px-3.5 md:pt-0",
        )}
      >
        {phoneVisual && <PhoneVisualBar tabs={visualTabs} active={visualActive} />}
        <Link
          href="/learn"
          aria-label={t.marketing.dashboardLinkAriaLabel}
          className={cn(
            "focus-visible:ring-ring hidden items-center rounded-lg outline-none focus-visible:ring-2 md:inline-flex",
            laptopVisual ? "mx-2 h-[76px] shrink-0" : "mx-2 mb-9",
          )}
        >
          <Logo className={cn("font-bold", laptopVisual ? "text-[19px]" : "text-xl")} />
        </Link>
        {NAV_ITEMS.flatMap((item) => {
          const Icon = item.icon;
          const isActive =
            active === item.key ||
            (laptopVisual &&
              ((item.key === "word-lists" && active === "rules") ||
                (item.key === "stories" && active === "path")));

          // German has no videos yet: the item stays in its place, dimmed and locked, and is not a link.
          if (item.key === "video" && videoLocked) {
            return [
              <div
                key="video-locked"
                role="link"
                aria-disabled="true"
                tabIndex={-1}
                title={lockedStrings.videoLockedHint}
                aria-label={`${item.label} — ${lockedStrings.videoLockedHint}`}
                className="text-muted-foreground/50 flex cursor-not-allowed items-center gap-3 rounded-[11px] px-3.5 py-[11px] text-[15px] whitespace-nowrap select-none max-md:hidden"
              >
                <Lock className="size-4 shrink-0" aria-hidden="true" />
                <span dir={dir}>{item.label}</span>
                <span
                  className="border-border ms-auto rounded-full border px-2 py-px text-[11px] leading-4"
                  dir={dir}
                >
                  {lockedStrings.videoLockedTag}
                </span>
              </div>,
            ];
          }

          const navLink = (
            <SidebarLink
              key={item.key}
              href={item.href}
              isActive={isActive}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-xs font-medium",
                "md:flex-none md:flex-row md:gap-3 md:rounded-[11px] md:px-3.5 md:py-[11px] md:text-[15px] md:whitespace-nowrap pointer-coarse:md:min-h-11",
                (PHONE_ITEMS || item.key === "rules") && "max-md:hidden",
                isActive
                  ? "text-primary md:text-foreground md:bg-foreground/[0.065]"
                  : "text-muted-foreground hover:text-foreground md:hover:bg-foreground/[0.04]",
                "has-[[data-pending]]:text-primary md:has-[[data-pending]]:bg-foreground/[0.065]",
                laptopVisual &&
                  "md:h-11 md:rounded-[13px] md:px-[13px] md:py-0 md:text-base md:font-semibold",
              )}
            >
              <Icon className="size-5 shrink-0 md:size-4" aria-hidden="true" />
              <span dir={dir}>{item.label}</span>
              {item.key === "video" && videoIsNew && <NewWord label={newLabel} dir={dir} />}
              {item.key === "word-lists" && wordsIsNew && <NewWord label={newLabel} dir={dir} />}
            </SidebarLink>
          );

          // The Stories/Ordinary Lessons and Library/Novels sub-navs (see
          // this file's own doc comment): only once the parent item is the
          // active section, and only on the md:+ sidebar — the mobile
          // bottom bar has no room for a nested sub-list.
          const subItems =
            item.key === "stories" && isActive
              ? [
                  {
                    key: "longer",
                    href: "/learn/normal",
                    label: t.storiesHub.longerTab,
                    isSubActive: pathname.startsWith("/learn/normal"),
                  },
                  {
                    key: "simplified",
                    href: "/learn/stories",
                    label: t.storiesHub.simplifiedTab,
                    isSubActive: pathname.startsWith("/learn/stories"),
                  },
                ]
              : item.key === "passages" && isActive && seriesSection
                ? [
                    {
                      key: "series",
                      href: "/learn/passages/series",
                      label: seriesSectionLabels(locale).series,
                      isSubActive: pathname.startsWith("/learn/passages/series"),
                    },
                    {
                      key: "texts",
                      href: "/learn/passages",
                      label: seriesSectionLabels(locale).texts,
                      isSubActive: !pathname.startsWith("/learn/passages/series"),
                    },
                  ]
                : item.key === "library" && isActive && showLibrary
                  ? [
                      {
                        key: "books",
                        href: "/learn/library",
                        label: t.bookLibrary.booksTabLabel,
                        isSubActive: !pathname.startsWith("/learn/library/novels"),
                      },
                      {
                        key: "novels",
                        href: "/learn/library/novels",
                        label: t.bookLibrary.novelsTabLabel,
                        isSubActive: pathname.startsWith("/learn/library/novels"),
                      },
                    ]
                  : null;

          if (!subItems || laptopVisual) return [navLink];

          return [
            navLink,
            <div
              key={`${item.key}-sub-nav`}
              className="hidden md:flex md:flex-col md:gap-0.5 md:ps-6 md:pe-3"
            >
              {subItems.map((subItem) => (
                <SidebarLink
                  key={subItem.key}
                  href={subItem.href}
                  isActive={subItem.isSubActive}
                  className={cn(
                    // A long name (Spanish: «Lecciones normales (escritura)») wraps inside its own pill
                    // instead of running out past the sidebar's edge.
                    "rounded-lg px-3 py-2 text-sm leading-snug font-medium pointer-coarse:min-h-11 pointer-coarse:py-3",
                    subItem.isSubActive
                      ? "text-foreground bg-foreground/[0.065]"
                      : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04]",
                    "has-[[data-pending]]:text-foreground has-[[data-pending]]:bg-foreground/[0.065]",
                  )}
                >
                  <span dir={dir}>{subItem.label}</span>
                </SidebarLink>
              ))}
            </div>,
          ];
        })}
        {phoneTabs?.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <SidebarLink
              key={`phone-${item.key}`}
              fullLoad={item.fullLoad}
              href={item.href}
              isActive={isActive}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-xs font-medium md:hidden",
                isActive
                  ? "text-primary group-has-[[data-more-open]]/bar:text-muted-foreground"
                  : "text-muted-foreground hover:text-foreground",
                "has-[[data-pending]]:text-primary",
              )}
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span dir={dir}>{item.label}</span>
            </SidebarLink>
          );
        })}
        {PHONE_ITEMS && showMore && (
          <PhoneMore
            key={pathname}
            items={MORE_ITEMS}
            active={active}
            label={t.mobilePath.navMore}
            dir={dir}
            contact={contactInstagram ? contactStrings(locale) : null}
          />
        )}
        {contactInstagram && <ContactBox dir={dir} strings={contactStrings(locale)} />}
      </div>
    </nav>
  );
}

/** One section of the phone bar: a plain tab, or a tile in the «More» sheet. */
interface PhoneMoreItem {
  key: string;
  href: string;
  label: string;
  icon: LucideIcon;
  /** A small line under the name in the sheet (the Library's «for subscribers»). */
  tag?: string;
  /** Loads as a new page, see SidebarLink. */
  fullLoad?: boolean;
}

/**
 * The phone bar's last tab, «More» (below md: only): the sections that are not content tabs (the rule
 * library, Words, the Library, Video dictation) sit in a small sheet above the bar, so a phone reaches
 * them without a sixth tab. The sheet closes on a tap outside it, on Escape and when the page changes
 * (LearnSidebar keys this component by the path, so it starts closed on every page); a tapped section
 * stays in view, pulsing like a bar tab, until its page arrives. While one of these sections is the
 * current page the tab takes its name and icon and stays lit, so the learner always sees where they
 * are, and a dot marks the tab until the sheet has been opened once on this device. The sheet hangs
 * from the bar's top edge (inside the fixed nav, whose backdrop blur would make a fixed child size
 * itself to the bar) and, while it is open, the page's own current tab steps back so only «More» is lit.
 */
function PhoneMore({
  items,
  active,
  label,
  dir,
  contact,
}: {
  items: readonly PhoneMoreItem[];
  active: string | null;
  label: string;
  dir: "ltr" | "rtl";
  /** The «تواصل معنا» tile, last in the sheet (permission contactInstagram), or null. */
  contact: ContactStrings | null;
}) {
  const [open, setOpen] = useState(false);
  const { seen, markSeen } = usePhoneMoreSeen();
  // Permission appleFeel: the sheet slides up out of the bar (a critically damped spring, Apple's
  // drawer), has a grabber, and follows the finger down: a drag past 60 px or a flick closes it, and
  // the close keeps the finger's speed. Without it, the sheet fades in and out as before.
  const appleFeel = useFeatures().rollouts.appleFeel;
  const reduceMotion = useReducedMotion();
  const slide = appleFeel && !reduceMotion;

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const current = items.find((item) => item.key === active);
  const Icon = current?.icon ?? LayoutGrid;

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        data-more-open={open ? "" : undefined}
        onClick={() => {
          setOpen((value) => !value);
          markSeen();
        }}
        className={cn(
          "flex flex-1 flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-xs font-medium md:hidden",
          "focus-visible:ring-ring focus-visible:ring-offset-background transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          open || current ? "text-primary" : "text-muted-foreground hover:text-foreground",
        )}
      >
        <span className="relative flex">
          <Icon className="size-5 shrink-0" aria-hidden="true" />
          {!seen && !current && (
            <span
              aria-hidden="true"
              className="bg-primary absolute -top-0.5 -right-1 size-2 rounded-full"
            />
          )}
        </span>
        <span dir={dir}>{current?.label ?? label}</span>
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="scrim"
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setOpen(false)}
              initial={appleFeel ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: appleFeel ? 0.2 : 0 } }}
              className={cn(
                "absolute inset-x-0 bottom-full h-svh cursor-default bg-black/30 md:hidden",
                !appleFeel && "motion-safe:animate-in motion-safe:fade-in duration-150",
              )}
            />
            <div
              key="sheet"
              className={
                appleFeel ? "absolute inset-x-0 bottom-full overflow-hidden md:hidden" : "contents"
              }
            >
              <motion.div
                role="group"
                aria-label={label}
                drag={appleFeel ? "y" : false}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0.04, bottom: 1 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 60 || info.velocity.y > 400) setOpen(false);
                }}
                initial={slide ? { y: "100%" } : false}
                animate={{ y: 0 }}
                exit={
                  slide
                    ? { y: "100%" }
                    : { opacity: 0, transition: { duration: appleFeel ? 0.15 : 0 } }
                }
                transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                className={cn(
                  "border-border/60 bg-background grid grid-cols-2 gap-2 rounded-t-2xl border border-b-0 p-3 md:hidden",
                  appleFeel
                    ? "relative touch-none pt-2"
                    : "motion-safe:animate-in motion-safe:fade-in absolute inset-x-0 bottom-full duration-150",
                )}
              >
                {appleFeel && (
                  <span
                    aria-hidden="true"
                    className="bg-muted-foreground/40 col-span-2 mx-auto mb-1 h-1.5 w-10 rounded-full"
                  />
                )}
                {items.map((item) => {
                  const ItemIcon = item.icon;
                  const isCurrent = item.key === active;
                  return (
                    <SidebarLink
                      key={item.key}
                      href={item.href}
                      isActive={isCurrent}
                      fullLoad={item.fullLoad}
                      onClick={isCurrent ? () => setOpen(false) : undefined}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border p-2.5 text-sm font-medium",
                        isCurrent
                          ? "border-primary/30 bg-brand-muted text-primary"
                          : "border-border/60 text-foreground active:bg-secondary",
                        "has-[[data-pending]]:border-primary/30 has-[[data-pending]]:bg-brand-muted",
                      )}
                    >
                      <span
                        className={cn(
                          "text-primary flex size-9 shrink-0 items-center justify-center rounded-[10px]",
                          isCurrent ? "bg-background/70" : "bg-brand-muted",
                        )}
                      >
                        <ItemIcon className="size-5" aria-hidden="true" />
                      </span>
                      <span dir={dir} className="min-w-0">
                        {item.label}
                        {item.tag && (
                          <span className="text-muted-foreground block text-[11px] font-normal">
                            {item.tag}
                          </span>
                        )}
                      </span>
                    </SidebarLink>
                  );
                })}
                {contact && (
                  <a
                    href={INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={contact.linkLabel}
                    onClick={() => setOpen(false)}
                    className="border-border/60 text-foreground active:bg-secondary focus-visible:ring-ring focus-visible:ring-offset-background col-span-2 flex items-center gap-2.5 rounded-xl border p-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  >
                    <span className="bg-brand-muted text-primary flex size-9 shrink-0 items-center justify-center rounded-[10px]">
                      <InstagramMark className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span dir={dir} className="block">
                        {contact.title}
                      </span>
                      <span
                        dir="ltr"
                        className="text-muted-foreground block truncate text-[11px] font-normal"
                      >
                        @{INSTAGRAM_HANDLE}
                      </span>
                    </span>
                  </a>
                )}
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * «تواصل معنا» at the foot of the md: sidebar (permission contactInstagram): pushed to the bottom by
 * mt-auto, the Instagram mark and the title on one line, the account name under them. A tap opens a chat
 * with the account on Instagram in a new tab. Desktop sidebar only: phones get the More sheet's tile.
 */
function ContactBox({ dir, strings }: { dir: "ltr" | "rtl"; strings: ContactStrings }) {
  return (
    <a
      href={INSTAGRAM_DM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={strings.linkLabel}
      title={strings.linkLabel}
      className={cn(
        "focus-visible:ring-ring focus-visible:ring-offset-background group hover:bg-foreground/[0.04] mt-auto hidden flex-col gap-0.5 rounded-xl border border-transparent px-3.5 py-2.5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 md:flex",
      )}
    >
      <span className="flex items-center gap-2.5 text-sm font-medium">
        <InstagramMark className="text-muted-foreground size-4 shrink-0" />
        <span dir={dir}>{strings.title}</span>
      </span>
      <span dir="ltr" className="text-muted-foreground ps-[26px] text-xs">
        @{INSTAGRAM_HANDLE}
      </span>
    </a>
  );
}

/** The Instagram mark as a line icon in the current colour (this lucide-react has no brand icons). */
function InstagramMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

/**
 * The small «new» word on the Video button: the brand colour, a soft dot that breathes beside it (still
 * when the visitor asks for less motion), gone for good once Video has been opened. Desktop sidebar only.
 */
function NewWord({ label, dir }: { label: string; dir: "ltr" | "rtl" }) {
  return (
    <span
      dir={dir}
      className="bg-brand-muted text-primary ms-auto hidden items-center gap-1 rounded-full px-2 py-0.5 text-[10px] leading-none font-semibold md:inline-flex"
    >
      <span
        aria-hidden="true"
        className="bg-primary size-1.5 rounded-full motion-safe:animate-pulse"
      />
      {label}
    </span>
  );
}

/**
 * One sidebar Link. `prefetch={false}` stays (see LearnSidebar's own
 * useDeferredPrefetch comment), which also turns off Next's hover/touch
 * prefetch — so warm the route on intent here instead — and the link lights up
 * the instant it is pressed (see LinkPendingMarker) rather than sitting
 * unchanged until the next page arrives.
 *
 * `fullLoad` renders a plain link, so the browser loads the page anew. No menu item uses it since
 * 2026-12-13: Video dictation needed it while only its own routes listed YouTube in the
 * Content-Security-Policy; every page lists it now (src/middleware.ts, WITH_YOUTUBE).
 */
function SidebarLink({
  href,
  isActive,
  className,
  fullLoad = false,
  onClick,
  children,
}: {
  href: string;
  isActive: boolean;
  className: string;
  fullLoad?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  const intent = useIntentPrefetch(href);

  if (fullLoad) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "focus-visible:ring-ring focus-visible:ring-offset-background transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          className,
        )}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      {...intent}
      className={cn(
        "focus-visible:ring-ring focus-visible:ring-offset-background transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 has-[[data-pending]]:animate-pulse",
        className,
      )}
    >
      {children}
      <LinkPendingMarker />
    </Link>
  );
}
