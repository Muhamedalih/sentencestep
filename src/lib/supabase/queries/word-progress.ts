import { readAllPages } from "@/lib/supabase/read-all-pages";
import { createClient } from "@/lib/supabase/server";

/** Signed-in-only reads/writes for word_progress — always the session-aware server client, since RLS scopes every row to auth.uid() = user_id. */

export async function fetchWordProgress(userId: string): Promise<string[]> {
  const supabase = await createClient();
  // Page by page: one request would be cut silently at 1,000 words, and the newest would be the lost ones.
  const rows = await readAllPages((from, to) =>
    supabase
      .from("word_progress")
      .select("word_id")
      .eq("user_id", userId)
      // Oldest first, so the last word is the one typed most recently (the Words banner leans the book of its topic).
      .order("completed_at", { ascending: true })
      .order("word_id")
      .range(from, to),
  );
  return rows.map((row) => row.word_id);
}

export async function upsertWordCompletion(userId: string, wordId: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("word_progress").upsert(
    {
      user_id: userId,
      word_id: wordId,
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,word_id" },
  );
  if (error) throw error;
}

/**
 * Every completed word with the moment it was FIRST completed. `created_at`,
 * not `completed_at`: the upsert above moves completed_at on every re-typing,
 * so only created_at says "this word was new on that day" (Home's plan).
 */
export async function fetchWordProgressDated(
  userId: string,
): Promise<{ wordId: string; firstAt: string }[]> {
  const supabase = await createClient();
  // Page by page: one request would be cut silently at 1,000 words.
  const rows = await readAllPages((from, to) =>
    supabase
      .from("word_progress")
      .select("word_id, created_at")
      .eq("user_id", userId)
      .order("word_id")
      .range(from, to),
  );
  return rows.map((row) => ({ wordId: row.word_id, firstAt: row.created_at }));
}
