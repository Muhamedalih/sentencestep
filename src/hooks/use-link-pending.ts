"use client";

import { useEffect, useState } from "react";
import { useLinkStatus } from "next/link";

const RETRY_MS = 200;

/**
 * useLinkStatus for a link that only changes the query string of a page with a lot on it, and the cure
 * for such a link never finishing. Call it from a component rendered inside the <Link>.
 *
 * The router keeps the old page on screen while React waits for the new one's pieces. When the last
 * piece lands in the middle of a render, React 19's pingSuspendedRoot drops the wake-up, so the new page
 * sits ready in the router and is never drawn (Admin > Ratings, 2026-12-23: 5 of 6 clicks, with the
 * answer there in 0.25 s). Any update makes React try the waiting page again, so while the link is
 * pending this makes a tiny one of its own.
 */
export function useLinkPending(): boolean {
  const { pending } = useLinkStatus();
  const [, retry] = useState(0);

  useEffect(() => {
    if (!pending) return;
    const id = setInterval(() => retry((n) => n + 1), RETRY_MS);
    return () => clearInterval(id);
  }, [pending]);

  return pending;
}
