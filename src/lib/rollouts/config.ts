import { ROLLOUT_IDS, rolloutAudience } from "@/lib/rollouts/ids";
import type { RolloutId } from "@/lib/rollouts/ids";

/**
 * Who a feature in the Permissions page is open to. Pure and dependency-free of Supabase, so the
 * server queries, the admin form and the tests share the same types and rules.
 *
 *   admin     only admins (and a browser an admin switched preview on for) — where every feature starts
 *   emails    admins, plus the people whose email is on the list
 *   everyone  everybody — or, with `percent` below 100, a SHARE: of first-time visitors for a feature
 *             aimed at them (decided in their browser), of signed-in learners for any other (decided
 *             by a stable hash of their account, see rolloutBucket). Admins always have it.
 */
export type RolloutMode = "admin" | "emails" | "everyone";

export const ROLLOUT_MODES: readonly RolloutMode[] = ["admin", "emails", "everyone"];

export function isRolloutMode(value: unknown): value is RolloutMode {
  return value === "admin" || value === "emails" || value === "everyone";
}

export interface RolloutEntry {
  mode: RolloutMode;
  /** Only in "everyone": the share (1-100) it is given to — of first-time visitors for a feature aimed at them, of signed-in learners for the rest. 100 is everybody, guests included. */
  percent: number;
  /** Lowercase, trimmed, unique. Only read in "emails" mode (the list is kept when the mode changes, so switching back loses nothing). */
  emails: string[];
}

export type RolloutConfig = Record<RolloutId, RolloutEntry>;

export const MAX_ROLLOUT_EMAILS = 300;
export const DEFAULT_VISITOR_PERCENT = 50;

export function defaultRolloutEntry(id: RolloutId): RolloutEntry {
  return {
    mode: "admin",
    percent: rolloutAudience(id) === "visitor" ? DEFAULT_VISITOR_PERCENT : 100,
    emails: [],
  };
}

export function defaultRolloutConfig(): RolloutConfig {
  const config = {} as RolloutConfig;
  for (const id of ROLLOUT_IDS) config[id] = defaultRolloutEntry(id);
  return config;
}

const EMAIL_SHAPE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

/** An email as it is stored and compared (trimmed, lowercase), or null when it isn't one. */
export function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  return email.length <= 254 && EMAIL_SHAPE.test(email) ? email : null;
}

/** Emails typed or pasted one per line, or separated by commas, semicolons or spaces: the valid ones (unique, in order) and the entries that are not emails. */
export function parseEmailList(text: string): { emails: string[]; invalid: string[] } {
  const emails: string[] = [];
  const invalid: string[] = [];
  const seen = new Set<string>();
  for (const part of text.split(/[\s,;]+/)) {
    if (!part) continue;
    const email = normalizeEmail(part);
    if (email === null) {
      invalid.push(part.slice(0, 80));
      continue;
    }
    if (seen.has(email)) continue;
    seen.add(email);
    emails.push(email);
  }
  return { emails, invalid };
}

function clampPercent(value: unknown, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(100, Math.max(1, Math.round(value)));
}

/** Coerces anything (a stored row, a form submission) into a valid entry: unknown modes fall back to "admin", a visitor-aimed feature cannot use a list of emails, and the list is cleaned and capped. */
export function sanitizeRolloutEntry(id: RolloutId, raw: unknown): RolloutEntry {
  const base = defaultRolloutEntry(id);
  if (typeof raw !== "object" || raw === null) return base;
  const row = raw as Record<string, unknown>;

  let mode = isRolloutMode(row.mode) ? row.mode : base.mode;
  if (rolloutAudience(id) === "visitor" && mode === "emails") mode = "admin";

  const emails: string[] = [];
  if (Array.isArray(row.emails)) {
    const seen = new Set<string>();
    for (const value of row.emails) {
      if (typeof value !== "string") continue;
      const email = normalizeEmail(value);
      if (email === null || seen.has(email)) continue;
      seen.add(email);
      emails.push(email);
      if (emails.length >= MAX_ROLLOUT_EMAILS) break;
    }
  }

  return { mode, percent: clampPercent(row.percent, base.percent), emails };
}

