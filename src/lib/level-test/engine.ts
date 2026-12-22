/**
 * The level test's engine (permission levelTest): from the answers so far, how likely each kind of
 * learner is, which question to ask next, and where on the ten stages of the words road they start.
 * Pure and client-safe. The same numbers were run on 3,960 simulated learners before it was built
 * (reports/one-journey-2026-12-22): with 8 questions and the first visit's three sentences 87% land on
 * their stage or the one beside it, 95% after the first two stations.
 */

export const TEST_STAGES = 10;
/** A stage counts as known when at least this share of its words is. */
export const MASTER = 0.85;

export type WordKind = "meaning" | "listen" | "match" | "fill" | "write";
export type Outcome = "right" | "wrong" | "idk";
/** The five levels a learner chooses from. */
export type Tier = 1 | 2 | 3 | 4 | 5;
export const TIERS: readonly Tier[] = [1, 2, 3, 4, 5];

/**
 * `choices`: how many a guess is made among. `hard`: how many stages harder than recognising the word.
 * `loose`: how often the answer goes against what the learner knows (a whole sentence written is also
 * a question of spelling, so one answer says less).
 */
const KIND: Readonly<Record<WordKind, { choices: number; hard: number; loose: number }>> = {
  meaning: { choices: 3, hard: 0, loose: 0 },
  listen: { choices: 3, hard: 0.4, loose: 0 },
  match: { choices: 3, hard: 0, loose: 0 },
  fill: { choices: 3, hard: 0.5, loose: 0 },
  write: { choices: 1000, hard: 1.2, loose: 0.12 },
};
const KINDS = Object.keys(KIND) as WordKind[];
const OUTCOMES: readonly Outcome[] = ["right", "wrong", "idk"];

type Chances = Record<Outcome, number>;

/** One kind of learner. */
interface Learner {
  /** The stage at which they know half the words. */
  th: number;
  /** How sharply their knowledge falls after it. */
  sl: number;
  /** How often they guess a word they do not know. */
  gu: number;
  /** Stages they know well enough to pass. */
  passed: number;
  /** Share of each stage's words they recognise (index 0 is stage 1). */
  knows: number[];
  /** For every kind of question and stage (index 0 unused): the chance of each outcome. */
  chances: Record<WordKind, Chances[]>;
}

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

/** The share of a stage's words a learner knows, asked in a way `hard` stages harder. */
export function knownShare(who: { th: number; sl: number }, stage: number, hard = 0): number {
  return sigmoid(who.sl * (who.th - (stage - 0.5) - hard));
}

export function hardness(kind: WordKind): number {
  return KIND[kind].hard;
}

/** Stages counted from the first one on, while the learner knows at least 85% of each. */
export function passedStages(who: { th: number; sl: number }): number {
  let n = 0;
  while (n < TEST_STAGES && knownShare(who, n + 1) >= MASTER) n += 1;
  return n;
}

/** What someone answers to a question they know with chance `share`. */
function outcomesOf(share: number, choices: number, loose: number, guesses: number): Chances {
  const k = share * (1 - 2 * loose) + loose;
  return {
    right: k * 0.96 + (1 - k) * (guesses / choices),
    wrong: k * 0.03 + (1 - k) * guesses * (1 - 1 / choices),
    idk: k * 0.01 + (1 - k) * (1 - guesses),
  };
}

function chancesOf(
  who: { th: number; sl: number; gu: number },
  kind: WordKind,
  stage: number,
): Chances {
  const { choices, hard, loose } = KIND[kind];
  return outcomesOf(knownShare(who, stage, hard), choices, loose, who.gu);
}

function buildLearners(): Learner[] {
  const all: Learner[] = [];
  for (let th = -2; th <= 13.01; th += 0.5)
    for (const sl of [0.7, 1.2, 2.2])
      for (const gu of [0.05, 0.4, 0.95]) {
        const who = { th, sl, gu };
        const chances = {} as Record<WordKind, Chances[]>;
        for (const kind of KINDS)
          chances[kind] = Array.from({ length: TEST_STAGES + 1 }, (_, stage) =>
            chancesOf(who, kind, stage),
          );
        all.push({
          ...who,
          passed: passedStages(who),
          knows: Array.from({ length: TEST_STAGES }, (_, i) => knownShare(who, i + 1)),
          chances,
        });
      }
  return all;
}

