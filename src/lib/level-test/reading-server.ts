import { getEffectiveFeatures } from "@/lib/features/queries";
import { getCurrentUser } from "@/lib/supabase/auth";

import { cefrReading, type CefrReading } from "./reading";

/** This learner's reading of the levels (see cefrReading); both reads are kept for the request. */
export async function getCefrReading(): Promise<CefrReading> {
  const [features, user] = await Promise.all([getEffectiveFeatures(), getCurrentUser()]);
  return cefrReading(features.rollouts, user?.fiveLevel);
}
