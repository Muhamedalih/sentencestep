"use client";

import { useEffect } from "react";

import { useGetStartedStep } from "@/components/providers/get-started-step-provider";
import { trackOnboardingStepAction } from "@/lib/analytics/track-actions";
import { isFirstReport } from "@/lib/first-run/first-report";
import type { OnboardingStep } from "@/lib/first-run/variant";

/**
 * Records that this first-run screen was shown (see trackOnboardingStepAction), once per step per
 * browser tab, tagged with the visitor's first-run variant. Pass `visible` as the same condition
 * that makes the screen render, so the row means "this visitor saw it".
 */
export function useOnboardingStepTracking(step: OnboardingStep, visible: boolean): void {
  const { firstRunVariant } = useGetStartedStep();
  useEffect(() => {
    if (!visible || !firstRunVariant || !isFirstReport(step)) return;
    void trackOnboardingStepAction(step, firstRunVariant).catch(() => {});
  }, [step, visible, firstRunVariant]);
}
