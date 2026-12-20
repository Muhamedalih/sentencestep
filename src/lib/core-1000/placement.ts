import { CORE, type CoreWord } from "@/lib/core-1000/model";
import { seededShuffle } from "@/lib/word-ladder/random";

/**
 * The placement check of «الأساس» (permission core1000): 4 words from each of the 10 stages, in stage
 * order, each with its Arabic meaning among two others of the same stage and «I don't know it». A
 * stage counts for the learner when 3 of its 4 words are right; the stages counted are the ones in a
 * row from stage 1 (a learner who misses stage 3 starts at stage 3 whatever comes after).
 */

export const PLACEMENT_PER_STAGE = 4;
export const PLACEMENT_PASS = 3;

export interface PlacementQuestion {
  stage: number;
  word: CoreWord;
  /** Three meanings, the right one among them, in a fixed order for this word. */
  choices: string[];
}

/** The 40 questions: from each stage the words spread over its four parts, not the stage's first four. */
export function placementQuestions(): PlacementQuestion[] {
  return CORE.flatMap((stage) => {
    const picks = stage.parts.map((part) => part.sets[1 + (stage.n % 3)]!.words[stage.n % 5]!);
    return picks.slice(0, PLACEMENT_PER_STAGE).map((word, index) => {
      const others = seededShuffle(
        stage.words.filter((other) => other.id !== word.id && other.ar !== word.ar),
        `place:${word.id}`,
      )
        .slice(0, 2)
        .map((other) => other.ar);
      return {
        stage: stage.n,
        word,
        choices: seededShuffle([word.ar, ...others], `order:${word.id}:${index}`),
      };
    });
  });
}

/** The stages that count for the learner, from the answers (true = right) in question order. */
export function placementResult(questions: PlacementQuestion[], right: readonly boolean[]): number {
  let passed = 0;
  for (const stage of CORE) {
    const answers = questions
      .map((question, index) => ({ question, ok: right[index] === true }))
      .filter((one) => one.question.stage === stage.n);
    if (answers.filter((one) => one.ok).length >= PLACEMENT_PASS) passed = stage.n;
    else break;
  }
  return passed;
}

/**
 * Whether the check can stop now: a stage was just finished and missed, so no later stage can count
 * (the stages counted are the ones in a row from stage 1).
 */
export function placementCanStop(
  questions: PlacementQuestion[],
  right: readonly boolean[],
): boolean {
  const answered = right.length;
  if (answered === 0 || answered % PLACEMENT_PER_STAGE !== 0) return false;
  const stage = questions[answered - 1]!.stage;
  const hits = questions.filter(
    (question, index) => question.stage === stage && index < answered && right[index] === true,
  ).length;
  return hits < PLACEMENT_PASS;
}
