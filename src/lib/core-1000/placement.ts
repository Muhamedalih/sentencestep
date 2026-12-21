import { confusableWith } from "@/lib/core-1000/confusable";
import { CORE, CORE_STAGE_COUNT, type CoreWord } from "@/lib/core-1000/model";
import { seededShuffle } from "@/lib/word-ladder/random";

/**
 * The level check of «الأساس» (permission core1000), adaptive, after the research in
 * reports/words-link-mockup-2026-12-20: first 15 words; now 24 (4 made up), about two minutes, each stage counted on its own evidence.
 *
 * - It starts at stage 1 and moves one stage up after a right answer and one down after a miss or
 *   «I don't know it» (a staircase: it settles where the learner knows about half of a stage's words).
 * - Four made-up words (not English) are asked like the others; the right answer is «I don't know it».
 *   Picking a meaning for one is a guess: it tells how much the right answers can be trusted.
 * - The stages counted are the likeliest ones for all the answers together (see `placementOutcome`).
 */

export const PLACEMENT_REAL = 20;
/** After which real answers a made-up word comes (24 questions in all). */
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
  /** The right meaning, in the language of the choices; null for a made-up word. */
  meaning: string | null;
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

/** What a check needs besides the answers. */
export interface CheckOptions {
  /** Words asked in earlier checks (their answers were shown): asked again only when nothing else is left. */
  avoid?: ReadonlySet<string>;
  /** Word id -> meaning in the learner's language; missing: the Arabic of the list. */
  meanings?: Readonly<Record<string, string>> | null;
}

