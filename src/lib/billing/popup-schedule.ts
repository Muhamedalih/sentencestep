/**
 * When the subscribe pop-up may open (permission subscribePopupV2), kept per account in this browser
 * only: the first opening of the site that day, after every word round, once a day after anything
 * else that was finished (a lesson, a story, a text, a video, a chapter), and three times a day at
 * most. From the site's own figures of 1 to 22 December 2026: the first time in a day brought twice
 * as many payments per showing as the second, and the fourth and later ones hardly any.
 */

export const POPUPS_PER_DAY = 3;

/** What the pop-up opens after: the site was opened, a word round ended, or anything else was finished. */
export const POPUP_MOMENTS = ["open", "words", "lesson"] as const;
export type PopupMoment = (typeof POPUP_MOMENTS)[number];

export function parsePopupMoment(value: string | null | undefined): PopupMoment | null {
  return POPUP_MOMENTS.find((moment) => moment === value) ?? null;
}

export interface PopupDay {
  /** The learner's own date, YYYY-MM-DD. */
  day: string;
  shown: number;
  /** Already shown today after a lesson, story, text, video or chapter. */
  lesson: boolean;
  /** Already shown today after a word round. */
  words: boolean;
}

/** The learner's own date (their device's clock), as YYYY-MM-DD. */
export function popupToday(now: Date): string {
  const two = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

/** What this browser remembers of today; a new day, or anything unreadable, starts from nothing. */
export function readPopupDay(stored: string | null, today: string): PopupDay {
  const fresh: PopupDay = { day: today, shown: 0, lesson: false, words: false };
  if (!stored) return fresh;
  try {
    const value = JSON.parse(stored) as Partial<PopupDay> | null;
    if (!value || value.day !== today) return fresh;
    const shown = Number(value.shown);
    return {
      day: today,
      shown: Number.isFinite(shown) && shown > 0 ? Math.floor(shown) : 0,
      lesson: value.lesson === true,
      words: value.words === true,
    };
  } catch {
    return fresh;
  }
}

export function popupMayShow(day: PopupDay, moment: PopupMoment): boolean {
  if (day.shown >= POPUPS_PER_DAY) return false;
  // Opening the site: the first thing of the day only, never after a finish already brought it.
  if (moment === "open") return day.shown === 0;
  return moment === "words" || !day.lesson;
}

export function afterPopupShown(day: PopupDay, moment: PopupMoment): PopupDay {
  return {
    ...day,
    shown: day.shown + 1,
    lesson: day.lesson || moment === "lesson",
    words: day.words || moment === "words",
  };
}

/**
 * Whether the subscribe page comes after «Continue» of a word round on the quiet stage (permission
 * wordActs): on the day's first round, and whenever a topic has just been finished.
 */
export function wordsPageMayShow(day: PopupDay, topicDone: boolean): boolean {
  return day.shown < POPUPS_PER_DAY && (topicDone || !day.words);
}

/** How long the finish page (GlowFinish) is left alone: its own motion ends by then and the result has been read. */
export const FINISH_PAGE_MS = 3900;
/** The wait after a finish that has no such page (as before this permission). */
export const PLAIN_FINISH_MS = 1600;

export interface FinishWatch {
  /** When the present wait began: the finish, the moment the finish page appeared, or the flame closing. */
  since: number;
  /** The finish page has been on screen. */
  page: boolean;
}

/**
 * One look at the screen after something was finished: wait, open the pop-up now, or let this one
 * go. The day's streak flame is waited for; any other window (a rating) has the place instead; and a
 * learner who already left the finish page is never interrupted.
 */
export function watchFinish(
  watch: FinishWatch,
  screen: { now: number; flame: boolean; page: boolean; otherDialog: boolean },
): { next: "wait" | "open" | "stop"; watch: FinishWatch } {
  if (screen.flame) return { next: "wait", watch: { ...watch, since: screen.now } };
  if (screen.otherDialog) return { next: "stop", watch };
  if (screen.page) {
    if (!watch.page) return { next: "wait", watch: { since: screen.now, page: true } };
    return { next: screen.now - watch.since >= FINISH_PAGE_MS ? "open" : "wait", watch };
  }
  if (watch.page) return { next: "stop", watch };
  return { next: screen.now - watch.since >= PLAIN_FINISH_MS ? "open" : "wait", watch };
}

/**
 * Whether the pop-up may open by itself on this page when the site is opened: the pages one looks
 * around in. Inside a lesson, a story, a text, a video, a round or a review it never does; it then
 * waits for the finish, or for the next page.
 */
export function isLookingAround(path: string): boolean {
  const parts = path.split("/").filter(Boolean);
  if (parts[0] !== "learn") return false;
  const [, section, page, inside] = parts;
  if (parts.length === 1) return true;
  if (parts.length === 2)
    return !["german-letters", "recall", "session", "word-drop"].includes(section!);
  if (section === "word-lists") {
    if (parts.length === 4) return inside === "words";
    return parts.length === 3 && !["recall", "review", "session"].includes(page!);
  }
  if (parts.length > 3) return false;
  if (section === "library") return true;
  if (section === "passages") return page === "series";
  return section === "words" && page === "saved";
}
