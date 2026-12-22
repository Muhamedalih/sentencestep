/**
 * How learners behaved BEFORE the new first visit (permission firstVisit), frozen on 2026-12-22 from the
 * live database, one row a day (Baghdad days), so Admin > Before and after has something to compare with
 * that can no longer change. The definitions are the ones report-queries.ts counts the days after with.
 */

/** The moment the new first visit was opened to everyone: everything from here on is «after». */
export const FIRST_VISIT_SINCE = "2026-12-22T04:00:00.000Z";

export interface VisitorDay {
  day: string;
  /** Browsers shown the first screen. */
  first: number;
  /** Chose a level. */
  level: number;
  /** Typed their first letter. */
  wrote: number;
  /** Reached the page that asks them to save their place. */
  save: number;
  /** Accounts made (from any page). */
  accounts: number;
}

/** 14 days: 8 to 21 December 2026. */
export const VISITORS_BEFORE: readonly VisitorDay[] = (
  [
    ["2026-12-08", 707, 287, 279, 236, 187],
    ["2026-12-09", 379, 181, 181, 147, 119],
    ["2026-12-10", 1867, 896, 821, 696, 540],
    ["2026-12-11", 2035, 1099, 1027, 893, 624],
    ["2026-12-12", 770, 349, 344, 298, 257],
    ["2026-12-13", 340, 128, 133, 120, 100],
    ["2026-12-14", 402, 161, 185, 185, 117],
    ["2026-12-15", 879, 444, 415, 376, 305],
    ["2026-12-16", 622, 264, 273, 241, 169],
    ["2026-12-17", 569, 254, 243, 222, 168],
    ["2026-12-18", 686, 348, 348, 285, 257],
    ["2026-12-19", 282, 119, 137, 129, 97],
    ["2026-12-20", 792, 369, 371, 323, 238],
    ["2026-12-21", 561, 269, 258, 228, 181],
  ] as const
).map(([day, first, level, wrote, save, accounts]) => ({
  day,
  first,
  level,
  wrote,
  save,
  accounts,
}));

export interface AccountDay {
  day: string;
  /** Accounts made that day, admins and editors left out. */
  accounts: number;
  /** Finished something real within 24 hours: a lesson (not the opening one), a story, a text or a word. */
  learned: number;
  /** Finished a word within 24 hours. */
  words: number;
  /** Practised the next day. */
  next: number;
  /** Practised on any of the three days after. */
  three: number;
  /** Paid within 7 days. */
  paid: number;
}

/** 18 days: 1 to 18 December 2026, each with the three days after it complete. */
export const ACCOUNTS_BEFORE: readonly AccountDay[] = (
  [
    ["2026-12-01", 60, 41, 19, 8, 8, 2],
    ["2026-12-02", 31, 22, 8, 4, 4, 1],
    ["2026-12-03", 44, 27, 16, 5, 5, 0],
    ["2026-12-04", 35, 24, 14, 0, 1, 0],
    ["2026-12-05", 221, 148, 76, 21, 21, 4],
    ["2026-12-06", 70, 51, 33, 13, 13, 0],
    ["2026-12-07", 138, 89, 49, 15, 15, 4],
    ["2026-12-08", 190, 127, 83, 21, 24, 6],
    ["2026-12-09", 119, 74, 40, 19, 19, 0],
    ["2026-12-10", 543, 399, 162, 68, 72, 7],
    ["2026-12-11", 636, 466, 216, 94, 98, 16],
    ["2026-12-12", 258, 186, 103, 35, 40, 7],
    ["2026-12-13", 100, 74, 38, 18, 22, 2],
    ["2026-12-14", 118, 92, 47, 38, 38, 1],
    ["2026-12-15", 306, 209, 95, 62, 64, 5],
    ["2026-12-16", 172, 100, 48, 33, 35, 1],
    ["2026-12-17", 171, 123, 66, 27, 28, 2],
    ["2026-12-18", 259, 183, 84, 53, 53, 0],
  ] as const
).map(([day, accounts, learned, words, next, three, paid]) => ({
  day,
  accounts,
  learned,
  words,
  next,
  three,
  paid,
}));

/** The last day of ACCOUNTS_BEFORE whose 7 days of paying were over when it was frozen. */
export const PAID_BEFORE_UNTIL = "2026-12-14";
