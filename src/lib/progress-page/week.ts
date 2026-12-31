import { addDays, daysBetween } from "@/lib/features/streak-freeze";

/**
 * The learner's week on «تقدّمي» (permission progressPage), after the approved mock-up
 * (reports/progress-challenge-mockup-2026-12-31.html). Every date is the learner's own "YYYY-MM-DD". Pure.
 */

/** Days a week a learner may aim for. */
export const GOAL_CHOICES = [3, 4, 5, 7] as const;
export type GoalChoice = (typeof GOAL_CHOICES)[number];
/** Small on purpose: most learners practise on one day, so the first goal is two days away. */
export const DEFAULT_GOAL: GoalChoice = 3;

export interface ProgressWeek {
  start: string;
  end: string;
  /** The first seven days of an account: they start on the day it was made, not on the usual first weekday. */
  first: boolean;
}

/** 0 = Sunday … 6 = Saturday. */
export function weekdayOf(iso: string): number {
  const [year = 1970, month = 1, day = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/** The week `today` is in. `joined` is the day the account was made, when it is known. */
export function weekAround(
  today: string,
  firstWeekday: number,
  joined: string | null,
): ProgressWeek {
  const age = joined ? daysBetween(joined, today) : -1;
  const first = joined !== null && age >= 0 && age < 7;
  const start = first ? joined : addDays(today, -((weekdayOf(today) - firstWeekday + 7) % 7));
  return { start, end: addDays(start, 6), first };
}

/** "today": not practised yet. "miss": a past day without practice. */
export type DayState = "done" | "today" | "miss" | "future";

export interface ProgressDay {
  iso: string;
  weekday: number;
  state: DayState;
  seconds: number;
}

export function daysOf(
  week: ProgressWeek,
  today: string,
  practised: ReadonlySet<string>,
  seconds: ReadonlyMap<string, number>,
): ProgressDay[] {
  return Array.from({ length: 7 }, (_, index) => {
    const iso = addDays(week.start, index);
    return {
      iso,
      weekday: weekdayOf(iso),
      state: practised.has(iso)
        ? "done"
        : iso === today
          ? "today"
          : iso < today
            ? "miss"
            : "future",
      seconds: seconds.get(iso) ?? 0,
    };
  });
}

export interface GoalRow {
  /** The first day of the week the goal starts from. */
  week: string;
  days: number;
}

const asChoice = (days: number): GoalChoice =>
  GOAL_CHOICES.find((choice) => choice === days) ?? DEFAULT_GOAL;

/** The goal of this week, and one that waits for the next. */
export function goalOf(
  rows: readonly GoalRow[],
  week: ProgressWeek,
): { goal: GoalChoice; next: GoalChoice | null } {
  const sorted = [...rows].sort((a, b) => a.week.localeCompare(b.week));
  const now = sorted.filter((row) => row.week <= week.end).at(-1);
  const later = sorted.find((row) => row.week > week.end);
  const goal = now ? asChoice(now.days) : DEFAULT_GOAL;
  const next = later ? asChoice(later.days) : null;
  return { goal, next: next === goal ? null : next };
}

/** Whether the week still has enough days for this goal; when it has not, the goal starts next week. */
export function fitsThisWeek(choice: number, days: readonly ProgressDay[]): boolean {
  return days.filter((day) => day.state !== "miss").length >= choice;
}

/** The week in a few words, for the places that lead to «تقدّمي»: Home's strip and the flame page. */
export interface WeekGoal {
  days: DayState[];
  done: number;
  goal: GoalChoice;
  /** Days still to practise; 0 once the goal is reached. */
  left: number;
  /** False when the week has fewer days left than the goal still needs. */
  fits: boolean;
}

export function weekGoalOf(days: readonly ProgressDay[], goal: GoalChoice): WeekGoal {
  const done = days.filter((day) => day.state === "done").length;
  return {
    days: days.map((day) => day.state),
    done,
    goal,
    left: Math.max(0, goal - done),
    fits: fitsThisWeek(goal, days),
  };
}

/** Whole minutes for the screen: any practice at all is at least one. */
export function minutesOf(seconds: number): number {
  return seconds > 0 ? Math.max(1, Math.round(seconds / 60)) : 0;
}

/**
 * How this week's minutes stand beside last week's. "counting": no minute was ever counted before this week
 * began, so there is nothing to compare with yet.
 */
export function compareWeeks(input: {
  week: ProgressWeek;
  thisWeek: number;
  lastWeek: number;
  /** The first day any minute was counted for this learner. */
  countedFrom: string | null;
}): { kind: "first" | "counting" | "same" } | { kind: "more" | "last"; minutes: number } {
  if (input.week.first) return { kind: "first" };
  // A last week that was only partly counted would make this one look better than it was.
  if (!input.countedFrom || input.countedFrom > addDays(input.week.start, -7))
    return { kind: "counting" };
  const more = minutesOf(input.thisWeek) - minutesOf(input.lastWeek);
  if (more > 0) return { kind: "more", minutes: more };
  return more === 0 ? { kind: "same" } : { kind: "last", minutes: minutesOf(input.lastWeek) };
}
