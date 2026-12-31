import { isOfferActive, offerBonusDaysForPlan, sharedBonusDays } from "@/lib/billing/launch-offer";
import type { LaunchOffer } from "@/lib/billing/launch-offer";
import { getLaunchOffer } from "@/lib/billing/launch-offer-queries";
import { effectiveRate } from "@/lib/billing/egypt-wallet/rate";
import { createEgyptWalletStore } from "@/lib/billing/egypt-wallet/store";
import { buildPlanViews } from "@/lib/billing/plan-views";
import { verifyAndFulfill } from "@/lib/billing/payments/fulfillment";
import { getRuntimeForProvider } from "@/lib/billing/payments/runtime";
import { stopReasonLinks } from "@/lib/billing/binance/stop-reason-link";
import { BINANCE_PAY_PROVIDER } from "@/lib/billing/binance/constants";
import { EGYPT_WALLET_PROVIDER } from "@/lib/billing/egypt-wallet/constants";
import { PLAN_IDS, planPriceCents } from "@/lib/billing/plans";
import type { PlanId } from "@/lib/billing/plans";
import { isBinancePayConfigured, isEgyptWalletConfigured } from "@/lib/billing/provider-registry";
import { dedupeKeyFor } from "@/lib/email/events";
import type { NotificationEvent } from "@/lib/email/events";
import {
  discardQueuedNotificationEvent,
  markNotificationEventSent,
  recordNotificationEvent,
} from "@/lib/email/notification-events";
import {
  abandonedCheckoutEmail,
  dayOneNudgeEmail,
  nudgeLanguage,
  reminderEmail,
  render,
  sessionReminderEmail,
  waitingOrderEmail,
} from "@/lib/email/nudges/copy";
import type { CheckoutHelp, NudgeLanguage, WaitingOrder } from "@/lib/email/nudges/copy";
import { checkoutGiftEmail } from "@/lib/email/nudges/gift-copy";
import { giftVerdict, giftWindow } from "@/lib/email/nudges/gift-select";
import type { GiftAudience } from "@/lib/email/nudges/gift-select";
import { orderOfReport } from "@/lib/email/nudges/not-received-select";
import {
  ABANDONED_MAX_AGE_MS,
  ABANDONED_MIN_AGE_MS,
  ABANDONED_STATUSES,
  BLOCKED_MAX_AGE_MS,
  BLOCKED_MIN_ORDERS,
  DAY_ONE_MAX_AGE_MS,
  DAY_ONE_MIN_AGE_MS,
  FAILED_STATUS,
  WAITING_ORDER_MAX_AGE_MS,
  WAITING_ORDER_MIN_AGE_MS,
  WAITING_ORDER_STATUSES,
  abandonedBucket,
  canEmailAccount,
  checkoutHelpFor,
  checkoutLanguage,
  holdoutPercent,
  isDayOneCandidate,
  isHoldout,
  maxSendsPerRun,
  reminderWindow,
} from "@/lib/email/nudges/select";
import type { EmailPriority } from "@/lib/email/provider";
import { NoEmailRouteError } from "@/lib/email/providers/routed";
import { PushSubscriptionGoneError, isPushConfigured, sendPushNotification } from "@/lib/push/send";
import {
  deletePushSubscriptionByEndpoint,
  getPushSubscriptionsForUsers,
} from "@/lib/push/subscriptions";
import {
  DEFAULT_MINUTES,
  personalPush,
  personalReminderEmail,
  reminderPath,
} from "@/lib/return-loop/message";
import { seriesReminderPassage, seriesReminderText } from "@/lib/passages/series-reminder";
import type { PersonalReminder } from "@/lib/return-loop/message";
import { warmupDay, warmupLimit } from "@/lib/email/providers/warmup";
import { getEmailProvider, isSesRouteEnabled } from "@/lib/email/provider-registry";
import { sendTemplateEmail } from "@/lib/email/send";
import type { EmailContent } from "@/lib/email/templates/layout";
import { unsubscribeLinks } from "@/lib/email/unsubscribe-token";
import type { UnsubscribeLinks } from "@/lib/email/nudges/copy";
import { createSupabaseUsageStore, utcDay } from "@/lib/email/usage";
import { getFeatureConfig } from "@/lib/features/queries";
import { isRolloutOpen } from "@/lib/rollouts/config";
import type { RolloutConfig } from "@/lib/rollouts/config";
import { getRolloutConfig } from "@/lib/rollouts/queries";
import {
  REMINDER_RETURNED_WINDOW_MS,
  hasReturnedBeforeReminder,
  reminderSendsPerRun,
  reminderWindowBounds,
} from "@/lib/session-end/reminder";
import { chunked } from "@/lib/supabase/chunked";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

/**
 * The nudge emails (see copy.ts) planned and sent. Nothing here sends unless
 * NUDGE_EMAIL_MAX_PER_RUN is a positive number (a dry run, which only counts, always works),
 * a learner who is opted out, already Premium or already handled is never emailed, a share of
 * learners (NUDGE_EMAIL_HOLDOUT_PERCENT, 20 by default) is recorded as not emailed so the effect
 * can be measured against them, and only Google-verified addresses are used unless
 * NUDGE_EMAIL_ALLOW_PASSWORD_ACCOUNTS=true. Every decision is written to notification_events
 * before the send, so a repeated run can never email the same learner twice.
 */
export interface NudgeRunSummary {
  /** True when NUDGE_EMAIL_MAX_PER_RUN is unset or 0 and this was not a dry run: nothing was read or sent. */
  disabled: boolean;
  dryRun: boolean;
  /** Learners who fit the rule and were not excluded. */
  candidates: number;
  /** Of those, how many are in the group deliberately not emailed. */
  holdout: number;
  /** Emails sent (in a dry run: emails that would be sent). */
  sent: number;
  failed: number;
  skipped: {
    optedOut: number;
    premium: number;
    alreadyHandled: number;
    notVerified: number;
    noEmail: number;
    overLimit: number;
    /** A declined payment in the window: those learners are written to personally, never emailed. */
    failedPayment: number;
    /** The session reminder only: the learner had already studied that day, so the reminder was not needed. */
    returned: number;
    /** The checkout gift only: paid after all, a payment that may have arrived, or one the provider could not be asked about. */
    paid?: number;
    mayHavePaid?: number;
    unchecked?: number;
  };
  /** The session reminder only: how many of the sends (`sent`) were browser notifications, and how many learners had no working subscription left and were handed to the email. */
  push?: { sent: number; fellBackToEmail: number };
  /** While the sending domain is warming up (EMAIL_PROVIDER=hybrid): which day of sending it is, today's room for bulk email and how much of it is used. */
  warmup?: { day: number; dailyLimit: number; sentToday: number } | null;
  error?: string;
}

export function emptySummary(dryRun: boolean): NudgeRunSummary {
  return {
    disabled: false,
    dryRun,
    candidates: 0,
    holdout: 0,
    sent: 0,
    failed: 0,
    skipped: {
      optedOut: 0,
      premium: 0,
      alreadyHandled: 0,
      notVerified: 0,
      noEmail: 0,
      overLimit: 0,
      failedPayment: 0,
      returned: 0,
    },
  };
}

