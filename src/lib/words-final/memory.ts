import { compareSpelling } from "@/lib/word-acts/spelling";

/**
 * The review inside the words lesson (permission wordsFinal): what counts as remembering a word. Pure and
 * client-safe.
 */

/** How a word was typed from memory; "part": only its hard letters were asked, and they were right. */
export type How = "alone" | "slip" | "part" | "help" | "miss";

/** Typed whole by the learner alone, or with a letter or two they put right themselves. */
export const remembered = (how: How): boolean => how === "alone" || how === "slip";

/** «بقيت معك»: typed alone this many days, or more, after the day it was learned. It then stays so. */
export const KEPT_DAYS = 3;
export const stays = (how: How, age: number): boolean => remembered(how) && age >= KEPT_DAYS;

/** What a phone's keyboard changes by itself never counts: capitals, spaces and the shape of an apostrophe. */
const plain = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[‘’´`]/g, "'");
export const sameWord = (word: string, written: string): boolean => plain(word) === plain(written);

/** Letters that may be wrong in a word the learner still puts right themselves: two in a long word. */
const FORGIVEN = 1;
const FORGIVEN_LONG = 2;
const LONG_WORD = 8;

/**
 * «Very close»: how many letters are wrong (changed, left out, added, or two neighbours in each other's
 * place), when they are few enough to be put right; else 0. Words of three letters or fewer are left out,
 * since one letter there makes another word.
 */
export function nearMiss(word: string, written: string): number {
  const want = plain(word);
  const got = plain(written);
  if (want.length < 4) return 0;
  const cost = Array.from({ length: want.length + 1 }, (_row, i) =>
    Array.from({ length: got.length + 1 }, (_cell, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= want.length; i++)
    for (let j = 1; j <= got.length; j++) {
      const same = want[i - 1] === got[j - 1];
      const swapped = want[i - 1] === got[j - 2] && want[i - 2] === got[j - 1];
      cost[i]![j] = Math.min(
        cost[i - 1]![j]! + 1,
        cost[i]![j - 1]! + 1,
        cost[i - 1]![j - 1]! + (same ? 0 : 1),
        i > 1 && j > 1 && swapped ? cost[i - 2]![j - 2]! + 1 : Infinity,
      );
    }
  const wrong = cost[want.length]![got.length]!;
  return wrong <= (want.length >= LONG_WORD ? FORGIVEN_LONG : FORGIVEN) ? wrong : 0;
}

/** Which letters of the word the learner already has, in order. */
export function lettersKept(word: string, written: string): boolean[] {
  return compareSpelling(word, plain(written))
    .filter((op) => op.kind !== "extra")
    .map((op) => op.kind === "right");
}
