import { cache } from "react";

import { getCurrentUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

/** The signed-in learner's profiles.starting_level, or null: not chosen, a guest, or it could not be read. */
export const getOwnStartingLevel = cache(async (): Promise<number | null> => {
  const user = await getCurrentUser();
  if (!user) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("profiles")
      .select("starting_level")
      .eq("id", user.id)
      .maybeSingle();
    return typeof data?.starting_level === "number" ? data.starting_level : null;
  } catch {
    return null;
  }
});
