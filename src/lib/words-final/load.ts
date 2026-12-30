import { cookies } from "next/headers";

import { isAdmin } from "@/lib/admin/access";
import type { WordsRoad } from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { TIMEZONE_COOKIE, localISODateInTimeZone } from "@/lib/features/learner-date";
import { getEffectiveFeatures } from "@/lib/features/queries";
import type { SupportLocale } from "@/lib/i18n/locales";
import { getCurrentUser } from "@/lib/supabase/auth";
import { splitAroundWord } from "@/lib/passages/text";
import { fetchTypedAnswers } from "@/lib/supabase/queries/word-attempts";
import { fetchWordProgressDated } from "@/lib/supabase/queries/word-progress";
import type { ReviewRow } from "@/lib/word-bank/fsrs";
import { followReviewRows, readLadderWords } from "@/lib/word-bank/review-load";
import { addDaysISO } from "@/lib/word-mastery/schedule";
import { askEach, easiest } from "@/lib/words-final/ask";
import {
  factsOf,
  NO_FACTS,
  keptCount,
  lastKept,
  lastWon,
  squareOf,
  wordsById,
  type AnswerRow,
  type Facts,
} from "@/lib/words-final/facts";
import { withLearned } from "@/lib/words-final/learned";
import {
  EXTRA_WORDS,
  oldWords,
  pickCheck,
  pickExtra,
  pickLesson,
  warmUpLeft,
  type OldWord,
} from "@/lib/words-final/pick";
import { checkAfter, type RoadCheck } from "@/lib/words-final/places";
import { choicesFor, sameSense } from "@/lib/words-final/same-sense";
import { trialWords } from "@/lib/words-final/trial";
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

/**
 * The learner's words: the bank's, and those they finished before the bank was open to them. When the
 * finished words cannot be read, the bank's alone.
 */
export async function readFinalRows(userId: string): Promise<ReviewRow[]> {
  const [rows, learned, day] = await Promise.all([
    followReviewRows(userId),
    fetchWordProgressDated(userId).catch((error: unknown) => {
      console.error("[words-final] reading the finished words failed", error);
      return [];
    }),
    dayOf(),
  ]);
  return withLearned(
    rows,
    learned.map(({ wordId, firstAt }) => ({ wordId, on: day(firstAt) })),
  );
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
    return NO_FACTS;
  }
}

/** Everything known of the learner's words today: read once for a page. */
async function readMemory(userId: string, todayISO: string) {
  const [rows, road] = await Promise.all([readFinalRows(userId), getWordsRoad()]);
  const facts = await readFacts(userId, rows);
  return { rows, road, facts, words: oldWords(rows, todayISO, road, facts) };
}

/** `mixed`: the words of a stop, each asked in the way that suits it; else all are typed whole. */
async function toItems(
  picked: readonly OldWord[],
  { facts, road }: { facts: Facts; road: WordsRoad },
  locale: SupportLocale | null,
  mixed = false,
): Promise<OldItem[]> {
  const read = await readLadderWords(picked, locale);
  const found = picked.flatMap((one, at) => (read[at] ? [{ one, word: read[at] }] : []));
  const asked = new Set(picked.map((one) => one.word));
  // A word is chosen into its sentence, so it has to stand there as it is.
  const choices = found.map(({ one, word }) =>
    mixed && easiest(one.word) === "choose" && splitAroundWord(word.sentence, word.word)
      ? choicesFor(one, asked, road)
      : null,
  );
  const asks = mixed
    ? askEach(
        found.map(({ one }, at) => ({
          word: one.word,
          step: one.step === 0 && !choices[at] ? 1 : one.step,
        })),
      )
    : null;
  return found.map(({ one, word }, at) => ({
    word,
    age: one.age,
    kept: one.kept,
    missedFirst: facts.byWord.get(one.word)?.missedFirst ?? false,
    close: sameSense(one.word, one.road?.core ?? null),
    ask: asks?.[at] ?? "write",
    choices: choices[at] ?? null,
  }));
}

