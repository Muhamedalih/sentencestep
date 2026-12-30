import { Rating, State, createEmptyCard, fsrs, type Card, type Grade } from "ts-fsrs";

import { CORE_WORDS, type WordsRoad } from "@/lib/core-1000/model";
import { languageOfContentId } from "@/lib/learn-language";
import { addDaysISO } from "@/lib/word-mastery/schedule";
import type { WordOutcome } from "@/lib/word-mastery/schedule";

/**
 * «مراجعة اليوم» (permission wordsReview): when each word of the learner's bank comes back, by FSRS (the
 * open model of forgetting in ts-fsrs, default parameters until our own answers are enough to tune
 * them). Pure, and meant for the server only, so the model never reaches the browser's bundle.
 *
 * The bank's own row stays the record of answers (`last_outcome`, `last_reviewed_on`, `misses`, written
 * by record_learner_word_review wherever a word is asked: a round, a story, the old review). FSRS
 * follows it: whenever the rows are read, an answer it has not taken in yet is applied (see followRow).
 * One grade a day per word: repeating a round in one afternoon teaches the model nothing.
 */

/** Words in one review. */
export const REVIEW_ROUND_SIZE = 10;
/** The chance of remembering a word at which it comes back. */
export const REVIEW_RETENTION = 0.9;

const scheduler = fsrs({
  request_retention: REVIEW_RETENTION,
  maximum_interval: 365,
  enable_fuzz: false,
  enable_short_term: false,
});

export interface FsrsState {
  stability: number;
  difficulty: number;
  /** The learner's day the word comes back. */
  dueOn: string;
  /** The day of the last answer taken in, and the row's misses then. */
  lastOn: string;
  reps: number;
  lapses: number;
  misses: number;
}

/** A row of the bank as the review reads it. */
export interface ReviewRow {
  word: string;
  strength: number;
  lastOutcome: WordOutcome;
  lastReviewedOn: string;
  firstSeenOn: string;
  misses: number;
  lessonId: string | null;
  fsrs: FsrsState | null;
}

const noon = (iso: string) => new Date(`${iso}T12:00:00Z`);
const isoOf = (date: Date) => date.toISOString().slice(0, 10);

const GRADES: Record<WordOutcome, Grade> = {
  clean: Rating.Good,
  assisted: Rating.Hard,
  missed: Rating.Again,
};

function toCard(state: FsrsState): Card {
  return {
    ...createEmptyCard(noon(state.lastOn)),
    due: noon(state.dueOn),
    stability: state.stability,
    difficulty: state.difficulty,
    reps: state.reps,
    lapses: state.lapses,
    state: State.Review,
    last_review: noon(state.lastOn),
  };
}

/** The word after one answer on `onISO`. A forgotten word always comes back the next day. */
export function grade(
  state: FsrsState | null,
  outcome: WordOutcome,
  onISO: string,
  misses: number,
): FsrsState {
  const now = noon(onISO);
  const card = state ? toCard(state) : createEmptyCard(now);
  const next = scheduler.next(card, now, GRADES[outcome]).card;
  return {
    stability: next.stability,
    difficulty: next.difficulty,
    dueOn: outcome === "missed" ? addDaysISO(onISO, 1) : isoOf(next.due),
    lastOn: onISO,
    reps: next.reps,
    lapses: next.lapses,
    misses,
  };
}

/** Days a word of each strength (0-5) of the old schedule is taken to hold, when FSRS first meets it. */
const SEED_STABILITY = [1, 1, 3, 7, 16, 30] as const;

/**
 * The state a word starts with: one met once is graded from that first answer; one with a history on
 * the old schedule starts from the gap it last passed.
 */
function seed(row: ReviewRow): FsrsState {
  if (row.firstSeenOn === row.lastReviewedOn) {
    return grade(null, row.lastOutcome, row.lastReviewedOn, row.misses);
  }
  const base = grade(null, "clean", row.lastReviewedOn, row.misses);
  const stability = SEED_STABILITY[Math.min(5, Math.max(0, row.strength))]!;
  return {
    ...base,
    stability,
    dueOn: addDaysISO(row.lastReviewedOn, row.lastOutcome === "missed" ? 1 : stability),
  };
}

/** The row's FSRS state with every recorded answer taken in; `changed` when it has to be saved. */
export function followRow(row: ReviewRow): { state: FsrsState; changed: boolean } {
  const before = row.fsrs;
  if (!before) return { state: seed(row), changed: true };
  const missed = row.misses > before.misses;
  if (!missed && row.lastReviewedOn <= before.lastOn) return { state: before, changed: false };
  const on = row.lastReviewedOn < before.lastOn ? before.lastOn : row.lastReviewedOn;
  return {
    state: grade(before, missed ? "missed" : row.lastOutcome, on, row.misses),
    changed: true,
  };
}

/** The chance (0 to 1) that the word is still remembered on `todayISO`. */
export function recallChance(state: FsrsState, todayISO: string): number {
  return scheduler.get_retrievability(toCard(state), noon(todayISO), false);
}

const CORE_BY_SPELLING = new Map(CORE_WORDS.map((word) => [word.word.toLowerCase(), word]));

/**
 * The Word Lists group a word can be asked from: the topic (or part of «الأساس») it was learned in, else
 * the part of the learner's road that holds it. Null for a word only stories or passages know, and for German.
 */
export function groupOfRow(
  row: Pick<ReviewRow, "word" | "lessonId">,
  road: WordsRoad,
): string | null {
  const topic = row.lessonId?.startsWith("wordlist:") ? row.lessonId.slice(9) : null;
  if (topic) return languageOfContentId(topic) === "en" ? topic : null;
  const word = CORE_BY_SPELLING.get(row.word);
  // No stage left the ten of the short road: the written number tells whether the road reaches it.
  return word && word.home <= road.last ? word.groupId : null;
}

export interface ReviewItem {
  word: string;
  groupId: string;
  state: FsrsState;
  lastOutcome: WordOutcome;
}

export interface ReviewDay {
  /** Every word due, the most likely forgotten first. */
  due: ReviewItem[];
  /** Words already reviewed today (met on an earlier day). */
  reviewed: number;
  /** The next day a word is due after today, or null. */
  nextOn: string | null;
}

/** Today's review over rows whose FSRS state is up to date (see followRow). */
export function reviewDay(
  rows: readonly ReviewRow[],
  todayISO: string,
  road: WordsRoad,
): ReviewDay {
  const due: (ReviewItem & { chance: number })[] = [];
  let reviewed = 0;
  let nextOn: string | null = null;
  for (const row of rows) {
    const groupId = groupOfRow(row, road);
    if (!groupId || !row.fsrs) continue;
    if (row.lastReviewedOn === todayISO && row.firstSeenOn < todayISO) reviewed += 1;
    if (row.fsrs.dueOn <= todayISO) {
      due.push({
        word: row.word,
        groupId,
        state: row.fsrs,
        lastOutcome: row.lastOutcome,
        chance: recallChance(row.fsrs, todayISO),
      });
    } else if (nextOn === null || row.fsrs.dueOn < nextOn) nextOn = row.fsrs.dueOn;
  }
  due.sort((a, b) => a.chance - b.chance || a.word.localeCompare(b.word));
  return {
    due: due.map(({ chance: _chance, ...item }) => item),
    reviewed,
    nextOn,
  };
}
