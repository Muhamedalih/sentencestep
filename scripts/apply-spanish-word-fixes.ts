/**
 * Writes the Spanish fixes of scripts/data-spanish-word-fixes.json to the live content_translations table:
 *  - `hints`: word-list meanings that were a long definition ("Hijo o hija del tío o la tía") become the word
 *    itself ("El primo, la prima"). A row is changed only while it still holds the old text.
 *  - `openerWords`: the word-by-word meanings of the opening lessons, which only Arabic had. Only rows that do
 *    not exist are added.
 * Touches no lesson, word or audio row. Without --apply it only reports.
 *
 *   npx tsx --env-file=.env.local scripts/apply-spanish-word-fixes.ts [--apply]
 */
import { createClient } from "@supabase/supabase-js";

import type { Database } from "../src/types/database";
import fixes from "./data-spanish-word-fixes.json";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key)
  throw new Error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are needed");
const supabase = createClient<Database>(url, key, { auth: { persistSession: false } });
const apply = process.argv.includes("--apply");

async function current(type: "vocabulary_word" | "sentence", field: string, ids: string[]) {
  const found = new Map<string, unknown>();
  for (let i = 0; i < ids.length; i += 100) {
    const { data, error } = await supabase
      .from("content_translations")
      .select("content_id, value")
      .eq("content_type", type)
      .eq("field", field)
      .eq("locale", "es")
      .in("content_id", ids.slice(i, i + 100));
    if (error) throw error;
    for (const row of data) found.set(row.content_id, row.value);
  }
  return found;
}

async function main() {
  const hints = await current(
    "vocabulary_word",
    "hint",
    fixes.hints.map((hint) => hint.id),
  );
  const change = fixes.hints.filter((hint) => hints.get(hint.id) === hint.from);
  const done = fixes.hints.filter((hint) => hints.get(hint.id) === hint.to);
  const openerIds = Object.keys(fixes.openerWords);
  const openers = await current("sentence", "word_translations", openerIds);
  const add = openerIds.filter((id) => !openers.has(id));
  console.log(
    `meanings: ${change.length} to change, ${done.length} already done, ${fixes.hints.length - change.length - done.length} edited by someone else (left alone)`,
  );
  console.log(
    `opening lessons: ${add.length} to add, ${openerIds.length - add.length} already there`,
  );
  if (!apply) return console.log("Dry run: nothing written. Run again with --apply to write.");

  let changed = 0;
  for (const hint of change) {
    const { data, error } = await supabase
      .from("content_translations")
      .update({ value: hint.to, previous_value: hint.from })
      .eq("content_type", "vocabulary_word")
      .eq("field", "hint")
      .eq("locale", "es")
      .eq("content_id", hint.id)
      .select("content_id");
    if (error) throw error;
    changed += data.length;
  }
  const words: Record<string, { en: string; text: string }[]> = fixes.openerWords;
  if (add.length > 0) {
    const { error } = await supabase.from("content_translations").insert(
      add.map((id) => ({
        content_type: "sentence" as const,
        content_id: id,
        field: "word_translations",
        locale: "es" as const,
        value: words[id]!,
        status: "approved" as const,
        provider: "manual",
      })),
    );
    if (error) throw error;
  }
  console.log(`Written: ${changed} meanings changed, ${add.length} opening lessons added.`);
}

void main();
