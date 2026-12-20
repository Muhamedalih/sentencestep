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

/** Fired when the last hold on the flame is let go (see holdStreakFlame). */
export const STREAK_FLAME_RELEASE_EVENT = "ss:streak-flame-release";
let holds = 0;

/**
 * Permission storyWordsTest: a step that must not be covered (a story's words test, which comes
 * after the save that lights the streak) holds the flame back; StreakFlameGate keeps the day's
 * flame waiting and shows it once every hold is let go. Returns the release, safe to call twice.
 */
export function holdStreakFlame(): () => void {
  holds += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    holds = Math.max(0, holds - 1);
    if (holds === 0 && typeof window !== "undefined") {
      window.dispatchEvent(new Event(STREAK_FLAME_RELEASE_EVENT));
    }
  };
}

export function streakFlameHeld(): boolean {
  return holds > 0;
}

/** Fired when the flame on screen is closed (its «Continue»). */
export const STREAK_FLAME_CLOSED_EVENT = "ss:streak-flame-closed";
let flameOnScreen = false;

/** StreakFlameGate says when the flame opens and closes; closing tells whoever waits for it. */
export function setStreakFlameOnScreen(open: boolean): void {
  flameOnScreen = open;
  if (!open && typeof window !== "undefined") {
    window.dispatchEvent(new Event(STREAK_FLAME_CLOSED_EVENT));
  }
}

/** Whether the flame is on screen right now. */
export function streakFlameOnScreen(): boolean {
  return flameOnScreen;
}

/**
 * Permission flameFirst: runs `then` once the flame is off the screen: at once when it is not open
 * (announceStreakLit shows it synchronously, so call this right after announcing), otherwise when
 * its «Continue» closes it. A finish page waits on it so the flame comes first and the page after.
 */
export function afterStreakFlame(then: () => void): void {
  if (!flameOnScreen || typeof window === "undefined") {
    then();
    return;
  }
  window.addEventListener(STREAK_FLAME_CLOSED_EVENT, () => then(), { once: true });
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
