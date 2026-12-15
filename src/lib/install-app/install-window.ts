"use client";

import { useSyncExternalStore } from "react";

import { trackInstallPromptAction } from "@/lib/install-app/actions";
import { rememberInstalled } from "@/lib/install-app/invite-state";
import { detectInstallPlatform } from "@/lib/install-app/platform";

/**
 * Chrome's own install window (permission installApp). Chrome announces it once per page load with
 * `beforeinstallprompt`; we keep that event (and stop Chrome's own small bar) so the invite's
 * «Install the app» button can open it later, on the finish page. `appinstalled` is recorded once.
 * startInstallCapture runs from InstallAppCapture, mounted around every signed-in learner screen
 * while the permission is open, so the event is kept across client navigations.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferred: BeforeInstallPromptEvent | null = null;
let started = false;
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

/** True when the page is open as the installed app (Android, desktop, or iPhone's home screen). */
export function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    );
  } catch {
    return false;
  }
}

const OPENED_KEY = "ss_install_opened";

export function startInstallCapture(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferred = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    rememberInstalled();
    notify();
    const platform =
      detectInstallPlatform(navigator.userAgent, navigator.maxTouchPoints, true) ?? "android";
    void trackInstallPromptAction("installed", platform).catch(() => {});
  });
  // The service worker (public/sw.js): notifications, and the small offline page.
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
  // iPhone sends no appinstalled: the first opening from the home screen counts instead (once).
  if (isStandalone()) {
    try {
      if (!window.localStorage.getItem(OPENED_KEY)) {
        window.localStorage.setItem(OPENED_KEY, "1");
        const platform = detectInstallPlatform(
          navigator.userAgent,
          navigator.maxTouchPoints,
          false,
        );
        if (platform && platform.startsWith("ios")) {
          void trackInstallPromptAction("installed", platform).catch(() => {});
        }
      }
    } catch {
      // Private mode: nothing is counted.
    }
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Whether Chrome's install window can be opened right now. */
export function useInstallWindow(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => deferred !== null,
    () => false,
  );
}

/** Opens Chrome's install window; resolves to the learner's answer, or null when there is none. */
export async function openInstallWindow(): Promise<"accepted" | "dismissed" | null> {
  const event = deferred;
  if (!event) return null;
  deferred = null; // A kept event can be used once.
  notify();
  try {
    await event.prompt();
    const choice = await event.userChoice;
    return choice.outcome;
  } catch {
    return null;
  }
}
