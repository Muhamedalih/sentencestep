import { confusableWith } from "@/lib/core-1000/confusable";
import { hasManyMeanings } from "@/lib/core-1000/many-meanings";
import { SHORT_ROAD, type CoreStage, type CoreWord } from "@/lib/core-1000/model";
import { seededShuffle } from "@/lib/word-ladder/random";

/**
 * The level check of «الأساس» (permission core1000): 12 words, under a minute.
 *
 * - After every answer it works out how likely each level is (0 to 10 stages known) from all the answers
 *   so far, and asks the next word from the stage that tells the most about what is still open. It
 *   starts low and climbs at most three stages above the highest one answered right.
 * - A wrong meaning picked, where «I don't know it» was there to pick, is a guess: the more of them,
 *   the less the right answers are trusted. (Until 2026-12-21 four made-up words measured this; learners
 *   took them for mistakes of ours.)
 * - Words with a second everyday meaning are never asked (see many-meanings.ts).
 */

export const PLACEMENT_TOTAL = 12;
export const PLACEMENT_START = 2;
/** How far above the highest stage answered right the next word may be. */
const CLIMB = 3;

export interface PlacementQuestion {
  /** The stage asked. */
  stage: number;
  word: Pick<CoreWord, "id" | "word" | "ar">;
  /** The right meaning, in the language of the choices. */
  meaning: string;
  /** Three meanings in a fixed order, the right one among them. */
  choices: string[];
}

export interface PlacementAnswer {
  question: PlacementQuestion;
  /** The right meaning was tapped. */
  ok: boolean;
  /** The meaning tapped, or null for «I don't know it». */
  picked: string | null;
}

/** What a check needs besides the answers. */
export interface CheckOptions {
  /** Words asked in earlier checks (their answers were shown): asked again only when nothing else is left. */
  avoid?: ReadonlySet<string>;
  /** Word id -> meaning in the learner's language; missing: the Arabic of the list. */
  meanings?: Readonly<Record<string, string>> | null;
}

/** A stage's words in the order the check asks them, the same for everyone; the avoided ones last. */
function stagePool(stage: CoreStage, seed: string, avoid?: ReadonlySet<string>): CoreWord[] {
  const pool = seededShuffle(
    stage.words.filter((one) => !hasManyMeanings(one.word)),
    seed,
  );
  if (!avoid?.size) return pool;
  return [...pool.filter((one) => !avoid.has(one.id)), ...pool.filter((one) => avoid.has(one.id))];
}

/** The kind of word a meaning is, from its Arabic: a verb (يفعل), an adverb (…اً) or a name (the rest). */
export function meaningKind(ar: string): "verb" | "adverb" | "name" {
  const first = ar.split(" ")[0]!;
  // «يوم», «يومي» and «يسار» begin like a verb and are none.
  if (/^(يوم|يومي|يسار)$/.test(first)) return "name";
  if (/^ي[\u0600-\u06FF]{2,}/.test(first) && !/ة$/.test(first)) return "verb";
  if (/اً$/.test(first)) return "adverb";
  return "name";
}

/**
 * Three meanings: the right one and two of the same kind of word from the same stage (a verb among
 * verbs), so a learner cannot rule the wrong ones out by their form alone. Fewer of that kind: others.
 */
export function meaningsFor(
  word: Pick<CoreWord, "id" | "ar" | "word" | "home">,
  /** Its stage's words, with their Arabic (next-meanings.ts for one past stage 10). */
  words: readonly CoreWord[],
  seed: string,
  meanings?: CheckOptions["meanings"],
): string[] {
  const shown = (one: { id: string; ar: string }) => meanings?.[one.id] ?? one.ar;
  // A meaning that could be right for this word too is never one of the wrong ones.
  const close = confusableWith(word);
  const pool = seededShuffle(
    words.filter((other) => other.id !== word.id && other.ar !== word.ar && !close.has(other.word)),
    `place2:others:${seed}`,
  );
  const kind = meaningKind(word.ar);
  const same = pool.filter((other) => meaningKind(other.ar) === kind);
  const picked: string[] = [shown(word)];
  const used = new Set(picked.map((one) => one.toLowerCase()));
  for (const other of [...same, ...pool.filter((one) => !same.includes(one))]) {
    if (picked.length === 3) break;
    const meaning = shown(other);
    // Two words can share a meaning, in one language and not in another.
    if (used.has(meaning.toLowerCase())) continue;
    used.add(meaning.toLowerCase());
    picked.push(meaning);
  }
  return seededShuffle(picked, `place2:order:${seed}`);
}

/** A counted stage's quick check: 10 of its words; it stays counted with 8 right. */
export const STAGE_CHECK_SIZE = 10;
export const STAGE_CHECK_PASS = 8;
/** The current stage can be skipped with 9 of 10 right (the plan's «more than 90%»). */
export const STAGE_JUMP_PASS = 9;

export function stageCheckQuestions(
  stage: CoreStage,
  { avoid, meanings }: CheckOptions = {},
): PlacementQuestion[] {
  return stagePool(stage, `check:${stage.n}`, avoid)
    .slice(0, STAGE_CHECK_SIZE)
    .map((word) => realQuestion(stage, word, `c:${word.id}`, meanings));
}