export interface Recipient {
  userId: string;
  displayName: string | null;
  language: NudgeLanguage;
  /** Days since the learner's last activity (the reminder only). */
  daysInactive?: number;
  /** The learner turned offers off: the reminder is sent without the offer line. */
  noOffers?: boolean;
  /** The plan and price (USD cents) of the checkout they left (the checkout reminder only). */
  plan?: PlanId | null;
  priceCents?: number | null;
  /** The other way to pay the checkout reminder offers (Vodafone Cash in Egypt, otherwise Binance Pay), or null for the plain reminder. */
  help?: CheckoutHelp | null;
  /** The Vodafone Cash or Binance Pay order the learner left unpaid (the checkout emails only): it has its own wording. */
  waiting?: WaitingOrder | null;
  /** The date (YYYY-MM-DD) a session reminder was due (the session reminder only). */
  reminderDay?: string;
  /** The session reminder only: what the learner's chosen reminder names (null for a plain one, set before the return loop) and the channel they chose. */
  personal?: (PersonalReminder & { path: string; series?: string }) | null;
  channel?: "email" | "push";
}

/** A dry run reads one auth record per learner it counts; this keeps a manual check small. */
const DRY_RUN_LOOKUPS = 400;

export type Db = ReturnType<typeof createServiceRoleClient>;

/** Learners who must not be emailed whatever the rule says: opted out, currently Premium, or already handled for this kind. */
export async function loadExclusions(db: Db, ids: string[], type: string, now: Date) {
  const [subscriptions, optOuts, ledger] = await Promise.all([
    chunked(ids, (c) =>
      db
        .from("subscriptions")
        .select("user_id, current_period_end")
        .eq("plan", "premium")
        .in("user_id", c),
    ),
    chunked(ids, (c) =>
      db
        .from("email_preferences")
        .select("user_id")
        .eq("learning_reminders", false)
        .in("user_id", c),
    ),
    chunked(ids, (c) =>
      db
        .from("notification_events")
        .select("user_id, dedupe_key")
        .eq("type", type)
        .in("user_id", c),
    ),
  ]);
  return {
    premium: new Set(
      subscriptions
        .filter(
          (s) => s.current_period_end === null || Date.parse(s.current_period_end) > now.getTime(),
        )
        .map((s) => s.user_id),
    ),
    optedOut: new Set(optOuts.map((o) => o.user_id)),
    ledger,
  };
}

export async function processRecipients(args: {
  db: Db;
  origin: string;
  recipients: Recipient[];
  makeEvent: (recipient: Recipient, holdout: boolean) => NotificationEvent;
  buildEmail: (recipient: Recipient, unsubscribe: UnsubscribeLinks | null) => EmailContent;
  /** Which room of the day's emails this run may use (see EmailPriority). */
  priority: EmailPriority;
  summary: NudgeRunSummary;
  limit: number;
  /** True for an email the learner asked for themselves, and for every checkout email: nobody is held out of it. */
  skipHoldout?: boolean;
  /** True for the checkout emails: someone who opened a payment is written to whichever way they signed up. */
  anyAccount?: boolean;
  /** Asked for each learner right before their email (in a dry run too): false leaves them out, and the callback counts why. */
  stillWanted?: (recipient: Recipient) => Promise<boolean>;
}): Promise<void> {
  const { db, origin, recipients, makeEvent, buildEmail, priority, summary, limit } = args;
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const percent = args.skipHoldout ? 0 : holdoutPercent(process.env.NUDGE_EMAIL_HOLDOUT_PERCENT);
  const allowPassword =
    args.anyAccount === true || process.env.NUDGE_EMAIL_ALLOW_PASSWORD_ACCOUNTS === "true";
  let lookups = 0;

  for (const recipient of recipients) {
    if (isHoldout(recipient.userId, percent)) {
      summary.holdout += 1;
      if (!summary.dryRun)
        await recordNotificationEvent(recipient.userId, makeEvent(recipient, true), "skipped");
      continue;
    }
    if (summary.dryRun ? lookups >= DRY_RUN_LOOKUPS : summary.sent + summary.failed >= limit) {
      summary.skipped.overLimit += 1;
      continue;
    }

    lookups += 1;
    const { data } = await db.auth.admin.getUserById(recipient.userId);
    const user = data.user;
    if (!user?.email) {
      summary.skipped.noEmail += 1;
      continue;
    }
    if (!canEmailAccount(user, allowPassword)) {
      summary.skipped.notVerified += 1;
      continue;
    }
    if (args.stillWanted && !(await args.stillWanted(recipient))) continue;
    if (summary.dryRun) {
      summary.sent += 1;
      continue;
    }

    // Recorded before the send: if two runs overlap, only one of them gets past this line.
    const record = await recordNotificationEvent(
      recipient.userId,
      makeEvent(recipient, false),
      "queued",
    );
    if (record.status === "duplicate") {
      summary.skipped.alreadyHandled += 1;
      continue;
    }
    try {
      const content = buildEmail(recipient, unsubscribeLinks(origin, recipient.userId, secret));
      const result = await sendTemplateEmail(user.email, content, { priority });
      if (result.status === "sent") {
        await markNotificationEventSent(record.id);
        summary.sent += 1;
      } else {
        summary.failed += 1;
      }
    } catch (error) {
      if (error instanceof NoEmailRouteError) {
        // Nothing was sent and nothing will be today: give this learner back for a later run and stop.
        await discardQueuedNotificationEvent(record.id).catch(() => undefined);
        summary.skipped.overLimit += 1;
        break;
      }
      summary.failed += 1;
      console.error("[nudge] send failed", { userId: recipient.userId, error });
    }
  }
}

/** Today's bulk room through SES, when the hybrid route is in use (null otherwise: nothing paces the sends). */
async function warmupStatus(now: Date) {
  if (process.env.EMAIL_PROVIDER?.trim().toLowerCase() !== "hybrid" || !isSesRouteEnabled()) {
    return null;
  }
  try {
    const store = createSupabaseUsageStore();
    const today = utcDay(now);
    const [first, sentToday] = await Promise.all([
      store.firstPeriod("ses"),
      store.sentSince("ses", today),
    ]);
    const day = warmupDay(first, today);
    return { day, dailyLimit: warmupLimit(day), sentToday };
  } catch {
    return null;
  }
}

/** The first checks every run makes: whether it may run at all, and whether an email provider is configured to send. */
export function gate(summary: NudgeRunSummary): number | null {
  const limit = maxSendsPerRun(process.env.NUDGE_EMAIL_MAX_PER_RUN);
  if (!summary.dryRun) {
    if (limit === 0) {
      summary.disabled = true;
      return null;
    }
    if (!getEmailProvider()) {
      summary.error = "No email provider is configured.";
      return null;
    }
  }
  return limit;
}

