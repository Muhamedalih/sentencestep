import type { CoreStage } from "@/lib/core-1000/model";
import type { RoadPlace } from "@/lib/core-1000/one-road";
import { checkAfter, type CheckResult, type RoadCheck } from "@/lib/words-final/places";
import type { FinalDay } from "@/lib/words-final/types";

/**
 * A review stop or a stage's exam as the words road draws it (permission wordsFinal). It opens when the
 * lessons before it are learned, waits in its place for as long as the learner likes, and never closes the
 * road behind it. Pure and client-safe.
 */
export interface PartCheck {
  check: RoadCheck;
  key: string;
  /** "skip": the part was counted by a test, and hardly any of its words are the review's yet. */
  state: "done" | "ready" | "off" | "skip" | "lock";
  /** The lesson it opens after, by the number the road draws on it. */
  after: number;
  /** Words it asks, once it is open. */
  asks: number;
  result: CheckResult | null;
  /** Of a stage: its words that stayed with the learner, of all its words. */
  kept: number;
  of: number;
  /** The learner chose «later»: it is not offered again by itself. */
  later: boolean;
  /** It is not open yet, and an admin may try it all the same (trial.ts). */
  trial: boolean;
}

/** A part the learner jumped over asks something only when enough of the words before it were really learned. */
const LEAST = { stop: 10, exam: 20 } as const;

export function partCheck({
  stage,
  part,
  places,
  day,
  later,
}: {
  stage: CoreStage;
  part: number;
  places: readonly RoadPlace[];
  /** Null until the day is read: what waits is then not known yet. */
  day: FinalDay | null;
  later: ReadonlySet<string>;
}): PartCheck | null {
  const check = checkAfter(stage, part);
  const last = places.at(-1);
  if (!check || !last) return null;
  const { key } = check;
  const result = day?.checks[key] ?? null;
  const asks = day?.asks[key] ?? 0;
  const reached = places.every((place) => place.fresh.length === 0);
  const jumped = places.every((place) => place.state === "skip");
  const state = result
    ? "done"
    : last.locked
      ? "lock"
      : !reached
        ? "off"
        : asks >= (jumped ? LEAST[check.kind] : 1)
          ? "ready"
          : jumped
            ? "skip"
            : "off";
  return {
    check,
    key,
    state,
    after: last.set.index,
    asks,
    result,
    kept: day?.stages[stage.n] ?? 0,
    of: stage.words.length,
    later: later.has(key),
    trial: day?.trial === true && state !== "ready" && state !== "done",
  };
}

/** About how long a stop or an exam takes: four words a minute. */
export const checkMinutes = ({ asks }: PartCheck) => Math.max(2, Math.round(asks / 4));