const LEARNERS: readonly Learner[] = buildLearners();

/** Where each level a learner can choose expects them to be, before any answer; wide, so answers win. */
const TIER_AT: Readonly<Record<Tier, number>> = { 1: 0.8, 2: 2.6, 3: 4.8, 4: 7.4, 5: 10 };
const TIER_WIDTH = 4.5;

/** How likely each kind of learner is, in the order of LEARNERS. */
export type Belief = readonly number[];
/** How many questions were asked of each stage: the next one prefers another. */
export type Asked = Readonly<Record<number, number>>;

function normalize(weights: readonly number[]): number[] {
  const total = weights.reduce((sum, one) => sum + one, 0);
  return total > 0 ? weights.map((one) => one / total) : weights.map(() => 1 / weights.length);
}

export function startBelief(tier: Tier): Belief {
  return normalize(
    LEARNERS.map(
      (who) =>
        Math.exp(-((who.th - TIER_AT[tier]) ** 2) / (2 * TIER_WIDTH ** 2)) *
        (who.sl === 1.2 ? 1.4 : 1),
    ),
  );
}

export function answered(belief: Belief, kind: WordKind, stage: number, outcome: Outcome): Belief {
  return normalize(belief.map((p, i) => p * LEARNERS[i]!.chances[kind][stage]![outcome]));
}

/** Where on the road half the learners understand a sentence of each step of the first visit's bank. */
const SENTENCE_AT: Readonly<Record<1 | 2 | 3 | 4, number>> = { 1: 1.7, 2: 3.7, 3: 6.1, 4: 8.7 };

/** A sentence understood or not on the first visit (permission firstVisit): said of the same learners. */
export function sentenceAnswered(belief: Belief, step: 1 | 2 | 3 | 4, outcome: Outcome): Belief {
  return normalize(
    belief.map((p, i) => {
      const who = LEARNERS[i]!;
      const share = sigmoid(1.4 * (who.th - SENTENCE_AT[step]));
      return p * outcomesOf(share, 3, 0.1, who.gu)[outcome];
    }),
  );
}

/** The chance of each number of passed stages, 0 to 10. */
function passedChances(belief: Belief): number[] {
  const chances = new Array<number>(TEST_STAGES + 1).fill(0);
  belief.forEach((p, i) => {
    const passed = LEARNERS[i]!.passed;
    chances[passed] = chances[passed]! + p;
  });
  return chances;
}

function entropy(chances: readonly number[]): number {
  return chances.reduce((sum, p) => (p > 0 ? sum - p * Math.log(p) : sum), 0);
}

export interface Placed {
  /** Stages counted for the learner (0 to 10): they start in the one after. */
  passed: number;
  /** The narrowest run of results that holds 80% of the chance. */
  lo: number;
  hi: number;
}

/** Where the learner is placed: the least expected cost, a stage too high costing twice one too low. */
export function placed(belief: Belief): Placed {
  const chances = passedChances(belief);
  let best = 0;
  let least = Infinity;
  for (let at = 0; at <= TEST_STAGES; at += 1) {
    const cost = chances.reduce(
      (sum, p, truth) => sum + p * (at > truth ? 2 * (at - truth) : truth - at),
      0,
    );
    if (cost < least - 1e-9) {
      least = cost;
      best = at;
    }
  }
  let lo = best;
  let hi = best;
  let held = chances[best]!;
  while (held < 0.8 && (lo > 0 || hi < TEST_STAGES)) {
    const below = lo > 0 ? chances[lo - 1]! : -1;
    const above = hi < TEST_STAGES ? chances[hi + 1]! : -1;
    if (below >= above) {
      lo -= 1;
      held += below;
    } else {
      hi += 1;
      held += above;
    }
  }
  return { passed: best, lo, hi };
}

/** Never a question further than this from where the learner seems to be. */
const NEAR = 2;
/** The learner should be about this likely, at least, to answer right. */
const LIKELY = 0.55;

/**
 * The stage to ask next: the one whose answer is expected to tell the most, among those near the
 * learner that they are likely enough to get right.
 */