/** Learners who chose a reminder on the return loop's card: one waiting to be sent, or one already sent (by email or notification). */
async function loadReminderChoosers(db: Db, ids: string[]): Promise<Set<string>> {
  if (ids.length === 0) return new Set();
  const [waiting, sent] = await Promise.all([
    chunked(ids, (c) => db.from("session_reminders").select("user_id").in("user_id", c)),
    chunked(ids, (c) =>
      db
        .from("notification_events")
        .select("user_id")
        .in("type", ["SESSION_REMINDER", "SESSION_REMINDER_PUSH"])
        .in("user_id", c),
    ),
  ]);
  return new Set([...waiting, ...sent].map((row) => row.user_id));
}

/** "Your next lesson is ready": new learners who did a lesson and have been quiet for about a day. */
export async function runDayOneNudge(options: {
  origin: string;
  now: Date;
  dryRun: boolean;
}): Promise<NudgeRunSummary> {
  const { origin, now, dryRun } = options;
  const summary = emptySummary(dryRun);
  const limit = gate(summary);
  if (limit === null) return summary;
  summary.warmup = await warmupStatus(now);

  const db = createServiceRoleClient();
  const { data: profiles, error } = await db
    .from("profiles")
    .select("id, display_name, preferred_language, created_at")
    .eq("role", "user")
    .gte("created_at", new Date(now.getTime() - DAY_ONE_MAX_AGE_MS).toISOString())
    .lte("created_at", new Date(now.getTime() - DAY_ONE_MIN_AGE_MS).toISOString())
    .limit(5000);
  if (error) throw error;
  const people = profiles ?? [];

  const streaks = await chunked(
    people.map((p) => p.id),
    (c) => db.from("streaks").select("user_id, last_active_date").in("user_id", c),
  );
  const lastActive = new Map(streaks.map((s) => [s.user_id, s.last_active_date]));
  const eligible = people.filter((p) =>
    isDayOneCandidate({
      createdAt: p.created_at,
      lastActiveDate: lastActive.get(p.id) ?? null,
      now,
    }),
  );

  const exclusions = await loadExclusions(
    db,
    eligible.map((p) => p.id),
    "DAY_ONE_NUDGE",
    now,
  );
  const handled = new Set(exclusions.ledger.map((row) => row.user_id));
  // A learner who chose a reminder on the return loop's card gets that ONE message and not this one.
  const chose = await loadReminderChoosers(
    db,
    eligible.map((p) => p.id),
  );
  const recipients: Recipient[] = [];
  for (const p of eligible) {
    if (exclusions.optedOut.has(p.id)) summary.skipped.optedOut += 1;
    else if (exclusions.premium.has(p.id)) summary.skipped.premium += 1;
    else if (handled.has(p.id) || chose.has(p.id)) summary.skipped.alreadyHandled += 1;
    else {
      recipients.push({
        userId: p.id,
        displayName: p.display_name,
        language: nudgeLanguage(p.preferred_language),
      });
    }
  }
  summary.candidates = recipients.length;

  await processRecipients({
    db,
    recipients,
    summary,
    limit,
    origin,
    priority: "bulk",
    makeEvent: (_r, holdout) => ({ type: "DAY_ONE_NUDGE", ...(holdout ? { holdout } : {}) }),
    buildEmail: (r, unsubscribe) =>
      dayOneNudgeEmail({ origin, displayName: r.displayName, language: r.language, unsubscribe }),
  });
  return summary;
}

/**
 * "Your lesson is waiting": learners away for 3 to 60 days, at most one email a week each, the
 * ones who left most recently first (they are the likeliest to come back). The offer line is added
 * only while an offer runs and only for learners who have not turned offers off.
 */
export async function runReminderNudge(options: {
  origin: string;
  now: Date;
  dryRun: boolean;
}): Promise<NudgeRunSummary> {
  const { origin, now, dryRun } = options;
  const summary = emptySummary(dryRun);
  const limit = gate(summary);
  if (limit === null) return summary;
  summary.warmup = await warmupStatus(now);

  const db = createServiceRoleClient();
  const window = reminderWindow(now);
  const { data: streaks, error } = await db
    .from("streaks")
    .select("user_id, last_active_date")
    .gte("last_active_date", window.from)
    .lte("last_active_date", window.to)
    .order("last_active_date", { ascending: false })
    .limit(4000);
  if (error) throw error;
  const away = (streaks ?? []).filter((row) => row.last_active_date);
  const ids = away.map((row) => row.user_id);

  const weekKey = dedupeKeyFor({ type: "INACTIVE_LEARNER", daysInactive: 0 }, now);
  const [exclusions, profiles, noOffers] = await Promise.all([
    loadExclusions(db, ids, "INACTIVE_LEARNER", now),
    chunked(ids, (c) =>
      db
        .from("profiles")
        .select("id, display_name, preferred_language")
        .eq("role", "user")
        .in("id", c),
    ),
    chunked(ids, (c) =>
      db.from("email_preferences").select("user_id").eq("offer_emails", false).in("user_id", c),
    ),
  ]);
  const handled = new Set(
    exclusions.ledger.filter((row) => row.dedupe_key === weekKey).map((row) => row.user_id),
  );
  const profileById = new Map(profiles.map((p) => [p.id, p]));
  const offerOptOut = new Set(noOffers.map((row) => row.user_id));

  const recipients: Recipient[] = [];
  for (const row of away) {
    const profile = profileById.get(row.user_id);
    if (!profile) continue; // an admin or a deleted profile
    if (exclusions.optedOut.has(row.user_id)) summary.skipped.optedOut += 1;
    else if (exclusions.premium.has(row.user_id)) summary.skipped.premium += 1;
    else if (handled.has(row.user_id)) summary.skipped.alreadyHandled += 1;
    else {
      recipients.push({
        userId: row.user_id,
        displayName: profile.display_name,
        language: nudgeLanguage(profile.preferred_language),
        daysInactive: Math.floor(
          (now.getTime() - Date.parse(row.last_active_date as string)) / 86_400_000,
        ),
        noOffers: offerOptOut.has(row.user_id),
      });
    }
  }
  summary.candidates = recipients.length;

  const offerRunning = isOfferActive(await getLaunchOffer(), now);
  await processRecipients({
    db,
    origin,
    recipients,
    summary,
    limit,
    priority: "bulk",
    makeEvent: (r, holdout) => ({
      type: "INACTIVE_LEARNER",
      daysInactive: r.daysInactive ?? 0,
      ...(holdout ? { holdout } : {}),
    }),
    buildEmail: (r, unsubscribe) =>
      reminderEmail({
        origin,
        displayName: r.displayName,
        language: r.language,
        unsubscribe,
        showOffer: offerRunning && !r.noOffers,
      }),
  });
  return summary;
}

/** The plan an order was for: the one whose price in that order's pricing tier matches what the order charged. */
/**
 * "Remind me tomorrow": the one email each learner chose on the lesson-ending screen, sent in the
 * hour they picked (the scheduler runs this every hour). Sends nothing until
 * SESSION_REMINDER_MAX_PER_RUN is a positive number (a dry run, which only counts, always works).
 * A learner who turned reminders off is skipped, and so is one who already studied that day; an
 * address Google has not verified is skipped like for every nudge. Nobody is held out of it (they
 * asked for it), a premium learner is emailed like anyone else, and a reminder more than six hours
 * late is dropped rather than sent at night. Each one is written to notification_events before it
 * is sent, so a repeated run can never email the same reminder twice.
 */
