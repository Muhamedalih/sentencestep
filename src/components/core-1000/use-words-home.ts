"use client";

import { useSyncExternalStore } from "react";

import { useFeatures } from "@/components/providers/feature-provider";

/** From here up the words have their own laptop page (permission wordsDesk); a phone has its road on Home. */
const WIDE = "(min-width: 768px)";

const subscribe = (changed: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

/** Whether the window is a laptop's or a tablet's: false on the server and in the first drawing. */
export function useWide(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
}

export const DESK_HREF = "/learn/word-lists";

/**
 * Where a round leads back to: the road on the phone's Home or, on a laptop that has one (wordsDesk) and
 * on a phone whose words have their own tab (phoneVisual), the words page.
 */
export function useWordsHome(): string {
  const { rollouts } = useFeatures();
  const wide = useWide();
  return (wide ? rollouts.wordsDesk : rollouts.phoneVisual) ? DESK_HREF : "/learn?map=words";
}
