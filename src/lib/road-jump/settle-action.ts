"use server";

import { keptStages } from "@/lib/core-1000/kept-stages";
import { roadFor } from "@/lib/core-1000/model";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { unpackTest } from "@/lib/level-test/saved";
import { coreLevelOf, getCurrentUser } from "@/lib/supabase/auth";
import { fetchProfileStartingLevel } from "@/lib/supabase/queries/profile";
import { fetchWordProgressDated } from "@/lib/supabase/queries/word-progress";
import { createClient } from "@/lib/supabase/server";

import { packRoad, placeOf, provenStages, studiedByStage, unpackRoad, type Place } from "./place";

/**
 * Works out the signed-in learner's place on the words road once (see place.ts), and the stages that stay
 * where they were for them (kept-stages.ts), and keeps both on their account. `here`: the stages this
 * browser counted for them, for an account that has none yet (a guest who then signed in); `hereTested`:
 * the old level test counted them. Null: nothing was changed, and the road stays as it is.
 */
export async function settleRoadAction(
  here: number,
  hereTested: boolean,
  /** The stages a guest kept in this browser: a new account goes on with them. */
  hereKept: readonly number[] | null = null,
): Promise<Place | null> {
  const [user, features] = await Promise.all([getCurrentUser(), getEffectiveFeatures()]);
  if (!user || !features.rollouts.wordsJumps) return null;
  const { wordsLongRoad } = features.rollouts;
  try {
    const supabase = await createClient();
    // The token may be older than the account: the account decides.
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) return null;
    const kept = data.user.user_metadata ?? {};
    const saved = unpackRoad(kept.words_road);
    // Read so that a failure stops here: "no level chosen" would move a B1 learner to stage 1.
    const chosen = await fetchProfileStartingLevel(user.id);
    const level = chosen === 1 || chosen === 2 || chosen === 3 ? chosen : 0;
    const own = coreLevelOf(kept.core_level);
    const passed = own ?? coreLevelOf(here) ?? 0;
    if (saved && saved.level === level && saved.long === wordsLongRoad && saved.looked)
      return { passed, road: saved };
    const words = await fetchWordProgressDated(user.id);
    const road = roadFor(
      features.rollouts,
      saved?.looked
        ? (saved.kept ?? [])
        : [
            ...keptStages(words, passed, saved?.kept),
            ...(!saved && Array.isArray(hereKept) ? hereKept : []),
          ],
    );

    const tested =
      unpackTest(kept.level_test)?.passed ?? (own === null && hereTested === true ? passed : null);
    let answers: { word_id: string; ok: boolean; source: string }[] = [];
    if (!saved && tested !== null) {
      const read = await supabase
        .from("word_attempts")
        .select("word_id, ok, source")
        .eq("user_id", user.id)
        .in("source", ["stage-check", "jump"])
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .limit(1000);
      if (read.error) return null;
      answers = read.data ?? [];
    }
    const place = placeOf({
      level,
      passed,
      tested,
      studied: studiedByStage(new Set(words.map((one) => one.wordId)), road),
      proven: provenStages(answers, road),
      saved,
      road,
    });
    const { error: failed } = await supabase.auth.updateUser({
      data: { core_level: place.passed, words_road: packRoad(place.road) },
    });
    if (failed) return null;
    await supabase.auth.refreshSession().catch(() => undefined);
    return place;
  } catch (error) {
    console.error("[road-jump] working out the place failed", error);
    return null;
  }
}

/**
 * The message about the new road was read, or the notice about jumping was seen: it does not come again,
 * on any device.
 */
export async function roadSeenAction(what: "message" | "notice"): Promise<void> {
  const user = await getCurrentUser();
  if (!user || (what !== "message" && what !== "notice")) return;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    const saved = unpackRoad(data.user?.user_metadata?.words_road);
    if (!saved || (what === "message" ? !saved.message : saved.noticed)) return;
    // The message speaks of jumping too, so the notice has nothing left to say.
    const next = { ...saved, noticed: true, message: what === "message" ? false : saved.message };
    await supabase.auth.updateUser({ data: { words_road: packRoad(next) } });
    await supabase.auth.refreshSession().catch(() => undefined);
  } catch (error) {
    console.error("[road-jump] keeping what was seen failed", error);
  }
}