/** The old words a lesson that teaches `fresh` starts with. */
export async function loadLessonReview(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
  stage: number;
  /** Bank words (lowercase) of the lesson itself. */
  fresh: ReadonlySet<string>;
  /** An old lesson opened again: only its own words. */
  again: boolean;
}): Promise<LessonReview> {
  const { todayISO, stage, fresh } = args;
  const { words, facts, road } = await readMemory(args.userId, todayISO);
  const left = args.again ? 0 : warmUpLeft(words, facts, todayISO);
  const pick = pickLesson(words, { todayISO, stage, left, fresh });
  const items = await toItems(pick.words, { facts, road }, args.locale);
  return {
    items,
    welcome: items.length > 0 ? pick.welcome : null,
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
  /** Asked for as a trial; only an admin is given one, also of a check they have no words for yet. */
  trial: boolean;
}): Promise<CheckData | null> {
  const [{ words, facts, road }, admin] = await Promise.all([
    readMemory(args.userId, args.todayISO),
    isAdmin(),
  ]);
  const own = pickCheck(words, args.todayISO, args.check);
  const trial = admin && (args.trial || own.length === 0);
  const picked = trial ? trialWords(road, args.check, args.todayISO, crypto.randomUUID()) : own;
  const items = await toItems(picked, { facts, road }, args.locale, args.check.kind === "stop");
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
    trial,
  };
}

/** Ten more of the words that wait. */
export async function loadExtra(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
}): Promise<CheckData> {
  const { words, facts, road } = await readMemory(args.userId, args.todayISO);
  const picked = pickExtra(words, args.todayISO);
  const items = await toItems(picked, { facts, road }, args.locale, true);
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
  const warm: Record<number, number> = {};
  const left = warmUpLeft(words, facts, todayISO);
  for (const stage of road.stages) {
    const first = pickLesson(words, { todayISO, stage: stage.n, left }).words.length;
    if (first > 0) warm[stage.n] = first;
    const own = words.filter((one) => one.road?.stage === stage.n);
    if (own.length === 0) continue;
    stages[stage.n] = own.filter((one) => one.kept).length;
    for (const part of stage.parts) {
      const check = checkAfter(stage, part.n);
      if (check && !facts.checks[check.key])
        asks[check.key] = pickCheck(words, todayISO, check).length;
    }
  }
  return {
    learned: rows.length,
    kept: keptCount(facts),
    checks: facts.checks,
    stages,
    asks,
    warm,
    ten: pickExtra(words, todayISO).length === EXTRA_WORDS,
  };
}

/** What the words map shows of the learner's memory, with the bank's rows it was read from. */
export async function loadFinalDay(
  userId: string,
  todayISO: string,
): Promise<{ rows: ReviewRow[]; day: FinalDay }> {
  const [{ rows, facts, words, road }, trial] = await Promise.all([
    readMemory(userId, todayISO),
    isAdmin(),
  ]);
  return { rows, day: { ...finalDay(rows, facts, words, todayISO, road), trial } };
}

/** Words that stayed, and words from a mistake to memory, that «كلماتي» shows. */
const LATEST_SHOWN = 5;
const WON_SHOWN = 6;

export async function loadMyMemory(args: {
  userId: string;
  todayISO: string;
  locale: SupportLocale | null;
}): Promise<MyMemory> {
  const { rows, facts, words } = await readMemory(args.userId, args.todayISO);
  const won = lastWon(facts, WON_SHOWN);
  const latest = lastKept(facts, LATEST_SHOWN);
  const bank = new Map(words.map((one) => [one.word, one]));
  const wanted = [...new Set([...latest, ...won.map((one) => one.word)])];
  const read = new Map(
    (
      await readLadderWords(
        wanted.flatMap((word) => bank.get(word) ?? []),
        args.locale,
      )
    ).flatMap((word) => (word ? [[word.word.toLowerCase(), word] as const] : [])),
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
    latest: latest.flatMap((word) => read.get(word) ?? []),
    won: won.map((one) => ({ ...one, term: read.get(one.word)?.term ?? null })),
    ten: pickExtra(words, args.todayISO).length === EXTRA_WORDS,
  };
}
