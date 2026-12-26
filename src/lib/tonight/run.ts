/**
 * «جملة الليلة» (permission tonightSentence): the sender. It rides on the session-reminder call the
 * server makes every few minutes, starts from the learners who allowed notifications (a few hundred
 * rows, never the whole learner table), keeps only those it is open for whose evening slot is now,
 * and only for them reads what they did last. One ledger row a learner a day (TONIGHT_PUSH) keeps it
 * to one message however often it runs. Never throws.
 */

import { SERIES_GUESSES } from "@/data/passages/series-guesses";
import { deriveAccessState } from "@/lib/billing/domain";
import { nudgeLanguage, type NudgeLanguage } from "@/lib/email/nudges/copy";
import {
  discardQueuedNotificationEvent,
  markNotificationEventSent,
  recordNotificationEvent,
} from "@/lib/email/notification-events";
import { PASSAGE_SERIES, SERIES_PASSAGE_IDS } from "@/lib/passages/series";
import { PushSubscriptionGoneError, isPushConfigured, sendPushNotification } from "@/lib/push/send";
import {
  deletePushSubscriptionByEndpoint,
  getPushSubscriptionsForUsers,
} from "@/lib/push/subscriptions";
import { isRolloutOpen } from "@/lib/rollouts/config";
import { getRolloutConfig } from "@/lib/rollouts/queries";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import {
  inSendSlot,
  isTonightKind,
  mayGoTonight,
  openUrl,
  pickTonight,
  sendHour,
  type NextEpisode,
  type SentTonight,
  type TonightKind,
} from "@/lib/tonight/pick";

const DEFAULT_ZONE = "Asia/Baghdad";
/** How far back a learner's study days and messages are read. */
const LOOKBACK_DAYS = 60;
const MAX_PER_RUN = 300;

type Db = ReturnType<typeof createServiceRoleClient>;

export interface TonightRunSummary {
  open: number;
  inSlot: number;
  sent: number;
  skipped: number;
  failed: number;
  byKind: Partial<Record<TonightKind, number>>;
  dryRun: boolean;
  /** Dry runs only: what each learner in their slot would get (no ids). */
  preview?: { kind: TonightKind; title: string; body: string; path: string }[];
}

interface LocalNow {
  day: string;
  hour: number;
  minute: number;
}

export function validZone(zone: string | null | undefined): string {
  if (!zone) return DEFAULT_ZONE;
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return zone;
  } catch {
    return DEFAULT_ZONE;
  }
}

export function localNow(now: Date, zone: string): LocalNow {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return {
    day: `${get("year")}-${get("month")}-${get("day")}`,
    hour: Number(get("hour")) % 24,
    minute: Number(get("minute")),
  };
}

async function allRows<T>(
  read: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>,
): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await read(from, from + 999);
    if (error) throw error;
    out.push(...(data ?? []));
    if (!data || data.length < 1000) return out;
  }
}

/** Who it is open for, among the learners with a device. */
async function openRecipients(db: Db, subscribed: string[]) {
  const config = await getRolloutConfig({ fresh: true });
  const entry = config.tonightSentence;
  const profiles: {
    id: string;
    role: string | null;
    preferred_language: string | null;
    timezone: string | null;
  }[] = [];
  for (let i = 0; i < subscribed.length; i += 200) {
    const { data, error } = await db
      .from("profiles")
      .select("id, role, preferred_language, timezone")
      .in("id", subscribed.slice(i, i + 200));
    if (error) throw error;
    profiles.push(...(data ?? []));
  }
  const open = [];
  for (const profile of profiles) {
    const isAdmin = profile.role === "admin";
    let email: string | null = null;
    if (!isAdmin && entry.mode === "emails") {
      const { data } = await db.auth.admin.getUserById(profile.id);
      email = data.user?.email ?? null;
    }
    if (
      isRolloutOpen(
        entry,
        { isAdmin, userId: profile.id, email, preview: false },
        "tonightSentence",
      )
    ) {
      open.push(profile);
    }
  }
  return open;
}

