import { createHash } from "node:crypto";

import { nudgeLanguage } from "@/lib/email/nudges/copy";
import type { CheckoutHelp, NudgeLanguage } from "@/lib/email/nudges/copy";

/**
 * Who gets a nudge email, as small pure rules so each can be tested on its own. The runners
 * (run.ts) read the data and apply them; nothing here touches the database or the network.
 */
export const HOUR_MS = 3_600_000;
export const DAY_MS = 86_400_000;

/** A new learner is nudged once they have been quiet for about a day, and only within three days of signing up. */
export const DAY_ONE_MIN_AGE_MS = 18 * HOUR_MS;
export const DAY_ONE_MAX_AGE_MS = 72 * HOUR_MS;

/** A weekly reminder goes to learners away for 3 to 60 days: sooner is a nag, longer is mostly addresses nobody reads, which cost the sending reputation. */
export const REMINDER_MIN_DAYS = 3;
export const REMINDER_MAX_DAYS = 60;

/** The first and last day (YYYY-MM-DD) a learner's last activity may be on to get the reminder today. */
export function reminderWindow(now: Date): { from: string; to: string } {
  const day = (offset: number) =>
    new Date(now.getTime() - offset * DAY_MS).toISOString().slice(0, 10);
  return { from: day(REMINDER_MAX_DAYS), to: day(REMINDER_MIN_DAYS) };
}

/** An order is "abandoned" once it is two hours old (long enough to have finished) and until it is thirty hours old. */
export const ABANDONED_MIN_AGE_MS = 2 * HOUR_MS;
export const ABANDONED_MAX_AGE_MS = 30 * HOUR_MS;

/**
 * Order statuses that mean a checkout was opened and the learner did not pay: they left, cancelled
 * or let it time out. `fulfilled` and `needs_review` (it may have been paid) are not among them,
 * and neither is `failed`: a learner whose payment was declined is written to personally, never
 * sent an automatic email.
 */
export const ABANDONED_STATUSES = ["created", "pending", "cancelled", "expired"] as const;

/**
 * The waiting-order email: a Vodafone Cash or Binance Pay order still unpaid ten minutes after it was
 * opened. The server's timer asks every five minutes and GitHub's schedule (often hours late) is the
 * fallback, so an order is looked for from ten minutes to three hours old. An order that ran out of
 * its hour ("expired") is still waiting for this purpose: a late transfer counts, and a new order is one tap.
 */
export const WAITING_ORDER_MIN_AGE_MS = 10 * 60 * 1000;
export const WAITING_ORDER_MAX_AGE_MS = 3 * HOUR_MS;
export const WAITING_ORDER_STATUSES = ["created", "pending", "expired"] as const;

/** Countries whose learners get Arabic when their account has no language saved. */
const ARABIC_COUNTRIES = new Set(
  "ae bh dj dz eg eh iq jo km kw lb ly ma mr om ps qa sa sd so sy tn ye".split(" "),
);
const SPANISH_COUNTRIES = new Set(
  "ar bo cl co cr cu do ec es gq gt hn mx ni pa pe pr py sv uy ve".split(" "),
);

/**
 * The language of a checkout email: the learner's saved one, and for an account with none saved the
 * one of the country the order was priced in, so an Egyptian's reminder is never in English by accident.
 */
export function checkoutLanguage(
  saved: string | null | undefined,
  country: string | null | undefined,
): NudgeLanguage {
  if (saved) return nudgeLanguage(saved);
  const code = country?.trim().toLowerCase() ?? "";
  if (ARABIC_COUNTRIES.has(code)) return "ar";
  if (SPANISH_COUNTRIES.has(code)) return "es";
  return code === "tr" ? "tr" : "en";
}

/** A declined payment. A learner with one in the window gets no checkout reminder. */
export const FAILED_STATUS = "failed";

/** The share of learners deliberately not emailed, so the effect of the emails can be measured against them. */
const DEFAULT_HOLDOUT_PERCENT = 20;

