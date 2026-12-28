import type { LadderWord } from "@/lib/word-ladder/types";
import type { CheckResult, RoadCheck } from "@/lib/words-final/places";
import type { SquareState, Won } from "@/lib/words-final/facts";

/** An old word as the lesson, the stop and the exam ask it (permission wordsFinal). */
export interface OldItem {
  word: LadderWord;
  /** Days since it was last typed. */
  gap: number;
  /** The longest time it was typed alone after, before today. */
  best: number;
  /** It already counts among the words that stayed. */
  kept: boolean;
  hard: boolean;
  /** Its last answer was wrong. */
  missed: boolean;
  /** Days until it comes back: typed alone, and with help or a letter put right. */
  alone: number;
  help: number;
}

/** The old words a lesson starts with. */
export interface LessonReview {
  items: OldItem[];
  /** After days away: about how many words are still known, and of how many. */
  welcome: { known: number; of: number } | null;
  /** Ten more words can be offered after the lesson. */
  more: boolean;
  /** Words that have stayed with the learner so far. */
  kept: number;
  /** The stops and exams done, by key (see checkKey). */
  checks: Readonly<Record<string, CheckResult>>;
}

/** A review stop, a stage's exam, or ten more words (no check). */
export interface CheckData {
  check: RoadCheck | null;
  items: OldItem[];
  kept: number;
  /** A stage exam's hundred words, in road order, as they stood before it. */
  squares: SquareState[] | null;
}

/** What the words map says of the learner's memory. */
export interface FinalDay {
  /** Words learned, and those that stayed. */
  learned: number;
  kept: number;
  checks: Readonly<Record<string, CheckResult>>;
  /** Of each stage: how many of its words stayed. */
  stages: Readonly<Record<number, number>>;
  /** Words each stop and exam not done yet would ask, by key; none for one the learner is not near. */
  asks: Readonly<Record<string, number>>;
}

/** «كلماتي»: what stayed, now and a month ago, on which step, and what went from a mistake to memory. */
export interface MyMemory {
  todayISO: string;
  learned: number;
  kept: number;
  /** The words that had stayed a month ago; null when the learner's first answer is newer. */
  monthAgo: number | null;
  stairs: number[];
  won: ({ word: string; term: string | null } & Won)[];
}
