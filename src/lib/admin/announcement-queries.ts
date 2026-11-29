import { dedupeKeyFor } from "@/lib/email/events";
import { DEFAULT_LOCALE, SUPPORT_LOCALES } from "@/lib/i18n/locales";
import { SERIES_CAMPAIGN, type AnnouncementRecipient } from "@/lib/push/announcement";
import { getRolloutConfig } from "@/lib/rollouts/queries";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

/** PostgREST returns at most 1000 rows a call. */
const PAGE = 1000;
/** User ids per `in (...)` filter, to keep the request address short. */
const ID_CHUNK = 100;

/** Whether the series are open to every learner: the send to everyone is refused until they are. */
export async function isSeriesOpenToEveryone(): Promise<boolean> {
  const entry = (await getRolloutConfig({ fresh: true })).passageSeries;
  return entry.mode === "everyone" && entry.percent === 100;
}

/** Every learner with the bell on, with their devices and their language. */
export async function getAnnouncementRecipients(): Promise<AnnouncementRecipient[]> {
  const supabase = createServiceRoleClient();
  const byUser = new Map<string, AnnouncementRecipient>();

  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("push_subscriptions")
      .select("user_id, endpoint, p256dh, auth")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    for (const { user_id, endpoint, p256dh, auth } of data ?? []) {
      const recipient = byUser.get(user_id) ?? {
        userId: user_id,
        locale: DEFAULT_LOCALE,
        subscriptions: [],
      };
      recipient.subscriptions.push({ endpoint, p256dh, auth });
      byUser.set(user_id, recipient);
    }
    if (!data || data.length < PAGE) break;
  }

  const ids = [...byUser.keys()];
  for (let from = 0; from < ids.length; from += ID_CHUNK) {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, preferred_language")
      .in("id", ids.slice(from, from + ID_CHUNK));
    if (error) throw error;
    for (const { id, preferred_language } of data ?? []) {
      const locale = SUPPORT_LOCALES.find((candidate) => candidate === preferred_language);
      if (locale) byUser.get(id)!.locale = locale;
    }
  }

  return [...byUser.values()];
}

/** How many learners the series announcement has already reached. */
export async function countAnnouncementSent(): Promise<number> {
  const { count, error } = await createServiceRoleClient()
    .from("notification_events")
    .select("id", { count: "exact", head: true })
    .eq("type", "ANNOUNCEMENT_PUSH")
    .eq("dedupe_key", dedupeKeyFor({ type: "ANNOUNCEMENT_PUSH", campaign: SERIES_CAMPAIGN }))
    .eq("email_status", "sent");
  if (error) throw error;
  return count ?? 0;
}
