/**
 * The tabs of the one Words page («الكلمات», the wordsPage permission): Topics (the Word Lists
 * library), Core («كلمات الموقع الأساسية»), Map and Series, all views of the page `/learn/word-lists`.
 * The words saved with the star are not here: they live in «محفوظاتي» (/learn/saved). A tab is only offered when the learner has what it shows. Pure and
 * client-safe.
 */

export const WORDS_TABS = ["groups", "core", "map", "series"] as const;
export type WordsTab = (typeof WORDS_TABS)[number];

/** What the learner has: the Core tab needs the words bank. */
export interface WordsTabAvailability {
  core: boolean;
  /** The Map tab (the wordsMap permission, a signed-in learner): it takes the Core tab's place, so Core is not offered with it. */
  map?: boolean;
  /** The series words (the seriesWords permission, a signed-in learner). */
  series?: boolean;
}

/** The tabs to draw, in order. Topics is always there; with nothing else to show the page has no tabs at all (see `showsTabs`). */
export function availableTabs(available: WordsTabAvailability): WordsTab[] {
  return [
    "groups",
    ...(available.map ? (["map"] as const) : available.core ? (["core"] as const) : []),
    ...(available.series ? (["series"] as const) : []),
  ];
}

/** A bar of one tab is not a bar. */
export function showsTabs(available: WordsTabAvailability): boolean {
  return availableTabs(available).length > 1;
}

/** Where a tab leads. */
export function tabHref(tab: WordsTab): string {
  if (tab === "core") return "/learn/word-lists?tab=core";
  if (tab === "map") return "/learn/word-lists?tab=map";
  if (tab === "series") return "/learn/word-lists?tab=series";
  return "/learn/word-lists";
}

/**
 * Which view of `/learn/word-lists` a `?tab=` asks for: Core when it says so and the learner has it,
 * otherwise Topics (also for any other value).
 */
export function parseListsTab(
  value: unknown,
  available: WordsTabAvailability,
): "groups" | "core" | "map" | "series" {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "map" && available.map) return "map";
  if (raw === "series" && available.series) return "series";
  return raw === "core" && available.core && !available.map ? "core" : "groups";
}
