import {
  getLessonCountMilestone,
  getStreakMilestone,
  INACTIVITY_THRESHOLD_DAYS,
} from "@/lib/email/milestones";
import type { LearningMode } from "@/types/content";

// --- The notification event model. ---
//
// Centralized and typed rather than scattered ad-hoc email triggers
// through components — see notification-triggers.ts, which is the only
// place that constructs these from real progress data.

export type NotificationEventType =
  | "LESSON_COMPLETED"
  | "STORY_COMPLETED"
  | "CONVERSATION_COMPLETED"
  | "LEVEL_COMPLETED"
  | "STREAK_MILESTONE"
  | "INACTIVE_LEARNER"
  | "INACTIVE_LEARNER_PUSH"
  | "PREMIUM_EXPIRY_REMINDER"
  | "DAY_ONE_NUDGE"
  | "CHECKOUT_ABANDONED"
  | "CHECKOUT_GIFT"
  | "PAYMENT_NOT_RECEIVED"
  | "PREMIUM_RECEIPT"
  | "SESSION_REMINDER"
  | "SESSION_REMINDER_PUSH"
  | "ANNOUNCEMENT_PUSH";

export type NotificationEvent =
  | { type: "LESSON_COMPLETED"; totalCompleted: number }
  | { type: "STORY_COMPLETED"; lessonId: string }
  | { type: "CONVERSATION_COMPLETED"; lessonId: string }
  | {
      type: "LEVEL_COMPLETED";
      mode: LearningMode;
      level: number;
      /**
       * True when this learner is on the free plan and every lesson they can see
       * in the next level is Premium, so the email must not say the next level
       * is "ready" (see milestoneEmail). Absent for a Premium learner, for the
       * last level of a mode, and for events recorded before this existed.
       */
      nextLevelLocked?: boolean;
    }
  | { type: "STREAK_MILESTONE"; streak: number }
  | { type: "INACTIVE_LEARNER"; daysInactive: number; holdout?: boolean }
  // A distinct type (not a reuse of INACTIVE_LEARNER) specifically so its
  // dedupe_key never collides with the email reminder's — a learner who
  // gets the email must still be able to get the push, and vice versa,
  // since email_preferences and push_subscriptions are independent opt-ins.
  // `stage` is which message went (src/lib/push/comeback.ts), `since` the date the learner last studied.
  | { type: "INACTIVE_LEARNER_PUSH"; daysInactive: number; stage: string; since: string }
  // One reminder per stage (7 or 3 days before the end) per Premium period:
  // `periodEnd` is the ISO timestamp the access ends, so buying more days (which
  // moves the end) starts a fresh pair of reminders for the new end date.
  | { type: "PREMIUM_EXPIRY_REMINDER"; stage: 7 | 3; periodEnd: string }
  // One "your next lesson is ready" per learner, ever. `holdout` marks a learner deliberately not
  // emailed so the effect can be measured (see src/lib/email/nudges).
  | { type: "DAY_ONE_NUDGE"; holdout?: boolean }
  // One "did something go wrong with your payment?" per learner per two-week `bucket`.
  | { type: "CHECKOUT_ABANDONED"; bucket: number; holdout?: boolean }
  // The personal "your gift is waiting" email after an unfinished payment: once per learner, ever. This
  // row is also the promise of the free days (src/lib/billing/checkout-gift.ts), so never delete a sent one.
  // `via` marks a promise made by the "we haven't received your payment" email instead.
  | { type: "CHECKOUT_GIFT"; via?: "not_received" }
  // "We haven't received your payment", to a learner who said they paid (src/lib/email/nudges/not-received.ts):
  // once per order.
  | { type: "PAYMENT_NOT_RECEIVED"; reference: string }
  // The receipt of a payment (src/lib/billing/payments/purchase-confirmation.ts), once per order. Written after
  // the send, only so the admin can see who got one: "queued" here means it could not be sent.
  | { type: "PREMIUM_RECEIPT"; reference: string }
  // The one "remind me tomorrow" email a learner asked for on the lesson-ending screen (see
  // src/lib/session-end). `day` is the date (YYYY-MM-DD) the reminder was due, so a later reminder
  // on another day is a new event while a repeated run for the same one is a duplicate. Never held out:
  // the learner asked for it.
  | { type: "SESSION_REMINDER"; day: string }
  // The same reminder delivered as a browser notification (the return loop). A distinct type, like
  // INACTIVE_LEARNER_PUSH, so a learner whose notification could not be delivered can still get the
  // email for that day, and so a readout can tell the two channels apart.
  | { type: "SESSION_REMINDER_PUSH"; day: string }
  // A one-off push an admin sends to everyone who turned the bell on (src/lib/push/announcement.ts).
  // One per learner per `campaign`.
  | { type: "ANNOUNCEMENT_PUSH"; campaign: string }
  // «جملة الليلة» (permission tonightSentence, src/lib/tonight): at most one a learner a day. `day` is the
  // learner's own date (YYYY-MM-DD); `kind` is which message went (src/lib/tonight/pick.ts).
  | { type: "TONIGHT_PUSH"; day: string; kind: string };

/**
 * Whether this event clears the bar for "meaningful" — the single place
 * that decides, so nothing downstream has to re-derive it. Ordinary
 * lessons are gated by count (a single one-sentence lesson isn't much),
 * while a full story, conversation, or level is substantial enough on its
 * own every time.
 */
