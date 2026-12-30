import { homeOfGroup, type CoreStage } from "@/lib/core-1000/model";

/**
 * Where the review stands on the words road (permission wordsFinal): a stop at the end of every part from
 * the second on, and the stage's exam where the stage ends. Pure and client-safe.
 */

/**
 * `stage` and `part`: its place on the learner's road. `key`: its name by its home (road-order.ts), so what
 * is kept of it stays with its words when they move, and is the same on every learner's road.
 */
export type RoadCheck =
  | { kind: "stop"; stage: number; part: number; key: string }
  | { kind: "exam"; stage: number; key: string };

export interface CheckResult {
  right: number;
  of: number;
}

/** What stands after a part, if anything does. */
export function checkAfter(stage: CoreStage, part: number): RoadCheck | null {
  if (part === stage.parts.length)
    return { kind: "exam", stage: stage.n, key: `exam:${stage.home}` };
  if (stage.n === 1 && part === 1) return null;
  const home = homeOfGroup(stage.parts[part - 1]?.groupId ?? "")?.part ?? part;
  return { kind: "stop", stage: stage.n, part, key: `stop:${stage.home}-${home}` };
}

/** A stage's exam. */
export const examOf = (stage: CoreStage): RoadCheck => checkAfter(stage, stage.parts.length)!;

/** `trial`: an admin tries one they have not reached (trial.ts). */
export const checkHref = (check: RoadCheck, trial = false): string =>
  (check.kind === "stop"
    ? `/learn/word-lists/stop?at=${check.stage}-${check.part}`
    : `/learn/word-lists/stage-exam?stage=${check.stage}`) + (trial ? "&trial=1" : "");

/** «كلماتي»: the words that stayed. */
export const MINE_HREF = "/learn/word-lists/mine";

/** Ten more words, for a learner who wants them. */
export const EXTRA_HREF = "/learn/word-lists/recall";

/** A result is kept among the learner's answers (word_attempts), under this name in place of a word. */
export const resultId = (check: RoadCheck, { right, of }: CheckResult): string =>
  `${check.key}:${right}/${of}`;

const RESULT = /^(stop:\d{1,2}-[1-4]|exam:\d{1,2}):(\d{1,3})\/(\d{1,3})$/;
export function readResultId(id: string): { key: string; result: CheckResult } | null {
  const match = RESULT.exec(id);
  if (!match) return null;
  const [, key, right, of] = match;
  return { key: key!, result: { right: Number(right), of: Number(of) } };
}
