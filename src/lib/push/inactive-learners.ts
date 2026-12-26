import { nudgeLanguage, type NudgeLanguage } from "@/lib/email/nudges/copy";
import { comebackStage, type ComebackStage } from "@/lib/push/comeback";
import type { PushSubscriptionRecord } from "@/lib/push/subscriptions";
import { chunked } from "@/lib/supabase/chunked";
import { readAllPages } from "@/lib/supabase/read-all-pages";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

export interface InactiveSubscriber {
  userId: string;
  daysInactive: number;
  /** The date (YYYY-MM-DD) they last studied: it names this absence in the ledger. */
  lastActiveDate: string;
  stage: ComebackStage;
  language: NudgeLanguage;
  timezone: string | null;
  devices: PushSubscriptionRecord[];
}

/**
 * The learners a comeback notification is due for today, with their devices.
 *
 * It starts from the learners who allowed notifications (a few hundred rows), never from the learner
 * table: that one has over 15,000 rows and a single read of it returns the first 1,000 without a
 * word, which is how the old version reached 2 of the 371 learners it was meant for.
 */
export async function getInactiveSubscribers(now: Date): Promise<InactiveSubscriber[]> {
  const db = createServiceRoleClient();
  const subscriptions = await readAllPages((from, to) =>
    db
      .from("push_subscriptions")
      .select("user_id, endpoint, p256dh, auth")
      .order("id")
      .range(from, to),
  );
  const devicesOf = new Map<string, PushSubscriptionRecord[]>();
  for (const { user_id, ...device } of subscriptions) {
    devicesOf.set(user_id, [...(devicesOf.get(user_id) ?? []), device]);
  }

  const streaks = await chunked([...devicesOf.keys()], (chunk) =>
    db.from("streaks").select("user_id, last_active_date").in("user_id", chunk),
  );
  const due = streaks.flatMap(({ user_id: userId, last_active_date: lastActiveDate }) => {
    if (!lastActiveDate) return [];
    const daysInactive = Math.floor(
      (now.getTime() - new Date(lastActiveDate).getTime()) / 86_400_000,
    );
    const stage = comebackStage(daysInactive);
    return stage ? [{ userId, lastActiveDate, daysInactive, stage }] : [];
  });

  const profiles = await chunked(
    due.map((row) => row.userId),
    (chunk) => db.from("profiles").select("id, preferred_language, timezone").in("id", chunk),
  );
  const profileOf = new Map(profiles.map((profile) => [profile.id, profile]));
  return due.map((row) => ({
    ...row,
    language: nudgeLanguage(profileOf.get(row.userId)?.preferred_language),
    timezone: profileOf.get(row.userId)?.timezone ?? null,
    devices: devicesOf.get(row.userId) ?? [],
  }));
}
