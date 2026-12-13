import {
  PUSH_ASK_PLACES,
  PUSH_ASK_RESULTS,
  type PushAskPlace,
  type PushAskResult,
} from "@/lib/push/ask-events";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { TONIGHT_KINDS, isTonightKind, type TonightKind } from "@/lib/tonight/pick";

/** PostgREST returns at most 1000 rows a call, so a long list is read in pages up to this many rows. */
const PAGE = 1000;
const MAX_ROWS = 50000;
const DAY_MS = 24 * 60 * 60 * 1000;
/** Days in the "new subscriptions a day" table. */
export const PUSH_DAYS = 14;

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

export type AskCounts = Record<PushAskResult, number>;

export interface PushReadout {
  /** Learners with at least one device taking notifications. */
  subscribed: number;
  /** Learners active (a lesson or more) in the last 7 days, and how many of them take notifications. */
  active7: number;
  activeSubscribed7: number;
  /** Learners whose first device was added in the last 7 days. */
  new7: number;
  /** Learners whose first device was added on each of the last PUSH_DAYS days (Baghdad dates), newest first. */
  perDay: { day: string; learners: number }[];
  /** Notification asks since they were first counted, by place; staff left out. */
  asks: Record<PushAskPlace, AskCounts>;
  /** Learners who answered yes to an ask, by place (each once). */
  grantedPeople: Record<PushAskPlace, number>;
  asksSince: string | null;
  /** The «Tomorrow» card's old ask (a time pressed) in the last 7 days, for comparison. */
  returnLoop7: { shown: number; push: number };
}

