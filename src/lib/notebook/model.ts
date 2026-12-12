/**
 * «دفتري» (permission notebook): the learner's days as lines in a notebook, one sentence each, instead
 * of a flame. Pure on purpose (dates are the learner's local "YYYY-MM-DD", like streak.ts), so the card
 * on Home and the notebook page read the same lines and the rules are tested without a database.
 *
 * Nothing here decides the streak or spends a freeze: it only draws what activity_days already holds
 * (active / grace / frozen, written by the lesson and passage completion paths).
 */

import type { ActivityDay } from "@/lib/features/activity-queries";
import { addDays, daysBetween } from "@/lib/features/streak-freeze";

/** A line of the notebook. */
export type NotebookLineKind =
  /** A day the learner practised, with a sentence from that day when one was found. */
  | "written"
  /** A missed day a streak freeze («صفحة محفوظة») covered. */
  | "saved"
  /** A missed day the free one-day grace covered. */
  | "grace"
  /** A missed day nothing covered: a quiet dotted line, never a red mark. */
  | "empty"
  /** Today, not practised yet. */
  | "today";

export interface NotebookLine {
  day: string;
  kind: NotebookLineKind;
  /** The sentence written on this line ("written" only; may be missing when no source was found). */
  sentence?: string;
  isToday: boolean;
}

export interface NotebookData {
  lines: NotebookLine[];
  /** The streak as it stands today (liveStreakDays): never counts a lapsed streak. */
  days: number;
  longest: number;
  freezesRemaining: number;
  monthlyFreezes: number;
  /** Whole days since the last practised day when that is 14 or more (the «رجعة» look), else null. */
  awayDays: number | null;
  /** The last line written before a long absence, for the «رجعة» look. */
  lastWritten?: NotebookLine;
}

/** Days away from which Home greets the learner back instead of showing the usual card. */
export const COMEBACK_AFTER_DAYS = 14;

/**
 * The lines from `fromISO` to `todayISO`, oldest first. Days before the first day with any activity
 * row are left out (a new learner sees no wall of empty lines), and today always closes the list.
 */
export function buildLines(
  activity: ActivityDay[],
  sentences: ReadonlyMap<string, string>,
  fromISO: string,
  todayISO: string,
): NotebookLine[] {
  const byDay = new Map(activity.map((row) => [row.day, row]));
  const firstRow = activity
    .map((row) => row.day)
    .filter((day) => day >= fromISO && day <= todayISO)
    .sort()[0];
  const start = firstRow ?? todayISO;
  const lines: NotebookLine[] = [];
  const span = daysBetween(start, todayISO);
  for (let offset = 0; offset <= span; offset += 1) {
    const day = addDays(start, offset);
    const isToday = day === todayISO;
    const row = byDay.get(day);
    if (row?.kind === "active") {
      lines.push({ day, kind: "written", sentence: sentences.get(day), isToday });
    } else if (row?.kind === "frozen") {
      lines.push({ day, kind: "saved", isToday });
    } else if (row?.kind === "grace") {
      lines.push({ day, kind: "grace", isToday });
    } else {
      lines.push({ day, kind: isToday ? "today" : "empty", isToday });
    }
  }
  return lines;
}

/** Whole days since `lastActiveDate`, when it is at least COMEBACK_AFTER_DAYS; null otherwise. */
export function awayDaysSince(lastActiveDate: string | null, todayISO: string): number | null {
  if (!lastActiveDate) return null;
  const gap = daysBetween(lastActiveDate, todayISO);
  return gap >= COMEBACK_AFTER_DAYS ? gap : null;
}

/** Small stable hash, so a day always shows the same sentence of a lesson (no reshuffle on reload). */
function hash(text: string): number {
  let value = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    value ^= text.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
 * One sentence of a day's lesson or episode for its line: one that reads as a sentence on a single
 * line (4 to 9 words, under 48 characters), the same one every time for the same day. Falls back to
 * the shortest when none fits; undefined for an empty list.
 */
export function pickSentence(candidates: readonly string[], day: string): string | undefined {
  const clean = candidates.map((text) => text.trim()).filter((text) => text.length > 0);
  if (clean.length === 0) return undefined;
  const fitting = clean.filter((text) => {
    const words = wordCount(text);
    return words >= 4 && words <= 9 && text.length < 48;
  });
  if (fitting.length > 0) return fitting[hash(day) % fitting.length];
  return [...clean].sort((a, b) => a.length - b.length)[0];
}

/** The last `count` lines, for the card on Home (today is always the last of them). */
export function lastLines(lines: NotebookLine[], count: number): NotebookLine[] {
  return lines.slice(Math.max(0, lines.length - count));
}