export function nextStage(belief: Belief, kind: WordKind, asked: Asked = {}): number {
  const at = Math.min(TEST_STAGES, placed(belief).passed + 1);
  let best: { stage: number; left: number } | null = null;
  let easiest = { stage: at, right: -1 };
  for (let stage = Math.max(1, at - NEAR); stage <= Math.min(TEST_STAGES, at + NEAR); stage += 1) {
    const right = belief.reduce(
      (sum, p, i) => sum + p * LEARNERS[i]!.chances[kind][stage]!.right,
      0,
    );
    if (right > easiest.right) easiest = { stage, right };
    if (right < LIKELY) continue;
    let left = 0.03 * (asked[stage] ?? 0);
    for (const outcome of OUTCOMES) {
      const chances = new Array<number>(TEST_STAGES + 1).fill(0);
      let total = 0;
      belief.forEach((p, i) => {
        const who = LEARNERS[i]!;
        const weight = p * who.chances[kind][stage]![outcome];
        chances[who.passed] = chances[who.passed]! + weight;
        total += weight;
      });
      if (total > 1e-9) left += total * entropy(chances.map((one) => one / total));
    }
    if (!best || left < best.left) best = { stage, left };
  }
  return best ? best.stage : easiest.stage;
}

/** The five stages whose words stand on the matching board, around the learner. */
export function matchStages(belief: Belief, asked: Asked = {}): number[] {
  const middle = Math.min(TEST_STAGES - 2, Math.max(3, nextStage(belief, "match", asked)));
  return [middle - 2, middle - 1, middle, middle + 1, middle + 2];
}

/** Words known of the 1,000, with the range that holds 80% of the chance, in tens. */
export function wordsKnown(belief: Belief): { mid: number; lo: number; hi: number } {
  const all = LEARNERS.map((who, i) => ({
    words: who.knows.reduce((sum, share) => sum + share, 0) * 100,
    p: belief[i]!,
  })).sort((a, b) => a.words - b.words);
  const at = (share: number) => {
    let sum = 0;
    for (const one of all) {
      sum += one.p;
      if (sum >= share) return Math.round(one.words / 10) * 10;
    }
    return Math.round((all.at(-1)?.words ?? 0) / 10) * 10;
  };
  return { mid: at(0.5), lo: at(0.1), hi: at(0.9) };
}

/* ── Grammar, judged apart from words: how many of the course's three parts (A1, A2–B1, B2) are known ── */

export type GrammarBand = 1 | 2 | 3;
/** The chance of knowing 0, 1, 2 or 3 parts. */
export type GrammarBelief = readonly number[];
const BANDS: readonly GrammarBand[] = [1, 2, 3];
const TIER_GRAMMAR: Readonly<Record<Tier, number>> = { 1: 0, 2: 0.4, 3: 1, 4: 1.8, 5: 2.6 };
const GRAMMAR_GUESS = 0.3;

function grammarChances(known: number, band: GrammarBand): Chances {
  const k = band <= known ? 0.95 : band === known + 1 ? 0.3 : 0.08;
  return {
    right: k * 0.97 + ((1 - k) * GRAMMAR_GUESS) / 3,
    wrong: k * 0.03 + (1 - k) * GRAMMAR_GUESS * (2 / 3),
    idk: (1 - k) * (1 - GRAMMAR_GUESS),
  };
}

export function startGrammar(tier: Tier): GrammarBelief {
  return normalize([0, 1, 2, 3].map((n) => (Math.abs(n - TIER_GRAMMAR[tier]) > 1 ? 0.6 : 1)));
}

export function grammarAnswered(
  belief: GrammarBelief,
  band: GrammarBand,
  outcome: Outcome,
): GrammarBelief {
  return normalize(belief.map((p, known) => p * grammarChances(known, band)[outcome]));
}

export function nextGrammar(belief: GrammarBelief, asked: Asked = {}): GrammarBand {
  let best: GrammarBand = 1;
  let least = Infinity;
  for (const band of BANDS) {
    let left = 0.05 * (asked[band] ?? 0);
    for (const outcome of OUTCOMES) {
      const weights = belief.map((p, known) => p * grammarChances(known, band)[outcome]);
      const total = weights.reduce((sum, one) => sum + one, 0);
      left += total * entropy(weights.map((one) => one / total));
    }
    if (left < least) {
      least = left;
      best = band;
    }
  }
  return best;
}

/** Parts of the grammar course the learner most likely knows: 0 to 3. */
export function grammarKnown(belief: GrammarBelief): number {
  return belief.indexOf(Math.max(...belief));
}
