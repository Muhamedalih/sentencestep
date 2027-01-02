import type { Ask } from "@/lib/words-final/ask";

/**
 * The order of a lesson, a review stop and a stage exam (permission wordsFinal), and what a wrong answer
 * adds to it. Pure and client-safe.
 */

export type FinalStep =
  /** After days away: about how many words are still known. */
  | "welcome"
  /** An old word: typed from memory, with help to ask for, or in a stop as `ask` says. */
  | "back"
  | "meet"
  | "ask"
  | "match"
  /** A new word written while it stands there, before the exam hides it (permission wordsTypedFirst). */
  | "copy"
  | "cover"
  /** An exam's word: no help. */
  | "type"
  /** A missed exam word: its letters in order, before it is typed again. */
  | "letters"
  | "end";

export interface FinalCard {
  step: FinalStep;
  wordId: string;
  /** Asked in pictures when there are enough. */
  pics?: boolean;
  /** The word stands missing in its sentence instead of being heard. */
  gap?: boolean;
  /** A second go, after a miss. */
  again?: boolean;
  /** In a stop: how the word is asked, and the easiest way it may come back after a miss. */
  ask?: Ask;
  least?: Ask;
  /** It was missed when it was typed whole: it comes back with its first letters there. */
  lead?: boolean;
}

export const NO_WORD = "";
const plain = (step: FinalStep): FinalCard => ({ step, wordId: NO_WORD });

/** The order the new words are met in (two that belong together do not follow each other), and typed in. */
const MEET: Record<number, readonly number[]> = { 4: [0, 2, 1, 3], 5: [0, 3, 2, 4, 1] };
const TYPE: Record<number, readonly number[]> = {
  3: [1, 0, 2],
  4: [2, 0, 3, 1],
  5: [2, 0, 3, 1, 4],
};

/** The new words in the order they are met. */
const metOrder = (fresh: readonly string[]): string[] =>
  (MEET[fresh.length] ?? fresh.map((_id, at) => at)).map((at) => fresh[at]!);

/** Each new word is asked only after another one was met. */
function learnCards(fresh: readonly string[]): FinalCard[] {
  const order = metOrder(fresh);
  const cards: FinalCard[] = [];
  order.forEach((wordId, at) => {
    cards.push({ step: "meet", wordId });
    const before = order[at - 1];
    if (before !== undefined)
      cards.push({ step: "ask", wordId: before, ...(at > 1 ? { pics: true } : {}) });
  });
  const last = order.at(-1);
  if (last !== undefined) cards.push({ step: "ask", wordId: last });
  return cards;
}

/** The writing exam over the lesson's words: its cover, the words, its result. */
export function examCards(fresh: readonly string[]): FinalCard[] {
  const met = metOrder(fresh);
  const order = (TYPE[fresh.length] ?? met.map((_id, at) => at)).map((at) => met[at]!);
  return [
    plain("cover"),
    ...order.map((wordId): FinalCard => ({ step: "type", wordId })),
    plain("end"),
  ];
}

export function lessonCards({
  old,
  fresh,
  welcome,
  match,
  typedFirst = false,
}: {
  old: readonly string[];
  fresh: readonly string[];
  welcome: boolean;
  /** There are enough words to match. */
  match: boolean;
  /** All the new words are written once while they stand there, in the order they were met. */
  typedFirst?: boolean;
}): FinalCard[] {
  return [
    ...(welcome && old.length > 0 ? [plain("welcome")] : []),
    ...old.map((wordId): FinalCard => ({ step: "back", wordId })),
    ...learnCards(fresh),
    ...(match ? [plain("match")] : []),
    ...(typedFirst ? metOrder(fresh).map((wordId): FinalCard => ({ step: "copy", wordId })) : []),
    ...examCards(fresh),
  ];
}

/** A word of a stop, and how it is asked. */
export interface StopWord {
  id: string;
  ask: Ask;
  least: Ask;
}

/** `b` spread evenly among `a`, which opens. */
function spread<T>(a: readonly T[], b: readonly T[]): T[] {
  if (a.length === 0) return [...b];
  return a.flatMap((one, at) => [
    one,
    ...b.slice(
      Math.floor((at * b.length) / a.length),
      Math.floor(((at + 1) * b.length) / a.length),
    ),
  ]);
}

/**
 * A review stop, or ten more words: it opens with a word typed whole, and the easier questions stand
 * between the others. A word chosen first comes back at the end of the stop for its hard letters.
 */
