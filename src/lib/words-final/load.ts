import { cookies } from "next/headers";

import type { WordsRoad } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { TIMEZONE_COOKIE, localISODateInTimeZone } from "@/lib/features/learner-date";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { daysBetween } from "@/lib/features/streak-freeze";
import type { SupportLocale } from "@/lib/i18n/locales";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchTypedAnswers } from "@/lib/supabase/queries/word-attempts";
import type { ReviewRow } from "@/lib/word-bank/fsrs";
import { followReviewRows, readLadderWords } from "@/lib/word-bank/review-load";
import { addDaysISO } from "@/lib/word-mastery/schedule";
import {
  factsOf,
  keptCount,
  lastWon,
  onStairs,
  squareOf,
  wordsById,
  type AnswerRow,
  type Facts,
} from "@/lib/words-final/facts";
import { oldWords, pickCheck, pickExtra, pickLesson, type OldWord } from "@/lib/words-final/pick";
import { checkAfter, checkKey, type RoadCheck } from "@/lib/words-final/places";
import type { CheckData, FinalDay, LessonReview, MyMemory, OldItem } from "@/lib/words-final/types";

/** The signed-in learner the final lesson is open to (permission wordsFinal), or null. */
export async function finalLearner(): Promise<string | null> {
  const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
  return features.rollouts.wordsFinal && user ? user.id : null;
}

/** The learner's own day of a moment, by the time zone their browser left. */
async function dayOf(): Promise<(at: string) => string> {
  const zone = (await cookies()).get(TIMEZONE_COOKIE)?.value;
  const known = zone !== undefined && localISODateInTimeZone(zone) !== null;
  const format = new Intl.DateTimeFormat("en-CA", {
    timeZone: known ? zone : "UTC",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return (at) => format.format(new Date(at));
}

/** What the learner's answers prove; nothing yet when they cannot be read, and the lesson still opens. */
async function readFacts(userId: string, rows: readonly ReviewRow[]): Promise<Facts> {
  try {
    const [answers, day] = await Promise.all([fetchTypedAnswers(userId), dayOf()]);
    return factsOf(
      answers.map(({ at, ...one }): AnswerRow => ({ ...one, on: day(at) })),
      wordsById(rows),
      new Map(rows.map((row) => [row.word, row.firstSeenOn])),
    );
  } catch (error) {
    console.error("[words-final] reading the answers failed", error);
    return { byWord: new Map(), checks: {} };
  }
}

/** Everything known of the learner's words today: read once for a page. */
async function readMemory(userId: string, todayISO: string) {
  const [rows, road] = await Promise.all([followReviewRows(userId), getWordsRoad()]);
  const facts = await readFacts(userId, rows);
  return { rows, road, facts, words: oldWords(rows, todayISO, road) };
}

async function toItems(
  picked: readonly OldWord[],
  facts: Facts,
  todayISO: string,
  locale: SupportLocale | null,
): Promise<OldItem[]> {
  const words = await readLadderWords(picked, locale);
  return picked.flatMap((one, at): OldItem[] => {
    const word = words[at];
    if (!word) return [];
    const fact = facts.byWord.get(one.word);
    return [
      {
        word,
        gap: Math.max(0, daysBetween(fact?.lastOn ?? one.firstOn, todayISO)),
        best: fact?.best ?? 0,
        kept: Boolean(fact?.keptOn),
        hard: one.hard,
        missed: fact ? fact.lastHow === "miss" : one.missed,
        alone: one.alone,
        help: one.help,
      },
    ];
  });
}

/** The old words a lesson that teaches `fresh` starts with. */
export async function loadLessonReview(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
  /** Bank words (lowercase) of the lesson itself. */
  fresh: ReadonlySet<string>;
  /** An old lesson opened again: only its own words. */
  again: boolean;
}): Promise<LessonReview> {
  const { words, facts } = await readMemory(args.userId, args.todayISO);
  const pick = args.again
    ? { words: [], welcome: null, more: false }
    : pickLesson(words, args.todayISO, args.fresh);
  const items = await toItems(pick.words, facts, args.todayISO, args.locale);
  return {
    items,
    welcome: items.length > 0 ? pick.welcome : null,
    more: pick.more,
    kept: keptCount(facts),
    checks: facts.checks,
  };
}

/** The words of a review stop or a stage's exam; null when the learner is not there yet. */
export async function loadCheck(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
  check: RoadCheck;
}): Promise<CheckData | null> {
  const { words, facts, road } = await readMemory(args.userId, args.todayISO);
  const picked = pickCheck(words, args.todayISO, args.check, road);
  const items = await toItems(picked, facts, args.todayISO, args.locale);
  if (items.length === 0) return null;
  return {
    check: args.check,
    items,
    kept: keptCount(facts),
    squares:
      args.check.kind === "exam"
        ? road.stages[args.check.stage - 1]!.words.map((word) =>
            squareOf(facts.byWord.get(word.word.toLowerCase())),
          )
        : null,
  };
}