export async function runSessionReminders(options: {
  origin: string;
  now: Date;
  dryRun: boolean;
}): Promise<NudgeRunSummary> {
  const { origin, now, dryRun } = options;
  const summary = emptySummary(dryRun);
  const limit = reminderSendsPerRun(process.env.SESSION_REMINDER_MAX_PER_RUN);
  if (!dryRun) {
    if (limit === 0) {
      summary.disabled = true;
      return summary;
    }
    // A notification needs no email provider; an email does. With none configured the notifications
    // still go and the emails are reported, so one missing key never silences the other channel.
    if (!getEmailProvider()) summary.error = "No email provider is configured.";
  }
  summary.warmup = await warmupStatus(now);

  const db = createServiceRoleClient();
  const { from, to } = reminderWindowBounds(now);
  // Reminders more than a day old are never going to be sent: tidy them away.
  if (!dryRun) {
    await db
      .from("session_reminders")
      .delete()
      .lt("remind_at", new Date(now.getTime() - 24 * 3_600_000).toISOString());
  }
  const rows = await loadDueReminders(db, from, to);
  if (rows.length === 0) return summary;

  const ids = rows.map((row) => row.user_id);
  const [profiles, progress, exclusions, pushLedger] = await Promise.all([
    chunked(ids, (c) =>
      db.from("profiles").select("id, display_name, preferred_language").in("id", c),
    ),
    chunked(ids, (c) =>
      db
        .from("user_progress")
        .select("user_id, completed_at")
        .in("user_id", c)
        .gte("completed_at", new Date(from.getTime() - REMINDER_RETURNED_WINDOW_MS).toISOString()),
    ),
    loadExclusions(db, ids, "SESSION_REMINDER", now),
    chunked(ids, (c) =>
      db
        .from("notification_events")
        .select("user_id, dedupe_key")
        .eq("type", "SESSION_REMINDER_PUSH")
        .in("user_id", c),
    ),
  ]);
  const profileById = new Map(profiles.map((profile) => [profile.id, profile]));
  const finishedByUser = new Map<string, string[]>();
  for (const entry of progress) {
    if (!entry.completed_at) continue;
    const list = finishedByUser.get(entry.user_id) ?? [];
    list.push(entry.completed_at);
    finishedByUser.set(entry.user_id, list);
  }
  const handled = new Set(
    [...exclusions.ledger, ...pushLedger].map((entry) => `${entry.user_id}|${entry.dedupe_key}`),
  );
  const handledToday = (userId: string, day: string) =>
    handled.has(`${userId}|SESSION_REMINDER:${day}`) ||
    handled.has(`${userId}|SESSION_REMINDER_PUSH:${day}`);

  // A series reminder (see passages/series-reminder.ts) is dropped only once its episode was opened.
  // The learner picked its time, often hours after (or the morning after) their last lesson, so "they
  // studied lately" says nothing about it.
  const seriesRows = rows.filter((row) => seriesReminderPassage(row.lesson_id));
  const opened = new Set(
    seriesRows.length === 0
      ? []
      : (
          await chunked(
            seriesRows.map((row) => row.user_id),
            (c) =>
              db
                .from("passage_progress")
                .select("user_id, passage_id")
                .in("user_id", c)
                .gt("sections_done", 0),
          )
        ).map((entry) => `${entry.user_id}|series:${entry.passage_id}`),
  );

  const recipients: Recipient[] = [];
  for (const row of rows) {
    const day = row.remind_at.slice(0, 10);
    const profile = profileById.get(row.user_id);
    const channel = row.channel === "push" ? "push" : "email";
    // The email opt-out ("learning reminders") stops emails only: a notification is its own choice.
    if (channel === "email" && exclusions.optedOut.has(row.user_id)) summary.skipped.optedOut += 1;
    else if (
      seriesReminderPassage(row.lesson_id)
        ? opened.has(`${row.user_id}|${row.lesson_id}`)
        : hasReturnedBeforeReminder(row.remind_at, finishedByUser.get(row.user_id) ?? [])
    ) {
      summary.skipped.returned += 1;
    } else if (handledToday(row.user_id, day)) {
      summary.skipped.alreadyHandled += 1;
    } else {
      recipients.push({
        userId: row.user_id,
        displayName: profile?.display_name ?? null,
        language: nudgeLanguage(profile?.preferred_language),
        reminderDay: day,
        channel,
        personal: personalOf(row),
      });
    }
  }
  summary.candidates = recipients.length;

  // 1. Notifications first: free, with no daily room to spend. A learner whose notification cannot be
  // delivered (no subscription left, or the push service says the device is gone) is handed to the email.
  const emailRecipients: Recipient[] = [];
  const pushStats = { sent: 0, fellBackToEmail: 0 };
  summary.push = pushStats;
  type Devices = { endpoint: string; p256dh: string; auth: string }[];
  const pushRecipients = recipients.filter((r) => r.channel === "push");
  const subscriptions: Map<string, Devices> =
    pushRecipients.length > 0 && isPushConfigured()
      ? await getPushSubscriptionsForUsers(pushRecipients.map((r) => r.userId)).catch(
          () => new Map<string, Devices>(),
        )
      : new Map<string, Devices>();
  for (const recipient of recipients) {
    if (recipient.channel !== "push") {
      emailRecipients.push(recipient);
      continue;
    }
    const devices = subscriptions.get(recipient.userId) ?? [];
    if (dryRun) {
      if (devices.length > 0) summary.sent += 1;
      else emailRecipients.push(recipient);
      continue;
    }
    if (summary.sent + summary.failed >= limit) {
      summary.skipped.overLimit += 1;
      continue;
    }
    if (devices.length === 0) {
      pushStats.fellBackToEmail += 1;
      emailRecipients.push(recipient);
      continue;
    }
    const event: NotificationEvent = {
      type: "SESSION_REMINDER_PUSH",
      day: recipient.reminderDay ?? "",
    };
    const record = await recordNotificationEvent(recipient.userId, event, "queued");
    if (record.status === "duplicate") {
      summary.skipped.alreadyHandled += 1;
      continue;
    }
    // A series episode's bell: the episode's own words ("Your book is waiting…"), like its email.
    const series = recipient.personal?.series
      ? seriesReminderText(recipient.language, recipient.personal.series)
      : null;
    const text = series
      ? { title: series.heading, body: series.body }
      : personalPush(
          recipient.language,
          recipient.personal ?? { title: null, word: null, minutes: DEFAULT_MINUTES },
        );
    const url = recipient.personal?.path ?? "/learn";
    let delivered = false;
    for (const device of devices) {
      try {
        await sendPushNotification(device, { title: text.title, body: text.body, url });
        delivered = true;
      } catch (error) {
        if (error instanceof PushSubscriptionGoneError) {
          await deletePushSubscriptionByEndpoint(device.endpoint).catch(() => undefined);
          continue;
        }
        console.error("[session-reminder] push failed", { userId: recipient.userId, error });
      }
    }
    if (delivered) {
      await markNotificationEventSent(record.id);
      summary.sent += 1;
      pushStats.sent += 1;
    } else {
      // Nothing was delivered: give the day back to the email, which has its own ledger row.
      await discardQueuedNotificationEvent(record.id).catch(() => undefined);
      pushStats.fellBackToEmail += 1;
      emailRecipients.push(recipient);
    }
  }

  // 2. Emails: the ones chosen as emails, and the notifications that could not be delivered.
  if (emailRecipients.length > 0 && (dryRun || getEmailProvider())) {
    await processRecipients({
      db,
      recipients: emailRecipients,
      summary,
      limit,
      origin,
      // The learner asked for this one, so it goes before the bulk mail, but never into the room
      // kept for receipts and support replies.
      priority: "reminder",
      skipHoldout: true,
      makeEvent: (r) => ({ type: "SESSION_REMINDER", day: r.reminderDay ?? "" }),
      buildEmail: (r, unsubscribe) =>
        r.personal?.series
          ? seriesEmail(origin, r, r.personal.series, unsubscribe)
          : r.personal
            ? personalReminderEmail({
                origin,
                displayName: r.displayName,
                language: r.language,
                reminder: r.personal,
                path: r.personal.path,
                unsubscribe,
              })
            : sessionReminderEmail({
                origin,
                displayName: r.displayName,
                language: r.language,
                unsubscribe,
              }),
    });
  }
  return summary;
}

