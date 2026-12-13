/**
 * «جملة الليلة» (permission tonightSentence): who gets tonight's one notification, when, and which of
 * the six messages. Pure: the facts are read in run.ts, the words live in texts.ts.
 */

import type { NudgeLanguage } from "@/lib/email/nudges/copy";
import {
  backText,
  guessText,
  lineText,
  lockedText,
  shortText,
  wordText,
  type TonightText,
} from "@/lib/tonight/texts";

export const TONIGHT_KINDS = ["guess", "line", "locked", "word", "short", "back"] as const;
export type TonightKind = (typeof TONIGHT_KINDS)[number];

export function isTonightKind(value: unknown): value is TonightKind {
  return typeof value === "string" && (TONIGHT_KINDS as readonly string[]).includes(value);
}

/** The hour it goes when the learner chose none: 8 PM on their own clock. */
export const DEFAULT_HOUR = 20;
/** Minutes past the hour it starts, as on the reminder card (8:20). */
export const SEND_MINUTE = 20;
/** Nothing at night: the last hour it may start is 10 PM, the first 8 AM. */
export const FIRST_HOUR = 8;
export const LAST_HOUR = 22;
/** Days away after which the one «من حيث توقفت» goes. */
export const BACK_AFTER_DAYS = 14;

/** The hour tonight's message goes: the learner's own reminder hour when they chose one, kept out of the night. */
export function sendHour(reminderHour: number | null): number {
  const hour = reminderHour ?? DEFAULT_HOUR;
  return Math.min(LAST_HOUR, Math.max(FIRST_HOUR, hour));
}

/** Whether the learner's clock is inside tonight's slot: from HH:20 to the end of that hour. */
export function inSendSlot(local: { hour: number; minute: number }, hour: number): boolean {
  return local.hour === hour && local.minute >= SEND_MINUTE;
}

/** Whole days from one YYYY-MM-DD to another. */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

export interface SentTonight {
  day: string;
  kind: TonightKind;
}

/**
 * Fewer messages to a learner who does not come: after 3 evenings with no visit since, every other
 * day; after 7, once a week. `sent` is what went since the learner last studied, oldest first.
 */
export function cadenceAllows(sent: readonly SentTonight[], today: string): boolean {
  const last = sent.at(-1);
  if (!last) return true;
  if (last.day === today) return false;
  const gap = daysBetween(last.day, today);
  if (sent.length >= 7) return gap >= 7;
  if (sent.length >= 3) return gap >= 2;
  return true;
}

export interface NextEpisode {
  passageId: string;
  number: number;
  seriesTitle: string;
  /** The question the episode answers, in the learner's language. */
  question: string;
  /** Open to everyone (the series' free episode). */
  free: boolean;
  /** A line of it with the answer word hidden, when one is written. */
  teaser: { before: string; after: string } | null;
}

export interface TonightFacts {
  language: NudgeLanguage;
  /** The learner's date now. */
  today: string;
  /** The last date the learner studied, or null when none is known. */
  lastActiveDay: string | null;
  /** The learner's own reminder is due today: it is that day's message. */
  ownReminderToday: boolean;
  /** What went since the learner last studied, oldest first. */
  sent: readonly SentTonight[];
  premium: boolean;
  /** The series episode after the last one finished, not started yet. */
  next: NextEpisode | null;
  /** The learner's sealed guess for that episode, as they chose it. */
  guess: string | null;
  /** A word the learner got wrong and has not corrected. */
  mistakeWord: string | null;
  /** A short English sentence from what they studied. */
  shortSentence: string | null;
}

export interface TonightMessage extends TonightText {
  kind: TonightKind;
  /** Where tapping it goes, inside the site. */
  path: string;
}

function episodePath(passageId: string): string {
  return `/learn/passages/${passageId}`;
}

/** The candidates in order of strength, each already worded. */
function candidates(facts: TonightFacts): TonightMessage[] {
  const { language, next } = facts;
  const out: TonightMessage[] = [];
  if (next) {
    const words = {
      seriesTitle: next.seriesTitle,
      episode: next.number,
      question: next.question,
    };
    const path = episodePath(next.passageId);
    if (next.free || facts.premium) {
      if (facts.guess) {
        out.push({ kind: "guess", path, ...guessText(language, { ...words, guess: facts.guess }) });
      }
      if (next.teaser) {
        out.push({ kind: "line", path, ...lineText(language, { ...words, teaser: next.teaser }) });
      }
    } else {
      out.push({ kind: "locked", path, ...lockedText(language, words) });
    }
  }
  if (facts.mistakeWord) {
    out.push({
      kind: "word",
      path: "/learn/session",
      ...wordText(language, { word: facts.mistakeWord }),
    });
  }
  if (facts.shortSentence) {
    out.push({
      kind: "short",
      path: "/learn",
      ...shortText(language, { sentence: facts.shortSentence }),
    });
  }
  return out;
}

/** Whether anything may go tonight at all: not on a day the learner studied or their own reminder is due, and within cadenceAllows. */
export function mayGoTonight(
  facts: Pick<TonightFacts, "today" | "lastActiveDay" | "ownReminderToday" | "sent">,
): boolean {
  if (facts.lastActiveDay === facts.today || facts.ownReminderToday) return false;
  return cadenceAllows(facts.sent, facts.today);
}

/**
 * Tonight's message for this learner, or null for none: not on a day they studied or their own
 * reminder is due, not more often than cadenceAllows, and never the same kind two evenings running
 * when another one is there to send. After BACK_AFTER_DAYS away the single «من حيث توقفت» goes first.
 */
export function pickTonight(facts: TonightFacts): TonightMessage | null {
  if (!mayGoTonight(facts)) return null;

  const away = facts.lastActiveDay ? daysBetween(facts.lastActiveDay, facts.today) : Infinity;
  if (away >= BACK_AFTER_DAYS && !facts.sent.some((s) => s.kind === "back")) {
    const next = facts.next;
    return {
      kind: "back",
      path: next ? episodePath(next.passageId) : "/learn",
      ...backText(
        facts.language,
        next ? { seriesTitle: next.seriesTitle, episode: next.number } : {},
      ),
    };
  }

  const list = candidates(facts);
  const lastKind = facts.sent.at(-1)?.kind;
  return list.find((message) => message.kind !== lastKind) ?? list[0] ?? null;
}

/** The address a notification opens: it counts the tap, then goes to `path`. */
export function openUrl(kind: TonightKind, path: string): string {
  return `/api/push/open?k=${kind}&to=${encodeURIComponent(path)}`;
}

/** A place to go back to, inside the site only, or null. */
export function safeInternalPath(value: string | null): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\"))
    return null;
  return /^\/[\w\-/?=&.%]*$/.test(value) ? value : null;
}
