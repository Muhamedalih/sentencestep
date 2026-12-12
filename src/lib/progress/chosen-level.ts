import { cache } from "react";

import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchProfileStartingLevel } from "@/lib/supabase/queries/profile";

/**
 * The level the signed-in learner chose (Profile, or the first-run question): 1 beginner, 2
 * intermediate, 3 advanced. The Stories and Words level tabs open on it. A guest, a learner who
 * skipped the question, or a failed read gets 1 (beginner), as before. One small read, once per request.
 */
export const viewerChosenLevel = cache(async (): Promise<1 | 2 | 3> => {
  const user = await getCurrentUser();
  if (!user) return 1;
  const level = await fetchProfileStartingLevel(user.id).catch(() => null);
  return level === 2 || level === 3 ? level : 1;
});
