import {
  BLACK_FRIDAY_ENDS_AT,
  BLACK_FRIDAY_SOURCE,
  BLACK_FRIDAY_STARTS_AT,
} from "@/lib/billing/black-friday";
import {
  BLACK_FRIDAY_FOLLOW_DAYS,
  summarizeBlackFriday,
  type BfOrder,
  type BfReadout,
  type BfRow,
} from "@/lib/black-friday/readout";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

/** PostgREST returns at most 1000 rows a call, so a long list is read in pages up to this many rows. */
const PAGE = 1000;
const MAX_ROWS = 50000;
/** User ids per `in (...)` filter, to keep the request address short. */
const ID_CHUNK = 100;
const TABLE_ROWS = 100;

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

type EventRow = { user_id: string | null; created_at: string; event_properties: unknown };

function toRows(rows: EventRow[]): BfRow[] {
  return rows.map((row) => ({
    userId: row.user_id,
    at: row.created_at,
    country: text(row.event_properties, "country"),
    plan: text(row.event_properties, "plan"),
    method: text(row.event_properties, "method"),
  }));
}

export interface BlackFridayCounter extends BfReadout {
  /** Every paid order created while the sale ran (any way in), members only: for comparison. */
  allSalePaid: { orders: number; cents: number };
  emails: Map<string, string>;
}

/**
 * Everything on Admin > Black Friday, read with the service-role client (analytics_events and
 * payment_orders are not readable by a session), so the caller must already have passed the admin gate.
 */
export async function getBlackFridayCounter(): Promise<BlackFridayCounter> {
  return getPopupCounter(BLACK_FRIDAY_SOURCE, BLACK_FRIDAY_STARTS_AT, BLACK_FRIDAY_ENDS_AT);
}

/**
 * The same counter for any centred pop-up whose rows carry `source` (the Black Friday one, the
 * subscribe reminder): from `since`, with "all payments" counted until `until` (now when it has no end).
 */
export async function getPopupCounter(
  source: string,
  since: string,
  until: string = new Date().toISOString(),
): Promise<BlackFridayCounter> {
  const supabase = createServiceRoleClient();
  const readEvents = (name: string, key: string) =>
    readAll<EventRow>((from, to) =>
      supabase
        .from("analytics_events")
        .select("user_id, created_at, event_properties")
        .eq("event_name", name)
        .eq(`event_properties->>${key}`, source)
        .gte("created_at", since)
        .order("created_at", { ascending: true })
        .range(from, to),
    );
  // A payment made a little after the sale by someone who pressed during it is still credited.
  const ordersUntil = new Date(
    Date.parse(until) + BLACK_FRIDAY_FOLLOW_DAYS * 24 * 60 * 60 * 1000,
  ).toISOString();

  const [staff, shown, pressed, payPressed, saleOrders] = await Promise.all([
    readAll<{ id: string }>((from, to) =>
      supabase.from("profiles").select("id").in("role", ["admin", "editor"]).range(from, to),
    ),
    readEvents("UPGRADE_VIEWED", "surface"),
    readEvents("GATE_MOMENT_CLICKED", "moment"),
    readEvents("UPGRADE_CTA_CLICKED", "src"),
    readAll<{ user_id: string; price_usd_cents: number }>((from, to) =>
      supabase
        .from("payment_orders")
        .select("user_id, price_usd_cents")
        .eq("provider_env", "live")
        .eq("status", "fulfilled")
        .gte("created_at", since)
        .lt("created_at", until)
        .range(from, to),
    ),
  ]);
  const staffIds = new Set(staff.map((row) => row.id));

  const ids = [
    ...new Set(
      [...pressed, ...payPressed].flatMap((row) =>
        row.user_id && !staffIds.has(row.user_id) ? [row.user_id] : [],
      ),
    ),
  ];
  const orders: BfOrder[] = [];
  for (let start = 0; start < ids.length; start += ID_CHUNK) {
    const chunk = ids.slice(start, start + ID_CHUNK);
    const rows = await readAll<{
      user_id: string;
      status: string;
      created_at: string;
      price_usd_cents: number;
    }>((from, to) =>
      supabase
        .from("payment_orders")
        .select("user_id, status, created_at, price_usd_cents")
        .eq("provider_env", "live")
        .in("user_id", chunk)
        .gte("created_at", since)
        .lt("created_at", ordersUntil)
        .range(from, to),
    );
    for (const row of rows) {
      orders.push({
        userId: row.user_id,
        at: row.created_at,
        status: row.status,
        priceUsdCents: row.price_usd_cents,
      });
    }
  }

  const readout = summarizeBlackFriday({
    shown: toRows(shown),
    pressed: toRows(pressed),
    payPressed: toRows(payPressed),
    orders,
    staffIds,
  });

  const memberSaleOrders = saleOrders.filter((row) => !staffIds.has(row.user_id));
  const emails = new Map<string, string>();
  await Promise.all(
    readout.people.slice(0, TABLE_ROWS).map(async ({ userId }) => {
      const { data } = await supabase.auth.admin.getUserById(userId);
      if (data.user?.email) emails.set(userId, data.user.email);
    }),
  );

  return {
    ...readout,
    allSalePaid: {
      orders: memberSaleOrders.length,
      cents: memberSaleOrders.reduce((sum, row) => sum + row.price_usd_cents, 0),
    },
    emails,
  };
}
