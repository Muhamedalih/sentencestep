/**
 * What went wrong in a written word, letter by letter (permission wordActs): the fewest changes that turn
 * what was written into the word. Pure; capitals never count as a mistake.
 */

export interface LetterOp {
  /** Right, another letter in its place, one left out, or one too many. */
  kind: "right" | "swap" | "missing" | "extra";
  /** The word's own letter; empty for one too many. */
  letter: string;
  /** What was written there; empty for one left out. */
  written: string;
}

export function compareSpelling(word: string, written: string): LetterOp[] {
  const want = Array.from(word);
  const got = Array.from(written);
  const same = (i: number, j: number) => want[i]!.toLowerCase() === got[j]!.toLowerCase();
  // cost[i][j]: the changes between the first i letters of the word and the first j written.
  const cost = Array.from({ length: want.length + 1 }, (_row, i) =>
    Array.from({ length: got.length + 1 }, (_cell, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= want.length; i++)
    for (let j = 1; j <= got.length; j++)
      cost[i]![j] = Math.min(
        cost[i - 1]![j - 1]! + (same(i - 1, j - 1) ? 0 : 1),
        cost[i - 1]![j]! + 1,
        cost[i]![j - 1]! + 1,
      );
  const ops: LetterOp[] = [];
  let i = want.length;
  let j = got.length;
  while (i > 0 || j > 0) {
    const here = cost[i]![j]!;
    if (i > 0 && j > 0 && here === cost[i - 1]![j - 1]! + (same(i - 1, j - 1) ? 0 : 1)) {
      i--;
      j--;
      const right = same(i, j);
      ops.unshift({ kind: right ? "right" : "swap", letter: want[i]!, written: got[j]! });
    } else if (i > 0 && here === cost[i - 1]![j]! + 1) {
      i--;
      ops.unshift({ kind: "missing", letter: want[i]!, written: "" });
    } else {
      j--;
      ops.unshift({ kind: "extra", letter: "", written: got[j]! });
    }
  }
  return ops;
}

/**
 * The same, for the eye: when fewer than half of the letters are right there is nothing to put right letter
 * by letter, and the whole word takes the place of what was written.
 */
export function readSpelling(word: string, written: string): LetterOp[] {
  const ops = compareSpelling(word, written);
  const right = ops.filter((op) => op.kind === "right").length;
  return right * 2 < Array.from(word).length ? [{ kind: "swap", letter: word, written }] : ops;
}

/** The whole word was another one (see readSpelling). */
export const isWhole = (ops: readonly LetterOp[]): boolean =>
  ops.length === 1 && Array.from(ops[0]!.letter).length > 1;

/** The one letter to name, or how many are wrong when there are more. Null when every letter is right. */
export type Slip =
  | { kind: "swap"; letter: string; written: string }
  | { kind: "missing"; letter: string }
  | { kind: "extra"; written: string }
  | { kind: "many"; count: number };

export function slipOf(ops: readonly LetterOp[]): Slip | null {
  const wrong = ops.filter((op) => op.kind !== "right");
  const [first] = wrong;
  if (!first) return null;
  if (wrong.length > 1) return { kind: "many", count: wrong.length };
  if (first.kind === "swap") return { kind: "swap", letter: first.letter, written: first.written };
  return first.kind === "missing"
    ? { kind: "missing", letter: first.letter }
    : { kind: "extra", written: first.written };
}
