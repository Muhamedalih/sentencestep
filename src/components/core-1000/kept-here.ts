"use client";

import { useSyncExternalStore } from "react";

import { readCoreLocal } from "@/lib/core-1000/local";

/**
 * The stages a learner keeps as they were (lib/core-1000/kept-stages.ts), as worked out in this tab: the
 * road is drawn with them at once, before the sign-in token of the next page carries them. A guest's are
 * kept in this browser.
 */
const GUEST = "guest";
const here = new Map<string, readonly number[]>();
const listeners = new Set<() => void>();

const listen = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function keepHere(userId: string | null, kept: readonly number[]) {
  here.set(userId ?? GUEST, kept);
  for (const listener of listeners) listener();
}

function keptOf(userId: string | null): readonly number[] | null {
  if (userId) return here.get(userId) ?? null;
  if (!here.has(GUEST)) here.set(GUEST, readCoreLocal(null).road?.kept ?? []);
  return here.get(GUEST)!;
}

export const useKeptHere = (userId: string | null): readonly number[] | null =>
  useSyncExternalStore(
    listen,
    () => keptOf(userId),
    () => null,
  );
