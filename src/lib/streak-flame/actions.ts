"use server";

import { recordActivityDay, recordStreakBridgeDays } from "@/lib/features/activity-queries";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { bestEffort, planStreakForCompletion } from "@/lib/features/streak-service";
import { plausibleLearnerDate } from "@/lib/passages/progress";
import { emptyProgressState } from "@/lib/progress/types";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchStreak, upsertStreak } from "@/lib/supabase/queries/progress";

/**
 * A finished word round counts as the day's learning for the streak — only where the streak flame
 * (permission streakFlame) is open; for everyone else word rounds leave the streak alone, as before.
 * Lights the streak when today is not lit yet (the same plan a lesson or a passage part uses,
 * freezes included) and returns what the flame shows; null when nothing was lit (a guest, the
 * permission closed, today already lit, or a date that cannot be right).
 */
export async function lightStreakForWordsAction(
  todayInput: unknown,
): Promise<{ days: number; frozen: number } | null> {
  const todayISO = plausibleLearnerDate(todayInput);
  if (!todayISO) return null;
  const [user, features] = await Promise.all([getCurrentUser(), getEffectiveFeatures()]);
  if (!user || !features.rollouts.streakFlame) return null;

  try {
    const before = (await fetchStreak(user.id)) ?? emptyProgressState.streak;
    if (before.lastActiveDate === todayISO) return null;
    const plan = await planStreakForCompletion(user.id, before, todayISO, features.streakCalendar);
    await upsertStreak(user.id, {
      currentStreak: plan.streak.currentStreak,
      longestStreak: plan.streak.longestStreak,
      lastActiveDate: plan.streak.lastActiveDate as string,
    });
    if (features.streakCalendar.trackActivity) {
      await bestEffort("words: streak bridge days", () => recordStreakBridgeDays(plan.bridges));
      await bestEffort("words: activity day", () => recordActivityDay(todayISO, 0, 0));
    }
    return { days: plan.streak.currentStreak, frozen: plan.freezesUsed };
  } catch (error) {
    console.error("[streak-flame] lighting the streak for a word round failed", error);
    return null;
  }
}
