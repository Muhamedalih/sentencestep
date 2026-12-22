import type { OnboardingStep } from "./variant";

const SESSION_KEY_PREFIX = "looma:firstRunStep:";

/** True the first time this browser tab reports `step`. Storage that can't be used lets every call through — a repeated row is better than a lost one. Browser only. */
export function isFirstReport(step: OnboardingStep): boolean {
  try {
    const key = `${SESSION_KEY_PREFIX}${step}`;
    if (window.sessionStorage.getItem(key)) return false;
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Storage blocked.
  }
  return true;
}
