/**
 * Reading a sentence aloud in a video lesson (the "videoMic" permission): which words the learner does NOT
 * have to say. A speech-to-text model writes names and odd words its own way ("Zorblax", "Saoirse") or
 * drops sounds altogether ("ah", "mm", "ooh"), so those words would always count as missed. They are
 * shown faded instead and left out of the score.
 *
 * A word is skipped when it is
 *  - a sound, not a word: ah, oh, ooh, uh, um, mm, hmm, huh, er, eh, shh, ugh, aww, haha, and any word
 *    with a letter held three times or more (sooo, nooo, mmmm);
 *  - a magic word: abracadabra, alakazam, hocus, pocus, shazam, bibbidi, bobbidi;
 *  - a name: written with a capital inside the sentence (not after . ! ?) and not a common English word
 *    (Kiki, Benjamin, Zorblax; Mark, Will, Paris stay), or a first name or surname at the start of a
 *    sentence (Sarah, Don), or a name the same video already showed inside a sentence (Kiki).
 * Small words are never skipped by the lists (they hold only the frequent words, so "putt" or "plum" are
 * missing), nor are words in capitals (GPS, shouting), contractions (don't), titles (Mr.), numbers, "I"
 * or "A". A hyphenated word is skipped only when every part of it is (uh-huh, Jean-Luc).
 *
 * The word lists live in english-words.data.ts and are read on the server only (reading-skip-server.ts);
 * this file takes them as sets so the tests can give their own.
 */

export interface WordLists {
  /** Everyday English words, lower case. */
  common: ReadonlySet<string>;
  /** First names and surnames, lower case (a word is in one list only). */
  names: ReadonlySet<string>;
}

const SOUNDS = new Set([
  "ah",
  "aah",
  "aha",
  "oh",
  "ohh",
  "ooh",
  "oo",
  "uh",
  "um",
  "umm",
  "hm",
  "hmm",
  "mm",
  "mhm",
  "er",
  "erm",
  "eh",
  "huh",
  "ha",
  "hah",
  "haha",
  "heh",
  "hehe",
  "aw",
  "aww",
  "ew",
  "eww",
  "ugh",
  "argh",
  "gah",
  "shh",
  "psst",
  "tsk",
  "hmph",
  "phew",
  "whoa",
  "woah",
  "ow",
  "ahem",
  "la",
  "ope",
]);

/** Said as words, so never skipped. */
const TITLES = new Set(["mr", "mrs", "ms", "dr", "st", "jr", "sr"]);

const MAGIC = new Set([
  "abracadabra",
  "alakazam",
  "hocus",
  "pocus",
  "shazam",
  "bibbidi",
  "bobbidi",
]);

/** A sound written out (ahh, ohhh, hmmmm, hahaha) or a word held long (sooo, nooo). */
function isSound(word: string): boolean {
  if (SOUNDS.has(word)) return true;
  if (/(.)\1\1/.test(word)) return true;
  return /^(a+h+|o+h+|o{2,}h*|u+h+|u+m+|h+m+|m{2,}|m+h+m+|e+r+m+|e+h+|a+w+|e+w+|u+g+h+|s+h+|(ha)+h?|(he){2,}h?)$/.test(
    word,
  );
}

/** The forms a word may be found under in a list of base words (stopped -> stop, cities -> city). */
function forms(word: string): string[] {
  const out = [word];
  const add = (base: string) => {
    if (base.length >= 2) out.push(base);
  };
  if (word.endsWith("ies")) add(`${word.slice(0, -3)}y`);
  if (word.endsWith("ied")) add(`${word.slice(0, -3)}y`);
  if (word.endsWith("es")) add(word.slice(0, -2));
  if (word.endsWith("s")) add(word.slice(0, -1));
  if (word.endsWith("ed")) {
    add(word.slice(0, -2));
    add(word.slice(0, -1));
  }
  if (word.endsWith("ing")) {
    add(word.slice(0, -3));
    add(`${word.slice(0, -3)}e`);
  }
  for (const end of ["ly", "er", "est", "ness", "ful", "less", "ment"]) {
    if (word.endsWith(end)) add(word.slice(0, -end.length));
  }
  // A doubled last letter before the ending (stopped, running, bigger).
  for (const base of out.slice(1)) {
    if (/([b-df-hj-np-tv-z])\1$/.test(base)) out.push(base.slice(0, -1));
  }
  return out;
}

function isCommon(word: string, lists: WordLists): boolean {
  return forms(word).some((form) => lists.common.has(form));
}

/** Where a word stands, and the names the same video already showed. */
export interface WordPlace {
  /** The first word of the sentence, or the first after . ! or ?: a capital says nothing there. */
  start: boolean;
  /** Lower-case names found inside sentences of the same video. */
  lessonNames?: ReadonlySet<string>;
}

/** The letters of a word, without the punctuation around it or a possessive ('s). */
function coreOf(raw: string): string {
  return raw
    .replace(/[’‘`´]/g, "'")
    .replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "")
    .replace(/^'+|'+$/g, "")
    .replace(/'s$/i, "");
}

/** Whether one part of a word (no spaces, no hyphens) may be left unsaid. */
function skipPart(raw: string, lists: WordLists, place: WordPlace): boolean {
  const core = coreOf(raw);
  if (!/^[A-Za-z]+$/.test(core)) return false;
  const lower = core.toLowerCase();
  if (isSound(lower) || MAGIC.has(lower)) return true;
  // Small words, words in capitals (GPS, shouting), "I" and "A", titles.
  if (core.length < 2 || core === core.toUpperCase() || TITLES.has(lower)) return false;
  if (!/^[A-Z]/.test(core)) return false;
  if (isCommon(lower, lists)) return false;
  // The lists miss many short everyday words ("the Sun", "Mountain Dew"): a short one is a name only when
  // the name lists hold it (Don, Tom).
  if (core.length <= 3 && !lists.names.has(lower)) return false;
  if (!place.start) return true;
  return lists.names.has(lower) || (place.lessonNames?.has(lower) ?? false);
}

/** Whether a word of the sentence as it is drawn (split on spaces) may be left unsaid. */
export function skipWord(word: string, lists: WordLists, place: WordPlace): boolean {
  const parts = word.split(/[-–—/]/).filter((part) => /[A-Za-z0-9]/.test(part));
  return parts.length > 0 && parts.every((part) => skipPart(part, lists, place));
}

/** The places (in the sentence split on spaces) of the words that may be left unsaid. */
export function readingSkips(
  sentence: string,
  lists: WordLists,
  lessonNames?: ReadonlySet<string>,
): number[] {
  const words = sentence.split(/\s+/).filter(Boolean);
  return words.flatMap((word, at) => {
    const start = at === 0 || /[.!?]["”’)]*$/.test(words[at - 1]!);
    return skipWord(word, lists, { start, lessonNames }) ? [at] : [];
  });
}

/**
 * The names a video shows inside its sentences (Kiki in "I told Kiki."), so the same name is skipped at
 * the start of a sentence too ("Kiki, wait!").
 */
export function lessonNames(sentences: readonly string[], lists: WordLists): Set<string> {
  const names = new Set<string>();
  for (const sentence of sentences) {
    const words = sentence.split(/\s+/).filter(Boolean);
    for (const at of readingSkips(sentence, lists)) {
      const core = coreOf(words[at]!);
      if (/^[A-Z][a-z]/.test(core) && !isSound(core.toLowerCase())) names.add(core.toLowerCase());
    }
  }
  return names;
}