/** A stage's words in the order the check asks them, the same for everyone; the avoided ones last. */
function stagePool(stage: number, seed: string, avoid?: ReadonlySet<string>): CoreWord[] {
  const pool = seededShuffle(CORE[stage - 1]!.words, seed);
  if (!avoid?.size) return pool;
  return [...pool.filter((one) => !avoid.has(one.id)), ...pool.filter((one) => avoid.has(one.id))];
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
export function meaningsFor(
  word: { id: string; ar: string; word?: string },
  stage: number,
  seed: string,
  meanings?: CheckOptions["meanings"],
): string[] {
  const shown = (one: { id: string; ar: string }) => meanings?.[one.id] ?? one.ar;
  // A meaning that could be right for this word too is never one of the wrong ones.
  const close = confusableWith(word.word ?? "", stage);
  const pool = seededShuffle(
    CORE[stage - 1]!.words.filter(
      (other) => other.id !== word.id && other.ar !== word.ar && !close.has(other.word),
    ),
    `place2:others:${seed}`,
  );
  const want = word.ar ? 2 : 3;
  const kind = word.ar ? meaningKind(word.ar) : null;
  const same = kind ? pool.filter((other) => meaningKind(other.ar) === kind) : pool;
  const picked: string[] = word.ar ? [shown(word)] : [];
  const used = new Set(picked.map((one) => one.toLowerCase()));
  for (const other of [...same, ...pool.filter((one) => !same.includes(one))]) {
    if (picked.length === want + (word.ar ? 1 : 0)) break;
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
  stage: number,
  { avoid, meanings }: CheckOptions = {},
): PlacementQuestion[] {
  return stagePool(stage, `check:${stage}`, avoid)
    .slice(0, STAGE_CHECK_SIZE)
    .map((word) => realQuestion(stage, word, `c:${word.id}`, meanings));
}

function realQuestion(
  stage: number,
  word: CoreWord,
  seed: string,
  meanings: CheckOptions["meanings"],
): PlacementQuestion {
  return {
    stage,
    word,
    pseudo: false,
    meaning: meanings?.[word.id] ?? word.ar,
    choices: meaningsFor(word, stage, seed, meanings),
  };
}

/** The stage the next real word is asked from, from the real answers so far. */
export function nextStage(real: readonly PlacementAnswer[]): number {
  let stage = PLACEMENT_START;
  for (const answer of real)
    stage = Math.min(CORE_STAGE_COUNT, Math.max(1, stage + (answer.ok ? 1 : -1)));
  return stage;
}

/** The next question, or null when the check is over. */
export function nextQuestion(
  answers: readonly PlacementAnswer[],
  { avoid, meanings }: CheckOptions = {},
): PlacementQuestion | null {
  const real = answers.filter((answer) => !answer.question.pseudo);
  const pseudos = answers.length - real.length;
  const asked = new Set(answers.map((answer) => answer.question.word.id));
  const stage = nextStage(real);
  if (pseudos < PSEUDO_AFTER.length && real.length === PSEUDO_AFTER[pseudos]) {
    const left = PSEUDOWORDS.filter((one) => !asked.has(pseudoId(one)));
    const fresh = left.filter((one) => !avoid?.has(pseudoId(one)));
    const from = fresh.length > 0 ? fresh : left;
    const word = from[(pseudos * 5 + real.filter((a) => a.ok).length) % from.length]!;
    return {
      stage: 0,
      word: { id: pseudoId(word), word, ar: "" },
      pseudo: true,
      meaning: null,
      choices: meaningsFor({ id: word, ar: "" }, stage, word, meanings),
    };
  }
  if (real.length >= PLACEMENT_REAL) return null;
  const word = stagePool(stage, `place2:${stage}`, avoid).find((one) => !asked.has(one.id))!;
  return realQuestion(stage, word, word.id, meanings);
}

const pseudoId = (word: string) => `pseudo-${word}`;

export interface PlacementOutcome {
  /** Stages counted (0 to 10). */
  passed: number;
  /** Made-up words given a meaning. */
  guesses: number;
  /** Right and asked, by stage (index 0 = stage 1); stages not asked are 0 / 0. */
  byStage: { right: number; asked: number }[];
}

/** How likely a learner who knows the stages up to `level` is to know a word of `stage`. */
function knows(stage: number, level: number): number {
  return stage <= level ? 0.95 : stage === level + 1 ? 0.5 : stage === level + 2 ? 0.25 : 0.08;
}

/** How much worse one stage too high is than one too low, by the made-up words given a meaning (0 to 4). */
const TOO_HIGH_COST = [3, 3, 4, 6, 12] as const;

/**
 * The stages counted. For each possible level, how well it explains every answer: a right answer is a
 * known word or a lucky guess (one in three when guessing; how often this learner guesses is read from
 * the made-up words). Then the level with the least expected cost, a stage too high costing more than
 * one too low, and the more so the more they guessed. So one slip on an easy word does not undo the
 * check, and a guess does not take whole stages away. The top stage counted must also stand on answers:
 * one right at it, and with its two neighbours at least three asked and half of them right. Whatever is
 * above it is the learner's to take with the jump test. Compared with the earlier rule on simulated learners on 2026-12-21.
 */
export function placementOutcome(answers: readonly PlacementAnswer[]): PlacementOutcome {
  const real = answers.filter((answer) => !answer.question.pseudo);
  const guesses = answers.filter((answer) => answer.question.pseudo && !answer.ok).length;
  const byStage = CORE.map(() => ({ right: 0, asked: 0 }));
  for (const answer of real) {
    const one = byStage[answer.question.stage - 1]!;
    one.asked += 1;
    if (answer.ok) one.right += 1;
  }

  const lucky = (guesses + 0.3) / (PSEUDO_AFTER.length + 0.9) / 3;
  const fit = Array.from({ length: CORE_STAGE_COUNT + 1 }, (_unused, level) =>
    byStage.reduce((sum, { right, asked }, index) => {
      const known = knows(index + 1, level);
      const p = known + (1 - known) * lucky;
      return sum + right * Math.log(p) + (asked - right) * Math.log(1 - p);
    }, 0),
  );
  const top = Math.max(...fit);
  const weight = fit.map((one) => Math.exp(one - top));
  const tooHigh = TOO_HIGH_COST[Math.min(guesses, TOO_HIGH_COST.length - 1)]!;
  const cost = weight.map((_unused, level) =>
    weight.reduce(
      (sum, w, truth) => sum + w * (level > truth ? tooHigh * (level - truth) : truth - level),
      0,
    ),
  );
  let passed = cost.indexOf(Math.min(...cost));
  const proven = (stage: number) => {
    const near = byStage.slice(Math.max(0, stage - 2), stage + 1);
    const asked = near.reduce((n, one) => n + one.asked, 0);
    const right = near.reduce((n, one) => n + one.right, 0);
    return byStage[stage - 1]!.right > 0 && asked >= 3 && right * 2 >= asked;
  };
  while (passed > 0 && !proven(passed)) passed -= 1;
  return { passed, guesses, byStage };
}
