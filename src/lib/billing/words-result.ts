import type { FinishedDetail } from "@/lib/billing/lesson-finished";
import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * A topic's name for the learner: its translation, or else the name in the language being learned. A
 * topic not yet translated into Spanish or Turkish comes with its Arabic name, which only an Arabic
 * reader should see.
 */
export function topicName(
  topic: { title: string; supportTitle?: string },
  locale: SupportLocale | null,
): string {
  const { title, supportTitle } = topic;
  if (!supportTitle) return title;
  return locale !== "ar" && /\p{Script=Arabic}/u.test(supportTitle) ? title : supportTitle;
}

/** What a word round's finish page announces: its topic's count after the round, or nothing to count for a round of mixed topics. */
export function wordsFinished(round: {
  /** The topic's name in the learner's language. */
  title: string;
  /** Words of the topic known after the round, out of all of them. */
  done: number;
  total: number;
  mixed: boolean;
}): FinishedDetail {
  const { title, done, total, mixed } = round;
  return {
    kind: "words",
    result:
      mixed || done <= 0 || total <= 0 ? null : { title, saved: Math.min(done, total), total },
  };
}