/** The series episode after the last one the learner finished, when it is written and not started. */
async function nextEpisodeFor(
  db: Db,
  userId: string,
  language: NudgeLanguage,
): Promise<NextEpisode | null> {
  const { data } = await db
    .from("passage_progress")
    .select("passage_id, sections_done, completed_at")
    .eq("user_id", userId)
    .in("passage_id", SERIES_PASSAGE_IDS as string[]);
  const rows = data ?? [];
  const finished = rows
    .filter((row) => row.completed_at)
    .sort((a, b) => String(b.completed_at).localeCompare(String(a.completed_at)))[0];
  if (!finished) return null;
  const locale = language === "en" ? "en" : language;
  for (const series of PASSAGE_SERIES) {
    const index = series.episodes.findIndex((e) => e.passageId === finished.passage_id);
    if (index < 0) continue;
    const next = series.episodes[index + 1];
    if (!next) return null;
    const started = rows.find((row) => row.passage_id === next.passageId);
    if (started && (started.sections_done > 0 || started.completed_at)) return null;
    const { data: passage } = await db
      .from("passages")
      .select("is_free")
      .eq("id", next.passageId)
      .maybeSingle();
    if (!passage) return null;
    const guess = SERIES_GUESSES.find((g) => g.next === next.passageId);
    return {
      passageId: next.passageId,
      number: index + 2,
      seriesTitle: series.title[locale],
      question: series.episodes[index]!.next[locale],
      free: passage.is_free === true,
      teaser: guess ? guess.teaser : null,
    };
  }
  return null;
}

/** The learner's sealed guess for that episode, in their language. */
async function guessFor(db: Db, userId: string, nextId: string, language: NudgeLanguage) {
  const { data } = await db
    .from("analytics_events")
    .select("event_properties")
    .eq("user_id", userId)
    .eq("event_name", "SERIES_GUESS")
    .order("created_at", { ascending: false })
    .limit(5);
  for (const row of data ?? []) {
    const props = row.event_properties as { next?: unknown; word?: unknown } | null;
    if (props?.next !== nextId || typeof props.word !== "string") continue;
    const option = SERIES_GUESSES.find((g) => g.next === nextId)?.options.find(
      (o) => o.word === props.word,
    );
    if (!option) return null;
    return language === "en" ? option.label : option.support[language];
  }
  return null;
}

async function premiumOf(db: Db, userId: string, now: Date): Promise<boolean> {
  const { data } = await db.from("subscriptions").select("*").eq("user_id", userId).maybeSingle();
  if (!data) return false;
  return deriveAccessState(
    {
      plan: data.plan,
      status: data.status,
      currentPeriodStart: data.current_period_start,
      currentPeriodEnd: data.current_period_end,
      cancelAtPeriodEnd: data.cancel_at_period_end,
      providerCustomerId: data.provider_customer_id,
      providerSubscriptionId: data.provider_subscription_id,
    },
    now,
  ).isPremium;
}

