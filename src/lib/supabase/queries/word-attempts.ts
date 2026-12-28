import { createClient } from "@/lib/supabase/server";

/** One typed answer of the learner's, as word_attempts keeps it. */
export interface TypedAnswer {
  wordId: string;
  kind: string;
  ok: boolean;
  source: string;
  at: string;
}

const PAGE = 1000;
/** Two or three years of daily lessons; the newest are read first, so what falls off is the oldest. */
const MAX_PAGES = 12;

/**
 * The learner's typed answers, oldest first, with the results of their review stops (permission
 * wordsFinal). Session-aware client: RLS limits the read to the learner's own rows, the id is only a
 * filter (an admin may read everybody's).
 */
export async function fetchTypedAnswers(userId: string): Promise<TypedAnswer[]> {
  const supabase = await createClient();
  const answers: TypedAnswer[] = [];
  for (let page = 0; page < MAX_PAGES; page++) {
    const { data, error } = await supabase
      .from("word_attempts")
      .select("word_id, kind, ok, source, created_at")
      .eq("user_id", userId)
      .or("kind.eq.type,source.in.(review,station)")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(page * PAGE, page * PAGE + PAGE - 1);
    if (error) throw error;
    for (const row of data ?? [])
      answers.push({
        wordId: row.word_id,
        kind: row.kind,
        ok: row.ok,
        source: row.source,
        at: row.created_at,
      });
    if ((data?.length ?? 0) < PAGE) break;
  }
  return answers.reverse();
}
