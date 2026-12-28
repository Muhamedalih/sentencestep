import type { SupportLocale } from "@/lib/i18n/locales";
import type { SquareState } from "@/lib/words-final/facts";
import type { FinalCard } from "@/lib/words-final/queue";
import type { OldItem } from "@/lib/words-final/types";

/**
 * A stage's exam that was left half-way, kept in this browser (permission wordsFinal), so the learner goes on
 * with the same words where they stopped. Its answers are already sent; only the place is kept here.
 */
export interface SavedExam {
  /** The day it was started, and the language its meanings are in. */
  on: string;
  locale: SupportLocale | null;
  items: OldItem[];
  squares: SquareState[];
  kept: number;
  queue: FinalCard[];
  pos: number;
  score: Record<string, boolean>;
}

const keyOf = (userId: string, stage: number) => `looma:stage-exam-2:${userId}:${stage}`;
/** Older than this, the words have moved on: a new exam is asked instead. */
export const SAVED_DAYS = 14;

export function readSavedExam(userId: string, stage: number): SavedExam | null {
  try {
    const saved = JSON.parse(localStorage.getItem(keyOf(userId, stage)) ?? "null") as SavedExam;
    const whole =
      saved !== null &&
      Array.isArray(saved.items) &&
      Array.isArray(saved.queue) &&
      saved.queue[saved.pos]?.step === "type";
    return whole ? saved : null;
  } catch {
    return null;
  }
}

export function saveExam(userId: string, stage: number, exam: SavedExam | null): void {
  try {
    if (exam) localStorage.setItem(keyOf(userId, stage), JSON.stringify(exam));
    else localStorage.removeItem(keyOf(userId, stage));
  } catch {
    // A full or closed storage: the exam still runs, it only cannot be continued later.
  }
}