/** The whole config from the stored rows (`feature`, `mode`, `percent`, `emails`); a feature with no row is "Admins only". */
export function sanitizeRolloutConfig(rows: unknown): RolloutConfig {
  const config = defaultRolloutConfig();
  if (!Array.isArray(rows)) return config;
  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;
    const feature = (row as Record<string, unknown>).feature;
    const id = ROLLOUT_IDS.find((candidate) => candidate === feature);
    if (id) config[id] = sanitizeRolloutEntry(id, row);
  }
  return config;
}

export interface RolloutViewer {
  isAdmin: boolean;
  /** The signed-in account's id, or null for a guest — what a share of learners is decided on. */
  userId: string | null;
  /** The signed-in account's email, or null for a guest. */
  email: string | null;
  /** An admin switched preview on for this browser (see preview.ts): it sees everything, signed in or not. */
  preview: boolean;
}

/**
 * Which of 100 equal groups a signed-in learner falls in for one feature: FNV-1a of the feature name
 * and the account id, modulo 100. Stable (the same learner is always in the same group), spread
 * evenly, and independent between features, so a test of one feature never lines up with another.
 * A share of N% is the learners in groups 0 to N-1 — which is also how a result is read later: the
 * same formula, run on the accounts, tells which arm each one was in.
 */
export function rolloutBucket(userId: string, id: RolloutId): number {
  const text = `${id}:${userId}`;
  let value = 0x811c9dc5;
  for (let index = 0; index < text.length; index++) {
    value ^= text.charCodeAt(index);
    value = Math.imul(value, 0x01000193);
  }
  return (value >>> 0) % 100;
}

/** The share of signed-in learners a learner-aimed feature is given to, or null when it is not a share (not "everyone", or all of them). */
export function learnerSharePercent(id: RolloutId, entry: RolloutEntry): number | null {
  if (rolloutAudience(id) !== "learner" || entry.mode !== "everyone") return null;
  return entry.percent < 100 ? entry.percent : null;
}

/** Whether this viewer gets the feature. For a feature aimed at first-time visitors "everyone" is true here but the share is decided in their browser (see visitorShare); for a learner-aimed one a share is decided here, on the account. */
export function isRolloutOpen(entry: RolloutEntry, viewer: RolloutViewer, id: RolloutId): boolean {
  if (viewer.isAdmin || viewer.preview) return true;
  if (entry.mode === "everyone") {
    const share = learnerSharePercent(id, entry);
    if (share === null) return true;
    return viewer.userId !== null && rolloutBucket(viewer.userId, id) < share;
  }
  if (entry.mode === "emails" && viewer.email) {
    const email = normalizeEmail(viewer.email);
    return email !== null && entry.emails.includes(email);
  }
  return false;
}

/** The percentage of first-time visitors a visitor-aimed feature is given to: 0 unless it is open to everyone. */
export function visitorShare(entry: RolloutEntry): number {
  return entry.mode === "everyone" ? entry.percent : 0;
}

export function evaluateRollouts(
  config: RolloutConfig,
  viewer: RolloutViewer,
): Record<RolloutId, boolean> {
  const result = {} as Record<RolloutId, boolean>;
  for (const id of ROLLOUT_IDS) result[id] = isRolloutOpen(config[id], viewer, id);
  return result;
}

/**
 * Features that live INSIDE another one and so are never open without it, whatever their own
 * setting says: the sentence bank is a row in Today's box, so a learner who does not have Today's
 * session has no sentence bank either (and a test of Today's session stays a clean test of it).
 * The new Home page is built from Today's tasks, so it is closed whenever Today's session is.
 * The words bank is fed by Today's words step, so it is closed whenever Today's session is too.
 * The hybrid offers (the taste of the day and the moments) live in Today's tasks as well.
 * The honest ticks change how Today's tasks count, so they are closed whenever Today's session is.
 * The passage poster on the listening task and the repeat buttons are part of Today's tasks too.
 * The Home polish (big totals, one accent colour, one clear step) is made of the new Home page's parts,
 * so it is closed with Today's session as well.
 * The video news line is a line of the new Home page that points at Video dictation, so it is closed
 * with either of them.
 * The classic Home wins over the new Home page: whoever has it gets the classic page.
 * The Home cards are a new look of the classic page, so they are closed whenever the classic Home is.
 * The daily tasks as three steps are a look of the Home cards' tasks strip, so they are closed whenever
 * the Home cards are. The Home cards for visitors without an account are a look of the Home cards too.
 * The laptop's arrangement is made of the phone look's pages and of the laptop's words page, so it is
 * closed whenever either of them is.
 * German in the English look is made of those same pages, so it needs all of them, and German itself.
 * The head start (yesterday's step, what is left, an easy word first) is drawn on the phone look's Home,
 * which the laptop's is made of too, so it is closed with it.
 * The daily scene is a shape of Today's tasks, so it is closed with them, and it brings the honest
 * ticks with it: each of its steps must be ticked by its own work only.
 */
