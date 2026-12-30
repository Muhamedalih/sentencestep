import type { How } from "@/lib/words-final/memory";

/**
 * How a review stop asks each of its words (permission wordsFinal): the easy ones are typed whole, others
 * have only their hard letters left out, and the hardest are chosen among four words first and completed
 * later in the same stop. The meaning of a long word is remembered as well as a short one's; its spelling
 * is not (reports/words-review-v6-2026-12-30). Pure and client-safe.
 */

export type Ask = "write" | "complete" | "choose";

/** How far a word has come: 0 is chosen, 1 completed, 2 typed whole. */
export type Step = 0 | 1 | 2;
const ASKS: readonly [Ask, Ask, Ask] = ["choose", "complete", "write"];

/** Words of this many letters or fewer are never asked with choices, and start by being typed whole. */
const SHORT = 6;
/** Words of this many letters or more start with choices. */
const LONG = 9;
/** Days without an answer after which a word is asked one step easier. */
const FADED_DAYS = 14;
/** Of a stop's words, one in this many at most is chosen, and as many are completed: at least half are typed. */
const HELPED_SHARE = 4;

const lettersIn = (word: string) => word.replace(/[^a-z]/gi, "").length;
const leastStep = (word: string): Step => (lettersIn(word) <= SHORT ? 1 : 0);
/** The easiest way a word is ever asked. */
export const easiest = (word: string): Ask => ASKS[leastStep(word)];

/** Where a word starts, before the learner's answers say more. */
export function firstStep(word: string): Step {
  const letters = lettersIn(word);
  return letters <= SHORT ? 2 : letters < LONG ? 1 : 0;
}

/**
 * Where an answer takes a word. `whole`: it was asked to be typed whole. Typed alone, it stays there;
 * completed, it goes one step up; helped, it stays; forgotten, it goes one step down from where it was asked.
 */
export function stepAfter(word: string, step: Step, how: How, whole: boolean): Step {
  if (how === "alone" || how === "slip") return 2;
  if (how === "part") return Math.min(2, step + 1) as Step;
  if (how === "help") return step;
  return Math.max(leastStep(word), whole ? Math.min(step, 1) : 0) as Step;
}

/** Its step on a day this many days after its last answer. */
export const stepNow = (word: string, step: Step, days: number): Step =>
  days > FADED_DAYS ? (Math.max(leastStep(word), step - 1) as Step) : step;

/** What an Arabic speaker does not hear in a word, or writes another way: [what, which of its letters]. */
const TRAPS: readonly (readonly [RegExp, readonly number[]])[] = [
  [/([b-df-hj-np-tv-z])\1/g, [0, 1]],
  [/^(?:kn|wr|gn|ps)|^h(?=on|ei)/g, [0]],
  [/^wh/g, [1]],
  [/mb$|gn$|(?<=st)le$/g, [0, 1]],
  [/gh/g, [0, 1]],
  [/ph/g, [0, 1]],
  [/(?<=[a-z])ch(?=[nlr])|^ch(?=[aeor])/g, [1]],
  [/sc(?=[ei])/g, [1]],
  [/[ts]ion|cian/g, [0, 1]],
  [/[cst]ious|[ct]ial/g, [0, 1]],
  [/[ae]n(?:ce|cy|t)$|[ai]ble$|[ao]ry$/g, [0]],
  [/ei|ie|ea|ou|au|aw|ow|eu|oo|ue|ui|oa|eo|ai/g, [0, 1]],
  [/c(?=[eiy])/g, [0, 1]],
  [/(?<=[a-z])y(?=[a-z])/g, [0]],
];

/** How hard a word is to write: its letters, and one more for each place where they do not follow its sound. */
export const effort = (word: string): number => {
  const small = word.toLowerCase();
  return TRAPS.reduce((sum, [trap]) => sum + (small.match(trap)?.length ?? 0), lettersIn(word));
};

/**
 * The places of a word's hard letters, left out when it is completed: one to three, never the first letter.
 * Where the spelling does not follow the sound comes first, then the vowels, which an Arabic speaker mixes up most.
 */
export function hardLetters(word: string): number[] {
  const small = word.toLowerCase();
  const weights: number[] = Array.from(small, (letter, at) =>
    !/[a-z]/.test(letter) ? -1 : /[aeiou]/.test(letter) ? (at === small.length - 1 ? 1 : 2) : 0,
  );
  for (const [trap, at] of TRAPS)
    for (const match of small.matchAll(trap))
      for (const offset of at) weights[match.index + offset] = 3;
  weights[0] = -1;
  const count = lettersIn(word) <= 3 ? 1 : lettersIn(word) <= 7 ? 2 : 3;
  return weights
    .map((weight, at) => ({ weight, at }))
    .filter(({ weight }) => weight >= 0)
    .sort((a, b) => b.weight - a.weight || a.at - b.at)
    .slice(0, count)
    .map(({ at }) => at)
    .sort((a, b) => a - b);
}

/** The word with these letters in its empty places, in order; a place without one stays out. */
export const fillLetters = (word: string, places: readonly number[], letters: string): string =>
  Array.from(word)
    .map((letter, at) => {
      const place = places.indexOf(at);
      return place < 0 ? letter : (letters[place] ?? "");
    })
    .join("");

export interface AskedWord {
  word: string;
  step: Step;
}

/**
 * How each word of a stop is asked. Only so many can be chosen or completed: a word that fell from where it
 * started keeps its easier question first, then the harder one to write; the others go one step up.
 */
export function askEach(words: readonly AskedWord[]): Ask[] {
  const most = Math.floor(words.length / HELPED_SHARE);
  const steps = words.map((one) => one.step);
  const need = (at: number) => {
    const { word, step } = words[at]!;
    return effort(word) + (step < firstStep(word) ? 100 : 0);
  };
  const keep = (step: Step, count: number) =>
    steps
      .flatMap((one, at) => (one === step ? [at] : []))
      .sort((a, b) => need(b) - need(a) || a - b)
      .slice(count)
      .forEach((at) => (steps[at] = (step + 1) as Step));
  keep(0, most);
  keep(1, Math.max(1, most));
  return steps.map((step) => ASKS[step]);
}
