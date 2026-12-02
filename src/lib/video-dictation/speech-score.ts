/**
 * Reading a sentence aloud in a video lesson (the "videoShadowing" permission): how what the learner said
 * is compared with the sentence, word by word. The words come from a speech-to-text model (see
 * /api/video/speak); this file only lines them up with the sentence and scores them, so the tests can
 * read every rule.
 */

/**
 * How one word of the sentence was said: right, nearly right (a letter or two off), or not heard; "skip" is a
 * name or a sound the learner need not say (reading-skip.ts), left out of the score.
 */
export type WordMark = "ok" | "close" | "missed" | "skip";

export interface SpeechScore {
  /** One mark per word of the sentence, in order (the sentence split on spaces, as it is drawn). */
  marks: WordMark[];
  /** 0 to 100: right words count whole, nearly right ones half (skipped words do not count). */
  score: number;
  /** The sentence was said well enough to go on. */
  pass: boolean;
}

/** A score from this up passes. */
export const PASS_SCORE = 80;

const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** 0-99 as words ("42" -> "forty two"); larger numbers stay digits (both sides are treated alike). */
function numberWords(digits: string): string {
  const value = Number(digits);
  if (!Number.isInteger(value) || value < 0 || value > 99 || digits.length > 2) return digits;
  if (value < 20) return ONES[value] ?? digits;
  const ten = TENS[Math.floor(value / 10)] ?? "";
  const one = value % 10;
  return one === 0 ? ten : `${ten} ${ONES[one]}`;
}

/** One word as it is compared: lower case, no apostrophes or punctuation ("Don't," -> "dont"). */
export function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/'/g, "")
    .replace(/[^a-z0-9äöüßéèêáàâíìîóòôúùûñç]+/g, "");
}

/**
 * The words of a text as they are compared. Hyphens and slashes split words ("well-known" -> "well
 * known"), small numbers become words, and "%" / "&" are said.
 */
export function speechTokens(text: string): string[] {
  return text
    .replace(/%/g, " percent ")
    .replace(/&/g, " and ")
    .replace(/[-–—/]/g, " ")
    .split(/\s+/)
    .map(normalizeWord)
    .filter(Boolean)
    .flatMap((word) => (/^\d+$/.test(word) ? numberWords(word).split(" ") : [word]));
}

/** The letters' edit distance between two words. */
function editDistance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, at) => at);
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = row[0] ?? 0;
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const above = row[j] ?? 0;
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(above + 1, (row[j - 1] ?? 0) + 1, diagonal + cost);
      diagonal = above;
    }
  }
  return row[b.length] ?? Math.max(a.length, b.length);
}

/** How a heard word stands against a word of the sentence: the same, nearly the same, or another word. */
export function wordMatch(target: string, heard: string): "ok" | "close" | null {
  if (target === heard) return "ok";
  // A short word must be said exactly ("a" is not "the"); a longer one may be a letter or two off
  // ("book" / "books", "travelled" / "traveled").
  const longest = Math.max(target.length, heard.length);
  if (Math.min(target.length, heard.length) < 3) return null;
  const distance = editDistance(target, heard);
  if (distance <= (longest >= 6 ? 2 : 1)) return "close";
  return null;
}

/**
 * Lines up the heard words with the sentence's words (the fewest skips and swaps) and marks each word of
 * the sentence. Extra words the learner said (a restart, an "um") cost nothing.
 */
function alignMarks(target: string[], heard: string[]): WordMark[] {
  const rows = target.length;
  const cols = heard.length;
  // cost[i][j] (in tenths): the cheapest way to line up the first i sentence words with the first j heard words.
  const cost: number[][] = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let i = 1; i <= rows; i += 1) cost[i]![0] = i * 20;
  for (let j = 1; j <= cols; j += 1) cost[0]![j] = j * 5;
  for (let i = 1; i <= rows; i += 1) {
    for (let j = 1; j <= cols; j += 1) {
      const match = wordMatch(target[i - 1]!, heard[j - 1]!);
      const pair = match === "ok" ? 0 : match === "close" ? 6 : 22;
      cost[i]![j] = Math.min(
        cost[i - 1]![j - 1]! + pair,
        // A sentence word not said.
        cost[i - 1]![j]! + 20,
        // A heard word that is not in the sentence.
        cost[i]![j - 1]! + 5,
      );
    }
  }
  const marks: WordMark[] = new Array(rows).fill("missed");
  let i = rows;
  let j = cols;
  while (i > 0 && j > 0) {
    const match = wordMatch(target[i - 1]!, heard[j - 1]!);
    const pair = match === "ok" ? 0 : match === "close" ? 6 : 22;
    const here = cost[i]![j]!;
    if (here === cost[i - 1]![j - 1]! + pair) {
      marks[i - 1] = match ?? "missed";
      i -= 1;
      j -= 1;
    } else if (here === cost[i - 1]![j]! + 20) {
      i -= 1;
    } else {
      j -= 1;
    }
  }
  return marks;
}

/** How many compared words of the sentence the learner has to say (the skipped ones left out). */
export function wordsToRead(sentence: string, skip: readonly number[] = []): number {
  return sentence
    .split(/\s+/)
    .filter(Boolean)
    .reduce((sum, word, at) => sum + (skip.includes(at) ? 0 : speechTokens(word).length), 0);
}

/**
 * Scores what was heard against the sentence. The marks follow the sentence as it is drawn (split on
 * spaces), so a drawn word that holds two compared words ("well-known") takes the weaker of the two. The
 * drawn words at `skip` (names and sounds) are marked "skip" and left out; a sentence with nothing left to
 * say passes.
 */
export function scoreSpeech(
  sentence: string,
  heard: string,
  skip: readonly number[] = [],
): SpeechScore {
  const drawn = sentence.split(/\s+/).filter(Boolean);
  // Which drawn word each compared token belongs to.
  const owner: number[] = [];
  const tokens: string[] = [];
  drawn.forEach((word, at) => {
    if (skip.includes(at)) return;
    for (const token of speechTokens(word)) {
      tokens.push(token);
      owner.push(at);
    }
  });
  const tokenMarks = alignMarks(tokens, speechTokens(heard));
  const rank: Record<WordMark, number> = { skip: 3, ok: 2, close: 1, missed: 0 };
  const marks: WordMark[] = drawn.map((_, at) => (skip.includes(at) ? "skip" : "ok"));
  // A drawn word with nothing to say (a lone dash) stays "ok".
  tokenMarks.forEach((mark, at) => {
    const word = owner[at]!;
    if (rank[mark] < rank[marks[word]!]) marks[word] = mark;
  });
  const said = tokenMarks.reduce(
    (sum, mark) => sum + (mark === "ok" ? 1 : mark === "close" ? 0.5 : 0),
    0,
  );
  if (tokens.length === 0) return { marks, score: 100, pass: true };
  const score = Math.round((said / tokens.length) * 100);
  return { marks, score, pass: score >= PASS_SCORE };
}
