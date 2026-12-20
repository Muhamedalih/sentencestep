import { CORE, CORE_STAGE_COUNT, type CoreWord } from "@/lib/core-1000/model";
import { seededShuffle } from "@/lib/word-ladder/random";

/**
 * The level check of «الأساس» (permission core1000), adaptive, after the research in
 * reports/words-link-mockup-2026-12-20: first 15 words; now 24 (4 made up), about two minutes, each stage counted on its own evidence.
 *
 * - It starts at stage 3 and moves one stage up after a right answer and one down after a miss or
 *   «I don't know it» (a staircase: it settles where the learner knows about half of a stage's words).
 *   The stages counted: the average stage of the answers after the first four (rounded down), less
 *   any stage at the top of that range where most of the words asked were missed.
 * - Three made-up words (not English) are asked like the others; the right answer is «I don't know it».
 *   Picking a meaning for one is a guess, and each such guess takes one stage off the result (the usual
 *   correction of yes/no vocabulary tests with pseudowords).
 */

export const PLACEMENT_REAL = 20;
/** After which real answers a made-up word comes (so 15 questions in all). */
export const PSEUDO_AFTER = [3, 8, 13, 18] as const;
export const PLACEMENT_TOTAL = PLACEMENT_REAL + PSEUDO_AFTER.length;
export const PLACEMENT_START = 1;

/** Not English words, made to look like English ones (checked against the dictionary list by hand). */
export const PSEUDOWORDS = [
  "plimber",
  "snorvel",
  "crendle",
  "fosket",
  "blantic",
  "glimber",
  "wrudle",
  "pentorn",
  "clabish",
  "morvent",
  "trusket",
  "flendor",
  "spundle",
  "harnick",
  "voltrish",
  "drimsy",
  "brollen",
  "quettle",
] as const;

export interface PlacementQuestion {
  /** The stage asked (0 for a made-up word). */
  stage: number;
  /** The word shown; for a made-up word only `word` is set and `ar` is empty. */
  word: Pick<CoreWord, "id" | "word" | "ar">;
  pseudo: boolean;
  /** Three meanings in a fixed order; a real word's right one is among them. */
  choices: string[];
}

export interface PlacementAnswer {
  question: PlacementQuestion;
  /** Right: the real word's meaning, or «I don't know it» for a made-up one. */
  ok: boolean;
  /** The meaning tapped, or null for «I don't know it». */
  picked: string | null;
}

/** A stage's words in the order the check asks them, the same for everyone. */
function stagePool(stage: number): CoreWord[] {
  const one = CORE[stage - 1]!;
  return seededShuffle(one.words, `place2:${stage}`);
}

/** The kind of word a meaning is, from its Arabic: a verb (يفعل), an adverb (…اً) or a name (the rest). */
export function meaningKind(ar: string): "verb" | "adverb" | "name" {
  const first = ar.split(" ")[0]!;
  if (/^ي[\u0600-\u06FF]{2,}/.test(first) && !/ة$/.test(first)) return "verb";
  if (/اً$/.test(first)) return "adverb";
  return "name";
}

/**
 * Three meanings: the right one and two of the same kind of word from the same stage (a verb among
 * verbs), so a learner cannot rule the wrong ones out by their form alone. Fewer of that kind: others.
 */
export function meaningsFor(word: { id: string; ar: string }, stage: number, seed: string): string[] {
  const pool = seededShuffle(
    CORE[stage - 1]!.words.filter((other) => other.id !== word.id && other.ar !== word.ar),
    `place2:others:${seed}`,
  );
  const want = word.ar ? 2 : 3;
  const kind = word.ar ? meaningKind(word.ar) : null;
  const same = kind ? pool.filter((other) => meaningKind(other.ar) === kind) : pool;
  const picked = [...same, ...pool.filter((other) => !same.includes(other))]
    .slice(0, want)
    .map((other) => other.ar);
  return seededShuffle(word.ar ? [word.ar, ...picked] : picked, `place2:order:${seed}`);
}

