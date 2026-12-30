import type { CoreWord, WordsRoad } from "@/lib/core-1000/model";
import { daysBetween } from "@/lib/features/streak-freeze";
import { groupOfRow, recallChance } from "@/lib/word-bank/fsrs";
import type { ReviewRow } from "@/lib/word-bank/fsrs";
import { firstStep, stepNow, type Step } from "@/lib/words-final/ask";
import { NO_FACTS, type Facts } from "@/lib/words-final/facts";
import { KEPT_DAYS } from "@/lib/words-final/memory";
import type { RoadCheck } from "@/lib/words-final/places";

/**
 * Which old words come back, and in what order (permission wordsFinal): 3 at the start of the day's first
 * lesson, 12 at a stop, 20 in a stage's exam, always from the learner's own road, of the stage they are in
 * and the one before. A word leaves the warm-up once it has stayed. The rules were tried on a model of
 * forgetting (reports/words-final-v5-2026-12-28). Pure; server only, so the model never reaches the browser.
 */

export const WARM_UP = 3;
export const STOP_WORDS = 12;
export const EXAM_WORDS = 20;
export const EXTRA_WORDS = 10;
/** Days without a word after which the learner is welcomed back, with the words they surely know. */
export const AWAY_DAYS = 5;
/** Of the words asked together, one in this many at most is a forgotten one (and at least one is). */
const FORGOTTEN_SHARE = 4;

/** A word of the road, and its number among them all. */
export interface RoadWord {
  core: CoreWord;
  stage: number;
  part: number;
  place: number;
}

export interface OldWord {
  word: string;
  groupId: string;
  /** The chance (0 to 1) that it is remembered today. */
  chance: number;
  due: boolean;
  /** Its last answer in a review was wrong. */
  forgotten: boolean;
  /** It stayed with the learner. */
  kept: boolean;
  /** How a stop asks it today (see ask.ts). */
  step: Step;
  /** Days since it was learned. */
  age: number;
  firstOn: string;
  lastOn: string;
  /** Its place on the learner's road, when it was learned there (or in one of the road's topics). */
  road: RoadWord | null;
}

const places = new WeakMap<WordsRoad, ReadonlyMap<string, RoadWord>>();
/** The words of a road by their spelling: worked out once a road. */
function placesOn(road: WordsRoad): ReadonlyMap<string, RoadWord> {
  let map = places.get(road);
  if (!map) {
    map = new Map(
      road.words.map((core, index) => [
        core.word.toLowerCase(),
        { core, stage: core.stage, part: core.part, place: index + 1 },
      ]),
    );
    places.set(road, map);
  }
  return map;
}

/** Every word of the bank the review can ask, as it stands today. The rows' FSRS states are up to date. */
export function oldWords(
  rows: readonly ReviewRow[],
  todayISO: string,
  road: WordsRoad,
  facts: Facts = NO_FACTS,
): OldWord[] {
  const onRoad = placesOn(road);
  return rows.flatMap((row): OldWord[] => {
    const groupId = groupOfRow(row, road);
    if (!groupId || !row.fsrs) return [];
    const fact = facts.byWord.get(row.word);
    // A word met only in a story is the learner's too, but the road did not teach it.
    const own = row.lessonId?.startsWith("wordlist:") || facts.taught.has(row.word);
    return [
      {
        word: row.word,
        groupId,
        chance: recallChance(row.fsrs, todayISO),
        due: row.fsrs.dueOn <= todayISO,
        forgotten: fact?.forgotten ?? false,
        kept: Boolean(fact?.keptOn),
        step: fact
          ? stepNow(row.word, fact.step, daysBetween(fact.lastOn, todayISO))
          : firstStep(row.word),
        age: Math.max(0, daysBetween(row.firstSeenOn, todayISO)),
        firstOn: row.firstSeenOn,
        lastOn: row.lastReviewedOn,
        road: own ? (onRoad.get(row.word) ?? null) : null,
      },
    ];
  });
}

const bySpelling = (a: OldWord, b: OldWord) => a.word.localeCompare(b.word);
/** The surest first. */
const surest = (a: OldWord, b: OldWord) => b.chance - a.chance || bySpelling(a, b);
const weakest = (a: OldWord, b: OldWord) => a.chance - b.chance || bySpelling(a, b);
/** Lesson by lesson, the oldest first (a lesson is five places of the road). */
const lessonOf = (one: OldWord) => Math.ceil((one.road?.place ?? 0) / 5);
const byLesson = (a: OldWord, b: OldWord) => lessonOf(a) - lessonOf(b) || weakest(a, b);

