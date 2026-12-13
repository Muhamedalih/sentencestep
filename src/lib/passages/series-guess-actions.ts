"use server";

import { track } from "@/lib/analytics/track";
import { canEmailAccount } from "@/lib/email/nudges/select";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { guessAnsweredBy } from "@/lib/passages/series-guess";
import { seriesReminderId } from "@/lib/passages/series-reminder";
import { isStorableReminderTime } from "@/lib/session-end/reminder";
import { createClient } from "@/lib/supabase/server";

export type SeriesReminderResult = { ok: true } | { ok: false; reason: "unverified" | "error" };

/**
 * Stores the signed-in learner's one reminder for the series episode that opens tomorrow, as a
 * notification (the learner allowed them on this device; with no device left the hourly sender hands
 * it to the email) or as an email. Every condition is checked again here, since a Server Action can be
 * reached by a direct POST. Never throws.
 */
export async function setSeriesReminderAction(
  passageId: string,
  remindAt: string,
  channel: "email" | "push" = "email",
): Promise<SeriesReminderResult> {
  try {
    const features = await getEffectiveFeatures();
    const guess = typeof passageId === "string" ? guessAnsweredBy(passageId) : null;
    if (!features.rollouts.seriesGuess || !guess) return { ok: false, reason: "error" };

    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    const userId = data?.claims.sub;
    if (!userId) return { ok: false, reason: "error" };
    const byPush = channel === "push";
    // Reminders go only to addresses Google has verified, like every nudge (see canEmailAccount).
    if (
      !byPush &&
      !canEmailAccount(
        { app_metadata: data.claims.app_metadata },
        process.env.NUDGE_EMAIL_ALLOW_PASSWORD_ACCOUNTS === "true",
      )
    ) {
      return { ok: false, reason: "unverified" };
    }
    if (typeof remindAt !== "string" || !isStorableReminderTime(remindAt, new Date())) {
      return { ok: false, reason: "error" };
    }
    const { error } = await supabase.from("session_reminders").upsert(
      {
        user_id: userId,
        remind_at: new Date(remindAt).toISOString(),
        channel: byPush ? "push" : "email",
        lesson_mode: null,
        lesson_id: seriesReminderId(passageId),
        lesson_title: guess.nextTitle,
        word: null,
      },
      { onConflict: "user_id" },
    );
    return error ? { ok: false, reason: "error" } : { ok: true };
  } catch (error) {
    console.error("[series] setSeriesReminderAction failed", error);
    return { ok: false, reason: "error" };
  }
}

/**
 * Counts one showing of a Premium episode's first page at the end of the one before it (permission
 * episodeLockSale), for Admin > Episode lock. Only a signed-in learner, only an episode some guess leads
 * to. Never throws.
 */
export async function recordEpisodeLockShownAction(passageId: string): Promise<void> {
  try {
    const features = await getEffectiveFeatures();
    if (!features.rollouts.episodeLockSale) return;
    if (typeof passageId !== "string" || !guessAnsweredBy(passageId)) return;
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    const userId = data?.claims.sub;
    if (!userId) return;
    await track(
      { name: "EPISODE_LOCK_SHOWN", category: "PREMIUM", properties: { passageId } },
      userId,
    );
  } catch (error) {
    console.error("[series] recordEpisodeLockShownAction failed", error);
  }
}