export function stopCards(words: readonly StopWord[], { cover }: { cover: boolean }): FinalCard[] {
  const card = ({ id, ask, least }: StopWord): FinalCard => ({
    step: "back",
    wordId: id,
    ask,
    least,
  });
  const of = (ask: Ask) => words.filter((one) => one.ask === ask).map(card);
  const whole = of("write");
  const chosen = of("choose");
  // The last words typed whole wait for the end, so it is not one completed word after another.
  const kept = Math.max(0, Math.min(chosen.length - 1, whole.length - 2));
  const helped = spread(chosen, of("complete"));
  return [
    ...(cover ? [plain("cover")] : []),
    ...spread(whole.slice(0, whole.length - kept), helped),
    ...spread(
      chosen.map((one): FinalCard => ({ ...one, ask: "complete" })),
      whole.slice(whole.length - kept),
    ),
    plain("end"),
  ];
}

/**
 * How a stop's word comes back after a miss: one step easier each time, until there is none. A word typed
 * whole is typed whole again, with its first letters there: only a second miss asks for its hard letters.
 */
function easier({ ask, least, again, lead }: FinalCard): Pick<FinalCard, "ask" | "lead"> | null {
  if (ask === "write") return lead ? { ask: "complete", lead } : { ask, lead: true };
  if (ask !== "complete" || lead) return null;
  return least === "choose" ? { ask: "choose" } : again ? null : { ask };
}

/** A word missed at this card is asked again before the end. */
export const comesBack = (card: FinalCard): boolean =>
  card.ask ? easier(card) !== null : !card.again;
/** Screens between a stop's missed word and its second go. */
const SOON = 3;

/** A stage's exam: the first half from the sound, the second half in sentences. */
export function stageExamCards(words: readonly string[]): FinalCard[] {
  const half = Math.ceil(words.length / 2);
  return [
    plain("cover"),
    ...words.map((wordId, at): FinalCard => ({
      step: "type",
      wordId,
      ...(at >= half ? { gap: true } : {}),
    })),
    plain("end"),
  ];
}

/** Times a word can be typed in one exam: its answer, the correction, and one more. */
const EXAM_GOES = 3;

/** An exam's word missed at this card is typed once more in this same exam. */
export const typedAgain = (queue: readonly FinalCard[], card: FinalCard): boolean =>
  !card.again ||
  queue.filter((one) => one.step === "type" && one.wordId === card.wordId).length < EXAM_GOES;

const insert = (queue: readonly FinalCard[], at: number, card: FinalCard): FinalCard[] => [
  ...queue.slice(0, at),
  card,
  ...queue.slice(at),
];

const endOf = (queue: readonly FinalCard[]) => queue.findIndex((card) => card.step === "end");
/** Where a lesson's old words are typed again: after the exam and everything it put right. */
function closing(queue: readonly FinalCard[]): number {
  let at = endOf(queue);
  while (at > 0 && queue[at - 1]!.step === "back" && queue[at - 1]!.again) at--;
  return at;
}

/**
 * The queue after a wrong answer at `at`. An old word is typed again at the end of the lesson it opened,
 * right before the result; in a stop it comes back three screens later, asked in an easier way. A question
 * comes back three screens later, always before the words are written. In a lesson's exam a missed word gets
 * its letters and is typed again after the others; in a stage's exam it is typed again at the end.
 */
export function afterMiss(
  queue: readonly FinalCard[],
  at: number,
  exam: "lesson" | "stage",
): FinalCard[] {
  const card = queue[at];
  if (!card) return [...queue];
  if (card.ask) {
    const next = easier(card);
    if (next === null) return [...queue];
    return insert(queue, Math.min(at + SOON, endOf(queue)), { ...card, ...next, again: true });
  }
  // Missed again on its second go: it was shown twice, and it comes back another day.
  if (card.step === "back")
    return card.again ? [...queue] : insert(queue, endOf(queue), { ...card, again: true });
  if (card.step === "ask") {
    if (card.again) return [...queue];
    const limit = queue.findIndex(
      (one, i) => i > at && (one.step === "copy" || one.step === "cover"),
    );
    return insert(queue, Math.min(at + 3, limit < 0 ? queue.length : limit), {
      ...card,
      again: true,
    });
  }
  if (card.step === "type") {
    const again: FinalCard = { ...card, again: true };
    // Written wrong again although it was just shown: once more at the end, then it waits for its next day.
    if (!typedAgain(queue, card)) return [...queue];
    if (exam === "stage" || card.again) return insert(queue, closing(queue), again);
    const first = queue.findIndex((one, i) => i > at && one.step === "type" && one.again);
    const withLetters = insert(queue, first < 0 ? closing(queue) : first, {
      step: "letters",
      wordId: card.wordId,
    });
    return insert(withLetters, closing(withLetters), again);
  }
  return [...queue];
}
