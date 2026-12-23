"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { enterSwapSheet, subscribeUpgrade, upgradePhase } from "@/lib/billing/upgrade-swap";

/** How long a sheet takes to shrink away (the `data-swap="leave"` animations of the sheets' styles). */
const LEAVE_MS = 240;

const idle = () => "idle" as const;

/**
 * For a sheet with a Premium button: what to put in `data-swap` on the sheet and its veil. "wait" from the
 * press until the upgrade pop-up is ready (the button stays pressed), "leave" while the sheet shrinks away
 * and the pop-up grows in its place; the sheet is then closed for good.
 */
export function useUpgradeSwap(onClose: () => void): "wait" | "leave" | undefined {
  const phase = useSyncExternalStore(subscribeUpgrade, upgradePhase, idle);
  const [leaving, setLeaving] = useState(false);
  // Once it leaves it never comes back, even if the pop-up is closed in the same moment.
  if (phase === "open" && !leaving) setLeaving(true);

  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => enterSwapSheet(), []);
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => close.current(), LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  return leaving ? "leave" : phase === "loading" ? "wait" : undefined;
}
