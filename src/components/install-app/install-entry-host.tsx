"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { holdForInstallInvite, releaseInstallInvite } from "@/lib/install-app/entry-hold";
import { isStandalone, useInstallWindow } from "@/lib/install-app/install-window";
import { readInviteMemory } from "@/lib/install-app/invite-state";
import {
  detectInstallPlatform,
  inviteDue,
  isInAppBrowserAgent,
  type InstallPlatform,
} from "@/lib/install-app/platform";

import { InstallInvite } from "./install-invite";
import s from "./install-invite.module.css";

/** The pages a learner lands on (Home and the tabs), never over a lesson or a reader. */
const ENTRY_PAGES = new Set([
  "/learn",
  "/learn/stories",
  "/learn/passages",
  "/learn/video",
  "/learn/word-lists",
  "/learn/words",
  "/learn/library",
]);
/** Once per visit (this tab). */
const SHOWN_KEY = "ss_install_entry_shown";
/** Chrome and Edge on a laptop announce their install window shortly after the page loads. */
const WINDOW_WAIT_MS = 4000;

function shownThisVisit(): boolean {
  try {
    return window.sessionStorage.getItem(SHOWN_KEY) === "1";
  } catch {
    return false;
  }
}

function markShown() {
  try {
    window.sessionStorage.setItem(SHOWN_KEY, "1");
  } catch {
    // A browser that keeps nothing may show it again on the next page of the same visit.
  }
}

/** The platform this browser can install on, or null when the invite is not for it. */
function eligibleKind(): InstallPlatform | null {
  const ua = navigator.userAgent;
  const phoneWidth = window.matchMedia("(max-width: 767px)").matches;
  const kind = detectInstallPlatform(ua, navigator.maxTouchPoints, false);
  if (!kind) return null;
  const laptopKind = kind === "desktop-chrome" || kind === "mac-safari";
  if (laptopKind === phoneWidth) return null;
  if (isStandalone() || isInAppBrowserAgent(ua)) return null;
  if (!inviteDue(readInviteMemory(), Date.now())) return null;
  return kind;
}

/**
 * Permission installApp: «Your spot on the screen» opens as a pop-up as soon as a signed-in learner
 * opens the site (Home or a tab, once per visit), before the subscription pop-ups, which wait for it
 * (entry-hold.ts). «Not now» brings it back the next day; it keeps coming back until the app is
 * installed. Phones and laptops (Chrome / Edge once they offer their install window, Safari 17+ on
 * a Mac). Mounted around every signed-in learner screen while the permission is open.
 */
export function InstallEntryHost() {
  const pathname = usePathname();
  const userId = useAuthUserId();
  const hasWindow = useInstallWindow();
  const [state, setState] = useState<"idle" | "waiting" | "open" | "closed">("idle");
  const holdingRef = useRef(false);

  const release = useCallback(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    releaseInstallInvite();
  }, []);

  // Decide once per visit, on the first landing page.
  useEffect(() => {
    if (state !== "idle" || !userId || !ENTRY_PAGES.has(pathname) || shownThisVisit()) return;
    let kind: InstallPlatform | null = null;
    try {
      kind = eligibleKind();
    } catch {
      kind = null;
    }
    if (!kind) return;
    holdingRef.current = true;
    holdForInstallInvite();
    setState(kind === "desktop-chrome" ? "waiting" : "open");
  }, [state, userId, pathname]);

  // Chrome / Edge on a laptop: open once their install window is offered, or give up quietly.
  useEffect(() => {
    if (state !== "waiting") return;
    if (hasWindow) {
      setState("open");
      return;
    }
    const timer = window.setTimeout(() => {
      setState("closed");
      release();
    }, WINDOW_WAIT_MS);
    return () => window.clearTimeout(timer);
  }, [state, hasWindow, release]);

  useEffect(() => {
    if (state === "open") markShown();
  }, [state]);

  // Leaving the site with it open: the subscription pop-ups are not left waiting.
  useEffect(() => release, [release]);

  if (state !== "open") return null;
  const platform = detectInstallPlatform(navigator.userAgent, navigator.maxTouchPoints, hasWindow);
  if (!platform) return null;

  return createPortal(
    <div className={s.entry} role="dialog" aria-modal="true">
      <div className={s.entryDim} />
      <div className={s.entryCard} dir="ltr">
        <InstallInvite
          platform={platform}
          popup
          onClosed={() => {
            setState("closed");
            release();
          }}
        />
      </div>
    </div>,
    document.body,
  );
}
