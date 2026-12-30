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
/** Of a stop's words, one in this many at most is chosen, and as many are completed: most are typed whole. */
const HELPED_SHARE = 5;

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

/** What was typed for a word with empty places. */
export interface Filled {
  /** What the field keeps of it. */
  text: string;
  /** The letters in the empty places, in order. */
  letters: string;
  /** Every place has its right letter. */
  right: boolean;
}

/**
 * Reads what is typed for a word with empty places. Some type only the missing letters, some the whole word
 * from its start, some go on through the letters that stand there already: all of them are right, and a
 * letter only ever goes into its own place. `from`: this many missing letters were there before the typing,
 * and whoever types the whole word may start it again after them.
 */
export function fillPlaces(
  word: string,
  places: readonly number[],
  typed: string,
  from = 0,
): Filled {
  const text = lettersOnly(typed);
  const read = readPlaces(word, places, text);
  const stood = places.slice(0, from).map((at) => word[at]!.toLowerCase());
  if (read.sure || from === 0 || text.length <= from || !text.startsWith(stood.join("")))
    return read;
  const again = readPlaces(word, places, text.slice(from));
  return again.sure ? again : read;
}

const lettersOnly = (text: string) => text.toLowerCase().replace(/[^\p{L}]/gu, "");

function readPlaces(
  word: string,
  places: readonly number[],
  text: string,
): Filled & { sure: boolean } {
  const small = Array.from(word.toLowerCase());
  const target = places.map((at) => small[at]).join("");
  const isLetter = (at: number) => /\p{L}/u.test(small[at]!);
  const filled = (at: number) => places.filter((place) => place < at).length;
  // Where the typing may stand in the word, and whether a letter that stood there was typed on the way.
  let stands = new Map<number, boolean>([[0, false]]);
  let right = 0;
  let used = 0;
  for (; used < text.length && right < places.length; used++) {
    const next = new Map<number, boolean>();
    for (const [from, shown] of stands)
      for (let at = from; at < small.length; at++) {
        const place = places.includes(at);
        if (small[at] === text[used]) next.set(at + 1, shown || !place);
        if (place) break;
      }
    if (next.size === 0) break;
    stands = next;
    right = Math.max(right, ...[...stands.keys()].map(filled));
  }
  if (right === places.length || used === text.length)
    return {
      text: text.slice(0, used),
      letters: target.slice(0, right),
      right: right === places.length,
      sure: true,
    };
  // A wrong letter: from here on each letter has the next place, but for those that stand in the word already.
  let at = Math.max(...stands.keys());
  let shown = stands.get(at)!;
  let letters = target.slice(0, filled(at));
  for (; used < text.length; used++) {
    while (at < small.length && !isLetter(at)) at++;
    const place = places.find((one) => one >= at);
    if (place === undefined) break;
    const stood = at < place && small[at] === text[used];
    if (stood && (shown || small[place] !== text[used])) shown = true;
    else if (at === place || !shown || small[place] === text[used]) {
      letters += text[used];
      at = place;
    }
    at++;
  }
  return {
    text: text.slice(0, used),
    letters: letters.length < right ? target.slice(0, right) : letters,
    right: letters === target,
    sure: false,
  };
}

/** The first letters a missed word shows when it comes back to be typed whole: about a third of it. */
export const leadOf = (word: string): string =>
  word.slice(0, Math.max(1, Math.round(lettersIn(word) / 3)));

/** Whoever types the whole word after the first letters that stand there is not told it is wrong. */
export const withoutLead = (word: string, lead: string, typed: string): string => {
  const small = typed.toLowerCase();
  const twice = (lead + lead).toLowerCase();
  return lead && small.startsWith(twice) && !word.toLowerCase().startsWith(small)
    ? typed.slice(lead.length)
    : typed;
};

/** What stands on the line meanwhile: the first letters, once, until they have all been typed again. */
export const shownWithLead = (word: string, lead: string, typed: string): string => {
  const small = typed.toLowerCase();
  const start = lead.toLowerCase();
  const more = small.slice(start.length);
  const starts = small.startsWith(start) && more !== "" && start.startsWith(more);
  return starts && !word.toLowerCase().startsWith(small) ? lead : typed;
};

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
