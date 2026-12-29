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
  /** How many of `lessons` are stories, and how many of `texts` are episodes of a series. */
  stories: number;
  episodes: number;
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
  lessons: readonly (CountedRow & { mode: string })[];
  words: readonly CountedRow[];
  texts: readonly CountedRow[];
  /** The ids of the series' episodes among `texts` (SERIES_PASSAGE_IDS). */
  episodeIds: readonly string[];
}): LibraryTotals {
  const english = <Row extends CountedRow>(list: readonly Row[]) =>
    list.filter((row) => !row.id.startsWith("de-"));
  const words = english(rows.words);
  const episodeIds = new Set(rows.episodeIds);
  return {
    lessons: countRows(english(rows.lessons)),
    topics: countRows(words.filter((row) => !isRoadPart(row))),
    road: countRows(words.filter(isRoadPart)),
    texts: countRows(english(rows.texts)),
    stories: english(rows.lessons).filter((row) => row.mode === "stories").length,
    episodes: english(rows.texts).filter((row) => episodeIds.has(row.id)).length,
  };
}

/** What Premium opens for this learner. Null when any kind is empty: the pop-up then says it in words. */
export function libraryFor(totals: LibraryTotals, roadOpen: boolean): LibraryCounts | null {
  const { lessons, topics, road, texts } = totals;
  const words = roadOpen ? { all: topics.all + road.all, free: topics.free + road.free } : topics;
  if (lessons.all === 0 || words.all === 0 || texts.all === 0) return null;
  return { lessons, words, texts };
}
