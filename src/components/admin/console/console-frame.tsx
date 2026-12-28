"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  CreditCard,
  Gift,
  House,
  Inbox,
  LayoutGrid,
  LogOut,
  Send,
  SunMoon,
  Video,
  type LucideIcon,
} from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { useTheme } from "@/hooks/use-theme";
import {
  CONSOLE_SECTIONS,
  sectionOf,
  type ConsoleSection,
  type SectionId,
} from "@/lib/admin/console-nav";
import { cn } from "@/lib/utils";

const ICONS: Record<SectionId, LucideIcon> = {
  home: House,
  premium: Gift,
  payments: CreditCard,
  inbox: Inbox,
  video: Video,
  messages: Send,
  tools: LayoutGrid,
};

const INBOX_TITLES: Record<string, string> = {
  "/admin/reports": "التبليغات",
  "/admin/inbox": "الرسائل",
  "/admin/suggestions": "الاقتراحات",
  "/admin/ratings": "التقييمات",
};

/** Admin > Video is the only part served with YouTube in its CSP, so it opens with a full page load. */
function SectionLink({
  section,
  children,
  ...props
}: {
  section: ConsoleSection;
  className: string;
  "aria-current"?: "page";
  children: ReactNode;
}) {
  if (section.fullLoad) {
    return (
      <a href={section.href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={section.href} {...props}>
      {children}
    </Link>
  );
}

function CountBadge({
  count,
  urgent,
  className,
}: {
  count: number;
  urgent: boolean;
  className?: string;
}) {
  if (count <= 0) return null;
  return (
    <span
      className={cn(
        "rounded-full px-2 py-px text-xs font-bold tabular-nums",
        urgent ? "bg-danger text-danger-foreground" : "bg-secondary text-foreground",
        className,
      )}
    >
      {count > 999 ? "999+" : count}
    </span>
  );
}

const NAV_ITEM =
  "text-muted-foreground hover:text-foreground flex min-h-11 w-full items-center gap-3 rounded-[11px] px-3 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-5 [&_svg]:shrink-0";

/** Behind a counter of Home, so it has a title and a way back of its own on a phone. */
const WINDOW_PAGE = "/admin/subscribe-window";
const MESSAGES_PAGE = "/admin/messages";

/** Where the phone's back arrow goes, or null on the pages the bottom bar opens itself. */
function backOf(pathname: string, section: SectionId, itemOpen: boolean): string | null {
  if (section === "premium" || pathname === WINDOW_PAGE) return "/admin";
  if (section === "messages") return pathname === MESSAGES_PAGE ? "/admin/tools" : MESSAGES_PAGE;
  if (section === "inbox" && itemOpen) return pathname;
  if (section === "tools" && pathname !== "/admin/tools") return "/admin/tools";
  return null;
}

/**
 * The frame around every admin page (approved mock-up of 2026-12-24): a side menu of the sections on a
 * laptop; on a phone, a title on top and five buttons at the bottom. `--admin-bar` is the height the
 * phone's bar covers, for the pages that pin their own Save bar to the bottom.
 */
export function ConsoleFrame({
  counts,
  fullAdmin,
  children,
}: {
  counts: Partial<Record<SectionId, number>>;
  /** An editor only gets the content pages, so only Home and the tools. */
  fullAdmin: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const search = useSearchParams();
  const { toggle } = useTheme();
  const current = sectionOf(pathname);
  const sections = CONSOLE_SECTIONS.filter(
    (section) => fullAdmin || section.id === "home" || section.id === "tools",
  );
  const itemOpen = search.has("open");
  const back = backOf(pathname, current, itemOpen);
  const title =
    (current === "inbox" && itemOpen && INBOX_TITLES[pathname]) ||
    (pathname === WINDOW_PAGE && "نافذة الاشتراك") ||
    CONSOLE_SECTIONS.find((section) => section.id === current)?.label;

  return (
    <div
      dir="ltr"
      className="min-h-svh [--admin-bar:calc(63px+env(safe-area-inset-bottom))] lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:[--admin-bar:0px]"
    >
      <nav
        aria-label="أقسام الأدمن"
        className="adm border-border sticky top-0 hidden h-svh flex-col gap-[3px] overflow-y-auto border-r px-3 py-[18px] text-[15px] lg:flex"
      >
        <Link href="/admin" className="px-2.5 pb-[18px]">
          <Logo className="gap-2 font-bold" />
        </Link>
        {sections.map((section) => {
          const Icon = ICONS[section.id];
          const on = section.id === current;
          return (
            <div key={section.id} className="contents">
              {section.id === "tools" && <div className="bg-border mx-3 my-2.5 h-px shrink-0" />}
              <SectionLink
                section={section}
                aria-current={on ? "page" : undefined}
                className={cn(NAV_ITEM, on && "bg-muted text-foreground")}
              >
                <Icon aria-hidden="true" />
                <span>{section.label}</span>
                <CountBadge
                  count={counts[section.id] ?? 0}
                  urgent={section.id === "payments"}
                  className="ms-auto"
                />
              </SectionLink>
            </div>
          );
        })}
        <div className="mt-auto pt-4">
          <button type="button" onClick={toggle} className={NAV_ITEM}>
            <SunMoon aria-hidden="true" />
            <span>فاتح / داكن</span>
          </button>
          <Link href="/learn" className={NAV_ITEM}>
            <LogOut aria-hidden="true" />
            <span>الخروج من الأدمن</span>
          </Link>
        </div>
      </nav>

      <div className="flex min-w-0 flex-col">
        <header className="adm bg-background sticky top-0 z-40 flex min-h-[54px] items-center gap-2.5 px-4 text-[19px] font-bold lg:hidden">
          {back && (
            <Link
              href={back}
              aria-label="رجوع"
              className="-ms-2.5 grid size-11 place-items-center rounded-full"
            >
              <ChevronLeft aria-hidden="true" className="size-6" />
            </Link>
          )}
          {current === "home" && !back ? <Logo className="font-bold" /> : <span>{title}</span>}
        </header>

        <main className="mx-auto w-full max-w-[1180px] flex-1 overflow-x-clip px-3.5 pt-1 pb-[calc(var(--admin-bar)+24px)] lg:px-7 lg:pt-[22px] lg:pb-10">
          {children}
        </main>
      </div>

      <nav
        aria-label="أقسام الأدمن"
        className="border-border bg-card fixed inset-x-0 bottom-0 z-50 grid auto-cols-fr grid-flow-col border-t px-1 pt-[5px] pb-[max(8px,env(safe-area-inset-bottom))] lg:hidden"
      >
        {sections
          .filter((section) => section.onPhoneBar)
          .map((section) => {
            const Icon = ICONS[section.id];
            const on =
              section.id === current ||
              (section.id === "tools" && (current === "premium" || current === "messages"));
            return (
              <SectionLink
                key={section.id}
                section={section}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "relative grid min-h-[50px] content-center justify-items-center gap-0.5 text-xs font-semibold",
                  on ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <Icon aria-hidden="true" className="size-[22px]" />
                <span>{section.shortLabel}</span>
                <CountBadge
                  count={counts[section.id] ?? 0}
                  urgent={section.id === "payments"}
                  className="border-card absolute top-0 left-[54%] border-2 px-1.5 py-0 text-[11px]"
                />
              </SectionLink>
            );
          })}
      </nav>
    </div>
  );
}