/** A counted stage's quick check: 10 of its words; it stays counted with 8 right. */
export const STAGE_CHECK_SIZE = 10;
export const STAGE_CHECK_PASS = 8;
/** The current stage can be skipped with 9 of 10 right (the plan's «more than 90%»). */
export const STAGE_JUMP_PASS = 9;

export function stageCheckQuestions(stage: number): PlacementQuestion[] {
  return seededShuffle(CORE[stage - 1]!.words, `check:${stage}`)
    .slice(0, STAGE_CHECK_SIZE)
    .map((word) => ({ stage, word, pseudo: false, choices: meaningsFor(word, stage, `c:${word.id}`) }));
}

/** The stage the next real word is asked from, from the real answers so far. */
export function nextStage(real: readonly PlacementAnswer[]): number {
  let stage = PLACEMENT_START;
  for (const answer of real)
    stage = Math.min(CORE_STAGE_COUNT, Math.max(1, stage + (answer.ok ? 1 : -1)));
  return stage;
}

/** The next question, or null when the check is over. */
export function nextQuestion(answers: readonly PlacementAnswer[]): PlacementQuestion | null {
  const real = answers.filter((answer) => !answer.question.pseudo);
  const pseudos = answers.length - real.length;
  if (pseudos < PSEUDO_AFTER.length && real.length === PSEUDO_AFTER[pseudos]) {
    const word = PSEUDOWORDS[pseudos * 5 + (real.filter((a) => a.ok).length % 5)]!;
    const stage = Math.max(1, nextStage(real));
    return {
      stage: 0,
      word: { id: `pseudo-${word}`, word, ar: "" },
      pseudo: true,
      choices: meaningsFor({ id: word, ar: "" }, stage, word),
    };
  }
  if (real.length >= PLACEMENT_REAL) return null;
  const stage = nextStage(real);
  const asked = new Set(answers.map((answer) => answer.question.word.id));
  const word = stagePool(stage).find((one) => !asked.has(one.id))!;
  return { stage, word, pseudo: false, choices: meaningsFor(word, stage, word.id) };
}

export interface PlacementOutcome {
  /** Stages counted (0 to 10). */
  passed: number;
  /** Made-up words given a meaning. */
  guesses: number;
  /** Right and asked, by stage (index 0 = stage 1); stages not asked are 0 / 0. */
  byStage: { right: number; asked: number }[];
}

export function placementOutcome(answers: readonly PlacementAnswer[]): PlacementOutcome {
  const real = answers.filter((answer) => !answer.question.pseudo);
  const guesses = answers.filter((answer) => answer.question.pseudo && !answer.ok).length;
  const byStage = CORE.map(() => ({ right: 0, asked: 0 }));
  for (const answer of real) {
    const one = byStage[answer.question.stage - 1]!;
    one.asked += 1;
    if (answer.ok) one.right += 1;
  }
  // A stage counts only on its own evidence, as vocabulary level tests do with each word band (the
  // Updated Vocabulary Levels Test: each 1000-word level scored on its own, mastery near 29 of 30): it
  // was asked at least twice and every answer was right, and all the answers at or below it are at
  // least 90% right. The test starts at stage 1 so the beginner stages are asked too; whatever is
  // above the counted stage is the learner's to take with the jump test.
  let passed = 0;
  for (let k = CORE_STAGE_COUNT; k >= 1; k -= 1) {
    const at = byStage[k - 1]!;
    if (at.asked < 2 || at.right < at.asked) continue;
    const below = byStage.slice(0, k);
    const asked = below.reduce((n, one) => n + one.asked, 0);
    const right = below.reduce((n, one) => n + one.right, 0);
    if (right >= asked * 0.9) {
      passed = k;
      break;
    }
  }
  passed = Math.max(0, Math.min(CORE_STAGE_COUNT, passed - guesses));
  return { passed, guesses, byStage };
}
