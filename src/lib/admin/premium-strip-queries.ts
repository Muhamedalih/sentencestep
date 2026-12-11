import {
  PAY_PRESS_EVENT,
  PRACTICE_EVENTS,
  summarizeStrip,
  type StripLaterEvent,
  type StripOrder,
  type StripReadout,
} from "@/lib/premium-strip/readout";
import { EPISODE_LOCK_SOURCE, STRIP_SOURCE } from "@/lib/premium-strip/source";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

/** PostgREST returns at most 1000 rows a call, so a long list is read in pages up to this many rows. */
const PAGE = 1000;
const MAX_ROWS = 20000;
/** User ids per `in (...)` filter, to keep the request address short. */
const ID_CHUNK = 100;
const TABLE_ROWS = 50;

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

function text(properties: unknown, key: string): string | null {
  const value = (properties as Record<string, unknown> | null)?.[key];
  return typeof value === "string" ? value : null;
}

export interface StripCounter extends StripReadout {
  /** The first press ever recorded, or null before there is one. */
  countingSince: string | null;
  /** Email addresses of the newest people in the table. */
  emails: Map<string, string>;
}

/**
 * Everything on Admin > Premium strip (or, with the episode page's word, Admin > Episode lock), read
 * with the service-role client (analytics_events and payment_orders are not readable by a session), so
 * the caller must already have passed the admin gate.
 */
export async function getPremiumStripCounter(
  source: typeof STRIP_SOURCE | typeof EPISODE_LOCK_SOURCE = STRIP_SOURCE,
): Promise<StripCounter> {
  const supabase = createServiceRoleClient();

  const [staff, pressRows] = await Promise.all([
    readAll<{ id: string }>((from, to) =>
      supabase.from("profiles").select("id").in("role", ["admin", "editor"]).range(from, to),
    ),
    readAll<{ user_id: string | null; created_at: string; event_properties: unknown }>((from, to) =>
      supabase
        .from("analytics_events")
        .select("user_id, created_at, event_properties")
        .eq("event_name", "UPGRADE_VIEWED")
        .eq("event_properties->>src", source)
        .order("created_at", { ascending: true })
        .range(from, to),
    ),
  ]);
  const staffIds = new Set(staff.map((row) => row.id));
  const presses = pressRows.map((row) => ({
    userId: row.user_id,
    at: row.created_at,
    country: text(row.event_properties, "country"),
  }));

  const ids = [
    ...new Set(
      presses.flatMap((press) =>
        press.userId && !staffIds.has(press.userId) ? [press.userId] : [],
      ),
    ),
  ];
  const since = pressRows[0]?.created_at ?? null;
  const events: StripLaterEvent[] = [];
  const orders: StripOrder[] = [];
  for (let start = 0; since && start < ids.length; start += ID_CHUNK) {
    const chunk = ids.slice(start, start + ID_CHUNK);
    const [eventRows, orderRows] = await Promise.all([
      readAll<{
        user_id: string | null;
        event_name: string;
        created_at: string;
        event_properties: unknown;
      }>((from, to) =>
        supabase
          .from("analytics_events")
          .select("user_id, event_name, created_at, event_properties")
          .in("user_id", chunk)
          .in("event_name", [PAY_PRESS_EVENT, ...PRACTICE_EVENTS])
          .gte("created_at", since)
          .order("created_at", { ascending: true })
          .range(from, to),
      ),
      readAll<{ user_id: string; status: string; created_at: string }>((from, to) =>
        supabase
          .from("payment_orders")
          .select("user_id, status, created_at")
          .eq("provider_env", "live")
          .in("user_id", chunk)
          .gte("created_at", since)
          .order("created_at", { ascending: true })
          .range(from, to),
      ),
    ]);
    for (const row of eventRows) {
      if (!row.user_id) continue;
      events.push({
        userId: row.user_id,
        name: row.event_name,
        at: row.created_at,
        plan: text(row.event_properties, "plan"),
        method: text(row.event_properties, "method"),
      });
    }
    for (const row of orderRows) {
      orders.push({ userId: row.user_id, at: row.created_at, status: row.status });
    }
  }

  const readout = summarizeStrip({ presses, events, orders, staffIds });
  const emails = new Map<string, string>();
  await Promise.all(
    readout.people.slice(0, TABLE_ROWS).map(async ({ userId }) => {
      const { data } = await supabase.auth.admin.getUserById(userId);
      if (data.user?.email) emails.set(userId, data.user.email);
    }),
  );

  return {
    ...readout,
    people: readout.people,
    countingSince: since,
    emails,
  };
}

