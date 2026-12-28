import { CORE_WORDS } from "@/lib/core-1000/model";
import type { WordsRoad } from "@/lib/core-1000/model";
import { daysBetween } from "@/lib/features/streak-freeze";
import { grade, groupOfRow, recallChance } from "@/lib/word-bank/fsrs";
import type { ReviewRow } from "@/lib/word-bank/fsrs";
import type { RoadCheck } from "@/lib/words-final/places";

/**
 * Which old words come back, and in what order (permission wordsFinal). The rules were tried on a model of
 * forgetting over the whole road (reports/words-final-v4-2026-12-28): every word is typed at least twice
 * after its first day, and the first word asked is nearly always one the learner knows. Pure; server only,
 * so the model never reaches the browser.
 */

/** Old words at the start of a lesson, and forgotten ones on top of them. */
export const LESSON_OLD = 5;
export const LESSON_FORGOTTEN = 3;
/** Days without a word after which the learner is welcomed back, with the words they surely know first. */
export const AWAY_DAYS = 5;
/** Words waiting from which ten more are offered after a lesson. */
export const EXTRA_FROM = 10;
export const EXTRA_SIZE = 10;
/** More words waiting than this is a pile: the ones still remembered come first, before they are lost too. */
const PILE = 20;
/** The day after the very first lesson, two of its words come back: the first proof that they stayed. */
const FIRST_DAY_BACK = 2;
/** A word this long is typed wrong clearly more often than the rest. */
const HARD_LETTERS = 8;
const HARD_MISSES = 2;

export interface OldWord {
  word: string;
  groupId: string;
  /** The chance (0 to 1) that it is remembered today. */
  chance: number;
  due: boolean;
  /** Days it was asked on after its first one. */
  times: number;
  /** Its last answer was wrong. */
  missed: boolean;
  firstOn: string;
  lastOn: string;
  /** Days since it was last asked. */
  gap: number;
  hard: boolean;
  /** Days until it comes back, typed alone today, and typed with help or one letter off. */
  alone: number;
  help: number;
  /** Its place on the road (1 for the first word of stage 1), or null for a topic's word. */
  place: number | null;
}

const PLACE = new Map(CORE_WORDS.map((word, index) => [word.word.toLowerCase(), index + 1]));

/** Every word of the bank the review can ask, as it stands today. The rows' FSRS states are up to date. */
export function oldWords(rows: readonly ReviewRow[], todayISO: string, road: WordsRoad): OldWord[] {
  return rows.flatMap((row): OldWord[] => {
    const groupId = groupOfRow(row, road);
    if (!groupId || !row.fsrs) return [];
    const until = (outcome: "clean" | "assisted") =>
      Math.max(1, daysBetween(todayISO, grade(row.fsrs, outcome, todayISO, row.misses).dueOn));
    const seenAgain = row.lastReviewedOn > row.firstSeenOn ? 1 : 0;
    return [
      {
        word: row.word,
        groupId,
        chance: recallChance(row.fsrs, todayISO),
        due: row.fsrs.dueOn <= todayISO,
        times: Math.max(seenAgain, row.fsrs.reps - 1),
        missed: row.lastOutcome === "missed",
        firstOn: row.firstSeenOn,
        lastOn: row.lastReviewedOn,
        gap: Math.max(0, daysBetween(row.lastReviewedOn, todayISO)),
        hard: row.misses >= HARD_MISSES || row.word.length >= HARD_LETTERS,
        alone: until("clean"),
        help: until("assisted"),
        place: PLACE.get(row.word) ?? null,
      },
    ];
  });
}

/** Never asked again first, then asked once, then the rest; of each, the likeliest forgotten. */
const weakest = (a: OldWord, b: OldWord) =>
  Math.min(a.times, 2) - Math.min(b.times, 2) ||
  a.chance - b.chance ||
  a.word.localeCompare(b.word);
/** The surest first. */
const surest = (a: OldWord, b: OldWord) => b.chance - a.chance || a.word.localeCompare(b.word);
/** With a pile waiting: still never asked first, but of those the ones not lost yet. */
const savable = (a: OldWord, b: OldWord) =>
  Math.min(a.times, 2) - Math.min(b.times, 2) || surest(a, b);

/** An easy word first and an easy word last, the hardest between them. */
export function easyEnds(words: readonly OldWord[]): OldWord[] {
  const sorted = [...words].sort(surest);
  return sorted.length > 2 ? [sorted[0]!, ...sorted.slice(2), sorted[1]!] : sorted;
}

export interface LessonPick {
  words: OldWord[];
  /** After AWAY_DAYS or more: about how many of the learner's words they still know, and of how many. */
  welcome: { known: number; of: number } | null;
  /** More words wait than the lesson takes: ten more can be offered after it. */
  more: boolean;
}