/** An easy word first and an easy word last, the hardest between them. */
export function easyEnds(words: readonly OldWord[]): OldWord[] {
  const sorted = [...words].sort(surest);
  return sorted.length > 2 ? [sorted[0]!, ...sorted.slice(2), sorted[1]!] : sorted;
}

/**
 * `count` words of a pool: a few forgotten ones; then those whose turn has come (learned three days ago or
 * more, and not typed alone since), lesson by lesson; then the newer ones; then the ones that stayed, the
 * weakest first. Words of today come only when there are no others.
 */
function choose(pool: readonly OldWord[], count: number, todayISO: string): OldWord[] {
  const forgotten = pool
    .filter((one) => one.forgotten && one.lastOn < todayISO)
    .sort(byLesson)
    .slice(0, Math.max(1, Math.floor(count / FORGOTTEN_SHARE)));
  const turn = (one: OldWord) => {
    if (one.lastOn >= todayISO) return 5;
    if (one.forgotten) return 4;
    if (one.kept) return 3;
    return one.age >= KEPT_DAYS ? 1 : 2;
  };
  const rest = pool
    .filter((one) => !forgotten.includes(one))
    .sort((a, b) => turn(a) - turn(b) || (turn(a) === 3 ? weakest(a, b) : byLesson(a, b)));
  return easyEnds([...forgotten, ...rest].slice(0, count));
}

/** The road's words of a stage and of the one before it. */
const near = (all: readonly OldWord[], stage: number) =>
  all.filter((one) => one.road && (one.road.stage === stage || one.road.stage === stage - 1));

/** How many old words the learner's next lesson takes: none once this day has had its first lesson. */
export function warmUpLeft(all: readonly OldWord[], facts: Facts, todayISO: string): number {
  const learned = all.some((one) => one.road && one.firstOn >= todayISO);
  if (learned || facts.lessonOn === todayISO) return 0;
  return Math.max(0, WARM_UP - (facts.asked?.on === todayISO ? facts.asked.count : 0));
}

export interface LessonPick {
  words: OldWord[];
  /** After AWAY_DAYS or more: about how many of the learner's words they still know, and of how many. */
  welcome: { known: number; of: number } | null;
}

/** The warm-up of a lesson of `stage` that teaches `fresh`. */
export function pickLesson(
  all: readonly OldWord[],
  {
    todayISO,
    stage,
    left,
    fresh = new Set(),
  }: { todayISO: string; stage: number; left: number; fresh?: ReadonlySet<string> },
): LessonPick {
  const pool = near(all, stage).filter((one) => !fresh.has(one.word) && one.lastOn < todayISO);
  if (left <= 0 || pool.length === 0) return { words: [], welcome: null };
  const lastOn = all.reduce((last, one) => (one.lastOn > last ? one.lastOn : last), "");
  if (daysBetween(lastOn, todayISO) < AWAY_DAYS)
    return { words: choose(pool, left, todayISO), welcome: null };
  return {
    words: [...pool].sort(surest).slice(0, left),
    welcome: {
      known: Math.round(all.reduce((sum, one) => sum + one.chance, 0)),
      of: all.length,
    },
  };
}

/**
 * The words of a review stop (up to its place on the road) or of a stage's exam (the stage's own). There are
 * always words, so a learner who takes ten lessons in a day finds the stop open like any other.
 */
export function pickCheck(all: readonly OldWord[], todayISO: string, check: RoadCheck): OldWord[] {
  const pool =
    check.kind === "exam"
      ? all.filter((one) => one.road?.stage === check.stage)
      : near(all, check.stage).filter(
          ({ road }) => road!.stage < check.stage || road!.part <= check.part,
        );
  return choose(pool, check.kind === "exam" ? EXAM_WORDS : STOP_WORDS, todayISO);
}

/** Ten more, for a learner who asks for them: of all their words, also the stories', the ones due first. */
export function pickExtra(all: readonly OldWord[], todayISO: string): OldWord[] {
  const pool = all.filter((one) => one.lastOn < todayISO);
  pool.sort((a, b) => Number(b.due) - Number(a.due) || weakest(a, b));
  return easyEnds(pool.slice(0, EXTRA_WORDS));
}
