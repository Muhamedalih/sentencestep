import {
  isSetFree,
  stageSets,
  type CoreSet,
  type CoreSetView,
  type CoreStage,
  type WordsRoad,
} from "@/lib/core-1000/model";

/**
 * The set after a finished one (permission wordActs): what is left of this same set, else its stage's next
 * set with a word to learn. When the round was a repeat in a stage with nothing left, the way on leads to
 * where the learner stands on the road, if that set is open to them. Null: back to the road (the stage has
 * just been finished, everything is learned, or what comes next is locked, which the road shows).
 */
export function setAfter({
  road,
  stage,
  set,
  completed,
  known,
  repeat,
  premium,
}: {
  road: WordsRoad;
  stage: CoreStage;
  set: CoreSet;
  completed: ReadonlySet<string>;
  /** The words known once this round is over. */
  known: ReadonlySet<string>;
  /** The round had no new word in it. */
  repeat: boolean;
  /** Every stage is open to the learner. */
  premium: boolean;
}): CoreSetView | null {
  const left = (one: CoreStage) =>
    stageSets(one, completed, known, false).filter((view) => view.fresh.length > 0);
  const here = left(stage);
  const next = here.find((view) => view.set === set) ?? here[0];
  if (next) return next;
  if (!repeat) return null;
  for (const other of road.stages) {
    const first = left(other)[0];
    if (first) return premium || isSetFree(road, first.set) ? first : null;
  }
  return null;
}
