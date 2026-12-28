import { compareSpelling } from "@/lib/word-acts/spelling";

/**
 * The review inside the words lesson (permission wordsFinal): the staircase a word stands on, and what
 * counts as remembering it. Pure and client-safe. A word stands at the LONGEST time it was really
 * remembered over, a thing that happened, so it never comes down.
 */

/** How a word was typed from memory. */
export type How = "alone" | "slip" | "help" | "miss";

/** Typed by the learner alone, or with one letter they put right themselves. */
export const remembered = (how: How): boolean => how === "alone" || how === "slip";

/** Days between two answers from which a word counts as having stayed with the learner. */
export const KEPT_DAYS = 3;

/** The five steps, in days: three days, a week, two weeks, a month, two months. */
export const STAIRS = [3, 7, 14, 30, 60] as const;

/** The step a time stands on (0 to 4). */
export function stairOf(days: number): number {
  let step = 0;
  STAIRS.forEach((from, index) => {
    if (days >= from) step = index;
  });
  return step;
}

/** Where on the stairs a time is drawn: the whole part is its step, the rest how far along it. */
const PLACES: readonly (readonly [days: number, level: number])[] = [
  [0.4, 0],
  [3, 0.5],
  [7, 1.02],
  [14, 2.1],
  [30, 3.1],
  [60, 4.3],
  [365, 4.85],
];
export function stairLevel(days: number): number {
  if (days <= PLACES[0]![0]) return 0;
  const at = PLACES.findIndex(([until]) => days <= until);
  if (at < 0) return PLACES.at(-1)![1];
  const [fromDays, from] = PLACES[at - 1]!;
  const [toDays, to] = PLACES[at]!;
  const level = from + (Math.log(days / fromDays) / Math.log(toDays / fromDays)) * (to - from);
  // A day short of the next step is drawn at its edge, never on it.
  return Math.min(level, stairOf(days) + 0.98);
}

/** What a phone's keyboard changes by itself never counts: capitals, spaces and the shape of an apostrophe. */
const plain = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[‘’´`]/g, "'");
export const sameWord = (word: string, written: string): boolean => plain(word) === plain(written);

/**
 * «Very close»: one letter changed, left out or added, or two neighbours in each other's place. Words of
 * three letters or fewer are left out, since one letter there makes another word.
 */
export function nearMiss(word: string, written: string): boolean {
  const want = plain(word);
  const got = plain(written);
  if (want.length < 4 || want === got || Math.abs(want.length - got.length) > 1) return false;
  let at = 0;
  while (at < want.length && want[at] === got[at]) at++;
  const a = want.slice(at);
  const b = got.slice(at);
  return (
    a.slice(1) === b.slice(1) ||
    a.slice(1) === b ||
    a === b.slice(1) ||
    (a.length > 1 && a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2))
  );
}

/** Which letters of the word the learner already has, in order. */
export function lettersKept(word: string, written: string): boolean[] {
  return compareSpelling(word, plain(written))
    .filter((op) => op.kind !== "extra")
    .map((op) => op.kind === "right");
}
