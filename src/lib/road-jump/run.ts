import type { WordAttempt } from "@/lib/core-1000/attempts";

import type { JumpQuestion } from "./types";

/**
 * How a jump is counted (permission wordsJumps). One place for all of it, with no screen in it, so it can
 * be tested whole: which answer is right, what a mistake costs, and when the jump is over.
 */

export const HEARTS = 3;

/** One question's end. "skip": passed over (reading aloud only): it takes no heart and counts for nothing. */
export type Mark = "right" | "wrong" | "skip";

export const heartsLeft = (marks: readonly Mark[]): number =>
  Math.max(0, HEARTS - marks.filter((mark) => mark === "wrong").length);

/** The third mistake ends it at once; reaching the end with a heart left passes it. */
export function jumpState(marks: readonly Mark[], total: number): "going" | "passed" | "failed" {
  if (heartsLeft(marks) === 0) return "failed";
  return marks.length >= total ? "passed" : "going";
}

/** Right answers in a row, up to now. A question passed over neither adds nor breaks. */
export function inARow(marks: readonly Mark[]): number {
  let n = 0;
  for (let at = marks.length - 1; at >= 0; at -= 1) {
    if (marks[at] === "wrong") break;
    if (marks[at] === "right") n += 1;
  }
  return n;
}

/** Right, of those that count. */
export function jumpScore(marks: readonly Mark[]): { right: number; of: number } {
  return {
    right: marks.filter((mark) => mark === "right").length,
    of: marks.filter((mark) => mark !== "skip").length,
  };
}

/** The tiles laid down are a right sentence. */
export function rightTiles(orders: readonly string[], laid: readonly string[]): boolean {
  return orders.includes(laid.join(" ").toLowerCase());
}

/* ---------- writing letter by letter ---------- */

export interface Letter {
  char: string;
  /** Its place in the text. */
  at: number;
  /** Another letter that is right here: the "s" of "organise". */
  also?: string;
}

/** What is typed of a text: its letters. Spaces and marks come by themselves. */
export function lettersOf(text: string): Letter[] {
  const british = new Set(
    [...text.matchAll(/[a-z]{3,}i(z)(?=e|ing|ation)/gi)].map(
      (found) => found.index + found[0].length - 1,
    ),
  );
  return [...text]
    .map((char, at): Letter => (british.has(at) ? { char, at, also: "s" } : { char, at }))
    .filter(({ char }) => /[a-z0-9]/i.test(char));
}

/** Wrong letters one after the other before the answer is shown. */
export const WRONG_LETTERS = 3;

export interface Typing {
  /** Letters written. */
  at: number;
  /** Wrong letters since the last right one. */
  wrong: number;
}

/** What one letter does: written, turned away, the last one, or one wrong too many. */
export function typeLetter(
  letters: readonly Letter[],
  now: Typing,
  key: string,
): Typing & { end: "right" | "wrong" | null } {
  const want = letters[now.at];
  if (!want) return { ...now, end: null };
  const typed = key.toLowerCase();
  if (want.char.toLowerCase() === typed || want.also === typed) {
    const at = now.at + 1;
    return { at, wrong: 0, end: at === letters.length ? "right" : null };
  }
  const wrong = now.wrong + 1;
  return { at: now.at, wrong, end: wrong >= WRONG_LETTERS ? "wrong" : null };
}

/* ---------- what an answer says ---------- */

/** The right answer, whole, and its meaning (or the rule), for the box after a mistake. */
export function solutionOf(question: JumpQuestion, missed?: string): { en: string; note: string } {
  switch (question.kind) {
    case "grammar":
      return { en: question.sentence.replace("___", question.right), note: question.why };
    case "gap":
      return {
        en: `${question.before}${question.word}${question.after}`,
        note: `${question.word.toLowerCase()} = ${question.ar}`,
      };
    case "match": {
      const pair = question.pairs.find((one) => one.id === missed) ?? question.pairs[0]!;
      return { en: pair.word, note: pair.ar };
    }
    case "write":
    case "speak":
    case "tiles":
      return { en: question.en, note: question.ar };
    default:
      return { en: question.word, note: question.ar };
  }
}

/** The answers about words, as they are kept with the rounds' own. */
export function attemptsOf(
  answered: readonly { question: JumpQuestion; mark: Mark; missed?: string; ms: number }[],
): WordAttempt[] {
  return answered.flatMap(({ question, mark, missed, ms }): WordAttempt[] => {
    if (mark === "skip") return [];
    const ok = mark === "right";
    const base = { ms, source: "jump" as const };
    switch (question.kind) {
      case "meaning":
      case "translate":
        return [{ ...base, wordId: question.id, kind: "meaning", ok }];
      case "listen":
        return [{ ...base, wordId: question.id, kind: "listen", ok }];
      case "gap":
        return [{ ...base, wordId: question.id, kind: "type", ok }];
      case "match":
        // A wrong pair ends the board: only that word is known to be missed.
        return ok
          ? question.pairs.map((one) => ({ ...base, wordId: one.id, kind: "match", ok }))
          : missed
            ? [{ ...base, wordId: missed, kind: "match", ok }]
            : [];
      default:
        return [];
    }
  });
}
