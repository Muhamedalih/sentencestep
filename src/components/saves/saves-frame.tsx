import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * The head both halves of «محفوظاتي» share: the title (with the way back on a phone, where this page has
 * no top bar) and what sits beside it. The page itself is laid out left to right in every language, as
 * the rest of the site is.
 */
export function SavesFrame({
  title,
  back,
  beside,
  children,
}: {
  title: string;
  back: string;
  beside: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-3 pb-10 md:px-6 md:pt-7 md:pb-14" dir="ltr">
      <header className="mb-[18px] flex flex-wrap items-center gap-x-2 gap-y-3 md:mb-6 md:gap-x-6">
        <Link
          href="/learn"
          aria-label={back}
          className="-ms-2.5 grid size-11 place-items-center rounded-full md:hidden"
        >
          <ArrowLeft className="size-[22px]" aria-hidden="true" />
        </Link>
        <h1 className="text-[22px] leading-tight font-bold tracking-tight md:text-3xl">
          <span dir="auto">{title}</span>
        </h1>
        {beside}
      </header>
      {children}
    </div>
  );
}

/** The two halves of «محفوظاتي», words and sentences, as links: each is an address of its own. */
export function SavesTabs({
  active,
  words,
  sentences,
  labels,
}: {
  active: "words" | "sentences";
  words: number;
  sentences: number;
  labels: { tabsLabel: string; tabWords: string; tabSentences: string };
}) {
  const tabs = [
    { id: "words", label: labels.tabWords, count: words },
    { id: "sentences", label: labels.tabSentences, count: sentences },
  ] as const;
  return (
    <nav aria-label={labels.tabsLabel} className="flex gap-2 max-md:order-last max-md:w-full">
      {tabs.map((tab) => (
        <Link
          key={tab.id}
          href={`/learn/saved?tab=${tab.id}`}
          prefetch={false}
          aria-current={active === tab.id ? "page" : undefined}
          className={cn(
            "focus-visible:ring-ring flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 pointer-coarse:min-h-11",
            active === tab.id
              ? "border-primary bg-primary/15 text-foreground"
              : "border-border text-muted-foreground hover:text-foreground",
          )}
        >
          <span className="tabular-nums opacity-75">{tab.count}</span>
          <span dir="auto">{tab.label}</span>
        </Link>
      ))}
    </nav>
  );
}
