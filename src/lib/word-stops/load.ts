import { fetchLearnerRuleStates } from "@/lib/supabase/queries/learner-rules";

import { mapStopsByTopic, type MapWordStop } from "./index";

export interface MapWordStops {
  /** Each topic's stops, in order: rule id and title. */
  byTopic: Record<string, MapWordStop[]>;
  /** The rules the learner has met (in a stop or in the rule of the day): their stops are done. */
  met: string[];
}

/**
 * What the phone's words map needs for its grammar stops (permission wordStops): one small read of the
 * learner's own rule rows (RLS-scoped, at most a few dozen). Never throws: a failed read draws every stop as
 * not done yet.
 */
export async function loadMapWordStops(
  userId: string,
  topicIds: readonly string[],
): Promise<MapWordStops> {
  const met = await fetchLearnerRuleStates(userId)
    .then((rows) => rows.map((row) => row.ruleId))
    .catch((error: unknown) => {
      console.error("[word-stops] could not read the learner's rules", error);
      return [] as string[];
    });
  return { byTopic: mapStopsByTopic(topicIds), met };
}