export interface EpisodeLockShown {
  /** Every showing of the page by members (admins and editors left out). */
  showings: number;
  /** Members who saw it at least once. */
  people: number;
  /** Showings by admins and editors, counted apart. */
  staffShowings: number;
  /** The first showing ever recorded, or null before there is one. */
  since: string | null;
}

export interface SeriesGoOnNow {
  /** Every next episode opened at once by members (admins and editors left out). */
  presses: number;
  /** Members who did it at least once. */
  people: number;
  /** Of those, members who did anything on the site on a later day than their first press (Baghdad days). */
  cameBack: number;
  /** The first press ever recorded, or null before there is one. */
  since: string | null;
}

/** A Baghdad day (UTC+3, no summer time) of a stored time, as YYYY-MM-DD. */
function baghdadDay(iso: string): string {
  return new Date(new Date(iso).getTime() + 3 * 3600_000).toISOString().slice(0, 10);
}

/**
 * Subscribers who opened the next series episode at once instead of the next day (SERIES_GO_ON_NOW),
 * and whether they came back on a later day, for Admin > Episode lock. Admin gate first.
 */
export async function getSeriesGoOnNow(): Promise<SeriesGoOnNow> {
  const supabase = createServiceRoleClient();
  const [staff, rows] = await Promise.all([
    readAll<{ id: string }>((from, to) =>
      supabase.from("profiles").select("id").in("role", ["admin", "editor"]).range(from, to),
    ),
    readAll<{ user_id: string | null; created_at: string }>((from, to) =>
      supabase
        .from("analytics_events")
        .select("user_id, created_at")
        .eq("event_name", "SERIES_GO_ON_NOW")
        .order("created_at", { ascending: true })
        .range(from, to),
    ),
  ]);
  const staffIds = new Set(staff.map((row) => row.id));
  const firstDay = new Map<string, string>();
  for (const row of rows) {
    if (row.user_id && !staffIds.has(row.user_id) && !firstDay.has(row.user_id)) {
      firstDay.set(row.user_id, baghdadDay(row.created_at));
    }
  }
  const people = [...firstDay.keys()];
  const back = new Set<string>();
  // One read per member, for their latest event only: the counter stays a few rows however busy they are.
  await Promise.all(
    people.map(async (userId) => {
      const { data } = await supabase
        .from("analytics_events")
        .select("created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1);
      const last = data?.[0]?.created_at;
      if (last && baghdadDay(last) > firstDay.get(userId)!) back.add(userId);
    }),
  );
  const real = rows.filter((row) => row.user_id && !staffIds.has(row.user_id));
  return {
    presses: real.length,
    people: people.length,
    cameBack: back.size,
    since: rows[0]?.created_at ?? null,
  };
}

/** Who met the next episode's first page (EPISODE_LOCK_SHOWN), for Admin > Episode lock. Admin gate first. */
export async function getEpisodeLockShown(): Promise<EpisodeLockShown> {
  const supabase = createServiceRoleClient();
  const [staff, rows] = await Promise.all([
    readAll<{ id: string }>((from, to) =>
      supabase.from("profiles").select("id").in("role", ["admin", "editor"]).range(from, to),
    ),
    readAll<{ user_id: string | null; created_at: string }>((from, to) =>
      supabase
        .from("analytics_events")
        .select("user_id, created_at")
        .eq("event_name", "EPISODE_LOCK_SHOWN")
        .order("created_at", { ascending: true })
        .range(from, to),
    ),
  ]);
  const staffIds = new Set(staff.map((row) => row.id));
  const real = rows.filter((row) => row.user_id && !staffIds.has(row.user_id));
  return {
    showings: real.length,
    people: new Set(real.map((row) => row.user_id)).size,
    staffShowings: rows.length - real.length,
    since: rows[0]?.created_at ?? null,
  };
}
