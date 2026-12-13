"use server";

import { getEffectiveFeatures } from "@/lib/features/queries";
import { getCurrentUser } from "@/lib/supabase/auth";
import {
  isMissingRulesSchema,
  recordLearnerRuleReview,
} from "@/lib/supabase/queries/learner-rules";

import { wordStopAt } from "./index";

/** The learner's "today" arrives from the page; anything further than this from the server's own clock is not a day they could be in. */
const MAX_DAY_SKEW_MS = 2 * 24 * 60 * 60 * 1000;

/**
 * Records a finished grammar stop (permission wordStops) as an answer to its rule in the rule course, through
 * the same atomic record_learner_rule_review() the rule of the day uses: three right answers of three is a
 * clean answer, two an assisted one, fewer a missed one. So the rule joins «قواعدي» and comes back for review
 * on the course's own schedule. Everything arrives as client input, so it is re-validated, and both
 * permissions must be open for the caller. Best-effort: the stop's screen carries on either way.
 */
export async function recordWordStopAction(input: unknown): Promise<{ ok: boolean }> {
  try {
    const parsed = parseStopAnswer(input);
    if (
      !parsed ||
      Math.abs(Date.parse(`${parsed.todayISO}T12:00:00Z`) - Date.now()) > MAX_DAY_SKEW_MS
    ) {
      return { ok: false };
    }
    const stop = wordStopAt(parsed.topicId, parsed.n);
    if (!stop) return { ok: false };
    const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
    if (!features.rollouts.wordStops || !features.rollouts.dailyRule || !user) return { ok: false };
    const outcome = parsed.right === 3 ? "clean" : parsed.right === 2 ? "assisted" : "missed";
    const recorded = await recordLearnerRuleReview({
      ruleId: stop.ruleId,
      outcome,
      todayISO: parsed.todayISO,
    });
    return { ok: Boolean(recorded) };
  } catch (error) {
    if (isMissingRulesSchema(error)) {
      console.warn("[word-stops] the learner_rules migration is not applied yet");
    } else {
      console.error("[word-stops] recordWordStopAction failed", error);
    }
    return { ok: false };
  }
}

function parseStopAnswer(
  input: unknown,
): { topicId: string; n: number; right: number; todayISO: string } | null {
  if (typeof input !== "object" || input === null) return null;
  const { topicId, n, right, todayISO } = input as Record<string, unknown>;
  if (typeof topicId !== "string" || !/^[a-z0-9-]{1,60}$/.test(topicId)) return null;
  if (typeof n !== "number" || !Number.isInteger(n) || n < 1 || n > 9) return null;
  if (typeof right !== "number" || !Number.isInteger(right) || right < 0 || right > 3) return null;
  if (typeof todayISO !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(todayISO)) return null;
  return { topicId, n, right, todayISO };
}
