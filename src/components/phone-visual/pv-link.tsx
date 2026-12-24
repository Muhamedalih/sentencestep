"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

import { useLinkPending } from "@/hooks/use-link-pending";
import { cn } from "@/lib/utils";

import styles from "./ui.module.css";

/** Marks its link while the page behind it is on its way (see LinkPendingMarker), and wakes a page React left undrawn. */
function Pressed() {
  const pending = useLinkPending();
  return <span hidden data-pending={pending ? "" : undefined} />;
}

/**
 * Every link to a page inside the phone's look (permission phoneVisual). `warm`: Next fetches the page's
 * loading screen (about 2 KB) as the link comes into view, as the cards of the usual look do, so a press
 * answers at once instead of after the server's whole answer. Without it nothing is fetched before the
 * press. Either way the pressed link shows it (`data-pending`).
 */
export function PvLink({
  warm = false,
  className,
  children,
  ...link
}: Omit<ComponentProps<typeof Link>, "prefetch"> & { warm?: boolean }) {
  return (
    <Link {...link} className={cn(styles.press, className)} prefetch={warm ? null : false}>
      {children}
      <Pressed />
    </Link>
  );
}
