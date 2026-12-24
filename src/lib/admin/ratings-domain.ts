export type AppRatingStatus = "new" | "read" | "replied" | "archived";
export type RatingUserType = "member" | "guest";
/** "active" is everything not archived; "public" is what has been approved for the site. */
export type RatingsView = "active" | "archived" | "public";

export const APP_RATING_STATUSES: readonly AppRatingStatus[] = [
  "new",
  "read",
  "replied",
  "archived",
];

/** Ratings shown per page in Admin > Ratings. */
export const RATINGS_PAGE_SIZE = 25;

/**
 * Where a rating was given. "app" is everything about SentenceStep itself (the rating pop-up
 * after a Daily lesson or a Story, and Settings); "passages" is the one-time card after a learner's
 * first finished passage, "video" the one-time card after a learner's first finished video, "words"
 * the row of stars at the end of a «كلماتي» review, "rounds" the faces card after a round of four
 * words of Word Lists (a rating of the words section too, told apart by its lesson id).
 * They are listed and counted apart, and only the app's own ratings make the site's average.
 * "all" (the page's default since the console of 2026-12-24) is every one of them together.
 */
export type RatingsSource = "all" | "app" | "passages" | "series" | "video" | "words" | "rounds";

/**
 * Inside the "app" source, where in the app the rating was given: after a Daily lesson ("normal"),
 * after a Story ("stories") or in Settings. "all" is every app rating, which is what the site's average
 * is made of, so a section is only a closer look at part of it.
 */
export const RATINGS_SECTIONS = ["all", "normal", "stories", "settings"] as const;
export type RatingsSection = (typeof RATINGS_SECTIONS)[number];

/**
 * The language a rating was given in (permission germanTrack): a rating is German when the lesson, story,
 * passage or word group it followed is a German one (its id starts with "de-"); every other rating, the
 * Settings card included, is counted as English.
 */
export type RatingsLanguage = "de" | "en";

/** The language of a rating, from the id of what it followed. */
export function ratingLanguage(lessonId: string): RatingsLanguage {
  return lessonId.startsWith("de-") ? "de" : "en";
}

export interface RatingsFilter {
  source: RatingsSource;
  /** Only meaningful for the "app" source (it is "all" for the others). */
  section: RatingsSection;
  view: RatingsView;
  /** Only this many stars, or null for all. */
  stars: 1 | 2 | 3 | 4 | 5 | null;
  userType: RatingUserType | null;
  /** Only the ratings given about German content (its id starts with "de-"), only the rest (English), or null for both. */
  language: RatingsLanguage | null;
  /** Hide the ratings that came without a written comment (the default; `comments=all` shows them). */
  commentOnly: boolean;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parseSource(value: string | undefined): RatingsSource {
  return value === "app" ||
    value === "passages" ||
    value === "series" ||
    value === "video" ||
    value === "words" ||
    value === "rounds"
    ? value
    : "all";
}

function parseSection(value: string | undefined): RatingsSection {
  return (RATINGS_SECTIONS as readonly string[]).includes(value ?? "")
    ? (value as RatingsSection)
    : "all";
}

/** Reads Admin > Ratings' query string; anything unrecognised falls back to the default view. */
export function parseRatingsFilter(params: RawParams): RatingsFilter {
  const view = first(params.view);
  const stars = Number(first(params.stars));
  const userType = first(params.type);
  const lang = first(params.lang);
  const page = Number(first(params.page));
  const source = parseSource(first(params.source));

  return {
    source,
    section: source === "app" ? parseSection(first(params.section)) : "all",
    view: view === "archived" || view === "public" ? view : "active",
    stars:
      Number.isInteger(stars) && stars >= 1 && stars <= 5 ? (stars as 1 | 2 | 3 | 4 | 5) : null,
    userType: userType === "member" || userType === "guest" ? userType : null,
    language: lang === "de" || lang === "en" ? lang : null,
    commentOnly: first(params.comments) !== "all",
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

/** The query-string form of a filter — what the page's links and pager keep when one part changes. */
export function ratingsFilterParams(filter: RatingsFilter): Record<string, string | undefined> {
  return {
    source: filter.source === "all" ? undefined : filter.source,
    section: filter.source === "app" && filter.section !== "all" ? filter.section : undefined,
    view: filter.view === "active" ? undefined : filter.view,
    stars: filter.stars ? String(filter.stars) : undefined,
    type: filter.userType ?? undefined,
    lang: filter.language ?? undefined,
    comments: filter.commentOnly ? undefined : "all",
  };
}

export interface RatingsSummary {
  count: number;
  /** Mean out of 5 to one decimal, or null with no ratings. */
  average: number | null;
  /** Ratings per star, index 0 = 1 star ... index 4 = 5 stars. */
  perStar: [number, number, number, number, number];
}

/** Folds the per-star counts the database returns into the figures shown at the top of the page. */
export function summarizeDistribution(
  rows: readonly { rating: number; rating_count: number }[],
): RatingsSummary {
  const perStar: RatingsSummary["perStar"] = [0, 0, 0, 0, 0];
  for (const row of rows) {
    if (Number.isInteger(row.rating) && row.rating >= 1 && row.rating <= 5) {
      perStar[row.rating - 1]! += row.rating_count;
    }
  }
  const count = perStar.reduce((sum, n) => sum + n, 0);
  const total = perStar.reduce((sum, n, index) => sum + n * (index + 1), 0);
  return {
    count,
    average: count === 0 ? null : Math.round((total / count) * 10) / 10,
    perStar,
  };
}
