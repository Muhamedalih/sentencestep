"use client";

import { useEffect } from "react";

import { lockBodyScroll } from "@/lib/ui/scroll-lock";

/**
 * Locks page scroll for as long as this is mounted (lockBodyScroll, shared
 * with every other sheet and pop-up, so they can close in any order), as a
 * mountable child rather than an
 * inline effect, so each of the "get started" flow's six full-page
 * `fixed inset-0` steps (Opening, FirstTimeLanguagePicker,
 * StartingLevelOnboarding, CountryOnboarding, TutorialOnboarding,
 * OnboardingIntroCard) can drop it into their own JSX without restating
 * their own (carefully-gated) visibility condition as a second boolean for
 * a hook to depend on. Without this, the real page underneath a `fixed`
 * step stays scrollable — invisible on a mouse (the step visually covers
 * everything regardless), but a real source of jank on touch devices, where
 * scrolling/rubber-banding the hidden page behind a `position: fixed`
 * overlay is a well-known source of the overlay appearing to jump or tear
 * during the scroll.
 */
export function LockBodyScroll() {
  useEffect(() => lockBodyScroll(), []);
  return null;
}
