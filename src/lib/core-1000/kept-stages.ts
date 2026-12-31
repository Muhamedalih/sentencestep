import { CORE_SET_SIZE, CORE_WORDS, type WrittenWord } from "@/lib/core-1000/model";
import {
  MOVED_SINCE,
  MOVED_STAGES,
  orderFor,
  SINCE_FIRST,
  STAGE_COUNT,
} from "@/lib/core-1000/road-order";

/**
 * The stages a learner keeps as they were when the road was put in order from easy to hard (on 2026-12-30
 * and again on 2026-12-31, road-order.ts): those they were already inside, with more than one lesson
 * finished. One lesson is a first look, and does not hold a stage in its place. Only what was finished before
 * a change counts for it, so the road never moves again under a learner who goes on. Pure and client-safe; the
 * answer is kept on the account (SavedRoad.kept).
 */

/** The moment the first new order had reached every page. */
export const ORDER_CHANGED_AT = "2026-12-30T00:00:00Z";
/** The same for the second one. */
export const ORDER_FINISHED_AT = "2026-12-31T12:40:00Z";

/** This many lessons finished in a stage make it the learner's own. */
export const OWN_STAGE_LESSONS = 2;

/** The lessons of each stage that moved, by the stage's home. */
const LESSONS: ReadonlyMap<number, readonly (readonly WrittenWord[])[]> = new Map(
  [...new Set([...MOVED_STAGES, ...MOVED_SINCE])].map((home) => {
    // A part is five whole lessons, so the lessons can be cut from the stage's words as they were written.
    const words = CORE_WORDS.filter((word) => word.home === home);
    return [
      home,
      Array.from({ length: Math.ceil(words.length / CORE_SET_SIZE) }, (_unused, at) =>
        words.slice(at * CORE_SET_SIZE, (at + 1) * CORE_SET_SIZE),
      ),
    ];
  }),
);

/** `done`: the ids of the words finished; a word finished in a topic of its own counts, but not five of them. */
export function stagesInside(done: ReadonlySet<string>): number[] {
  const finished = (lesson: readonly WrittenWord[]) =>
    lesson.some((word) => done.has(word.id)) &&
    lesson.every((word) => done.has(word.id) || word.twins.some((twin) => done.has(twin)));
  return [...LESSONS]
    .flatMap(([home, lessons]) =>
      lessons.filter(finished).length >= OWN_STAGE_LESSONS ? [home] : [],
    )
    .sort((a, b) => a - b);
}

/**
 * What stays as it stood after the first change. `passed`: the stages counted for the learner, which are a
 * number: when others would stand among them now, all of them stay.
 */
function keptSince(
  done: ReadonlySet<string>,
  passed: number,
  written: readonly number[],
): readonly number[] {
  const inside = [...written, ...stagesInside(done).map((home) => home + SINCE_FIRST)];
  const order = orderFor(inside);
  const counted = Array.from({ length: Math.min(passed, STAGE_COUNT) }, (_unused, at) =>
    order.before.homeStage(at + 1),
  );
  if (counted.every((home) => order.placeOfStage(home) <= passed)) return order.kept;
  return orderFor([...inside, ...counted.map((home) => home + SINCE_FIRST)]).kept;
}

/**
 * The stages this learner keeps, from their finished words and the moment each was first finished, and the
 * stages counted for them. `saved`: what was worked out at the first change, if it was.
 */
export function keptStages(
  words: readonly { wordId: string; firstAt: string }[],
  passed = 0,
  saved: readonly number[] | null = null,
): readonly number[] {
  const doneBefore = (moment: string) =>
    new Set(
      words.flatMap(({ wordId, firstAt }) =>
        Date.parse(firstAt) < Date.parse(moment) ? [wordId] : [],
      ),
    );
  const written = saved ?? stagesInside(doneBefore(ORDER_CHANGED_AT));
  return keptSince(
    doneBefore(ORDER_FINISHED_AT),
    passed,
    written.filter((home) => MOVED_STAGES.includes(home)),
  );
}

/**
 * The same for a road not looked at since the second change, from what this browser knows (a guest's words
 * have no dates): what the learner had until this moment.
 */
export const keptNow = (
  done: ReadonlySet<string>,
  passed: number,
  saved: readonly number[] | null = null,
): readonly number[] =>
  keptSince(
    done,
    passed,
    (saved ?? []).filter((home) => MOVED_STAGES.includes(home)),
  );
