import { createClient } from "@/lib/supabase/server";
import type { GoalRow } from "./week";

/**
 * Reads and writes of «تقدّمي» (see 20250372000000_progress_page.sql). Session-aware client: row level
 * security limits every read to the learner's own rows. The reads throw; load.ts turns a failure (or the
 * migration not applied yet) into «no minutes» and the usual goal.
 */

export async function fetchStudySeconds(
  userId: string,
  fromISO: string,
): Promise<Map<string, number>> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("study_days")
    .select("day, seconds")
    .eq("user_id", userId)
    .gte("day", fromISO);
  if (error) throw error;
  return new Map((data ?? []).map((row) => [row.day, row.seconds]));
}

/** The first day any minute was counted for this learner. */
export async function fetchCountedFrom(userId: string): Promise<string | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("study_days")
    .select("day")
    .eq("user_id", userId)
    .order("day", { ascending: true })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data?.day ?? null;
}

export async function addStudySeconds(day: string, seconds: number): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.rpc("add_study_seconds", { p_day: day, p_seconds: seconds });
  if (error) throw error;
}

/** The latest goals: this week's and one that waits for the next are always among them. */
export async function fetchGoals(userId: string): Promise<GoalRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("weekly_goals")
    .select("week, days")
    .eq("user_id", userId)
    .order("week", { ascending: false })
    .limit(3);
  if (error) throw error;
  return data ?? [];
}

export async function saveGoal(week: string, days: number): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_weekly_goal", { p_week: week, p_days: days });
  if (error) throw error;
}

/** The videos finished, each with the moment. */
export async function fetchVideoFinishes(
  userId: string,
): Promise<{ videoId: string; at: string }[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("video_finishes")
    .select("video_id, finished_at")
    .eq("user_id", userId);
  if (error) throw error;
  return (data ?? []).map((row) => ({ videoId: row.video_id, at: row.finished_at }));
}

export async function countFinishedPassages(userId: string): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("passage_progress")
    .select("passage_id", { count: "exact", head: true })
    .eq("user_id", userId)
    .not("completed_at", "is", null);
  if (error) throw error;
  return count ?? 0;
}

export async function countSavedWords(userId: string): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("saved_words")
    .select("word", { count: "exact", head: true })
    .eq("user_id", userId);
  if (error) throw error;
  return count ?? 0;
}

/** When the learner's running subscription began. */
export async function fetchSubscribedSince(userId: string): Promise<string | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subscriptions")
    .select("current_period_start")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data?.current_period_start ?? null;
}

/** Days really practised since a date (forgiven and frozen days are not practice). */
export async function countPractisedDays(userId: string, fromISO: string): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("activity_days")
    .select("day", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("kind", "active")
    .gte("day", fromISO);
  if (error) throw error;
  return count ?? 0;
}
