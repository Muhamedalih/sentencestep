import type { FinishedDetail } from "@/lib/billing/lesson-finished";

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
