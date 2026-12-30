import { SAME_SENSE } from "@/data/word-lists/same-sense";
import { confusableWith } from "@/lib/core-1000/confusable";
import type { CoreWord, WordsRoad } from "@/lib/core-1000/model";
import { stageWords } from "@/lib/core-1000/next-meanings";
import type { OldWord } from "@/lib/words-final/pick";
import { hashSeed, seededShuffle } from "@/lib/word-ladder/random";

/**
 * The words around an old word (permission wordsFinal): those so close in meaning that writing one of them
 * is not a mistake, and the three it stands among when it is chosen. Server only: it reads every meaning
 * of the road.
 */

const closeTo = new Map<string, Set<string>>();
for (const line of SAME_SENSE) {
  const group = line.split(" ");
  for (const word of group) {
    const close = closeTo.get(word) ?? new Set();
    group.forEach((other) => other !== word && close.add(other));
    closeTo.set(word, close);
  }
}

/** Words a learner may write for this one while they know what it means. */
export function sameSense(word: string, core: CoreWord | null): string[] {
  const all = new Set([
    ...(closeTo.get(word) ?? []),
    ...(core === null ? [] : confusableWith({ word, home: core.home })),
  ]);
  all.delete(word);
  return [...all];
}

/** Wrong choices beside a word. */
const WRONG = 3;
/** Kinds of word their endings give away, so that the choices are of one kind as far as can be told. */
const ENDINGS: readonly (readonly [string, RegExp])[] = [
  ["adverb", /ly$/],
  ["adjective", /(?:ous|ive|al|ful|less|able|ible|ic|ent|ant|ary)$/],
  ["noun", /(?:tion|sion|ment|ness|ity|ance|ence|ship|ism|ure|er|or|ist)$/],
];
function kindOf(word: string, arabic: string): string {
  // An Arabic verb is given in its present form, which opens with this letter.
  if (/^ي/.test(arabic)) return "verb";
  return ENDINGS.find(([, ending]) => ending.test(word))?.[0] ?? "noun";
}

/**
 * The four words an old word is chosen among: itself and three others of the learner's lessons, of its own
 * part first, then of its stage and of the one before; of the same kind and about as long. None is close to
 * it in meaning, and none is asked in the same stop, or its spelling would be given away. Null when there
 * are not enough.
 */
export function choicesFor(
  one: OldWord,
  asked: ReadonlySet<string>,
  road: WordsRoad,
): string[] | null {
  if (!one.road) return null;
  const { stage, part, core } = one.road;
  const near = [road.stages[stage - 1]!, ...road.stages.slice(Math.max(0, stage - 2), stage - 1)];
  const words = near.flatMap(stageWords).map(({ word, ar, stage: at, part: in_ }) => ({
    word: word.toLowerCase(),
    label: word,
    ar,
    at,
    in: in_,
  }));
  const self = words.find(({ word }) => word === one.word);
  if (!self) return null;
  const close = new Set(sameSense(one.word, core));
  const kind = kindOf(one.word, self.ar);
  const cost = (other: (typeof words)[number]) =>
    (kindOf(other.word, other.ar) === kind ? 0 : 8) +
    Math.abs(other.word.length - one.word.length) +
    (other.at === stage && other.in === part ? 0 : 2) +
    // Which of the equal ones: another for every word, always the same for this one.
    (hashSeed(`${one.word}:${other.word}`) % 100) / 100;
  const others = words
    .filter(
      (other) =>
        other.word !== one.word &&
        !close.has(other.word) &&
        !asked.has(other.word) &&
        // A part the road has not reached yet by this word's lesson is not the learner's.
        (other.at < stage || other.in <= part),
    )
    .map((other) => ({ label: other.label, cost: cost(other) }))
    .sort((a, b) => a.cost - b.cost)
    .slice(0, WRONG)
    .map((other) => other.label);
  return others.length < WRONG
    ? null
    : seededShuffle([self.label, ...others], `choose:${one.word}`);
}
