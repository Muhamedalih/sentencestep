/**
 * How many people press the subscribe window in a day (Home's counter and /admin/subscribe-window).
 * Dependency-free: the queries, the pages and the tests share it.
 *
 * A day is a Baghdad day. People are signed-in learners, each counted once a day (and once a week in the
 * weekly figures); a visitor without an account cannot be told apart from another, so those presses are
 * only counted as presses, next to the people.
 */
export const DAY_MS = 24 * 60 * 60 * 1000;
/** Baghdad is UTC+3 all year. */
const BAGHDAD_MS = 3 * 60 * 60 * 1000;

/** The first whole day the window's own button was recorded (the window opened on 2 December, in the afternoon). */
export const WINDOW_SINCE = "2026-12-03";
/** How many weeks the details page goes back. */
export const WEEKS_SHOWN = 6;

/** "2026-12-24": the Baghdad day a moment falls in. */
export function dayKeyOf(ms: number): string {
  return new Date(ms + BAGHDAD_MS).toISOString().slice(0, 10);
}

/** The moment a Baghdad day begins. */
export function dayStart(key: string): number {
  return Date.parse(`${key}T00:00:00.000Z`) - BAGHDAD_MS;
}

export function shiftDay(key: string, days: number): string {
  return dayKeyOf(dayStart(key) + days * DAY_MS);
}

/** The Sunday the day's week begins with. */
export function weekStartOf(key: string): string {
  return shiftDay(key, -new Date(`${key}T00:00:00.000Z`).getUTCDay());
}

/** Newest first, from `today` back to `since`, at most `limit` days. */
export function daysBack(today: string, limit: number, since: string = WINDOW_SINCE): string[] {
  const days: string[] = [];
  for (let key = today; key >= since && days.length < limit; key = shiftDay(key, -1)) {
    days.push(key);
  }
  return days;
}

/** One stored view of the plans, as much of it as decides what kind of view it was. */
export interface WindowView {
  userId: string | null;
  surface: string | null;
  src: string | null;
}

/**
 * "auto": the window appeared by itself. "press": the learner pressed something that opens it (a locked
 * lesson, a locked episode, Home's Premium strip). null: not this window (the plans page, Black Friday).
 */
export function windowViewKind(view: Pick<WindowView, "surface" | "src">): "auto" | "press" | null {
  if (view.surface === "modal") return "press";
  if (view.surface === "subscribe_reminder") return view.src === null ? "auto" : "press";
  return null;
}

/** One day as it is read: ids, so days can be put together into weeks without counting anyone twice. */
export interface WindowDay {
  key: string;
  /** Everyone signed in who did anything on the site. */
  users: string[];
  /** The window appeared to them by itself. */
  shown: string[];
  /** They pressed its big button, «اشترك الآن». */
  button: string[];
  /** They opened it with a press of their own. */
  opened: string[];
  /** Presses of both kinds by visitors without an account. */
  guestPresses: number;
}

export function toWindowDay(
  key: string,
  read: {
    userIds: readonly string[];
    views: readonly WindowView[];
    buttons: readonly (string | null)[];
  },
): WindowDay {
  const shown = new Set<string>();
  const opened = new Set<string>();
  let guestPresses = 0;
  for (const view of read.views) {
    const kind = windowViewKind(view);
    if (kind === null) continue;
    if (view.userId) (kind === "auto" ? shown : opened).add(view.userId);
    else if (kind === "press") guestPresses += 1;
  }
  const button = new Set<string>();
  for (const userId of read.buttons) {
    if (userId) button.add(userId);
    else guestPresses += 1;
  }
  return {
    key,
    // Whoever saw or pressed was there, so the pressers can never be more than the users.
    users: [...new Set([...read.userIds, ...shown, ...opened, ...button])],
    shown: [...shown],
    button: [...button],
    opened: [...opened],
    guestPresses,
  };
}

export interface WindowFigures {
  users: number;
  shown: number;
  button: number;
  opened: number;
  /** Pressed its button or opened it: each person once. */
  pressed: number;
  guestPresses: number;
}

/** One day, or several together with each person counted once. `left` (the staff) is in no figure. */
export function windowFigures(
  days: readonly WindowDay[],
  left: ReadonlySet<string>,
): WindowFigures {
  const people = (...lists: readonly string[][]) => {
    const ids = new Set(lists.flat());
    for (const id of left) ids.delete(id);
    return ids.size;
  };
  return {
    users: people(...days.map((day) => day.users)),
    shown: people(...days.map((day) => day.shown)),
    button: people(...days.map((day) => day.button)),
    opened: people(...days.map((day) => day.opened)),
    pressed: people(...days.map((day) => day.button), ...days.map((day) => day.opened)),
    guestPresses: days.reduce((sum, day) => sum + day.guestPresses, 0),
  };
}

/** "3.4%", kept left-to-right inside an Arabic line by the two marks; a dash when there was nobody to press. */
export function percentText(part: number, whole: number): string {
  if (whole === 0) return "—";
  return `\u2066${((part / whole) * 100).toFixed(1)}%\u2069`;
}
