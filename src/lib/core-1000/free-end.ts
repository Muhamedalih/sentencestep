/** Letters from which a word is too long for one narrow step of the phone's small staircase. */
const LONG_WORD = 9;

export const hasLongWord = (words: readonly { word: string }[]): boolean =>
  words.some((one) => one.word.length >= LONG_WORD);

/**
 * A word that is not told yet: its first letter, then one mark for each letter still hidden. What is not
 * a letter (a hyphen, a space) stays as it is written.
 */
export function hiddenWord(word: string): { first: string; rest: ("letter" | string)[] } {
  const [first = "", ...rest] = Array.from(word);
  return { first, rest: rest.map((one) => (/\p{L}/u.test(one) ? "letter" : one)) };
}
