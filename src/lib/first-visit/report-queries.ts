import { unstable_cache } from "next/cache";

import { createServiceRoleClient } from "@/lib/supabase/service-role";

import { FIRST_VISIT_SINCE } from "./baseline";
import {
  DAY_MS,
  accountRows,
  countedUntil,
  median,
  visitorRows,
  type NewAccount,
  type Row,
} from "./report";

/** PostgREST returns at most 1000 rows a call. */
const PAGE = 1000;
const MAX_ROWS = 20_000;
/** User ids per `in (...)` filter, to keep the request address short. */
const ID_CHUNK = 100;

/** The screens of the first visit, in order; "entered" is the site opened without an account. */
const VISIT_STEPS = [
  ["intro", "الشاشة الأولى"],
  ["listen", "فتح الموقع ووصل إلى لعبة الاستماع"],
  ["level", "اختيار المستوى"],
  ["story", "جملتان من القصة"],
  ["wrote", "كتب أول حرف"],
  ["remember", "تذكّر الكلمة"],
  ["save", "احفظ مكانك"],
  ["entered", "اختار «لاحقاً» ودخل الموقع"],
] as const;

export interface VisitStep {
  id: string;
  label: string;
  visitors: number;
  /** Half of them were here within this many seconds of opening the first screen. */
  seconds: number | null;
}

export interface FirstVisitReport {
  /** ISO: the end of the last whole day counted, or null before the first is over. */
  until: string | null;
  visitors: Row[];
  accounts: Row[];
  /** The new visit's own steps, today included. */
  steps: VisitStep[];
  /** ISO. */
  readAt: string;
}

async function readAll<T>(
  page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>,
): Promise<T[]> {
  const rows: T[] = [];
  for (let from = 0; from < MAX_ROWS; from += PAGE) {
    const { data, error } = await page(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE) break;
  }
  return rows;
}

/**
 * Everything on Admin > Before and after, read with the service-role client (analytics_events and
 * payment_orders are not readable by a session), so the caller must already have passed the admin gate.
 */
async function readReport(): Promise<FirstVisitReport> {
  const supabase = createServiceRoleClient();
  const now = Date.now();
  const since = Date.parse(FIRST_VISIT_SINCE);
  const until = countedUntil(since, now);

  const count = async (
    name: string,
    to: number,
    properties: Readonly<Record<string, string>> = {},
    lesson?: string,
  ): Promise<number> => {
    const all = supabase
      .from("analytics_events")
      .select("*", { count: "exact", head: true })
      .eq("event_name", name)
      .contains("event_properties", { ...properties })
      .gte("created_at", FIRST_VISIT_SINCE)
      .lt("created_at", new Date(to).toISOString());
    const { count: n, error } = await (lesson
      ? all.like("event_properties->>lessonId", lesson)
      : all);
    if (error) throw error;
    return n ?? 0;
  };

  const visitorsUntil = async (to: number) => {
    // The visit's own steps, and the older first run's for whoever still goes through it.
    const [first, level, wrote, wroteOld, save, skipped, finished, accounts] = await Promise.all([
      count("ONBOARDING_STEP_VIEWED", to, { step: "intro" }),
      count("ONBOARDING_LEVEL_SELECTED", to),
      count("ONBOARDING_STEP_VIEWED", to, { step: "wrote" }),
      count("OPENER_STEP", to, { step: "key" }),
      count("ONBOARDING_STEP_VIEWED", to, { step: "save" }),
      count("OPENER_STEP", to, { step: "skipped" }),
      count("LESSON_COMPLETED", to, {}, "%onboarding-%"),
      count("USER_SIGNED_UP", to),
    ]);
    return {
      first,
      level,
      wrote: wrote + wroteOld,
      save: save + skipped + finished,
      accounts,
    };
  };

  const readSteps = () =>
    Promise.all(
      VISIT_STEPS.map(async ([id, label]) => {
        const properties = { step: id, variant: "journey" };
        const [visitors, timed] = await Promise.all([
          count("ONBOARDING_STEP_VIEWED", now, properties),
          supabase
            .from("analytics_events")
            .select("event_properties")
            .eq("event_name", "ONBOARDING_STEP_VIEWED")
            .contains("event_properties", properties)
            .gte("created_at", FIRST_VISIT_SINCE)
            .order("created_at", { ascending: false })
            .limit(PAGE),
        ]);
        if (timed.error) throw timed.error;
        const seconds = (timed.data ?? [])
          .map((row) => (row.event_properties as Record<string, unknown> | null)?.seconds)
          .filter((one): one is number => typeof one === "number");
        return { id, label, visitors, seconds: median(seconds) };
      }),
    );

  const [visitors, steps, accounts] = await Promise.all([
    until === null
      ? Promise.resolve({ first: 0, level: 0, wrote: 0, save: 0, accounts: 0 })
      : visitorsUntil(until),
    readSteps(),
    readAccounts(supabase, until ?? now),
  ]);
  return {
    until: until === null ? null : new Date(until).toISOString(),
    visitors: visitorRows(visitors),
    accounts: accountRows(accounts, now),
    steps,
    readAt: new Date(now).toISOString(),
  };
}

