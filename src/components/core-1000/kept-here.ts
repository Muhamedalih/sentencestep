"use client";

import { useSyncExternalStore } from "react";

/**
 * The stages a learner keeps in their old places (lib/core-1000/kept-stages.ts), as worked out in this tab:
 * the road is drawn with them at once, before the sign-in token of the next page carries them.
 */
const here = new Map<string, readonly number[]>();
const listeners = new Set<() => void>();

const listen = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function keepHere(userId: string, kept: readonly number[]) {
  here.set(userId, kept);
  for (const listener of listeners) listener();
}

export const useKeptHere = (userId: string | null): readonly number[] | null =>
  useSyncExternalStore(
    listen,
    () => (userId ? (here.get(userId) ?? null) : null),
    () => null,
  );
