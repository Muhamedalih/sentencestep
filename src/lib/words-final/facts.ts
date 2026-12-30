import { CORE_WORDS } from "@/lib/core-1000/model";
import { daysBetween } from "@/lib/features/streak-freeze";
import { firstStep, stepAfter, type Ask, type Step } from "@/lib/words-final/ask";
import { KEPT_DAYS, remembered, type How } from "@/lib/words-final/memory";
import { readResultId, type CheckResult } from "@/lib/words-final/places";

/**
 * What the learner's own answers say about their words (permission wordsFinal): which ones stayed with them,
 * and since when. Worked out from word_attempts, so nothing of it is stored and all of it is true. Pure.
 */

/** One row of word_attempts, on the learner's own day. */
export interface AnswerRow {
  wordId: string;
  kind: string;
  ok: boolean;
  source: string;
  on: string;
}

/**
 * How a typed answer is kept: help, a letter put right and a word completed have kinds of their own (source
 * "review"). A forgotten word keeps the kind of its question.
 */
export function kindOf(how: How, ask: Ask = "write"): "type" | "check" | "other" | "letters" {
  if (how === "slip") return "check";
  if (how === "help") return "other";
  return how === "part" || (how === "miss" && ask === "complete") ? "letters" : "type";
}

function howOf(row: AnswerRow): How | null {
  if (row.kind === "type") return row.ok ? "alone" : "miss";
  if (row.source !== "review") return null;
  if (row.kind === "letters") return row.ok ? "part" : "miss";
  return row.kind === "check" ? "slip" : row.kind === "other" ? "help" : null;
}

/** «From a mistake to memory»: a word not typed alone one day, and typed alone days later. */
export interface Won {
  from: "miss" | "help";
  /** The day it was not typed alone, and whether that was the day it was learned. */
  missedOn: string;
  first: boolean;
  /** The day it was, and how many days had passed. */
  on: string;
  gap: number;
}

export interface WordFacts {
  /** The first day it was typed alone KEPT_DAYS or more after it was learned. */
  keptOn: string | null;
  lastOn: string;
  lastHow: How;
  /** Its last answer in a review was wrong. */
  forgotten: boolean;
  /** Typed wrong on the day it was learned. */
  missedFirst: boolean;
  /** How the next stop asks it (see ask.ts), by the learner's answers alone. */
  step: Step;
  won: Won | null;
}

export interface Facts {
  byWord: ReadonlyMap<string, WordFacts>;
  /** The stops and exams done, by their key. The last result of each. */
  checks: Readonly<Record<string, CheckResult>>;
  /** Words typed in a lesson of the words road itself, wherever they were first met. */
  taught: ReadonlySet<string>;
  /** The last day a lesson of the road was written, and the last day old words were asked, with how many. */
  lessonOn: string | null;
  asked: { on: string; count: number } | null;
}

export const NO_FACTS: Facts = {
  byWord: new Map(),
  checks: {},
  taught: new Set(),
  lessonOn: null,
  asked: null,
};

const CORE_IDS = new Map(
  CORE_WORDS.map((word) => [word.word.toLowerCase(), [word.id, ...word.twins]] as const),
);
const ROAD_IDS = new Set(CORE_WORDS.map((word) => word.id));

/** The learner's words by every id an answer may carry: their own in «الأساس», its twins, and their topic's. */
export function wordsById(
  rows: readonly { word: string; lessonId: string | null }[],
): Map<string, string> {
  const ids = new Map<string, string>();
  for (const { word, lessonId } of rows) {
    if (lessonId?.startsWith("wordlist:"))
      ids.set(`${lessonId.slice(9)}-${word.replace(/ /g, "-")}`, word);
    for (const id of CORE_IDS.get(word) ?? []) ids.set(id, word);
  }
  return ids;
}

/**
 * `answers` in the order they were given. Of one day, a word's first answer counts. Only an answer of a
 * review proves that a word stayed: a lesson shows its words again before it asks them.
 */