interface DueReminderRow {
  user_id: string;
  remind_at: string;
  channel: string | null;
  lesson_mode: string | null;
  lesson_id: string | null;
  lesson_title: string | null;
  word: string | null;
}

/** The reminders due now. If the columns of migration 20250356 are not there yet (the code went out first), the plain ones are read and sent as plain emails, as before. */
async function loadDueReminders(db: Db, from: Date, to: Date): Promise<DueReminderRow[]> {
  const full = await db
    .from("session_reminders")
    .select("user_id, remind_at, channel, lesson_mode, lesson_id, lesson_title, word")
    .gte("remind_at", from.toISOString())
    .lte("remind_at", to.toISOString())
    .order("remind_at")
    .limit(1000);
  if (!full.error) return full.data ?? [];
  if (full.error.code !== "42703") throw full.error;
  const plain = await db
    .from("session_reminders")
    .select("user_id, remind_at")
    .gte("remind_at", from.toISOString())
    .lte("remind_at", to.toISOString())
    .order("remind_at")
    .limit(1000);
  if (plain.error) throw plain.error;
  return (plain.data ?? []).map((row) => ({
    ...row,
    channel: null,
    lesson_mode: null,
    lesson_id: null,
    lesson_title: null,
    word: null,
  }));
}

/** The email of a series reminder: the question left open, and the episode that answers it. */
function seriesEmail(
  origin: string,
  recipient: Recipient,
  passageId: string,
  unsubscribe: UnsubscribeLinks | null,
): EmailContent {
  const text = seriesReminderText(recipient.language, passageId)!;
  return render(recipient.language, {
    subject: text.subject,
    preview: text.preview,
    heading: text.heading,
    paragraphs: [text.body],
    cta: text.cta,
    ctaUrl: `${origin}${text.path}`,
    settingsUrl: `${origin}/learn/settings`,
    displayName: recipient.displayName,
    unsubscribe,
  });
}

/** What a chosen reminder names: its lesson and word, or null for a reminder set before the return loop (it is sent as the plain one). */
function personalOf(
  row: DueReminderRow,
): (PersonalReminder & { path: string; series?: string }) | null {
  const series = seriesReminderPassage(row.lesson_id);
  if (series) {
    return {
      title: row.lesson_title,
      word: null,
      minutes: DEFAULT_MINUTES,
      path: `/learn/passages/${series}`,
      series,
    };
  }
  if (!row.lesson_id && !row.word) return null;
  return {
    title: row.lesson_title,
    word: row.word,
    minutes: DEFAULT_MINUTES,
    path: reminderPath(row.lesson_mode, row.lesson_id),
  };
}

function planOfOrder(tier: string, priceCents: number): PlanId | null {
  if (tier !== "A" && tier !== "B") return null;
  return PLAN_IDS.find((id) => planPriceCents(tier, id) === priceCents) ?? null;
}

/** The waiting Vodafone Cash or Binance Pay order behind a checkout email, or null for an order by card. */
function waitingOrderOf(order: {
  reference_id: string;
  provider: string;
  pricing_tier: string;
  price_usd_cents: number;
  charge_amount: number | null;
}): WaitingOrder | null {
  const method =
    order.provider === EGYPT_WALLET_PROVIDER
      ? ("vodafone" as const)
      : order.provider === BINANCE_PAY_PROVIDER
        ? ("binance" as const)
        : null;
  if (!method) return null;
  return {
    method,
    reference: order.reference_id,
    plan: planOfOrder(order.pricing_tier, order.price_usd_cents),
    amount: order.charge_amount && order.charge_amount > 0 ? String(order.charge_amount) : null,
  };
}

/**
 * Permission binanceClarity: the reminder of a Binance Pay order asks "what stopped you?" with one signed
 * link per answer. Decided per learner; no address is read here, so a permission opened to a list of
 * emails leaves the email as it was.
 */
function withStopLinks(
  waiting: WaitingOrder,
  learner: { userId: string; role: string | undefined },
  {
    origin,
    language,
    rollouts,
  }: { origin: string; language: NudgeLanguage; rollouts: RolloutConfig },
): WaitingOrder {
  if (waiting.method !== "binance" || !waiting.reference) return waiting;
  const viewer = {
    userId: learner.userId,
    isAdmin: learner.role === "admin",
    email: null,
    preview: false,
  };
  if (!isRolloutOpen(rollouts.binanceClarity, viewer, "binanceClarity")) return waiting;
  return {
    ...waiting,
    stopLink: stopReasonLinks(
      origin,
      waiting.reference,
      language,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
    ),
  };
}

/** What the checkout reminder may truthfully say about the offer right now, for this plan. */
function checkoutOffer(
  offer: LaunchOffer | null,
  now: Date,
  plan: PlanId | null,
): { days: number | null } | null {
  if (!isOfferActive(offer, now)) return null;
  const days = plan ? offerBonusDaysForPlan(offer, plan) : sharedBonusDays(offer);
  if (plan && days === 0) return null;
  return { days: days && days > 0 ? days : null };
}

/**
 * "Your plan is one step away": learners who opened checkout 2 to 30 hours ago and did not pay (left,
 * cancelled or timed out). A learner with a DECLINED payment in that window is skipped: those are
 * written to personally. The email names their own plan and price and the gift days of the offer
 * that runs on that plan.
 */
