"use client";

import { useFeatures } from "@/components/providers/feature-provider";

/** Whether this viewer's pages ask the server through quietCall (permission phoneVisual) and not a Server Action. */
export function useQuietCalls(): boolean {
  return useFeatures().rollouts.phoneVisual;
}
