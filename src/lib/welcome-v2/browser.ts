"use client";

import { useSyncExternalStore } from "react";

import { FIRST_RUN_CONFIG_URL } from "@/lib/first-run/variant";
import {
  WELCOME_V2_STORAGE_KEY,
  decideWelcomeLook,
  isWelcomeLook,
  welcomeLookFromSearch,
  welcomeShareFromConfig,
  type WelcomeLook,
} from "@/lib/welcome-v2/look";

/**
 * The browser half of permission welcomeV2 (see look.ts): one answer for the whole page, shared by
 * the start page, every first-run step and the sign-in pages through useWelcomeV2(). It is known at
 * once for a visitor pinned by the address or already stored; a brand-new visitor waits for one small
 * cached request (the share), and sees the old look until it answers, exactly like today.
 */

let look: WelcomeLook | null = null;
let started = false;
const listeners = new Set<() => void>();

function readStored(): WelcomeLook | null {
  try {
    const value = window.localStorage.getItem(WELCOME_V2_STORAGE_KEY);
    return isWelcomeLook(value) ? value : null;
  } catch {
    return null;
  }
}

function store(value: WelcomeLook): void {
  try {
    window.localStorage.setItem(WELCOME_V2_STORAGE_KEY, value);
  } catch {
    // Storage blocked: this page still gets the answer, a later visit decides again.
  }
}

function settle(value: WelcomeLook): void {
  look = value;
  listeners.forEach((listener) => listener());
}

async function fetchShare(): Promise<number> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 2500);
  try {
    const response = await fetch(FIRST_RUN_CONFIG_URL, { signal: controller.signal });
    if (!response.ok) return 0;
    return welcomeShareFromConfig(await response.json());
  } catch {
    return 0;
  } finally {
    window.clearTimeout(timer);
  }
}

function start(): void {
  if (started) return;
  started = true;
  const forced = welcomeLookFromSearch(window.location.search);
  const stored = readStored();
  if (forced || stored) {
    const decided = decideWelcomeLook({ forced, stored, sharePercent: 0, random: 0 });
    store(decided.look);
    look = decided.look;
    return;
  }
  void fetchShare().then((sharePercent) => {
    const decided = decideWelcomeLook({ forced, stored, sharePercent, random: Math.random() });
    if (decided.remember) store(decided.look);
    settle(decided.look);
  });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): boolean {
  start();
  return look === "v2";
}

function getServerSnapshot(): boolean {
  return false;
}

/** Whether this visitor gets the new start page look (permission welcomeV2). False on the server. */
export function useWelcomeV2(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
