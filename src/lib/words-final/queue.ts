/**
 * The order of a lesson, a review stop and a stage exam (permission wordsFinal), and what a wrong answer
 * adds to it. Pure and client-safe.
 */

export type FinalStep =
  /** After days away: about how many words are still known. */
  | "welcome"
  /** An old word, typed from memory; help can be asked for. */
  | "back"
  | "meet"
  | "ask"
  | "match"
  | "cover"
  /** An exam's word: no help. */
  | "type"
  /** A missed exam word: its letters in order, before it is typed again. */
  | "letters"
  | "end"
  /** After a stop's result: a whole sentence of the learner's own words. */
  | "sentence";

export interface FinalCard {
  step: FinalStep;
  wordId: string;
  /** Asked in pictures when there are enough. */
  pics?: boolean;
  /** The word stands missing in its sentence instead of being heard. */
  gap?: boolean;
  /** A second go, after a miss. */
  again?: boolean;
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

/** Each new word is asked only after another one was met. */
function learnCards(fresh: readonly string[]): FinalCard[] {
  const order = (MEET[fresh.length] ?? fresh.map((_id, at) => at)).map((at) => fresh[at]!);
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
  const met = (MEET[fresh.length] ?? fresh.map((_id, at) => at)).map((at) => fresh[at]!);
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
}: {
  old: readonly string[];
  fresh: readonly string[];
  welcome: boolean;
  /** There are enough words to match. */
  match: boolean;
}): FinalCard[] {
  return [
    ...(welcome && old.length > 0 ? [plain("welcome")] : []),
    ...old.map((wordId): FinalCard => ({ step: "back", wordId })),
    ...learnCards(fresh),
    ...(match ? [plain("match")] : []),
    ...examCards(fresh),
  ];
}

/** A review stop: words in their sentences, with help. Ten more words are the same, heard. */
export function stopCards(
  words: readonly string[],
  { cover, gap, sentence }: { cover: boolean; gap: boolean; sentence: boolean },
) {
  return [
    ...(cover ? [plain("cover")] : []),
    ...words.map((wordId): FinalCard => ({ step: "back", wordId, ...(gap ? { gap } : {}) })),
    plain("end"),
    ...(sentence ? [plain("sentence")] : []),
  ];
}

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
 * The queue after a wrong answer at `at`. An old word is typed again right before the result: at the end of
 * the lesson it opened, or of its stop. A question comes back three screens later, always before the exam.
 * In a lesson's exam a missed word gets its letters and is typed again after the others; in a stage's exam
 * it is typed again at the end.
 */
export function afterMiss(
  queue: readonly FinalCard[],
  at: number,
  exam: "lesson" | "stage",
): FinalCard[] {
  const card = queue[at];
  if (!card) return [...queue];
  // Missed again on its second go: it was shown twice, and it comes back another day.
  if (card.step === "back")
    return card.again ? [...queue] : insert(queue, endOf(queue), { ...card, again: true });
  if (card.step === "ask") {
    if (card.again) return [...queue];
    const limit = queue.findIndex((one, i) => i > at && one.step === "cover");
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
