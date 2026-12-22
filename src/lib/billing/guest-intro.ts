"use client";

import { readSkippedOpeners } from "@/hooks/use-skipped-openers";
import { readProgress } from "@/lib/progress/store";

/**
 * A guest who has not yet finished (or skipped) their opening lesson is still in the get-started flow:
 * a pop-up must not open over it when the site opens. Read from this browser only (no request); the
 * pop-up then comes after the first finished lesson or on a later visit. A signed-in learner is past it.
 */
export function guestStillInIntro(): boolean {
  try {
    if (readSkippedOpeners().length > 0) return false;
    return readProgress().completions.length === 0;
  } catch {
    return false;
  }
}