/** The date in Baghdad (UTC+3, no summer time) of an instant. */
function baghdadDay(iso: string | number): string {
  return new Date(new Date(iso).getTime() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function emptyCounts(): AskCounts {
  return Object.fromEntries(PUSH_ASK_RESULTS.map((r) => [r, 0])) as AskCounts;
}

/**
 * Admin > Notifications: how many learners take notifications, how many of the active ones do, how
 * fast that grows, and what each ask brings. Reads only small tables and filtered rows: the
 * subscriptions, last week's active days, and the PUSH_ASK events.
 */
export async function getPushReadout(now = new Date()): Promise<PushReadout> {
  const supabase = createServiceRoleClient();
  const weekAgo = new Date(now.getTime() - 7 * DAY_MS);
  const weekAgoDay = baghdadDay(weekAgo.getTime());

  const [subs, active, staff, asks, shown, pushed] = await Promise.all([
    readAll<{ user_id: string; created_at: string }>((from, to) =>
      supabase
        .from("push_subscriptions")
        .select("user_id, created_at")
        .order("created_at", { ascending: true })
        .range(from, to),
    ),
    readAll<{ user_id: string }>((from, to) =>
      supabase
        .from("activity_days")
        .select("user_id")
        .eq("kind", "active")
        .gt("day", weekAgoDay)
        .range(from, to),
    ),
    readAll<{ id: string }>((from, to) =>
      supabase.from("profiles").select("id").in("role", ["admin", "editor"]).range(from, to),
    ),
    readAll<{ user_id: string | null; created_at: string; event_properties: unknown }>((from, to) =>
      supabase
        .from("analytics_events")
        .select("user_id, created_at, event_properties")
        .eq("event_name", "PUSH_ASK")
        .order("created_at", { ascending: true })
        .range(from, to),
    ),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact", head: true })
      .eq("event_name", "RETURN_LOOP_STEP")
      .eq("event_properties->>step", "shown")
      .gte("created_at", weekAgo.toISOString()),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact", head: true })
      .eq("event_name", "RETURN_LOOP_STEP")
      .eq("event_properties->>step", "push")
      .gte("created_at", weekAgo.toISOString()),
  ]);

  // Each learner once, at their first device.
  const firstDevice = new Map<string, string>();
  for (const row of subs)
    if (!firstDevice.has(row.user_id)) firstDevice.set(row.user_id, row.created_at);

  const activeIds = new Set(active.map((row) => row.user_id));
  let activeSubscribed7 = 0;
  for (const id of activeIds) if (firstDevice.has(id)) activeSubscribed7 += 1;

  const perDayCount = new Map<string, number>();
  let new7 = 0;
  for (const created of firstDevice.values()) {
    if (new Date(created) >= weekAgo) new7 += 1;
    const day = baghdadDay(created);
    perDayCount.set(day, (perDayCount.get(day) ?? 0) + 1);
  }
  const perDay = Array.from({ length: PUSH_DAYS }, (_, i) => {
    const day = baghdadDay(now.getTime() - i * DAY_MS);
    return { day, learners: perDayCount.get(day) ?? 0 };
  });

  const staffIds = new Set(staff.map((row) => row.id));
  const counts = Object.fromEntries(PUSH_ASK_PLACES.map((p) => [p, emptyCounts()])) as Record<
    PushAskPlace,
    AskCounts
  >;
  const grantedSets = Object.fromEntries(
    PUSH_ASK_PLACES.map((p) => [p, new Set<string>()]),
  ) as Record<PushAskPlace, Set<string>>;
  let asksSince: string | null = null;
  for (const row of asks) {
    if (!row.user_id || staffIds.has(row.user_id)) continue;
    const props = (row.event_properties ?? {}) as { place?: string; result?: string };
    const place = PUSH_ASK_PLACES.find((p) => p === props.place);
    const result = PUSH_ASK_RESULTS.find((r) => r === props.result);
    if (!place || !result) continue;
    asksSince ??= row.created_at;
    counts[place][result] += 1;
    if (result === "granted") grantedSets[place].add(row.user_id);
  }

  return {
    subscribed: firstDevice.size,
    active7: activeIds.size,
    activeSubscribed7,
    new7,
    perDay,
    asks: counts,
    grantedPeople: Object.fromEntries(
      PUSH_ASK_PLACES.map((p) => [p, grantedSets[p].size]),
    ) as Record<PushAskPlace, number>,
    asksSince,
    returnLoop7: { shown: shown.count ?? 0, push: pushed.count ?? 0 },
  };
}

export interface TonightRow {
  /** Notifications delivered (one learner, one evening). */
  sent: number;
  /** Of those, tapped. */
  opened: number;
  /** Of those, the learner studied that same day. */
  studied: number;
}

/**
 * «جملة الليلة» in the last PUSH_DAYS days, by kind: what went, what was tapped, and how many of those
 * evenings the learner studied. Staff are counted too: while it is open to admins only, they are the
 * whole audience.
 */
export async function getTonightReadout(
  now = new Date(),
): Promise<Record<TonightKind, TonightRow>> {
  const supabase = createServiceRoleClient();
  const since = new Date(now.getTime() - PUSH_DAYS * DAY_MS).toISOString();
  const [sent, opens] = await Promise.all([
    readAll<{ user_id: string; payload: unknown }>((from, to) =>
      supabase
        .from("notification_events")
        .select("user_id, payload")
        .eq("type", "TONIGHT_PUSH")
        .eq("email_status", "sent")
        .gte("created_at", since)
        .range(from, to),
    ),
    readAll<{ event_properties: unknown }>((from, to) =>
      supabase
        .from("analytics_events")
        .select("event_properties")
        .eq("event_name", "TONIGHT_OPEN")
        .gte("created_at", since)
        .range(from, to),
    ),
  ]);
  const rows = Object.fromEntries(
    TONIGHT_KINDS.map((k) => [k, { sent: 0, opened: 0, studied: 0 }]),
  ) as Record<TonightKind, TonightRow>;

  const went = sent
    .map((row) => ({ userId: row.user_id, ...(row.payload as { day?: unknown; kind?: unknown }) }))
    .filter(
      (p): p is { userId: string; day: string; kind: TonightKind } =>
        typeof p.day === "string" && isTonightKind(p.kind),
    );
  for (const p of went) rows[p.kind].sent += 1;
  for (const e of opens) {
    const kind = (e.event_properties as { kind?: unknown } | null)?.kind;
    if (isTonightKind(kind)) rows[kind].opened += 1;
  }
  const ids = [...new Set(went.map((p) => p.userId))];
  if (ids.length > 0) {
    const days = await readAll<{ user_id: string; day: string }>((from, to) =>
      supabase
        .from("activity_days")
        .select("user_id, day")
        .eq("kind", "active")
        .in("user_id", ids.slice(0, 500))
        .gte("day", since.slice(0, 10))
        .range(from, to),
    );
    const studied = new Set(days.map((d) => `${d.user_id}:${d.day}`));
    for (const p of went) if (studied.has(`${p.userId}:${p.day}`)) rows[p.kind].studied += 1;
  }
  return rows;
}