/** The accounts made since the launch, admins and editors left out, with what each did. */
async function readAccounts(
  supabase: ReturnType<typeof createServiceRoleClient>,
  until: number,
): Promise<NewAccount[]> {
  const profiles = (
    await readAll<{ id: string; created_at: string; role: string | null }>((from, to) =>
      supabase
        .from("profiles")
        .select("id, created_at, role")
        .gte("created_at", FIRST_VISIT_SINCE)
        .lt("created_at", new Date(until).toISOString())
        .order("created_at", { ascending: true })
        .range(from, to),
    )
  ).filter((one) => one.role !== "admin" && one.role !== "editor");

  const accounts = new Map(
    profiles.map((one) => [
      one.id,
      {
        createdAt: Date.parse(one.created_at),
        learned: false,
        word: false,
        days: new Set<string>(),
        paid: false,
      },
    ]),
  );
  const within = (id: string, at: string | null, days: number) => {
    const account = accounts.get(id);
    return account && at && Date.parse(at) - account.createdAt < days * DAY_MS ? account : null;
  };
  const ids = [...accounts.keys()];
  for (let i = 0; i < ids.length; i += ID_CHUNK) {
    const chunk = ids.slice(i, i + ID_CHUNK);
    const [lessons, passages, words, days, orders] = await Promise.all([
      readAll<{ user_id: string; completed_at: string | null }>((from, to) =>
        supabase
          .from("user_progress")
          .select("user_id, completed_at")
          .in("user_id", chunk)
          .not("lesson_id", "like", "%onboarding-%")
          .order("completed_at")
          .range(from, to),
      ),
      readAll<{ user_id: string; created_at: string }>((from, to) =>
        supabase
          .from("passage_progress")
          .select("user_id, created_at")
          .in("user_id", chunk)
          .gt("sections_done", 0)
          .order("created_at")
          .range(from, to),
      ),
      readAll<{ user_id: string; completed_at: string | null }>((from, to) =>
        supabase
          .from("word_progress")
          .select("user_id, completed_at")
          .in("user_id", chunk)
          .not("completed_at", "is", null)
          .order("completed_at")
          .range(from, to),
      ),
      readAll<{ user_id: string; day: string }>((from, to) =>
        supabase
          .from("activity_days")
          .select("user_id, day")
          .in("user_id", chunk)
          .order("day")
          .range(from, to),
      ),
      readAll<{ user_id: string; created_at: string }>((from, to) =>
        supabase
          .from("payment_orders")
          .select("user_id, created_at")
          .in("user_id", chunk)
          .eq("provider_env", "live")
          .eq("status", "fulfilled")
          .order("created_at")
          .range(from, to),
      ),
    ]);
    for (const one of lessons) {
      const account = within(one.user_id, one.completed_at, 1);
      // A lesson finished as a guest and moved into the new account counted before too only from its making.
      if (account && Date.parse(one.completed_at!) >= account.createdAt) account.learned = true;
    }
    for (const one of passages) {
      const account = within(one.user_id, one.created_at, 1);
      if (account) account.learned = true;
    }
    for (const one of words) {
      const account = within(one.user_id, one.completed_at, 1);
      if (account) account.learned = account.word = true;
    }
    for (const one of days) accounts.get(one.user_id)?.days.add(one.day);
    for (const one of orders) {
      const account = within(one.user_id, one.created_at, 7);
      if (account) account.paid = true;
    }
  }
  return [...accounts.values()];
}

/** Read at most twice an hour, however often the page is opened. */
export const getFirstVisitReport = unstable_cache(readReport, ["first-visit-report-v1"], {
  revalidate: 1800,
});
