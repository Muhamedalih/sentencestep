import type { Tier } from "@/lib/level-test/engine";
import { isTier } from "@/lib/level-test/levels";

import type { SentenceAnswer } from "./sentences";

/**
 * What the first visit (permission firstVisit) leaves in this browser for later: the answers that checked
 * the chosen level, which the words test starts from, and the reminder a visitor asked for before they had
 * an account. Pure around a storage object, so it can be tested.
 */
export interface FirstVisitStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface SavedSentences {
  /** The level chosen before the sentences. */
  claim: Tier;
  answers: SentenceAnswer[];
  /** Milliseconds. */
  at: number;
}

/** After this long what a learner knew on their first visit says little about them. */
const SENTENCES_MAX_AGE_MS = 30 * 24 * 3_600_000;
const sentencesKey = (owner: string | null) => `ss.firstVisit.v1:${owner ?? "guest"}`;

export function writeSentences(
  storage: FirstVisitStorage,
  owner: string | null,
  saved: SavedSentences | null,
): void {
  try {
    if (saved) storage.setItem(sentencesKey(owner), JSON.stringify(saved));
    else storage.removeItem(sentencesKey(owner));
  } catch {
    // Private mode: the words test starts from the chosen level alone.
  }
}

const isAnswer = (value: unknown): value is SentenceAnswer => {
  const { k, out } = (value ?? {}) as Partial<SentenceAnswer>;
  return (
    (k === 1 || k === 2 || k === 3 || k === 4) &&
    (out === "right" || out === "wrong" || out === "idk")
  );
};

export function readSentences(
  storage: FirstVisitStorage,
  owner: string | null,
  now: number,
): SavedSentences | null {
  try {
    const saved = JSON.parse(
      storage.getItem(sentencesKey(owner)) ?? "null",
    ) as SavedSentences | null;
    if (!saved || !isTier(saved.claim) || !Array.isArray(saved.answers)) return null;
    if (typeof saved.at !== "number" || saved.at > now || now - saved.at > SENTENCES_MAX_AGE_MS)
      return null;
    if (saved.answers.length > 5 || !saved.answers.every(isAnswer)) return null;
    return { claim: saved.claim, answers: saved.answers, at: saved.at };
  } catch {
    return null;
  }
}

/** The guest's answers go to the account that signs in on this browser, once. */
export function claimSentences(storage: FirstVisitStorage, userId: string, now: number): void {
  const guest = readSentences(storage, null, now);
  if (!guest) return;
  if (!readSentences(storage, userId, now)) writeSentences(storage, userId, guest);
  writeSentences(storage, null, null);
}

/** Tomorrow's reminder, asked for on the last screen, kept until there is an account to put it on. */
export interface WantedReminder {
  /** ISO. */
  remindAt: string;
  /** The opening lesson of the visitor's level: the card that asks again names the lesson after it. */
  lessonId: string;
}
const REMINDER_KEY = "ss.firstVisit.reminder";

export function writeReminder(storage: FirstVisitStorage, wanted: WantedReminder | null): void {
  try {
    if (wanted) storage.setItem(REMINDER_KEY, JSON.stringify(wanted));
    else storage.removeItem(REMINDER_KEY);
  } catch {
    // No storage: no reminder.
  }
}

/** Reads the reminder and removes it. Null when there is none or its time is less than an hour away. */
export function takeReminder(storage: FirstVisitStorage, now: number): WantedReminder | null {
  try {
    const raw = storage.getItem(REMINDER_KEY);
    if (raw === null) return null;
    storage.removeItem(REMINDER_KEY);
    const { remindAt, lessonId } = JSON.parse(raw) as Partial<WantedReminder>;
    if (typeof remindAt !== "string" || typeof lessonId !== "string") return null;
    if (!/^[\w-]{1,200}$/.test(lessonId)) return null;
    const time = Date.parse(remindAt);
    return Number.isFinite(time) && time - now > 3_600_000 ? { remindAt, lessonId } : null;
  } catch {
    return null;
  }
}

const WORDS_DAY_KEY = "ss.firstVisit.words";

/** The learner's day on which this browser finished the first visit, its five words earned (see headStart). */
export function writeFirstWordsDay(storage: FirstVisitStorage, dayISO: string): void {
  try {
    storage.setItem(WORDS_DAY_KEY, dayISO);
  } catch {
    // No storage: the first day's stairs simply have no head start.
  }
}

export function readFirstWordsDay(storage: FirstVisitStorage): string | null {
  try {
    return storage.getItem(WORDS_DAY_KEY);
  } catch {
    return null;
  }
}

export interface ReminderChoice {
  id: "now" | "evening";
  label: string;
  /** Tomorrow, on the visitor's clock. */
  at: Date;
}

const clock = (at: Date) =>
  `${at.getHours() % 12 || 12}:${String(at.getMinutes()).padStart(2, "0")} ${at.getHours() < 12 ? "ص" : "م"}`;

/** Tomorrow at this hour, or at 8 in the evening. At night the first is 1 in the afternoon instead, and before 4 in the morning «tomorrow» is the day that has just begun. */
export function reminderChoices(now: Date): readonly [ReminderChoice, ReminderChoice] {
  const tomorrow = (hour: number, minute: number) => {
    const at = new Date(now);
    if (now.getHours() > 3) at.setDate(at.getDate() + 1);
    at.setHours(hour, minute, 0, 0);
    return at;
  };
  const hour = now.getHours();
  const night = hour < 8 || hour > 21;
  const evening = tomorrow(20, 0);
  const same = night || hour === 20 ? tomorrow(13, 0) : tomorrow(hour, now.getMinutes());
  return [
    { id: "now", label: clock(same), at: same },
    { id: "evening", label: clock(evening), at: evening },
  ];
}
