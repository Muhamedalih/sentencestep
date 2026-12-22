/** How much of one kind of content there is, and how much of it is free. */
export interface LibraryCount {
  all: number;
  free: number;
}

/** The published English library, counted for the subscribe pop-up (permission subscribePopupV2). */
export interface LibraryCounts {
  /** Lessons and stories. */
  lessons: LibraryCount;
  /** The word groups: the topics, and the parts of the words road where it is open. */
  words: LibraryCount;
  /** The reading texts and the series' episodes. */
  texts: LibraryCount;
}

/** The counts as they are kept: the parts of the words road («الأساس») apart, since they are a permission of their own. */
export interface LibraryTotals {
  lessons: LibraryCount;
  topics: LibraryCount;
  road: LibraryCount;
  texts: LibraryCount;
}

export interface CountedRow {
  id: string;
  is_free: boolean;
}

const isRoadPart = (row: CountedRow) => row.id.startsWith("core-");

function countRows(rows: readonly CountedRow[]): LibraryCount {
  return { all: rows.length, free: rows.filter((row) => row.is_free).length };
}

/** Exact figures, never rounded up. German rows (ids de-...) belong to the German course and are left out. */
export function buildLibraryTotals(rows: {
  lessons: readonly CountedRow[];
  words: readonly CountedRow[];
  texts: readonly CountedRow[];
}): LibraryTotals {
  const english = (list: readonly CountedRow[]) => list.filter((row) => !row.id.startsWith("de-"));
  const words = english(rows.words);
  return {
    lessons: countRows(english(rows.lessons)),
    topics: countRows(words.filter((row) => !isRoadPart(row))),
    road: countRows(words.filter(isRoadPart)),
    texts: countRows(english(rows.texts)),
  };
}

/** What Premium opens for this learner. Null when any kind is empty: the pop-up then says it in words. */
export function libraryFor(totals: LibraryTotals, roadOpen: boolean): LibraryCounts | null {
  const { lessons, topics, road, texts } = totals;
  const words = roadOpen ? { all: topics.all + road.all, free: topics.free + road.free } : topics;
  if (lessons.all === 0 || words.all === 0 || texts.all === 0) return null;
  return { lessons, words, texts };
}