export async function runAbandonedCheckoutNudge(options: {
  origin: string;
  now: Date;
  dryRun: boolean;
  /**
   * "recent" (the daily run): orders 2 to 30 hours old. "blocked" (a one-off, `?audience=blocked`):
   * learners who pressed Pay at least twice in the last two weeks and never paid; nobody is held out
   * of it, and a learner already emailed in this two-week period is not emailed again.
   */
  audience?: "recent" | "blocked";
}): Promise<NudgeRunSummary> {
  const { origin, now, dryRun } = options;
  const blocked = options.audience === "blocked";
  const summary = emptySummary(dryRun);
  const limit = gate(summary);
  if (limit === null) return summary;
  summary.warmup = await warmupStatus(now);

  const db = createServiceRoleClient();
  const { data: orders, error } = await db
    .from("payment_orders")
    .select(
      "user_id, reference_id, status, created_at, provider, pricing_tier, pricing_country, price_usd_cents, charge_amount",
    )
    .eq("provider_env", "live")
    .in("status", [...ABANDONED_STATUSES, FAILED_STATUS])
    .gte(
      "created_at",
      new Date(now.getTime() - (blocked ? BLOCKED_MAX_AGE_MS : ABANDONED_MAX_AGE_MS)).toISOString(),
    )
    .lte("created_at", new Date(now.getTime() - ABANDONED_MIN_AGE_MS).toISOString())
    .order("created_at", { ascending: false })
    .limit(5000);
  if (error) throw error;

  // Newest order first, so the first row seen for a learner is the checkout they left last.
  const lastOrder = new Map<
    string,
    { tier: string; cents: number; country: string | null; waiting: WaitingOrder | null }
  >();
  const orderCount = new Map<string, number>();
  const hadFailure = new Set<string>();
  for (const o of orders ?? []) {
    orderCount.set(o.user_id, (orderCount.get(o.user_id) ?? 0) + 1);
    if (o.status === FAILED_STATUS) hadFailure.add(o.user_id);
    else if (!lastOrder.has(o.user_id)) {
      lastOrder.set(o.user_id, {
        tier: o.pricing_tier,
        cents: o.price_usd_cents,
        country: o.pricing_country ?? null,
        waiting: waitingOrderOf(o),
      });
    }
  }
  // The one-off reaches only learners who tried more than once: the others are the daily run's.
  const ids = Array.from(new Set((orders ?? []).map((o) => o.user_id))).filter(
    (id) => !blocked || (orderCount.get(id) ?? 0) >= BLOCKED_MIN_ORDERS,
  );

  const bucket = abandonedBucket(now);
  const [paid, exclusions, profiles] = await Promise.all([
    chunked(ids, (c) =>
      db.from("payment_orders").select("user_id").eq("status", "fulfilled").in("user_id", c),
    ),
    loadExclusions(db, ids, "CHECKOUT_ABANDONED", now),
    chunked(ids, (c) =>
      db.from("profiles").select("id, display_name, preferred_language, role").in("id", c),
    ),
  ]);
  const everPaid = new Set(paid.map((row) => row.user_id));
  const gifted = await loadRecentlyGifted(db, ids, now);
  const handled = new Set(
    exclusions.ledger
      .filter((row) => row.dedupe_key === `CHECKOUT_ABANDONED:${bucket}`)
      .map((row) => row.user_id),
  );
  const profileById = new Map(profiles.map((p) => [p.id, p]));
  const [ways, rollouts] = await Promise.all([openWaysToPay(), getRolloutConfig()]);

  const recipients: Recipient[] = [];
  for (const id of ids) {
    if (everPaid.has(id) || exclusions.premium.has(id)) summary.skipped.premium += 1;
    else if (hadFailure.has(id)) summary.skipped.failedPayment += 1;
    else if (exclusions.optedOut.has(id)) summary.skipped.optedOut += 1;
    else if (handled.has(id) || gifted.has(id)) summary.skipped.alreadyHandled += 1;
    else {
      const profile = profileById.get(id);
      const order = lastOrder.get(id);
      const plan = order ? planOfOrder(order.tier, order.cents) : null;
      const language = checkoutLanguage(profile?.preferred_language, order?.country);
      recipients.push({
        userId: id,
        displayName: profile?.display_name ?? null,
        language,
        waiting:
          order?.waiting &&
          (order.waiting.method === "vodafone" ? ways.vodafoneOpen : ways.binanceOpen)
            ? withStopLinks(
                order.waiting,
                { userId: id, role: profile?.role },
                { origin, language, rollouts },
              )
            : null,
        plan,
        priceCents: order?.cents ?? null,
        help: checkoutHelpFor({
          country: order?.country ?? null,
          vodafoneOpen: ways.vodafoneOpen,
          binanceOpen: ways.binanceOpen,
          egp: plan && order ? egpPriceOf(order.tier, plan, ways.egpRatePerUsd) : null,
        }),
      });
    }
  }
  summary.candidates = recipients.length;

  const offer = await getLaunchOffer();
  await processRecipients({
    db,
    recipients,
    summary,
    limit,
    origin,
    // The reminder that matters most goes out through Resend first, from the room kept for important mail.
    priority: "important",
    // Everyone who opened a payment and left it is reminded (owner, 2026-12-10): nobody is held out
    // and an account made with a password counts too.
    skipHoldout: true,
    anyAccount: true,
    makeEvent: () => ({ type: "CHECKOUT_ABANDONED", bucket }),
    buildEmail: (r, unsubscribe) =>
      r.waiting
        ? waitingOrderEmail({
            origin,
            displayName: r.displayName,
            language: r.language,
            unsubscribe,
            order: r.waiting,
          })
        : abandonedCheckoutEmail({
            origin,
            displayName: r.displayName,
            language: r.language,
            unsubscribe,
            plan: r.plan ?? null,
            priceCents: r.plan ? (r.priceCents ?? null) : null,
            offer: checkoutOffer(offer, now, r.plan ?? null),
            help: r.help ?? null,
          }),
  });
  return summary;
}

/**
 * Which other ways to pay are really open to everyone right now, read the same way the upgrade page
 * decides what to draw: Vodafone Cash needs its secret and its permission open to everyone (100%),
 * Binance Pay its relay secret and its switch "On". A way that is not open is never offered in an email.
 */
async function openWaysToPay(): Promise<{
  vodafoneOpen: boolean;
  binanceOpen: boolean;
  egpRatePerUsd: number | undefined;
}> {
  const [rollouts, features] = await Promise.all([
    getRolloutConfig({ fresh: true }),
    getFeatureConfig(),
  ]);
  const wallet = rollouts.egyptWallet;
  const vodafoneOpen =
    isEgyptWalletConfigured() && wallet.mode === "everyone" && wallet.percent >= 100;
  const binanceOpen = isBinancePayConfigured() && features.features.binancePay.state === "on";
  let egpRatePerUsd: number | undefined;
  if (vodafoneOpen) {
    try {
      egpRatePerUsd = effectiveRate(await createEgyptWalletStore().getSettings()).rate;
    } catch (error) {
      console.error("[nudge] couldn't read the day's Vodafone Cash rate", error);
    }
  }
  return { vodafoneOpen, binanceOpen, egpRatePerUsd };
}

