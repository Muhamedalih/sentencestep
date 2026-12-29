import type { CoreStage } from "@/lib/core-1000/model";
import { homeOf, homeStage, placeOfHome, placeOfStage } from "@/lib/core-1000/road-order";

/**
 * Where the review stands on the words road (permission wordsFinal): a stop at the end of every part from
 * the second on, and the stage's exam where the stage ends. Pure and client-safe.
 */

export type RoadCheck =
  { kind: "stop"; stage: number; part: number } | { kind: "exam"; stage: number };

export interface CheckResult {
  right: number;
  of: number;
}

/** What stands after a part, if anything does. */
export function checkAfter(stage: CoreStage, part: number): RoadCheck | null {
  if (part === stage.parts.length) return { kind: "exam", stage: stage.n };
  return stage.n === 1 && part === 1 ? null : { kind: "stop", stage: stage.n, part };
}

export const checkKey = (check: RoadCheck): string =>
  check.kind === "stop" ? `stop:${check.stage}-${check.part}` : `exam:${check.stage}`;

export const checkHref = (check: RoadCheck): string =>
  check.kind === "stop"
    ? `/learn/word-lists/stop?at=${check.stage}-${check.part}`
    : `/learn/word-lists/stage-exam?stage=${check.stage}`;

/** «كلماتي»: the words that stayed. */
export const MINE_HREF = "/learn/word-lists/mine";

/** Ten more words, for a learner who wants them. */
export const EXTRA_HREF = "/learn/word-lists/recall";

/**
 * A result is kept among the learner's answers (word_attempts), under this name in place of a word: by its
 * stage's and part's home, so it stays with its words when they move on the road (road-order.ts).
 */
export const resultId = (check: RoadCheck, { right, of }: CheckResult): string =>
  `${checkKey(
    check.kind === "stop"
      ? { kind: "stop", ...homeOf(check) }
      : { kind: "exam", stage: homeStage(check.stage) },
  )}:${right}/${of}`;

const RESULT = /^(?:stop:(\d{1,2})-([1-4])|exam:(\d{1,2})):(\d{1,3})\/(\d{1,3})$/;
/** `key`: of the place it stands at now. */
export function readResultId(id: string): { key: string; result: CheckResult } | null {
  const match = RESULT.exec(id);
  if (!match) return null;
  const [, stop, part, exam, right, of] = match;
  const check: RoadCheck = stop
    ? { kind: "stop", ...placeOfHome({ stage: Number(stop), part: Number(part) }) }
    : { kind: "exam", stage: placeOfStage(Number(exam)) };
  return { key: checkKey(check), result: { right: Number(right), of: Number(of) } };
}
