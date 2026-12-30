import { CORE_SET_SIZE, CORE_WORDS, type WrittenWord } from "@/lib/core-1000/model";
import { MOVED_STAGES } from "@/lib/core-1000/road-order";

/**
 * The stages a learner keeps where they were when the road was put in order from easy to hard (2026-12-30,
 * road-order.ts): those they were already inside, with more than one lesson finished. One lesson is a first
 * look, and does not hold a stage in its place. Only what was finished before the change counts, so the road
 * never moves again under a learner who goes on. Pure and client-safe; the answer is kept on the account
 * (SavedRoad.kept).
 */

/** The moment the new order had reached every page. */
export const ORDER_CHANGED_AT = "2026-12-30T00:00:00Z";

/** This many lessons finished in a stage make it the learner's own. */
export const OWN_STAGE_LESSONS = 2;

/** The lessons of the stages that moved, by their stage's home. */
const LESSONS: ReadonlyMap<number, readonly (readonly WrittenWord[])[]> = new Map(
  MOVED_STAGES.map((home) => {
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
  return [...LESSONS].flatMap(([home, lessons]) =>
    lessons.filter(finished).length >= OWN_STAGE_LESSONS ? [home] : [],
  );
}

/** The stages this learner keeps, from their finished words and the moment each was first finished. */
export const keptStages = (words: readonly { wordId: string; firstAt: string }[]): number[] =>
  stagesInside(
    new Set(
      words.flatMap(({ wordId, firstAt }) =>
        Date.parse(firstAt) < Date.parse(ORDER_CHANGED_AT) ? [wordId] : [],
      ),
    ),
  );
