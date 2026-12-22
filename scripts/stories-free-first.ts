/**
 * Makes the free English stories the first ones of every level in the order of src/lib/stories/order.ts: the
 * first two of the Beginner ones and the first of every other level (the owner's rule, 2026-12-22). Every
 * other published story of that order becomes Premium. The German stories are not touched.
 *
 * Only `is_free` is written, never a title, a sentence, a clip or an order. Dry run by default: prints
 * exactly what would change. Pass --apply to write it, then it reads everything back. Safe to run twice.
 * --undo (with --apply) puts back the eight that were free before.
 *
 * Run with: npx tsx --env-file=.env.local scripts/stories-free-first.ts [--undo] [--apply]
 */
import { createClient } from "@supabase/supabase-js";

import { FREE_AT_START, STORY_ORDERS } from "../src/lib/stories/order";
import type { Database } from "../src/types/database";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const apply = process.argv.includes("--apply");
const undo = process.argv.includes("--undo");

if (!url || !serviceRoleKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before running this.");
  process.exit(1);
}

const supabase = createClient<Database>(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

/** What was free until 2026-12-22. */
const FREE_BEFORE = [81, 80, 79, 139, 99, 159, 119, 179].map((n) => `story-${n}`);
const LEVELS = [1, 2, 3, 4] as const;
const ALL = LEVELS.flatMap((level) => STORY_ORDERS[level]);
const wanted = new Set(
  undo
    ? FREE_BEFORE
    : LEVELS.flatMap((level) => STORY_ORDERS[level].slice(0, FREE_AT_START[level])),
);

function fail(message: string): never {
  console.error(`\nStopped: ${message}`);
  process.exit(1);
}

async function read() {
  const { data, error } = await supabase
    .from("lessons")
    .select("id, title, is_free, status")
    .eq("mode", "stories")
    .in("id", ALL);
  if (error) fail(error.message);
  return new Map((data ?? []).map((row) => [row.id, row]));
}

async function set(id: string, free: boolean) {
  // Only a row that still has the other value is touched.
  const { error } = await supabase
    .from("lessons")
    .update({ is_free: free })
    .eq("id", id)
    .eq("mode", "stories")
    .eq("is_free", !free);
  if (error) fail(`${id}: ${error.message}`);
}

async function main() {
  console.log(apply ? "APPLYING changes.\n" : "DRY RUN (nothing is written; pass --apply).\n");
  const before = await read();
  for (const id of wanted)
    if (before.get(id)?.status !== "published") fail(`${id} is not a published story.`);

  const open = ALL.filter((id) => wanted.has(id) && !before.get(id)!.is_free);
  const lock = ALL.filter((id) => !wanted.has(id) && before.get(id)?.is_free);
  console.log(
    "Becoming free:",
    open.map((id) => `${id} "${before.get(id)!.title}"`).join(", ") || "-",
  );
  console.log(
    "Becoming Premium:",
    lock.map((id) => `${id} "${before.get(id)!.title}"`).join(", ") || "-",
  );
  if (!apply) return;

  // The new ones open first, so no level is ever without a free story.
  for (const id of open) await set(id, true);
  for (const id of lock) await set(id, false);

  const after = await read();
  const free = ALL.filter((id) => after.get(id)?.is_free);
  console.log("\nFree now:", free.map((id) => `${id} "${after.get(id)!.title}"`).join(", "));
  if (free.length !== wanted.size || free.some((id) => !wanted.has(id))) fail("not as wanted.");
  console.log("Done.");
}

void main();
