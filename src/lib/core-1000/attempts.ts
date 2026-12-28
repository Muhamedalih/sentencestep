"use server";

import { after } from "next/server";

import { getEffectiveFeatures } from "@/lib/features/queries";
import { getCurrentUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { followReviewRows } from "@/lib/word-bank/review-load";

/** One answer about a word (see supabase/migrations/20250368000000_word_attempts.sql). */
export interface WordAttempt {
  wordId: string;
  kind: "meaning" | "listen" | "type" | "letters" | "match" | "placement" | "check" | "other";
  ok: boolean;
  ms: number | null;
  source: "round" | "exam" | "placement" | "stage-check" | "jump" | "station" | "review";
}

const KINDS = new Set([
  "meaning",
  "listen",
  "type",
  "letters",
  "match",
  "placement",
  "check",
  "other",
]);
const SOURCES = new Set(["round", "exam", "placement", "stage-check", "jump", "station", "review"]);

/**
 * Phase 1 of the words plan: a round's answers, written once at its end (one request, not one per
 * answer). Signed-in learners with the permission wordsOneRoad only; anything malformed is dropped.
 */
export async function logWordAttemptsAction(attempts: WordAttempt[]): Promise<number> {
  if (!Array.isArray(attempts) || attempts.length === 0) return 0;
  const user = await getCurrentUser();
  if (!user) return 0;
  const features = await getEffectiveFeatures();
  if (!features.rollouts.wordsOneRoad) return 0;
  const rows = attempts
    .slice(0, 80)
    .filter(
      (one) =>
        typeof one.wordId === "string" &&
        one.wordId.length > 0 &&
        one.wordId.length <= 120 &&
        KINDS.has(one.kind) &&
        SOURCES.has(one.source) &&
        typeof one.ok === "boolean",
    )
    .map((one) => ({
      user_id: user.id,
      word_id: one.wordId,
      kind: one.kind,
      ok: one.ok,
      ms:
        typeof one.ms === "number" && Number.isFinite(one.ms)
          ? Math.max(0, Math.min(600000, Math.round(one.ms)))
          : null,
      source: one.source,
    }));
  if (rows.length === 0) return 0;
  // Permissions wordsReview and wordsFinal: the round's words get their next FSRS day, once, after the answer is sent.
  if (features.rollouts.wordsReview || features.rollouts.wordsFinal)
    after(() => followReviewRows(user.id));
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("word_attempts").insert(rows);
    return error ? 0 : rows.length;
  } catch {
    return 0;
  }
}