function realQuestion(
  stage: CoreStage,
  word: CoreWord,
  seed: string,
  meanings: CheckOptions["meanings"],
): PlacementQuestion {
  return {
    stage: stage.n,
    word,
    meaning: meanings?.[word.id] ?? word.ar,
    choices: meaningsFor(word, stage.words, seed, meanings),
  };
}

/** The check places a learner in the first ten stages; what is after them is reached by jumps. */
const PLACED_STAGES = SHORT_ROAD.last;

/** How likely a learner who knows the stages up to `level` is to know a word of `stage`. */
function knows(stage: number, level: number): number {
  return stage <= level ? 0.95 : stage === level + 1 ? 0.5 : stage === level + 2 ? 0.25 : 0.08;
}

/** The chance that a right answer was a lucky one: how often this learner guesses, one in three right. */
function luckOf(answers: readonly PlacementAnswer[]): number {
  const misses = answers.filter((answer) => !answer.ok);
  const wrong = misses.filter((answer) => answer.picked !== null).length;
  const share = (wrong + 0.3) / (misses.length + 1);
  // Of the words not known, a guesser misses two in three; the rest of the misses are «I don't know it».
  const guessing = share / (2 / 3 + share / 3);
  return Math.min(1, guessing) / 3;
}

/** How likely each level (0 to 10 stages known) is, from the answers so far; they add up to 1. */
function levelChances(answers: readonly PlacementAnswer[]): number[] {
  const luck = luckOf(answers);
  const fit = Array.from({ length: PLACED_STAGES + 1 }, (_unused, level) =>
    answers.reduce((sum, { question, ok }) => {
      const known = knows(question.stage, level);
      const p = known + (1 - known) * luck;
      return sum + Math.log(ok ? p : 1 - p);
    }, 0),
  );
  const top = Math.max(...fit);
  const weight = fit.map((one) => Math.exp(one - top));
  const total = weight.reduce((a, b) => a + b, 0);
  return weight.map((one) => one / total);
}

const entropy = (chances: readonly number[]) =>
  chances.reduce((sum, p) => (p > 0 ? sum - p * Math.log(p) : sum), 0);

/** The stage the next word is asked from: the one whose answer is expected to tell the most. */
export function nextStage(answers: readonly PlacementAnswer[]): number {
  if (answers.length === 0) return PLACEMENT_START;
  const chances = levelChances(answers);
  const luck = luckOf(answers);
  const highest = Math.max(0, ...answers.filter((a) => a.ok).map((a) => a.question.stage));
  const cap = Math.min(PLACED_STAGES, highest + CLIMB);
  let best = 1;
  let least = Infinity;
  for (let stage = 1; stage <= cap; stage += 1) {
    const right = chances.map((p, level) => {
      const known = knows(stage, level);
      return p * (known + (1 - known) * luck);
    });
    const pRight = right.reduce((a, b) => a + b, 0);
    const left =
      pRight * entropy(right.map((p) => p / pRight)) +
      (1 - pRight) * entropy(right.map((p, level) => (chances[level]! - p) / (1 - pRight)));
    if (left < least - 1e-9) {
      least = left;
      best = stage;
    }
  }
  return best;
}

/** The next question, or null when the check is over. */
export function nextQuestion(
  answers: readonly PlacementAnswer[],
  { avoid, meanings }: CheckOptions = {},
): PlacementQuestion | null {
  if (answers.length >= PLACEMENT_TOTAL) return null;
  const asked = new Set(answers.map((answer) => answer.question.word.id));
  const stage = SHORT_ROAD.stages[nextStage(answers) - 1]!;
  const word = stagePool(stage, `place2:${stage.n}`, avoid).find((one) => !asked.has(one.id))!;
  return realQuestion(stage, word, word.id, meanings);
}

export interface PlacementOutcome {
  /** Stages counted (0 to 10). */
  passed: number;
  /** Right and asked, by stage (index 0 = stage 1); stages not asked are 0 / 0. */
  byStage: { right: number; asked: number }[];
}

/** How much worse a stage too high is than one too low; more so for a learner who guesses. */
const tooHighCost = (luck: number) => 2 + luck * 6;

/**
 * The stages counted: the level with the least expected cost, a stage too high costing more than one too
 * low, so one slip does not undo the check and luck does not make it. The top stage counted must also
 * stand on an answer: one right at it or above. What is above is the learner's to take with the jump test.
 */
export function placementOutcome(answers: readonly PlacementAnswer[]): PlacementOutcome {
  const byStage = SHORT_ROAD.stages.map(() => ({ right: 0, asked: 0 }));
  for (const answer of answers) {
    const one = byStage[answer.question.stage - 1]!;
    one.asked += 1;
    if (answer.ok) one.right += 1;
  }
  const chances = levelChances(answers);
  const tooHigh = tooHighCost(luckOf(answers));
  const cost = chances.map((_unused, level) =>
    chances.reduce(
      (sum, p, truth) => sum + p * (level > truth ? tooHigh * (level - truth) : truth - level),
      0,
    ),
  );
  let passed = cost.indexOf(Math.min(...cost));
  while (passed > 0 && !byStage.slice(passed - 1).some((one) => one.right > 0)) passed -= 1;
  return { passed, byStage };
}
