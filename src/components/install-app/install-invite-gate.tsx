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
 * 768px, iPhone or Android), not already in the installed app, not in the Instagram or Facebook
 * browser, and not hidden by «Not now» or a recent drag (inviteDue). Decided once, after mounting.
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
      const phone = window.matchMedia("(max-width: 767px)").matches;
      const known = detectInstallPlatform(ua, navigator.maxTouchPoints, false) !== null;
      setEligible(
        phone &&
          known &&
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
  return <InstallInvite platform={platform} onClosed={() => setClosed(true)} />;
}
