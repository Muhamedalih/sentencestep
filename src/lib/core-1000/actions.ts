"use server";

import { getCurrentUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

/**
 * Keeps the words level check result (the «الأساس» stages it counted, 0 to 10) on the signed-in
 * learner's account, beside their name, so it is the same on every device. No table: the account's
 * own data, which every page already reads in its sign-in token. A guest's result stays in the browser.
 */
export async function saveCoreLevelAction(passed: number): Promise<boolean> {
  if (!Number.isInteger(passed) || passed < 0 || passed > 10) return false;
  const user = await getCurrentUser();
  if (!user) return false;
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.updateUser({ data: { core_level: passed } });
    if (error) return false;
    // The token the next pages read carries the new value; without it they see it once it refreshes.
    await supabase.auth.refreshSession().catch(() => undefined);
    return true;
  } catch {
    return false;
  }
}