/** Ten more of the words that wait. */
export async function loadExtra(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
}): Promise<CheckData> {
  const { words, facts } = await readMemory(args.userId, args.todayISO);
  const items = await toItems(pickExtra(words, args.todayISO), facts, args.todayISO, args.locale);
  return { check: null, items, kept: keptCount(facts), squares: null };
}

/** For the words map: the stops done and the ones that wait, and how many words stayed. */
function finalDay(
  rows: readonly ReviewRow[],
  facts: Facts,
  words: readonly OldWord[],
  todayISO: string,
  road: WordsRoad,
): FinalDay {
  const stages: Record<number, number> = {};
  const asks: Record<string, number> = {};
  let before = 0;
  for (const stage of road.stages) {
    const until = before + stage.words.length;
    const own = words.filter(
      (one) => one.place !== null && one.place > before && one.place <= until,
    );
    before = until;
    if (own.length === 0) continue;
    stages[stage.n] = own.filter((one) => facts.byWord.get(one.word)?.keptOn).length;
    for (const part of stage.parts) {
      const check = checkAfter(stage, part.n);
      if (check && !facts.checks[checkKey(check)])
        asks[checkKey(check)] = pickCheck(words, todayISO, check, road).length;
    }
  }
  return { learned: rows.length, kept: keptCount(facts), checks: facts.checks, stages, asks };
}

/** What the words map shows of the learner's memory, with the bank's rows it was read from. */
export async function loadFinalDay(
  userId: string,
  todayISO: string,
): Promise<{ rows: ReviewRow[]; day: FinalDay }> {
  const { rows, facts, words, road } = await readMemory(userId, todayISO);
  return { rows, day: finalDay(rows, facts, words, todayISO, road) };
}

/** Words from a mistake to memory that «كلماتي» shows. */
const WON_SHOWN = 6;

export async function loadMyMemory(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
}): Promise<MyMemory> {
  const { rows, facts, words } = await readMemory(args.userId, args.todayISO);
  const won = lastWon(facts, WON_SHOWN);
  const place = new Map(words.map((one) => [one.word, one]));
  const read = await readLadderWords(
    won.flatMap((one) => place.get(one.word) ?? []),
    args.locale,
  );
  const terms = new Map(
    read.flatMap((word) => (word ? [[word.word.toLowerCase(), word.term]] : [])),
  );
  const monthAgoISO = addDaysISO(args.todayISO, -30);
  const since = rows.reduce(
    (first, row) => (row.firstSeenOn < first ? row.firstSeenOn : first),
    args.todayISO,
  );
  return {
    todayISO: args.todayISO,
    learned: rows.length,
    kept: keptCount(facts),
    monthAgo: since <= monthAgoISO ? keptCount(facts, monthAgoISO) : null,
    stairs: onStairs(facts),
    won: won.map((one) => ({ ...one, term: terms.get(one.word) ?? null })),
  };
}