/** The old words of a lesson that teaches `fresh`. */
export function pickLesson(
  all: readonly OldWord[],
  todayISO: string,
  fresh: ReadonlySet<string> = new Set(),
): LessonPick {
  const pool = all.filter((one) => !fresh.has(one.word) && one.lastOn < todayISO);
  const due = pool.filter((one) => one.due);
  const lastOn = all.reduce((last, one) => (one.lastOn > last ? one.lastOn : last), "");
  const away = lastOn !== "" && daysBetween(lastOn, todayISO) >= AWAY_DAYS;
  if (away && due.length > 0) {
    const words = [...due].sort(surest).slice(0, LESSON_OLD);
    return {
      words,
      welcome: {
        known: Math.round(all.reduce((sum, one) => sum + one.chance, 0)),
        of: all.length,
      },
      more: due.length - words.length >= EXTRA_FROM,
    };
  }
  const forgotten = due
    .filter((one) => one.missed && one.times > 0)
    .sort((a, b) => b.lastOn.localeCompare(a.lastOn) || surest(a, b))
    .slice(0, LESSON_FORGOTTEN);
  const rest = due
    .filter((one) => !forgotten.includes(one))
    .sort(due.length > PILE ? savable : weakest)
    .slice(0, LESSON_OLD);
  const words = [...forgotten, ...rest];
  if (words.length < FIRST_DAY_BACK && isSecondDay(all, todayISO))
    words.push(
      ...pool
        .filter((one) => !words.includes(one))
        .sort((a, b) => Number(a.missed) - Number(b.missed) || surest(a, b))
        .slice(0, FIRST_DAY_BACK - words.length),
    );
  return { words: easyEnds(words), welcome: null, more: due.length - words.length >= EXTRA_FROM };
}

/** Everything the learner knows was met on one earlier day, and nothing was asked since. */
function isSecondDay(all: readonly OldWord[], todayISO: string): boolean {
  const first = all[0]?.firstOn;
  return (
    first !== undefined &&
    first < todayISO &&
    all.every((one) => one.firstOn === first && one.times === 0 && one.lastOn < todayISO)
  );
}

/** Words of a stage's exam: 20 in the first, then 30 to 40. */
const EXAM_FIRST = 20;
const EXAM_MIN = 30;
const EXAM_MAX = 40;
const STOP_MIN = 10;
const STOP_MAX = 20;

/**
 * The words of a review stop (everything learned up to its place) or of a stage's exam (the stage's own
 * words): what is due, then what was already asked again once, then the rest, today's own words last. There
 * are always words, so a learner who takes ten lessons in a day finds the stop open like any other.
 */
export function pickCheck(
  all: readonly OldWord[],
  todayISO: string,
  check: RoadCheck,
  road: WordsRoad,
): OldWord[] {
  const stage = road.stages[check.stage - 1];
  if (!stage) return [];
  const before = road.stages.slice(0, check.stage - 1).reduce((n, one) => n + one.words.length, 0);
  const until =
    check.kind === "exam"
      ? before + stage.words.length
      : before +
        stage.parts
          .slice(0, check.part)
          .reduce((n, part) => n + part.sets.reduce((m, set) => m + set.words.length, 0), 0);
  const from = check.kind === "exam" ? before + 1 : 1;
  const turn = (one: OldWord) => (one.lastOn >= todayISO ? 3 : one.due ? 0 : one.times > 0 ? 1 : 2);
  const mine = all.filter((one) => one.place !== null && one.place >= from && one.place <= until);
  const first = mine.filter((one) => turn(one) === 0).length > PILE ? savable : weakest;
  const pool = mine.sort((a, b) => turn(a) - turn(b) || first(a, b));
  // A word asked only once since its first day is owed a second time, due or not.
  const owed = pool.filter((one) => turn(one) === 0 || (turn(one) === 1 && one.times === 1)).length;
  const [min, max] =
    check.kind === "stop"
      ? [STOP_MIN, isFirstStop(check) ? STOP_MIN : STOP_MAX]
      : check.stage === 1
        ? [EXAM_FIRST, EXAM_FIRST]
        : [EXAM_MIN, EXAM_MAX];
  return easyEnds(pool.slice(0, Math.min(max, Math.max(min, owed))));
}

/** The first stop of the road stays small: it is where a learner meets the stops. */
const isFirstStop = ({ stage, part }: { stage: number; part: number }) => stage === 1 && part === 2;

/** Ten more of what waits. */
export function pickExtra(all: readonly OldWord[], todayISO: string): OldWord[] {
  const due = all.filter((one) => one.due && one.lastOn < todayISO);
  return easyEnds([...due].sort(due.length > PILE ? savable : weakest).slice(0, EXTRA_SIZE));
}