/** A plan's price in whole Egyptian pounds at the day's rate, or null when the rate is not known. */
function egpPriceOf(tier: string, plan: PlanId, ratePerUsd: number | undefined): number | null {
  if (ratePerUsd === undefined || (tier !== "A" && tier !== "B")) return null;
  const view = buildPlanViews(tier, 0, { egpRatePerUsd: ratePerUsd }).find((p) => p.id === plan);
  const amount = view ? Number(view.egp) : NaN;
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

/** Learners sent the checkout gift email in the last two weeks: no other checkout reminder on top of it. */
async function loadRecentlyGifted(db: Db, ids: string[], now: Date): Promise<Set<string>> {
  const rows = await chunked(ids, (c) =>
    db
      .from("notification_events")
      .select("user_id")
      .eq("type", "CHECKOUT_GIFT")
      .gte("created_at", new Date(now.getTime() - 14 * 86_400_000).toISOString())
      .in("user_id", c),
  );
  return new Set(rows.map((row) => row.user_id));
}

/**
 * The checkout gift: a personal email with the owner's WhatsApp number and free days (see gift-copy.ts
 * and billing/checkout-gift.ts) to someone who opened a payment, by any way to pay, and did not finish.
 * Once per learner, ever. It is never sent to someone who paid: their orders are read when the list is
 * made and again just before their own email, and the payment provider is asked about each unpaid order
 * (one that turns out to be paid is settled on the spot). If the provider can't be asked, nobody is written to.
 */
export async function runCheckoutGift(options: {
  origin: string;
  now: Date;
  dryRun: boolean;
  audience: GiftAudience;
}): Promise<NudgeRunSummary> {
  const { origin, now, dryRun } = options;
  const summary = emptySummary(dryRun);
  const limit = gate(summary);
  if (limit === null) return summary;

  const db = createServiceRoleClient();
  const { from, to } = giftWindow(options.audience, now);
  const { data: orders, error } = await db
    .from("payment_orders")
    .select(
      "id, user_id, reference_id, provider, status, failure_reason, pricing_country, created_at",
    )
    .eq("provider_env", "live")
    .in("status", [...ABANDONED_STATUSES, FAILED_STATUS])
    .gte("created_at", from)
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) throw error;
  // Newest first. Someone whose newest order is minutes old is still paying: they wait for the next run.
  const unpaid = new Map<string, NonNullable<typeof orders>>();
  for (const o of orders ?? []) unpaid.set(o.user_id, [...(unpaid.get(o.user_id) ?? []), o]);
  for (const [id, list] of unpaid) if (list[0]!.created_at > to) unpaid.delete(id);
  const ids = Array.from(unpaid.keys());
  if (ids.length === 0) return summary;

  const [settled, claims, reports, exclusions, profiles] = await Promise.all([
    chunked(ids, (c) =>
      db
        .from("payment_orders")
        .select("user_id, status, fulfilled_at")
        .in("status", ["fulfilled", "needs_review"])
        .in("user_id", c),
    ),
    chunked(
      Array.from(unpaid.values())
        .flat()
        .filter((o) => o.provider === EGYPT_WALLET_PROVIDER)
        .map((o) => o.id),
      (c) =>
        db
          .from("egypt_wallet_intents")
          .select("order_id")
          .not("claimed_paid_at", "is", null)
          .in("order_id", c),
    ),
    // A report that says "I paid": not-received.ts answers those people, with the same gift.
    chunked(ids, (c) =>
      db
        .from("problem_reports")
        .select("user_id, page_path, message, created_at")
        .like("page_path", "payment:%")
        .in("status", ["new", "in_progress"])
        .gte("created_at", from)
        .in("user_id", c),
    ),
    loadExclusions(db, ids, "CHECKOUT_GIFT", now),
    chunked(ids, (c) =>
      db.from("profiles").select("id, role, display_name, preferred_language").in("id", c),
    ),
  ]);
  const claimed = new Set(claims.map((row) => row.order_id));
  for (const report of reports) {
    const order = orderOfReport(unpaid.get(report.user_id ?? "") ?? [], report);
    if (order) claimed.add(order.id);
  }
  const gifted = new Set(exclusions.ledger.map((row) => row.user_id));
  const profileById = new Map(profiles.map((p) => [p.id, p]));
  const count = (key: "paid" | "mayHavePaid" | "unchecked") => {
    summary.skipped[key] = (summary.skipped[key] ?? 0) + 1;
  };

  const recipients: Recipient[] = [];
  for (const [id, list] of unpaid) {
    const profile = profileById.get(id);
    const mine = settled.filter((o) => o.user_id === id);
    const verdict = giftVerdict({
      unpaidAt: list[0]!.created_at,
      paidAt: mine.filter((o) => o.status === "fulfilled").map((o) => o.fulfilled_at),
      premium: exclusions.premium.has(id),
      needsReview: mine.some((o) => o.status === "needs_review"),
      claimedPaid: list.some((o) => claimed.has(o.id)),
      isAdmin: profile?.role !== "user",
      optedOut: exclusions.optedOut.has(id),
      alreadyGifted: gifted.has(id),
    });
    if (verdict === "send") {
      recipients.push({
        userId: id,
        displayName: profile?.display_name ?? null,
        language: checkoutLanguage(profile?.preferred_language, list[0]!.pricing_country),
      });
    } else if (verdict === "paid") count("paid");
    else if (verdict === "premium") summary.skipped.premium += 1;
    else if (verdict === "review" || verdict === "claimed") count("mayHavePaid");
    else if (verdict === "optedOut") summary.skipped.optedOut += 1;
    else if (verdict === "handled") summary.skipped.alreadyHandled += 1;
  }
  summary.candidates = recipients.length;

  await processRecipients({
    db,
    recipients,
    summary,
    limit,
    origin,
    priority: "important",
    skipHoldout: true,
    anyAccount: true,
    stillWanted: async (r) => {
      try {
        const fresh = await db
          .from("payment_orders")
          .select("id")
          .eq("user_id", r.userId)
          .in("status", ["fulfilled", "needs_review"])
          .gte("updated_at", now.toISOString())
          .limit(1);
        if (fresh.error) throw fresh.error;
        if (fresh.data.length > 0) {
          count("paid");
          return false;
        }
        for (const order of unpaid.get(r.userId) ?? []) {
          const runtime = getRuntimeForProvider(order.provider);
          if (!runtime) throw new Error(`No runtime for ${order.provider}`);
          const payment = await runtime.provider.getPayment(order.reference_id);
          if (payment?.status === "paid") {
            if (!dryRun) await verifyAndFulfill(runtime, order.reference_id, "cron", { payment });
            count("paid");
            return false;
          }
          if (payment?.status === "processing") {
            count("mayHavePaid");
            return false;
          }
        }
        return true;
      } catch (error) {
        console.error("[checkout-gift] could not check the payment", { userId: r.userId, error });
        count("unchecked");
        return false;
      }
    },
    makeEvent: () => ({ type: "CHECKOUT_GIFT" }),
    buildEmail: (r, unsubscribe) =>
      checkoutGiftEmail({
        origin,
        displayName: r.displayName,
        language: r.language,
        unsubscribe,
      }),
  });
  return summary;
}

