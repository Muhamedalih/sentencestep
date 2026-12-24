import { unstable_cache } from "next/cache";
import { cache } from "react";

import { testerUserIds } from "@/lib/admin/home-queries";
import {
  DAY_MS,
  dayKeyOf,
  daysBack,
  dayStart,
  toWindowDay,
  type WindowDay,
  type WindowView,
} from "@/lib/admin/subscribe-window";
import { SUBSCRIBE_REMINDER_SOURCE } from "@/lib/billing/subscribe-reminder";
import { readAllPages } from "@/lib/supabase/read-all-pages";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

/** An event is written a moment after the press, so a day is only kept for good a little after its end. */
const SETTLED_MS = 10 * 60 * 1000;
/** Days read at the same time. */
const AT_ONCE = 6;

async function readDay(key: string): Promise<WindowDay> {
  const supabase = createServiceRoleClient();
  const from = new Date(dayStart(key)).toISOString();
  const until = new Date(dayStart(key) + DAY_MS).toISOString();

  const [users, views, buttons] = await Promise.all([
    readAllPages((start, end) =>
      supabase
        .from("analytics_events")
        .select("user_id")
        .not("user_id", "is", null)
        .gte("created_at", from)
        .lt("created_at", until)
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .range(start, end),
    ),
    readAllPages((start, end) =>
      supabase
        .from("analytics_events")
        // The generated types cannot follow a path inside the JSON, so the shape is stated here.
        .select(
          "userId:user_id, surface:event_properties->>surface, src:event_properties->>src" as "*",
        )
        .eq("event_name", "UPGRADE_VIEWED")
        .gte("created_at", from)
        .lt("created_at", until)
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .range(start, end)
        .overrideTypes<WindowView[], { merge: false }>(),
    ),
    readAllPages((start, end) =>
      supabase
        .from("analytics_events")
        .select("user_id")
        .eq("event_name", "GATE_MOMENT_CLICKED")
        .eq("event_properties->>moment", SUBSCRIBE_REMINDER_SOURCE)
        .gte("created_at", from)
        .lt("created_at", until)
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .range(start, end),
    ),
  ]);

  return toWindowDay(key, {
    userIds: users.flatMap((row) => row.user_id ?? []),
    views,
    buttons: buttons.map((row) => row.user_id),
  });
}

/** A day that is over never changes, so it is read once; the running day is read every time. */
const readFinishedDay = unstable_cache(readDay, ["subscribe-window-day-v1"], { revalidate: false });
const readRunningDay = cache(readDay);

/**
 * The last `limit` days, newest first (today is the first). Read with the service-role client
 * (analytics_events is not readable by a session), so the caller must already have passed the admin gate.
 */
export async function getWindowDays(limit: number): Promise<WindowDay[]> {
  const now = Date.now();
  const keys = daysBack(dayKeyOf(now), limit);
  const days: WindowDay[] = [];
  for (let start = 0; start < keys.length; start += AT_ONCE) {
    days.push(
      ...(await Promise.all(
        keys
          .slice(start, start + AT_ONCE)
          .map((key) =>
            now >= dayStart(key) + DAY_MS + SETTLED_MS ? readFinishedDay(key) : readRunningDay(key),
          ),
      )),
    );
  }
  return days;
}

/** The owner, the editors and the owner's test accounts: in no figure. */
export const getStaffIds = cache(async (): Promise<Set<string>> => {
  const [staff, testers] = await Promise.all([
    createServiceRoleClient().from("profiles").select("id").in("role", ["admin", "editor"]),
    testerUserIds(),
  ]);
  if (staff.error) throw staff.error;
  return new Set([...staff.data.map((row) => row.id), ...testers]);
});