export function withRolloutDependencies(
  access: Record<RolloutId, boolean>,
): Record<RolloutId, boolean> {
  const newHome = access.newHome && access.todaySession && !access.classicHome;
  const homeCards = access.homeCards && access.classicHome;
  const dailyScene = access.dailyScene && access.todaySession;
  const wordsDesk =
    access.wordsDesk &&
    access.wordsPage &&
    access.wordsOneRoad &&
    access.core1000 &&
    access.wordLadder;
  const phoneVisual =
    access.phoneVisual &&
    access.mobilePath &&
    access.phoneTwoMaps &&
    access.phoneStoriesTab &&
    access.wordsPage &&
    access.wordsOneRoad &&
    access.core1000 &&
    access.wordLadder;
  const wordsFinal =
    access.wordsFinal &&
    phoneVisual &&
    wordsDesk &&
    access.wordActs &&
    access.wordBank &&
    access.todaySession;
  return {
    ...access,
    sentenceBank: access.sentenceBank && access.todaySession,
    newHome,
    wordBank: access.wordBank && access.todaySession,
    dailyRule: access.dailyRule && access.todaySession,
    hybridOffers: access.hybridOffers && access.todaySession,
    dailyScene,
    honestTicks: (access.honestTicks && access.todaySession) || dailyScene,
    todayCover: access.todayCover && access.todaySession,
    todayRepeat: access.todayRepeat && access.todaySession,
    homePolish: access.homePolish && access.todaySession,
    videoNews: access.videoNews && access.videoDictation && newHome,
    homeCards,
    taskSteps: access.taskSteps && homeCards,
    guestCards: access.guestCards && homeCards,
    homeWordsFirst: access.homeWordsFirst && homeCards,
    wordsFreeStart:
      access.wordsFreeStart && access.wordsOneRoad && access.core1000 && access.wordLadder,
    wordsDesk,
    phoneVisual,
    laptopVisual: access.laptopVisual && phoneVisual && wordsDesk,
    germanSame:
      access.germanSame && access.germanTrack && phoneVisual && access.laptopVisual && wordsDesk,
    headStart: access.headStart && phoneVisual,
    progressPage: access.progressPage && phoneVisual,
    seriesLook: access.seriesLook && phoneVisual,
    envelopeSound: access.envelopeSound && access.guessEnvelope,
    lessonLook: access.lessonLook && phoneVisual,
    lessonFilm: access.lessonFilm && access.lessonLook && phoneVisual,
    levelTest: access.levelTest && access.wordsOneRoad && access.core1000 && access.wordLadder,
    wordsJumps: access.wordsJumps && access.wordsOneRoad && access.core1000 && access.wordLadder,
    wordsLongRoad:
      access.wordsLongRoad &&
      access.wordsJumps &&
      access.wordsOneRoad &&
      access.core1000 &&
      access.wordLadder,
    wordsReview:
      access.wordsReview &&
      access.wordsOneRoad &&
      access.core1000 &&
      access.wordBank &&
      access.todaySession,
    wordsFinal,
    wordsTypedFirst: access.wordsTypedFirst && wordsFinal,
    levelNames: access.levelNames && access.cefrLevels,
    wordSentences: access.wordSentences && access.wordActs && access.wordLadder,
  };
}

/** Everything closed — what a visitor gets when the settings can't be read. */
export function closedRollouts(): Record<RolloutId, boolean> {
  const result = {} as Record<RolloutId, boolean>;
  for (const id of ROLLOUT_IDS) result[id] = false;
  return result;
}
