/**
 * The streak flame (permission streakFlame): the first finished lesson, story or passage part of
 * the learner's day lights one step of a seven-day staircase. Whatever saved that completion calls
 * announceStreakLit with the streak it came back with; StreakFlameGate (mounted once around every
 * learner screen) listens and shows the screen once a day. Nothing here reads or writes the server.
 */

export const STREAK_LIT_EVENT = "ss:streak-lit";
const SEEN_KEY = "ss_streak_flame_day";

export interface StreakLitDetail {
  /** The streak after today's first completion (1 on a new or restarted streak). */
  days: number;
  /** Freeze days spent just now to carry the streak over missed days (drawn as ice steps). */
  frozen: number;
  /** The learner's own date the streak was lit on. */
  todayISO: string;
}

/** True when this save is what lit today: the streak's last active day moved to today. */
export function streakJustLit(
  beforeLastActive: string | null | undefined,
  afterLastActive: string | null | undefined,
  todayISO: string,
): boolean {
  return afterLastActive === todayISO && beforeLastActive !== todayISO;
}

export function announceStreakLit(detail: StreakLitDetail): void {
  if (typeof window === "undefined" || detail.days < 1) return;
  window.dispatchEvent(new CustomEvent<StreakLitDetail>(STREAK_LIT_EVENT, { detail }));
}

export function flameSeenOn(todayISO: string): boolean {
  try {
    return window.localStorage.getItem(SEEN_KEY) === todayISO;
  } catch {
    return false;
  }
}

export function markFlameSeen(todayISO: string): void {
  try {
    window.localStorage.setItem(SEEN_KEY, todayISO);
  } catch {
    // Private mode: the screen may show again today, which is harmless.
  }
}

export type StepState = "done" | "miss" | "frozen" | "today";

/** The seven steps, oldest first, ending on today. */
export function stairSteps(days: number, frozen: number): StepState[] {
  const steps: StepState[] = [];
  for (let back = 6; back >= 0; back--) {
    if (back === 0) steps.push("today");
    else if (back <= days - 1) steps.push(back <= frozen ? "frozen" : "done");
    else steps.push("miss");
  }
  return steps;
}
