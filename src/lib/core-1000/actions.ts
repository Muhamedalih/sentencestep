"use server";

import { giveFreeStart } from "@/lib/core-1000/free-start";
import { STAGE_COUNT } from "@/lib/core-1000/model";
import { packTest, unpackTest, type SavedTest } from "@/lib/level-test/saved";
import { getCurrentUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

/**
 * Keeps the words level check result (the stages of the road it counted, 0 to 30) on the signed-in
 * learner's account, beside their name, so it is the same on every device. No table: the account's
 * own data, which every page already reads in its sign-in token. A guest's result stays in the browser.
 * `test`: the level test it came from (permission levelTest), kept beside it.
 */
export async function saveCoreLevelAction(passed: number, test?: SavedTest): Promise<boolean> {
  if (!Number.isInteger(passed) || passed < 0 || passed > STAGE_COUNT) return false;
  const user = await getCurrentUser();
  if (!user) return false;
  // Read back through the same check as a saved one: nothing malformed reaches the account.
  const kept = test ? unpackTest(packTest(test)) : null;
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.updateUser({
      data: { core_level: passed, ...(kept ? { level_test: packTest(kept) } : {}) },
    });
    if (error) return false;
    // The token the next pages read carries the new value; without it they see it once it refreshes.
    await supabase.auth.refreshSession().catch(() => undefined);
    return true;
  } catch {
    return false;
  }
}

/**
 * Step 3 of the words road: the opening of the passage a finished stage leads to, read right on the
 * finish screen: six lines around the stage's own line, English only.
 */
export async function stageReadingAction(passageId: string, line: string): Promise<string[]> {
  if (!/^[a-z0-9-]{1,80}$/.test(passageId)) return [];
  try {
    const { loadPassageSentences } = await import("@/lib/passages/narration");
    const supabase = await createClient();
    const lines = (await loadPassageSentences(supabase, passageId)).map((one) => one.en.trim());
    const head = line.split(/[.!?]/)[0]!.trim().toLowerCase();
    const at = lines.findIndex((one) => one.toLowerCase().includes(head));
    // Six lines with the stage's own line among them (four before it when the story has them).
    const start = at < 0 ? 0 : Math.max(0, Math.min(at - 4, lines.length - 6));
    return lines.slice(start, start + 6).filter(Boolean);
  } catch {
    return [];
  }
}

/**
 * The free first station of the learner's own stage (permission wordsFreeStart): gives it if it was not
 * given yet, and answers the stage it is in. The sign-in token is renewed when it is behind the account, so
 * the next page knows it, and only then: a new token is a new cookie, and a Server Action that writes one
 * makes Next build the page again and throw away every page the browser holds ready.
 */
export async function giveFreeStartAction(passed: number): Promise<number | null> {
  try {
    const { stage, tokenBehind } = await giveFreeStart(passed);
    if (tokenBehind) await (await createClient()).auth.refreshSession().catch(() => undefined);
    return stage;
  } catch (error) {
    console.error("[words-free-start] giving the station failed", error);
    return null;
  }
}
