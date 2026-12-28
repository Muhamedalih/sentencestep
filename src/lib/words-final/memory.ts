import { compareSpelling } from "@/lib/word-acts/spelling";

/**
 * The review inside the words lesson (permission wordsFinal): what counts as remembering a word. Pure and
 * client-safe.
 */

/** How a word was typed from memory. */
export type How = "alone" | "slip" | "help" | "miss";

/** Typed by the learner alone, or with one letter they put right themselves. */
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
