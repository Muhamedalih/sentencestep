export interface ReviewCardWord {
  word: string;
  /** The learner's day it was last answered, and whether it was missed then. */
  lastOn: string;
  missed: boolean;
  /** Its topic, when it was not learned in «الأساس». */
  topicId: string | null;
  /** Its recording, read for the list beside the road only. */
  audioUrl?: string | null;
}

/** What the card at the top of the words road shows (permission wordsReview). */
export interface ReviewCardData {
  todayISO: string;
  /** Words of the next round (10 at most), or 0 when the day's review is done. */
  count: number;
  /** The first of them. */
  words: ReviewCardWord[];
  /** Once done: the day the next words are due, or null for tomorrow (some are waiting already). */
  nextOn: string | null;
}

export interface ReviewResult {
  todayISO: string;
  /** By word: the day it comes back. */
  dueOn: Record<string, string>;
  /** More words are due now. */
  more: boolean;
}
