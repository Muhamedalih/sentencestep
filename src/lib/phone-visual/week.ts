import { addDays } from "@/lib/features/streak-freeze";
import { liveStreakDays } from "@/lib/progress/streak";
import type { SupportLocale } from "@/lib/i18n/locales";
import type { StreakState } from "@/lib/progress/types";

/** From Sunday. The browser's own short names are the whole word («الأربعاء»). */
const AR_DAYS = ["أحد", "إثن", "ثلا", "أرب", "خمي", "جمع", "سبت"];

/** The day the calendar week begins on: Saturday in Arabic, Monday elsewhere. */
export const firstWeekdayOf = (locale: SupportLocale | null | undefined): number =>
  locale === "ar" ? 6 : 1;

/** A weekday's name (0 = Sunday), short enough to stand under its circle, or whole. */
export function dayName(
  locale: SupportLocale | null | undefined,
  weekday: number,
  length: "short" | "long" = "short",
): string {
  if (locale === "ar" && length === "short") return AR_DAYS[weekday] ?? "";
  // 2024-01-07 is a Sunday.
  return new Intl.DateTimeFormat(locale ?? "en", { weekday: length }).format(
    new Date(2024, 0, 7 + weekday),
  );
}

export interface WeekDay {
  /** 0 = Sunday … 6 = Saturday. */
  weekday: number;
  /** "today" = today, with nothing practised yet. Left out: a day without practice, or one still to come. */
  state?: "done" | "today";
}

/** The last days a running streak stands on, for when the calendar itself is not there (yet). */
export function streakDays(streak: StreakState | null, today: string): string[] {
  const last = streak?.lastActiveDate;
  if (!streak || !last) return [];
  const length = Math.min(liveStreakDays(streak, today), 7);
  return Array.from({ length }, (_, back) => addDays(last, -back));
}

/** The calendar week around `today`, from `firstWeekday` on, with the days in `kept` ticked. */
export function weekOf(today: string, firstWeekday: number, kept: readonly string[]): WeekDay[] {
  const [year = 1970, month = 1, day = 1] = today.split("-").map(Number);
  const at = (new Date(year, month - 1, day).getDay() - firstWeekday + 7) % 7;
  return Array.from({ length: 7 }, (_, index) => {
    const weekday = (firstWeekday + index) % 7;
    if (index <= at && kept.includes(addDays(today, index - at))) return { weekday, state: "done" };
    return index === at ? { weekday, state: "today" } : { weekday };
  });
}