/**
 * "Only the transfer is left": a learner whose Vodafone Cash or Binance Pay order is still unpaid ten
 * minutes after they opened it (looked for from 10 minutes to 3 hours old). Nobody is held out of it,
 * and it shares the checkout reminder's two-week ledger entry, so a learner who got this one is not
 * also sent the daily checkout reminder (and never gets either twice in two weeks). One narrow read
 * when nothing is waiting: no learner, no further query.
 */
export async function runWaitingOrderNudge(options: {
  origin: string;
  now: Date;
  dryRun: boolean;
}): Promise<NudgeRunSummary> {
  const { origin, now, dryRun } = options;
  const summary = emptySummary(dryRun);
  const limit = gate(summary);
  if (limit === null) return summary;

  const db = createServiceRoleClient();
  const { data: orders, error } = await db
    .from("payment_orders")
    .select(
      "id, user_id, reference_id, provider, pricing_tier, pricing_country, price_usd_cents, charge_amount",
    )
    .in("provider", [EGYPT_WALLET_PROVIDER, BINANCE_PAY_PROVIDER])
    .eq("provider_env", "live")
    .in("status", [...WAITING_ORDER_STATUSES])
    .gte("created_at", new Date(now.getTime() - WAITING_ORDER_MAX_AGE_MS).toISOString())
    .lte("created_at", new Date(now.getTime() - WAITING_ORDER_MIN_AGE_MS).toISOString())
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  // Newest first, so the first row seen for a learner is the order they left last.
  const lastOrder = new Map<string, NonNullable<typeof orders>[number]>();
  for (const o of orders ?? []) if (!lastOrder.has(o.user_id)) lastOrder.set(o.user_id, o);
  const ids = Array.from(lastOrder.keys());
  if (ids.length === 0) return summary;

  summary.warmup = await warmupStatus(now);
  const bucket = abandonedBucket(now);
  const [paid, exclusions, profiles] = await Promise.all([
    chunked(ids, (c) =>
      db.from("payment_orders").select("user_id").eq("status", "fulfilled").in("user_id", c),
    ),
    loadExclusions(db, ids, "CHECKOUT_ABANDONED", now),
    chunked(ids, (c) =>
      db.from("profiles").select("id, display_name, preferred_language, role").in("id", c),
    ),
  ]);
  const everPaid = new Set(paid.map((row) => row.user_id));
  const gifted = await loadRecentlyGifted(db, ids, now);
  // Whoever pressed "I sent the money" is not told to send it: not-received.ts writes to them if it never comes.
  const claims = await chunked(
    Array.from(lastOrder.values(), (o) => o.id),
    (c) =>
      db
        .from("egypt_wallet_intents")
        .select("order_id")
        .not("claimed_paid_at", "is", null)
        .in("order_id", c),
  );
  const claimed = new Set(claims.map((row) => row.order_id));
  const handled = new Set(
    exclusions.ledger
      .filter((row) => row.dedupe_key === `CHECKOUT_ABANDONED:${bucket}`)
      .map((row) => row.user_id),
  );
  const profileById = new Map(profiles.map((p) => [p.id, p]));
  const rollouts = await getRolloutConfig();

  const recipients: Recipient[] = [];
  for (const id of ids) {
    if (everPaid.has(id) || exclusions.premium.has(id)) summary.skipped.premium += 1;
    else if (exclusions.optedOut.has(id)) summary.skipped.optedOut += 1;
    else if (handled.has(id) || gifted.has(id)) summary.skipped.alreadyHandled += 1;
    else if (claimed.has(lastOrder.get(id)!.id)) {
      summary.skipped.mayHavePaid = (summary.skipped.mayHavePaid ?? 0) + 1;
    } else {
      const profile = profileById.get(id);
      const order = lastOrder.get(id)!;
      const language = checkoutLanguage(profile?.preferred_language, order.pricing_country);
      const waiting = waitingOrderOf(order);
      recipients.push({
        userId: id,
        displayName: profile?.display_name ?? null,
        language,
        waiting:
          waiting &&
          withStopLinks(
            waiting,
            { userId: id, role: profile?.role },
            { origin, language, rollouts },
          ),
      });
    }
  }
  summary.candidates = recipients.length;

  await processRecipients({
    db,
    recipients,
    summary,
    limit,
    origin,
    priority: "important",
    skipHoldout: true,
    anyAccount: true,
    makeEvent: () => ({ type: "CHECKOUT_ABANDONED", bucket }),
    buildEmail: (r, unsubscribe) =>
      waitingOrderEmail({
        origin,
        displayName: r.displayName,
        language: r.language,
        unsubscribe,
        order: r.waiting!,
      }),
  });
  return summary;
}

/**
 * Sends ONE sample of an email to an address, to see it in a real inbox (while the SES account is
 * still in its sandbox that address must be a verified one). Touches no learner, writes nothing.
 */
export async function sendNudgePreview(options: {
  kind: "day-one" | "abandoned" | "reminder" | "session-reminder" | "vodafone-soon";
  /** The checkout gift email instead of the kind's own (`&gift=1`). */
  gift?: boolean;
  to: string;
  language: NudgeLanguage;
  origin: string;
  /** The abandoned-checkout sample only: show the stalled-checkout wording for one of the two other ways to pay. */
  help?: CheckoutHelp["method"] | null;
}): Promise<{ status: "sent" | "queued"; detail?: string }> {
  const { kind, to, language, origin } = options;
  const now = new Date();
  const content = options.gift
    ? checkoutGiftEmail({ origin, displayName: null, language })
    : kind === "day-one"
      ? dayOneNudgeEmail({ origin, displayName: null, language })
      : kind === "vodafone-soon"
        ? waitingOrderEmail({
            origin,
            displayName: null,
            language,
            order:
              options.help === "binance"
                ? { method: "binance", plan: "6m", amount: "7" }
                : { method: "vodafone", plan: "6m", amount: "378" },
          })
        : kind === "session-reminder"
          ? sessionReminderEmail({ origin, displayName: null, language })
          : kind === "reminder"
            ? reminderEmail({
                origin,
                displayName: null,
                language,
                showOffer: isOfferActive(await getLaunchOffer(), now),
              })
            : abandonedCheckoutEmail({
                origin,
                displayName: null,
                language,
                plan: "3m",
                priceCents: planPriceCents("A", "3m"),
                offer: checkoutOffer(await getLaunchOffer(), now, "3m"),
                help:
                  options.help === "vodafone"
                    ? { method: "vodafone", egp: 216 }
                    : options.help === "binance"
                      ? { method: "binance" }
                      : null,
              });
  // A sample goes the same way the real one would, so a preview also proves that route works.
  const result = await sendTemplateEmail(to, content, {
    priority:
      options.gift || kind === "abandoned" || kind === "vodafone-soon"
        ? "important"
        : kind === "session-reminder"
          ? "reminder"
          : "bulk",
  });
  return result.status === "sent"
    ? { status: "sent" }
    : { status: "queued", detail: result.reason };
}
