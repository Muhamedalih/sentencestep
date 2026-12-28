import { CORE_WORDS } from "@/lib/core-1000/model";
import { daysBetween } from "@/lib/features/streak-freeze";
import { readResultId, type CheckResult } from "@/lib/words-final/places";
import { KEPT_DAYS, STAIRS, remembered, stairOf, type How } from "@/lib/words-final/stairs";

/**
 * What the learner's own answers say about their words (permission wordsFinal): the longest time each one
 * was remembered over, and since when it has stayed. Worked out from word_attempts, so nothing of it is
 * stored and all of it is true. Pure.
 */

/** One row of word_attempts, on the learner's own day. */
export interface AnswerRow {
  wordId: string;
  kind: string;
  ok: boolean;
  source: string;
  on: string;
}

/** How a typed answer is kept: help and one letter put right have kinds of their own (source "review"). */
export const KIND_OF: Record<How, "type" | "check" | "other"> = {
  alone: "type",
  slip: "check",
  help: "other",
  miss: "type",
};

function howOf(row: AnswerRow): How | null {
  if (row.kind === "type") return row.ok ? "alone" : "miss";
  if (row.source !== "review") return null;
  return row.kind === "check" ? "slip" : row.kind === "other" ? "help" : null;
}

/** «From a mistake to memory»: a word not typed alone one day, and typed alone days later. */
export interface Won {
  from: "miss" | "help";
  /** The day it was not typed alone. */
  missedOn: string;
  /** The day it was, and how many days had passed since it was last seen. */
  on: string;
  gap: number;
}

export interface WordFacts {
  /** The longest time, in days, it was typed alone after. */
  best: number;
  /** The first day it was typed alone after KEPT_DAYS or more. */
  keptOn: string | null;
  lastOn: string;
  lastHow: How;
  won: Won | null;
}

export interface Facts {
  byWord: ReadonlyMap<string, WordFacts>;
  /** The stops and exams done, by their key. The last result of each. */
  checks: Readonly<Record<string, CheckResult>>;
}

const CORE_IDS = new Map(
  CORE_WORDS.map((word) => [word.word.toLowerCase(), [word.id, ...word.twins]] as const),
);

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
  /** The day a word was first met, for one whose first answer is older than the answers kept. */
  firstSeen?: ReadonlyMap<string, string>,
): Facts {
  const byWord = new Map<
    string,
    WordFacts & { missed: { on: string; from: Won["from"] } | null }
  >();
  const checks: Record<string, CheckResult> = {};
  for (const row of answers) {
    const done = readResultId(row.wordId);
    if (done) {
      checks[done.key] = done.result;
      continue;
    }
    const how = howOf(row);
    const word = words.get(row.wordId);
    if (!how || word === undefined) continue;
    const before = byWord.get(word);
    if (before && before.lastOn >= row.on) continue;
    const since = before?.lastOn ?? firstSeen?.get(word) ?? row.on;
    const gap = Math.max(0, daysBetween(since, row.on));
    const proved = remembered(how) && row.source === "review";
    const stayed = proved && gap >= KEPT_DAYS;
    byWord.set(word, {
      best: Math.max(before?.best ?? 0, proved ? gap : 0),
      keptOn: before?.keptOn ?? (stayed ? row.on : null),
      lastOn: row.on,
      lastHow: how,
      won:
        stayed && before?.missed
          ? { from: before.missed.from, missedOn: before.missed.on, on: row.on, gap }
          : (before?.won ?? null),
      missed: remembered(how)
        ? stayed
          ? null
          : (before?.missed ?? null)
        : { on: row.on, from: how === "help" ? "help" : "miss" },
    });
  }
  return { byWord, checks };
}

/** How many words have stayed with the learner, now or by a day in the past. */
export function keptCount(facts: Facts, byISO?: string): number {
  let count = 0;
  for (const { keptOn } of facts.byWord.values())
    if (keptOn !== null && (byISO === undefined || keptOn <= byISO)) count++;
  return count;
}

/** The words that stayed, by the step they stand on. */
export function onStairs(facts: Facts): number[] {
  const steps = STAIRS.map(() => 0);
  for (const { best, keptOn } of facts.byWord.values())
    if (keptOn !== null) steps[stairOf(best)]! += 1;
  return steps;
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
  if (one.lastHow === "miss" || (one.lastHow === "help" && !one.keptOn)) return "soon";
  return one.keptOn ? "in" : "new";
}
