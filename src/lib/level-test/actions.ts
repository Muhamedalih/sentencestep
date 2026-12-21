"use server";

import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

import { fiveLevel, isTier } from "./levels";

/**
 * Keeps the level chosen among the five on the signed-in learner's account (`five_level`, beside their
 * name). With `site`, the whole site moves to it: profiles.starting_level too, which every page reads.
 */
export async function saveTierAction(tier: number, site: boolean): Promise<boolean> {
  if (!isTier(tier)) return false;
  const user = await getCurrentUser();
  if (!user) return false;
  try {
    const supabase = await createClient();
    if (site) {
      const { error } = await supabase
        .from("profiles")
        .update({ starting_level: fiveLevel(tier).startingLevel })
        .eq("id", user.id);
      if (error) return false;
    }
    const { error } = await supabase.auth.updateUser({ data: { five_level: tier } });
    if (error) return false;
    // The token the next pages read carries the new level.
    await supabase.auth.refreshSession().catch(() => undefined);
    if (site) revalidatePath("/learn", "layout");
    return true;
  } catch (error) {
    console.error("[level-test] saving the level failed", error);
    return false;
  }
}
