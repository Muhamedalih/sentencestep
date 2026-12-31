"use server";

import { getLocale } from "@/lib/i18n/get-locale";
import { addDays } from "@/lib/features/streak-freeze";
import { getRolloutAccess } from "@/lib/rollouts/queries";
import { getCurrentUser } from "@/lib/supabase/auth";

import { learnerCalendar, loadWeek, loadWeekGoal } from "./load";
import { addStudySeconds, saveGoal } from "./queries";
import { fitsThisWeek, GOAL_CHOICES, type GoalChoice, type WeekGoal } from "./week";

/** The learner «تقدّمي» is open to (permission progressPage), or null. */
async function learnerId(): Promise<string | null> {
  const [access, user] = await Promise.all([getRolloutAccess(), getCurrentUser()]);
  return access.progressPage && user ? user.id : null;
}

/** Adds what the study clock counted to the learner's day (see StudyTimer). The database bounds the amount. */
export async function addStudyTimeAction(seconds: number): Promise<boolean> {
  if (!Number.isInteger(seconds) || seconds < 1) return false;
  try {
    if (!(await learnerId())) return false;
    await addStudySeconds((await learnerCalendar()).today, seconds);
    return true;
  } catch (error) {
    console.error("[progress-page] saving the study time failed", error);
    return false;
  }
}

/** The week's goal for the flame page, which opens on the day's first finished lesson. Null: nothing to say. */
export async function loadWeekGoalAction(): Promise<WeekGoal | null> {
  try {
    const userId = await learnerId();
    if (!userId) return null;
    return await loadWeekGoal({
      userId,
      locale: await getLocale(),
      practised: Promise.resolve(null),
      todayCounts: true,
    });
  } catch (error) {
    console.error("[progress-page] the week's goal failed", error);
    return null;
  }
}

/**
 * Sets the days-a-week goal: from this week on when enough of its days are left, else from the next one.
 * Null when it was not saved.
 */
export async function setWeeklyGoalAction(
  choice: number,
): Promise<{ goal: GoalChoice; next: GoalChoice | null } | null> {
  const wanted = GOAL_CHOICES.find((one) => one === choice);
  if (!wanted) return null;
  try {
    const userId = await learnerId();
    if (!userId) return null;
    const { week, days, goal } = await loadWeek(userId, await getLocale());
    if (wanted === goal || fitsThisWeek(wanted, days)) {
      await saveGoal(week.start, wanted);
      return { goal: wanted, next: null };
    }
    await saveGoal(addDays(week.start, 7), wanted);
    return { goal, next: wanted };
  } catch (error) {
    console.error("[progress-page] saving the goal failed", error);
    return null;
  }
}