export function factsOf(
  answers: readonly AnswerRow[],
  words: ReadonlyMap<string, string>,
  /** The day each word was learned; without it, the day of its first answer. */
  learnedOn: ReadonlyMap<string, string> = new Map(),
): Facts {
  const byWord = new Map<string, WordFacts & { missed: Omit<Won, "on" | "gap"> | null }>();
  const checks: Record<string, CheckResult> = {};
  const taught = new Set<string>();
  const reviewedOn = new Map<string, string>();
  const began = new Map<string, string>();
  let lessonOn: string | null = null;
  const asked = { on: "", count: 0 };
  for (const row of answers) {
    const done = readResultId(row.wordId);
    if (done) {
      checks[done.key] = done.result;
      continue;
    }
    const how = howOf(row);
    const word = words.get(row.wordId);
    if (!how || word === undefined) continue;
    if (row.source === "review") {
      if (asked.on !== row.on) Object.assign(asked, { on: row.on, count: 0 });
      if (reviewedOn.get(word) !== row.on) asked.count++;
      reviewedOn.set(word, row.on);
    } else if (ROAD_IDS.has(row.wordId) && reviewedOn.get(word) !== row.on) {
      // A forgotten word typed again on the day of its review is no lesson.
      taught.add(word);
      if (row.source === "exam") lessonOn = row.on;
    }
    const before = byWord.get(word);
    if (before && before.lastOn >= row.on) continue;
    if (!began.has(word)) began.set(word, learnedOn.get(word) ?? row.on);
    const since = began.get(word)!;
    const right = remembered(how);
    const stayed = right && row.source === "review" && daysBetween(since, row.on) >= KEPT_DAYS;
    const first = !before && row.on === since;
    // A right answer in a lesson says little of the spelling: the word was on the screen a moment before.
    const told = row.source === "review" || !right;
    const step = before?.step ?? firstStep(word);
    byWord.set(word, {
      keptOn: before?.keptOn ?? (stayed ? row.on : null),
      lastOn: row.on,
      lastHow: how,
      forgotten: how === "miss" && row.source === "review",
      missedFirst: before?.missedFirst ?? (first && how === "miss"),
      step: told ? stepAfter(word, step, how, row.kind !== "letters") : step,
      won:
        stayed && before?.missed
          ? {
              ...before.missed,
              on: row.on,
              gap: Math.max(1, daysBetween(before.missed.missedOn, row.on)),
            }
          : (before?.won ?? null),
      // A word completed was never asked whole: no mistake, and no proof either.
      missed:
        how === "part"
          ? (before?.missed ?? null)
          : !right
            ? { from: how === "help" ? "help" : "miss", missedOn: row.on, first }
            : stayed
              ? null
              : (before?.missed ?? null),
    });
  }
  return { byWord, checks, taught, lessonOn, asked: asked.on ? asked : null };
}

/** How many words have stayed with the learner, now or by a day in the past. */
export function keptCount(facts: Facts, byISO?: string): number {
  let count = 0;
  for (const { keptOn } of facts.byWord.values())
    if (keptOn !== null && (byISO === undefined || keptOn <= byISO)) count++;
  return count;
}

/** The last words that stayed, the newest first. */
export function lastKept(facts: Facts, count: number): string[] {
  return [...facts.byWord]
    .flatMap(([word, { keptOn }]) => (keptOn ? [{ word, keptOn }] : []))
    .sort((a, b) => b.keptOn.localeCompare(a.keptOn) || a.word.localeCompare(b.word))
    .slice(0, count)
    .map((one) => one.word);
}

/** The latest words that went from a mistake to memory. */
export function lastWon(facts: Facts, count: number): ({ word: string } & Won)[] {
  return [...facts.byWord]
    .flatMap(([word, one]) => (one.won ? [{ word, ...one.won }] : []))
    .sort((a, b) => b.on.localeCompare(a.on) || b.gap - a.gap || a.word.localeCompare(b.word))
    .slice(0, count);
}

/** A word of a stage as its exam's last page draws it: it stayed, it comes back soon, or its turn is still to come. */
export type SquareState = "in" | "soon" | "new";
export function squareOf(one: WordFacts | undefined): SquareState {
  if (!one) return "new";
  const helped = one.lastHow === "help" || one.lastHow === "part";
  if (one.lastHow === "miss" || (helped && !one.keptOn)) return "soon";
  return one.keptOn ? "in" : "new";
}
