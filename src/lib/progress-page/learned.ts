import { knownCoreWords, type WordsRoad } from "@/lib/core-1000/model";
import { learnedOnRoad } from "@/lib/core-1000/one-road";
import { lessonTotals, type LessonTotals } from "@/lib/progress/honest-numbers";

/** A finished lesson or story. */
export interface FinishedLesson {
  mode: string;
  lessonId: string;
}

export interface Learned {
  stories: number;
  /** Null when the sentences could not be read: the number is then left out. */
  sentences: number | null;
  words: number;
}

/**
 * What a learner has learned, counted the way Home counts it, so the pages never disagree: used by the
 * Profile and by «تقدّمي». Pure.
 */
export function tallyLearned(input: {
  finished: readonly FinishedLesson[];
  stats: ReadonlyMap<string, LessonTotals> | null;
  wordIds: Iterable<string>;
  topics: readonly { wordIds: readonly string[] }[];
  road: WordsRoad;
}): Learned {
  const { finished, stats, topics, road } = input;
  const known = new Set(input.wordIds);
  return {
    stories: finished.filter((lesson) => lesson.mode === "stories").length,
    sentences: stats
      ? lessonTotals(
          finished,
          Object.fromEntries(
            finished.map((lesson) => [
              `${lesson.mode}:${lesson.lessonId}`,
              stats.get(lesson.lessonId),
            ]),
          ),
        ).sentences
      : null,
    words: learnedOnRoad(known, knownCoreWords(known, 0, road), topics, road),
  };
}
