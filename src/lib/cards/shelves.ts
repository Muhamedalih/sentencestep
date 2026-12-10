/**
 * The saved words as «محفوظاتي» shows them: under the story or lesson each was saved from, the one
 * saved from last first. Pure and client-safe, so the grouping, the columns and the search are tested.
 */

/** What a story or lesson puts on its shelf, beside its words. */
export interface ShelfLesson {
  title: string;
  /** The title in the learner's language, when it has one. */
  supportTitle: string | null;
  level: number;
  /** An admin's picture for the lesson, or null for its drawing. */
  illustrationUrl: string | null;
  /** The title whose drawing the cover wears (a German story wears its English twin's). */
  coverTitle: string;
}

export interface ShelfWord {
  word: string;
  meaning: string;
  mode: "normal" | "stories";
  lessonId: string;
  lessonTitle: string;
  sentenceId: string | null;
  sentenceEn: string;
  /** The word's place in sentenceEn, split on white space. */
  wordIndex: number;
  isDue: boolean;
}

export interface Shelf {
  key: string;
  mode: "normal" | "stories";
  lessonId: string;
  lessonTitle: string;
  words: ShelfWord[];
}

export function shelfKey(mode: string, lessonId: string): string {
  return `${mode}:${lessonId}`;
}

/** Words (newest first) under their lessons, in the order the lessons first appear. */
export function shelveWords(words: readonly ShelfWord[]): Shelf[] {
  const shelves = new Map<string, Shelf>();
  for (const word of words) {
    const key = shelfKey(word.mode, word.lessonId);
    const shelf = shelves.get(key);
    if (shelf) shelf.words.push(word);
    else {
      shelves.set(key, {
        key,
        mode: word.mode,
        lessonId: word.lessonId,
        lessonTitle: word.lessonTitle,
        words: [word],
      });
    }
  }
  return [...shelves.values()];
}

/** Deals the shelves into `count` columns, each to the shortest so far; every entry keeps its place in the reading order. */
export function dealColumns(
  shelves: readonly Shelf[],
  count: number,
  wordsShown: number,
): { shelf: Shelf; order: number }[][] {
  const columns = Array.from({ length: Math.max(1, count) }, () => ({
    height: 0,
    items: [] as { shelf: Shelf; order: number }[],
  }));
  shelves.forEach((shelf, order) => {
    let target = columns[0]!;
    for (const column of columns) if (column.height < target.height) target = column;
    target.items.push({ shelf, order });
    // A cover with its title is about as tall as four words.
    target.height += 4 + Math.min(shelf.words.length, wordsShown);
  });
  return columns.map((column) => column.items);
}

/** The words whose spelling, meaning or lesson contains what was typed; an empty search keeps them all. */
export function searchWords(words: readonly ShelfWord[], query: string): ShelfWord[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...words];
  return words.filter((word) =>
    [word.word, word.meaning, word.lessonTitle].some((text) => text.toLowerCase().includes(needle)),
  );
}

/** The sentence in three parts, so the saved word can be drawn stronger; a place outside it marks nothing. */
export function splitAtWord(
  sentence: string,
  wordIndex: number,
): { before: string; word: string; after: string } {
  const words = sentence.split(/\s+/);
  const found = wordIndex >= 0 ? words[wordIndex] : undefined;
  if (!found) return { before: sentence, word: "", after: "" };
  const [, lead = "", core = found, trail = ""] =
    /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u.exec(found) ?? [];
  const before = words.slice(0, wordIndex).join(" ");
  const after = words.slice(wordIndex + 1).join(" ");
  return {
    before: `${before}${before ? " " : ""}${lead}`,
    word: core,
    after: `${trail}${after ? " " : ""}${after}`,
  };
}