async function mistakeWordOf(db: Db, userId: string): Promise<string | null> {
  const { data } = await db
    .from("mistakes")
    .select("word")
    .eq("user_id", userId)
    .eq("status", "active")
    .order("mistake_count", { ascending: false })
    .limit(10);
  const word = (data ?? []).map((row) => row.word).find((w) => /^[a-z][a-z'-]{2,23}$/i.test(w));
  return word ?? null;
}

/** A 3–6 word sentence from the lesson the learner studied last. */
async function shortSentenceOf(db: Db, userId: string): Promise<string | null> {
  const { data: last } = await db
    .from("user_progress")
    .select("lesson_id")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!last) return null;
  const { data } = await db.from("sentences").select("en").eq("lesson_id", last.lesson_id);
  const fits = (data ?? [])
    .map((row) => row.en.trim())
    .filter((en) => {
      const words = en.split(/\s+/).length;
      return words >= 3 && words <= 6 && /^[A-Z][\w\s',.!?-]*$/.test(en);
    });
  return fits[0] ?? null;
}

export async function runTonightSentence(options: {
  now: Date;
  dryRun?: boolean;
}): Promise<TonightRunSummary> {
  const { now, dryRun = false } = options;
  const summary: TonightRunSummary = {
    open: 0,
    inSlot: 0,
    sent: 0,
    skipped: 0,
    failed: 0,
    byKind: {},
    dryRun,
    ...(dryRun ? { preview: [] } : {}),
  };
  if (!isPushConfigured()) return summary;
  const db = createServiceRoleClient();

  const subscribed = [
    ...new Set(
      (
        await allRows<{ user_id: string }>((from, to) =>
          db.from("push_subscriptions").select("user_id").range(from, to),
        )
      ).map((row) => row.user_id),
    ),
  ];
  if (subscribed.length === 0) return summary;
  const open = await openRecipients(db, subscribed);
  summary.open = open.length;
  if (open.length === 0) return summary;

  const ids = open.map((p) => p.id);
  const { data: reminders } = await db
    .from("session_reminders")
    .select("user_id, remind_at")
    .in("user_id", ids);
  const reminderOf = new Map((reminders ?? []).map((r) => [r.user_id, r.remind_at as string]));

  const due = [];
  for (const profile of open) {
    const zone = validZone(profile.timezone);
    const local = localNow(now, zone);
    const remindAt = reminderOf.get(profile.id);
    const reminderLocal = remindAt ? localNow(new Date(remindAt), zone) : null;
    if (!inSendSlot(local, sendHour(reminderLocal?.hour ?? null))) continue;
    due.push({ profile, local, ownReminderToday: reminderLocal?.day === local.day });
  }
  summary.inSlot = due.length;
  if (due.length === 0) return summary;

  const since = new Date(now.getTime() - LOOKBACK_DAYS * 86_400_000).toISOString();
  const devices = dryRun
    ? new Map()
    : await getPushSubscriptionsForUsers(due.map((d) => d.profile.id));

  for (const { profile, local, ownReminderToday } of due.slice(0, MAX_PER_RUN)) {
    try {
      const language = nudgeLanguage(profile.preferred_language);
      const [{ data: days }, { data: ledger }] = await Promise.all([
        db
          .from("activity_days")
          .select("day")
          .eq("user_id", profile.id)
          .eq("kind", "active")
          .gte("day", since.slice(0, 10))
          .order("day", { ascending: false })
          .limit(1),
        db
          .from("notification_events")
          .select("payload, email_status")
          .eq("user_id", profile.id)
          .eq("type", "TONIGHT_PUSH")
          .gte("created_at", since),
      ]);
      const lastActiveDay = (days?.[0]?.day as string | undefined) ?? null;
      const sent: SentTonight[] = (ledger ?? [])
        .filter((row) => row.email_status === "sent")
        .map((row) => row.payload as { day?: unknown; kind?: unknown })
        .filter(
          (p): p is SentTonight =>
            typeof p.day === "string" &&
            isTonightKind(p.kind) &&
            (!lastActiveDay || p.day > lastActiveDay),
        )
        .sort((a, b) => a.day.localeCompare(b.day));

      // The cheap checks first: most evenings end here for most learners.
      if (!mayGoTonight({ today: local.day, lastActiveDay, ownReminderToday, sent })) {
        summary.skipped += 1;
        continue;
      }

      const next = await nextEpisodeFor(db, profile.id, language);
      const [guess, premium, mistakeWord, shortSentence] = await Promise.all([
        next ? guessFor(db, profile.id, next.passageId, language) : null,
        next && !next.free ? premiumOf(db, profile.id, now) : false,
        mistakeWordOf(db, profile.id),
        shortSentenceOf(db, profile.id),
      ]);
      const message = pickTonight({
        language,
        today: local.day,
        lastActiveDay,
        ownReminderToday,
        sent,
        premium,
        next,
        guess,
        mistakeWord,
        shortSentence,
      });
      if (!message) {
        summary.skipped += 1;
        continue;
      }
      if (dryRun) {
        summary.preview?.push({
          kind: message.kind,
          title: message.title,
          body: message.body,
          path: message.path,
        });
        summary.byKind[message.kind] = (summary.byKind[message.kind] ?? 0) + 1;
        continue;
      }

      const userDevices = devices.get(profile.id) ?? [];
      if (userDevices.length === 0) {
        summary.skipped += 1;
        continue;
      }
      const record = await recordNotificationEvent(
        profile.id,
        { type: "TONIGHT_PUSH", day: local.day, kind: message.kind },
        "queued",
      );
      if (record.status === "duplicate") {
        summary.skipped += 1;
        continue;
      }
      let delivered = false;
      for (const device of userDevices) {
        try {
          await sendPushNotification(device, {
            title: message.title,
            body: message.body,
            url: openUrl(message.kind, message.path),
          });
          delivered = true;
        } catch (error) {
          if (error instanceof PushSubscriptionGoneError) {
            await deletePushSubscriptionByEndpoint(device.endpoint).catch(() => undefined);
            continue;
          }
          console.error("[tonight] push failed", { userId: profile.id, error });
        }
      }
      if (delivered) {
        await markNotificationEventSent(record.id);
        summary.sent += 1;
        summary.byKind[message.kind] = (summary.byKind[message.kind] ?? 0) + 1;
      } else {
        await discardQueuedNotificationEvent(record.id).catch(() => undefined);
        summary.failed += 1;
      }
    } catch (error) {
      summary.failed += 1;
      console.error("[tonight] learner failed", { userId: profile.id, error });
    }
  }
  return summary;
}

/** Whether «جملة الليلة» is open for this learner: the old English notification leaves them alone. */
export async function tonightOpenFor(userIds: string[]): Promise<Set<string>> {
  if (userIds.length === 0) return new Set();
  const db = createServiceRoleClient();
  return new Set((await openRecipients(db, userIds)).map((p) => p.id));
}