/** NUDGE_EMAIL_HOLDOUT_PERCENT: a whole number from 0 to 50; unset or invalid is 20. */
export function holdoutPercent(raw: string | undefined): number {
  const parsed = Number.parseInt(raw?.trim() ?? "", 10);
  if (!Number.isFinite(parsed) || parsed < 0) return DEFAULT_HOLDOUT_PERCENT;
  return Math.min(parsed, 50);
}

/**
 * NUDGE_EMAIL_MAX_PER_RUN: how many nudge emails one run may send. Off (0) unless set to a
 * positive number, so nothing is ever sent by accident; capped at 500 (a run is one a day).
 */
export function maxSendsPerRun(raw: string | undefined): number {
  const parsed = Number.parseInt(raw?.trim() ?? "", 10);
  if (!Number.isFinite(parsed) || parsed <= 0) return 0;
  return Math.min(parsed, 500);
}

/** Whether this learner is in the group that is deliberately not emailed. Stable: the same learner gets the same answer on every run. */
export function isHoldout(userId: string, percent: number): boolean {
  if (percent <= 0) return false;
  const bucket = createHash("sha256").update(`nudge:${userId}`).digest().readUInt32BE(0) % 100;
  return bucket < percent;
}

/** A learner who signed up 18 to 72 hours ago, has been active before, and has not been active yet today. */
export function isDayOneCandidate(input: {
  createdAt: string;
  lastActiveDate: string | null;
  now: Date;
}): boolean {
  const age = input.now.getTime() - Date.parse(input.createdAt);
  if (!(age >= DAY_ONE_MIN_AGE_MS && age <= DAY_ONE_MAX_AGE_MS)) return false;
  if (!input.lastActiveDate) return false;
  return input.lastActiveDate < input.now.toISOString().slice(0, 10);
}

/** The two-week period an abandoned-checkout email belongs to: one per learner per period. */
export function abandonedBucket(now: Date): number {
  return Math.floor(now.getTime() / (14 * DAY_MS));
}

/**
 * The one-off send to learners who tried to pay more than once and never did (the daily run only
 * looks 2 to 30 hours back, so it never reaches them): their last order may be up to two weeks old,
 * and they must have pressed Pay at least this many times.
 */
export const BLOCKED_MAX_AGE_MS = 14 * DAY_MS;
export const BLOCKED_MIN_ORDERS = 2;

/**
 * The other way to pay a stalled checkout's email offers: Vodafone Cash for a learner whose order was
 * priced in Egypt (when it is open to everyone), otherwise Binance Pay (when it is on), otherwise
 * nothing, and the plain reminder is sent as before. `egp` is the plan's price in whole Egyptian
 * pounds at the day's rate; an unknown or non-positive one is left out of the sentence.
 */
export function checkoutHelpFor(input: {
  country: string | null | undefined;
  vodafoneOpen: boolean;
  binanceOpen: boolean;
  egp: number | null;
}): CheckoutHelp | null {
  if (input.country?.trim().toLowerCase() === "eg" && input.vodafoneOpen) {
    return {
      method: "vodafone",
      egp: input.egp !== null && Number.isFinite(input.egp) && input.egp > 0 ? input.egp : null,
    };
  }
  if (input.binanceOpen) return { method: "binance" };
  return null;
}

/**
 * Only addresses Google has verified get a nudge: with email confirmation off, an address typed
 * at signup is unverified, and mail to a made-up address that bounces would cost the sending
 * reputation of everyone else's. NUDGE_EMAIL_ALLOW_PASSWORD_ACCOUNTS=true lifts this.
 */
export function canEmailAccount(
  user: { app_metadata?: { provider?: string; providers?: string[] } } | null | undefined,
  allowPasswordAccounts: boolean,
): boolean {
  if (!user) return false;
  if (allowPasswordAccounts) return true;
  const meta = user.app_metadata;
  return meta?.provider === "google" || (meta?.providers ?? []).includes("google");
}