export function shouldNotify(event: NotificationEvent): boolean {
  switch (event.type) {
    case "LESSON_COMPLETED":
      return getLessonCountMilestone(event.totalCompleted) !== null;
    case "STORY_COMPLETED":
    case "CONVERSATION_COMPLETED":
    case "LEVEL_COMPLETED":
      return true;
    case "STREAK_MILESTONE":
      return getStreakMilestone(event.streak) !== null;
    case "INACTIVE_LEARNER":
    case "INACTIVE_LEARNER_PUSH":
      return event.daysInactive >= INACTIVITY_THRESHOLD_DAYS;
    // Eligibility (an active, dated Premium period inside the window) is decided
    // where the reminders are planned — see src/lib/billing/expiry-reminders.ts.
    case "PREMIUM_EXPIRY_REMINDER":
      return true;
    // Who is eligible is decided by the nudge runners (src/lib/email/nudges/select.ts).
    case "DAY_ONE_NUDGE":
    case "CHECKOUT_ABANDONED":
    case "CHECKOUT_GIFT":
    case "PAYMENT_NOT_RECEIVED":
    case "PREMIUM_RECEIPT":
    case "SESSION_REMINDER":
    case "SESSION_REMINDER_PUSH":
    case "ANNOUNCEMENT_PUSH":
    case "TONIGHT_PUSH":
      return true;
    default:
      return false;
  }
}

/** Which milestone emails are actually sent: none, only the rare big ones, or every one `shouldNotify` allows. */
export type MilestoneEmailMode = "off" | "major" | "all";

/** Streak lengths (days) that still get an email in "major" mode. */
const MAJOR_STREAK_MILESTONES: readonly number[] = [7, 30, 100];

/** Reads MILESTONE_EMAILS ("off" | "major" | "all"); anything else, or unset, is "major". */
export function milestoneEmailModeFrom(raw: string | undefined): MilestoneEmailMode {
  const value = raw?.trim().toLowerCase();
  return value === "off" || value === "all" ? value : "major";
}

/**
 * Whether a milestone is worth an actual EMAIL, on top of `shouldNotify` (which
 * stays the single definition of "meaningful" for analytics and in-app rewards).
 * "major" keeps only a finished level and 7/30/100-day streaks: the first lesson,
 * every story and conversation, and smaller streaks were each one email per
 * learner and used up the free email quota. Non-milestone events (reminders)
 * are not decided here.
 */
export function isEmailableMilestone(event: NotificationEvent, mode: MilestoneEmailMode): boolean {
  if (mode === "all") return true;
  if (mode === "off") return false;
  switch (event.type) {
    case "LEVEL_COMPLETED":
      return true;
    case "STREAK_MILESTONE":
      return MAJOR_STREAK_MILESTONES.includes(event.streak);
    default:
      return false;
  }
}

/** A coarse, deterministic ~7-day bucket — not calendar-precise, just enough to let an inactivity reminder recur weekly instead of once ever or every single day. */
function weekBucket(date: Date): number {
  const daysSinceEpoch = Math.floor(date.getTime() / 86_400_000);
  return Math.floor(daysSinceEpoch / 7);
}

/**
 * The deterministic key that makes the same logical milestone idempotent —
 * paired with a user_id, this is the unique constraint on
 * notification_events (see recordNotificationEvent). Pure and total: two
 * calls with equal input always produce the same key.
 */
export function dedupeKeyFor(event: NotificationEvent, now: Date = new Date()): string {
  switch (event.type) {
    case "LESSON_COMPLETED":
      return `LESSON_COMPLETED:${event.totalCompleted}`;
    case "STORY_COMPLETED":
      return `STORY_COMPLETED:${event.lessonId}`;
    case "CONVERSATION_COMPLETED":
      return `CONVERSATION_COMPLETED:${event.lessonId}`;
    case "LEVEL_COMPLETED":
      return `LEVEL_COMPLETED:${event.mode}:${event.level}`;
    case "STREAK_MILESTONE":
      return `STREAK_MILESTONE:${event.streak}`;
    case "INACTIVE_LEARNER":
      return `INACTIVE_LEARNER:${weekBucket(now)}`;
    case "INACTIVE_LEARNER_PUSH":
      return `INACTIVE_LEARNER_PUSH:${event.since}:${event.stage}`;
    case "PREMIUM_EXPIRY_REMINDER":
      return `PREMIUM_EXPIRY_REMINDER:${event.stage}:${event.periodEnd.slice(0, 10)}`;
    case "DAY_ONE_NUDGE":
      return "DAY_ONE_NUDGE:v1";
    case "CHECKOUT_ABANDONED":
      return `CHECKOUT_ABANDONED:${event.bucket}`;
    case "CHECKOUT_GIFT":
      return "CHECKOUT_GIFT:v1";
    case "PAYMENT_NOT_RECEIVED":
      return `PAYMENT_NOT_RECEIVED:${event.reference}`;
    case "PREMIUM_RECEIPT":
      return `PREMIUM_RECEIPT:${event.reference}`;
    case "SESSION_REMINDER":
      return `SESSION_REMINDER:${event.day}`;
    case "SESSION_REMINDER_PUSH":
      return `SESSION_REMINDER_PUSH:${event.day}`;
    case "ANNOUNCEMENT_PUSH":
      return `ANNOUNCEMENT_PUSH:${event.campaign}`;
    case "TONIGHT_PUSH":
      return `TONIGHT_PUSH:${event.day}`;
  }
}
