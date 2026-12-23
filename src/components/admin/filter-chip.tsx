"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import { useLinkPending } from "@/hooks/use-link-pending";
import { cn } from "@/lib/utils";

/**
 * A filter link of an admin list. A click that only changes the query string keeps the old page on
 * screen until the new one is ready (the router shows no skeleton for it), so the pressed chip lights up
 * and pulses straight away: without it a slow answer looks like a click that did nothing.
 */
export function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link href={href} aria-current={active ? "true" : undefined} className="rounded-md">
      <ChipFace active={active}>{children}</ChipFace>
    </Link>
  );
}

/** Its own component because useLinkPending only reports for the Link it is rendered inside. */
function ChipFace({ active, children }: { active: boolean; children: ReactNode }) {
  const pending = useLinkPending();
  return (
    <span
      aria-busy={pending || undefined}
      className={cn(
        "block rounded-md px-3 py-1.5 text-sm font-medium",
        active || pending ? "bg-muted" : "text-muted-foreground hover:text-foreground",
        pending && "animate-pulse",
      )}
    >
      {children}
    </span>
  );
}
