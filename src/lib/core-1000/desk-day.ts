import type { CoreSet, WordsRoad } from "@/lib/core-1000/model";
import type { ReviewCardWord } from "@/lib/word-bank/review-types";
import type { PartCheck } from "@/lib/words-final/road";
import type { FinalDay } from "@/lib/words-final/types";

/**
 * The day's plan of the laptop's words page (permission wordsDesk): review a few words, learn the next
 * five, then the grammar stop that follows them, and five more for as long as the learner wants: a day has
 * no limit. Nothing about it is stored: what is done
 * today is read from the learner's own bank rows. Pure and client-safe.
 */

/** Words asked in a day's short review, on Home or from the plan. */
export const DESK_REVIEW_SIZE = 5;

/** What the server knows of the learner's day. */
export interface DeskDay {
  todayISO: string;
  /** Null when there is nothing to review and nothing was reviewed today. */
  review: { reviewed: number; words: ReviewCardWord[] } | null;
  /** Words met for the first time today, lowercase. */
  metToday: string[];
  /** Permission wordsFinal: the old words come back inside the lessons, so there is no review of its own. */
  final?: FinalDay;
}

/** One question of the Home box: what a word means. */
export interface HomeQuestion {
  id: string;
  word: string;
  /** The meaning, one of `options`. */
  term: string;
  options: string[];
  sentence: string;
  topicId: string;
  topicTitle: string;
  audioUrl: string | null;
}

export interface HomeWords {
  todayISO: string;
  /** Words already reviewed today, up to the day's five. */
  done: number;
  /** Words met for the first time today. */
  met: number;
  questions: HomeQuestion[];
}

export type DeskStepKind = "review" | "words" | "rule" | "check" | "more" | "rest";

export interface DeskStep<Stop> {
  kind: DeskStepKind;
  done: boolean;
  /** The words of a "words" or "more" step. */
  set?: CoreSet;
  /** The grammar stop of a "rule" step. */
  stop?: Stop;
  /** The review stop or the stage's exam of a "check" step (permission wordsFinal). */
  check?: PartCheck;
}

export interface DeskPlan<Stop> {
  steps: DeskStep<Stop>[];
  /** The step whose turn it is; the number of steps once the whole road is learned. */
  at: number;
}

/** Every set of a road, in order. */
const setsOf = (road: WordsRoad): CoreSet[] =>
  road.stages.flatMap((stage) => stage.parts.flatMap((part) => part.sets));

/** The sets learned today, in road order: every word learned, and at least two of them first met today. */
export function setsLearnedToday(
  metToday: readonly string[],
  studied: ReadonlySet<string>,
  road: WordsRoad,
): CoreSet[] {
  if (metToday.length < 2) return [];
  const met = new Set(metToday);
  return setsOf(road).filter(
    (set) =>
      set.words.filter((word) => met.has(word.word.toLowerCase())).length >= 2 &&
      set.words.every((word) => studied.has(word.id)),
  );
}

export function deskPlan<Stop extends { state: string }>({
  day,
  mine,
  studied,
  stopAfter,
  checkAfter = () => null,
  locked,
  road,
}: {
  day: DeskDay | null;
  /** The learner's place: the first set with a word still to learn. */
  mine: CoreSet | null;
  /** The core words really learned, with none counted by a test. */
  studied: ReadonlySet<string>;
  /** The grammar stop standing right after a set. */
  stopAfter: (set: CoreSet) => Stop | null;
  /** The review stop or the exam standing right after a set (permission wordsFinal). */
  checkAfter?: (set: CoreSet) => PartCheck | null;
  locked: (set: CoreSet) => boolean;
  /** The road this learner is on: nothing after its last set is planned. */
  road: WordsRoad;
}): DeskPlan<Stop> {
  const steps: DeskStep<Stop>[] = [];
  if (day?.review && (day.review.words.length > 0 || day.review.reviewed > 0))
    steps.push({
      kind: "review",
      done: day.review.words.length === 0 || day.review.reviewed >= DESK_REVIEW_SIZE,
    });

  const learned = setsLearnedToday(day?.metToday ?? [], studied, road);
  const last = learned.at(-1) ?? null;
  const today = last ?? mine;
  // The stop or the exam before the learner's place, left on an earlier day, comes first.
  const behind = last ? null : mine ? before(mine, road) : (setsOf(road).at(-1) ?? null);
  const left = behind ? checkAfter(behind) : null;
  if (left && offered(left)) steps.push({ kind: "check", done: false, check: left });
  if (today && !last && locked(today)) steps.push({ kind: "rest", done: false });
  else if (today) {
    steps.push({ kind: "words", done: last !== null, set: today });
    const stop = stopAfter(today);
    // A stop the learner skipped is not asked for again.
    const rule = stop && stop.state !== "skipped" && (last === null || stop.state !== "off");
    if (rule) steps.push({ kind: "rule", done: stop.state === "done", stop });
    const check = last ? checkAfter(last) : null;
    const asked = check !== null && (check.state === "done" || offered(check));
    if (asked) steps.push({ kind: "check", done: check.state === "done", check });
    // However much was learned today, the next set is always there to go on with.
    if ((!rule || (last && stop.state === "done")) && (!asked || check.state === "done")) {
      const next = last ? mine : after(today, road);
      if (next && locked(next)) steps.push({ kind: "rest", done: false });
      else if (next) steps.push({ kind: "more", done: false, set: next });
    }
  }
  const at = steps.findIndex((step) => !step.done);
  return { steps, at: at < 0 ? steps.length : at };
}

/** It is open, and the learner did not put it off. */
const offered = (check: PartCheck) => check.state === "ready" && !check.later;

/** The set before one on the road, or null at its start. */
function before(set: CoreSet, road: WordsRoad): CoreSet | null {
  const sets = setsOf(road);
  return sets[sets.indexOf(set) - 1] ?? null;
}

/** The set that follows on the road, or null at its end. */
function after(set: CoreSet, road: WordsRoad): CoreSet | null {
  const sets = setsOf(road);
  const at = sets.indexOf(set);
  return at < 0 ? null : (sets[at + 1] ?? null);
}
