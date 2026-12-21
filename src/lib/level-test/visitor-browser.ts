"use client";

import { useSyncExternalStore } from "react";

import { FIRST_RUN_CONFIG_URL } from "@/lib/first-run/variant";

import {
  FIVE_LEVELS_STORAGE_KEY,
  decideLevelsLook,
  isLevelsLook,
  levelsLookFromSearch,
  levelsShareFromConfig,
  type LevelsLook,
} from "./visitor";

/** The browser half of permission fiveLevels (see visitor.ts): one answer for the whole page. */
let look: LevelsLook | null = null;
let started = false;
const listeners = new Set<() => void>();

function readStored(): LevelsLook | null {
  try {
    const value = window.localStorage.getItem(FIVE_LEVELS_STORAGE_KEY);
    return isLevelsLook(value) ? value : null;
  } catch {
    return null;
  }
}

function settle(next: { look: LevelsLook; remember: boolean }): void {
  look = next.look;
  if (!next.remember) return;
  try {
    window.localStorage.setItem(FIVE_LEVELS_STORAGE_KEY, next.look);
  } catch {
    // Storage blocked: this page still gets the answer, a later visit decides again.
  }
}

function start(): void {
  if (started) return;
  started = true;
  const pinned = levelsLookFromSearch(window.location.search) ?? readStored();
  if (pinned) {
    settle(decideLevelsLook({ pinned, sharePercent: 0, random: 0 }));
    return;
  }
  void fetch(FIRST_RUN_CONFIG_URL, { signal: AbortSignal.timeout(2500) })
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null)
    .then((config: unknown) => {
      const sharePercent = levelsShareFromConfig(config);
      settle(decideLevelsLook({ pinned: null, sharePercent, random: Math.random() }));
      listeners.forEach((listener) => listener());
    });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Whether this visitor's first run has the five levels. False on the server. */
export function useFiveLevels(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => {
      start();
      return look === "new";
    },
    () => false,
  );
}
