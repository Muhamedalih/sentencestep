import type { LadderWord } from "@/lib/word-ladder/types";
import type { CheckResult, RoadCheck } from "@/lib/words-final/places";
import type { SquareState, Won } from "@/lib/words-final/facts";

/** An old word as the lesson, the stop and the exam ask it (permission wordsFinal). */
export interface OldItem {
  word: LadderWord;
  /** Days since it was learned. */
  age: number;
  /** It already counts among the words that stayed. */
  kept: boolean;
  /** It was typed wrong on the day it was learned. */
  missedFirst: boolean;
}

/** The old words a lesson starts with. */
export interface LessonReview {
  items: OldItem[];
  /** After days away: about how many words are still known, and of how many. */
  welcome: { known: number; of: number } | null;
  /** Words that have stayed with the learner so far. */
  kept: number;
  /** The stops and exams done, by key (see checkKey). */
  checks: Readonly<Record<string, CheckResult>>;
}

/** A word of a stop's sentence with the marks around it, and the lesson the learner learned it in. */
export interface SentencePiece {
  text: string;
  before: string;
  after: string;
  /** The word as it was learned, its stage, and its lesson's number there. */
  lesson?: { word: string; stage: number; n: number };
}

/** The whole sentence a stop ends with. */
export interface StopSentence {
  pieces: SentencePiece[];
  meaning: string;
}

/** A review stop, a stage's exam, or ten more words (no check). */
export interface CheckData {
  check: RoadCheck | null;
  items: OldItem[];
  kept: number;
  /** A stage exam's hundred words, in road order, as they stood before it. */
  squares: SquareState[] | null;
  /** What a stop ends with; null for the others, and for a learner who learned none of its words here. */
  sentence: StopSentence | null;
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
  /** Old words the next lesson starts with, by the lesson's stage; none once the day has had its first. */
  warm: Readonly<Record<number, number>>;
  /** Ten words can be asked again, for a learner who wants them. */
  ten: boolean;
}

/** «كلماتي»: what stayed, now and a month ago, the latest of them, and what went from a mistake to memory. */
export interface MyMemory {
  todayISO: string;
  learned: number;
  kept: number;
  /** The words that had stayed a month ago; null when the learner's first answer is newer. */
  monthAgo: number | null;
  /** The last words that stayed, the newest first. */
  latest: LadderWord[];
  won: ({ word: string; term: string | null } & Won)[];
  ten: boolean;
}
