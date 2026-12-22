import {
  ACCOUNTS_BEFORE,
  PAID_BEFORE_UNTIL,
  VISITORS_BEFORE,
  type AccountDay,
  type VisitorDay,
} from "./baseline";

/**
 * Admin > Before and after: how new visitors and new accounts behaved before the first visit (permission
 * firstVisit) and since. Pure: the numbers since come from report-queries.ts. It compares two stretches
 * of time, not two groups of visitors at once, so a difference can also come from who arrived.
 */

/** Days are Baghdad's: UTC+3 all year. */
const OFFSET_MS = 3 * 3_600_000;
export const DAY_MS = 24 * 3_600_000;
/** The days after are counted up to here, as many as the days before. */
export const AFTER_DAYS = 14;
/** Under this many people a share says nothing yet. */
export const ENOUGH = 150;

export function baghdadDay(at: number): string {
  return new Date(at + OFFSET_MS).toISOString().slice(0, 10);
}

/** The moment this Baghdad day began. */
export function dayStart(day: string): number {
  return Date.parse(`${day}T00:00:00.000Z`) - OFFSET_MS;
}

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00.000Z`) + n * DAY_MS).toISOString().slice(0, 10);
}

/** From the launch to the end of the last whole day, 14 days at most; null before the first is over. */
export function countedUntil(since: number, now: number): number | null {
  const until = Math.min(
    dayStart(baghdadDay(now)),
    dayStart(addDays(baghdadDay(since), AFTER_DAYS)),
  );
  return until > since ? until : null;
}

export interface Share {
  n: number;
  of: number;
}
export type Verdict = "waiting" | "same" | "up" | "down";
export interface Row {
  id: string;
  label: string;
  before: Share;
  after: Share;
  verdict: Verdict;
}

export const percent = ({ n, of }: Share): number | null => (of > 0 ? (n / of) * 100 : null);

/** Whether the difference is larger than chance usually makes (two shares, 95%). */
export function verdictOf(before: Share, after: Share): Verdict {
  if (after.of < ENOUGH || before.of < ENOUGH) return "waiting";
  const all = (before.n + after.n) / (before.of + after.of);
  const spread = Math.sqrt(all * (1 - all) * (1 / before.of + 1 / after.of));
  if (spread === 0) return "same";
  const z = (after.n / after.of - before.n / before.of) / spread;
  if (Math.abs(z) < 1.96) return "same";
  return z > 0 ? "up" : "down";
}

const sum = <T>(rows: readonly T[], pick: (row: T) => number) =>
  rows.reduce((total, row) => total + pick(row), 0);

const row = (id: string, label: string, before: Share, after: Share): Row => ({
  id,
  label,
  before,
  after,
  verdict: verdictOf(before, after),
});

export type VisitorCounts = Omit<VisitorDay, "day">;

export function visitorRows(after: VisitorCounts): Row[] {
  const of = sum(VISITORS_BEFORE, (day) => day.first);
  return (
    [
      ["level", "اختار مستواه"],
      ["wrote", "كتب أول حرف بالإنجليزية"],
      ["save", "وصل إلى صفحة «احفظ مكانك»"],
      ["accounts", "أنشأ حساباً"],
    ] as const
  ).map(([key, label]) =>
    row(
      key,
      label,
      { n: sum(VISITORS_BEFORE, (day) => day[key]), of },
      { n: after[key], of: after.first },
    ),
  );
}

/** One account made since the launch, and what it did. */
export interface NewAccount {
  createdAt: number;
  learned: boolean;
  word: boolean;
  /** Days (YYYY-MM-DD) it practised on. */
  days: ReadonlySet<string>;
  paid: boolean;
}

/** Each share counts only the accounts whose time for it is over, so a new account never lowers it. */
export function accountRows(accounts: readonly NewAccount[], now: number): Row[] {
  const today = baghdadDay(now);
  const shareOf = (
    ready: (one: NewAccount) => boolean,
    did: (one: NewAccount) => boolean,
  ): Share => {
    const all = accounts.filter(ready);
    return { n: all.filter(did).length, of: all.length };
  };
  const madeBy = (days: number) => (one: NewAccount) =>
    addDays(baghdadDay(one.createdAt), days) < today;
  const cameBack = (days: number) => (one: NewAccount) => {
    const first = baghdadDay(one.createdAt);
    for (let n = 1; n <= days; n += 1) if (one.days.has(addDays(first, n))) return true;
    return false;
  };
  const before = (days: readonly AccountDay[], pick: (day: AccountDay) => number): Share => ({
    n: sum(days, pick),
    of: sum(days, (day) => day.accounts),
  });
  const aDayOld = (one: NewAccount) => now - one.createdAt >= DAY_MS;
  return [
    row(
      "learned",
      "درس شيئاً حقيقياً في أول 24 ساعة (درس أو قصة أو نص أو كلمة)",
      before(ACCOUNTS_BEFORE, (day) => day.learned),
      shareOf(aDayOld, (one) => one.learned),
    ),
    row(
      "words",
      "أنهى كلمة من المفردات في أول 24 ساعة",
      before(ACCOUNTS_BEFORE, (day) => day.words),
      shareOf(aDayOld, (one) => one.word),
    ),
    row(
      "next",
      "رجع وتدرّب في اليوم التالي",
      before(ACCOUNTS_BEFORE, (day) => day.next),
      shareOf(madeBy(1), cameBack(1)),
    ),
    row(
      "three",
      "رجع وتدرّب خلال 3 أيام",
      before(ACCOUNTS_BEFORE, (day) => day.three),
      shareOf(madeBy(3), cameBack(3)),
    ),
    row(
      "paid",
      "دفع خلال 7 أيام",
      before(
        ACCOUNTS_BEFORE.filter((day) => day.day <= PAID_BEFORE_UNTIL),
        (day) => day.paid,
      ),
      shareOf(
        (one) => now - one.createdAt >= 7 * DAY_MS,
        (one) => one.paid,
      ),
    ),
  ];
}

export function median(all: readonly number[]): number | null {
  if (all.length === 0) return null;
  const sorted = [...all].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle]! : (sorted[middle - 1]! + sorted[middle]!) / 2;
}
