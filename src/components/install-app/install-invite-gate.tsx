"use client";

import { useEffect, useState } from "react";

import { useAuthUserId } from "@/components/providers/auth-user-provider";
import { useFeatures } from "@/components/providers/feature-provider";
import { isStandalone, useInstallWindow } from "@/lib/install-app/install-window";
import { readInviteMemory } from "@/lib/install-app/invite-state";
import { detectInstallPlatform, inviteDue, isInAppBrowserAgent } from "@/lib/install-app/platform";

import { InstallInvite } from "./install-invite";

/**
 * Where the install invite may show (permission installApp): a signed-in learner on a phone (below
 * 768px, iPhone or Android) or a laptop (768px and wider: Chrome or Edge once they offer their own
 * install window, which they stop doing once the app is installed, or Safari 17+ on a Mac), not
 * already in the installed app, not in the Instagram or Facebook browser, and not hidden by «Not
 * now» or a recent drag (inviteDue). Decided once, after mounting.
 */
export function InstallInviteGate() {
  const open = useFeatures().rollouts.installApp;
  const userId = useAuthUserId();
  const hasWindow = useInstallWindow();
  const [eligible, setEligible] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!open || !userId) return;
    try {
      const ua = navigator.userAgent;
      const phoneWidth = window.matchMedia("(max-width: 767px)").matches;
      const kind = detectInstallPlatform(ua, navigator.maxTouchPoints, false);
      const laptopKind = kind === "desktop-chrome" || kind === "mac-safari";
      const fits = kind !== null && (laptopKind ? !phoneWidth : phoneWidth);
      setEligible(
        fits &&
          !isStandalone() &&
          !isInAppBrowserAgent(ua) &&
          inviteDue(readInviteMemory(), Date.now()),
      );
    } catch {
      setEligible(false);
    }
  }, [open, userId]);

  if (!open || !userId || !eligible || closed) return null;
  const platform = detectInstallPlatform(navigator.userAgent, navigator.maxTouchPoints, hasWindow);
  if (!platform) return null;
  // Chrome and Edge on a laptop say nothing once the app is installed: wait for their window.
  if (platform === "desktop-chrome" && !hasWindow) return null;
  return <InstallInvite platform={platform} onClosed={() => setClosed(true)} />;
}
