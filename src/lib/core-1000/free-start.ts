import { isAdmin } from "@/lib/admin/access";
import { hasPremiumAccess } from "@/lib/billing/access";
import {
  CORE_FREE_STAGES,
  currentStage,
  knownCoreWords,
  placeOfGroup,
  STAGE_COUNT,
  type WordsRoad,
} from "@/lib/core-1000/model";
import { getWordsRoad } from "@/lib/core-1000/road-server";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { isLearnerViewOn } from "@/lib/hybrid/learner-view";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchWordProgress } from "@/lib/supabase/queries/word-progress";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";

/**
 * The free first station of a learner's own stage (permission wordsFreeStart). The level check can place
 * a learner who has not paid in a stage that is Premium: its first set (5 words) is then theirs, once.
 * Which stage it is stays in the account's app_metadata (`core_free`), which only the server can write,
 * and comes with the sign-in token, so asking about it reads nothing.
 */

export interface WordsAccess {
  /** Every stage opens. */
  premium: boolean;
  /** An admin looks at the words as a learner who has not paid: no station is given to their account. */
  preview: boolean;
  /** Admins only: whether they look as such a learner now. Null for everyone else. */
  adminView: boolean | null;
}

/** What the words open for this visitor. The learner's view only ever takes an admin's access away. */
export async function getWordsAccess(): Promise<WordsAccess> {
  const [premium, admin, view, features] = await Promise.all([
    hasPremiumAccess(),
    isAdmin(),
    isLearnerViewOn(),
    getEffectiveFeatures(),
  ]);
  const open = features.rollouts.wordsFreeStart;
  const preview = open && admin && view;
  return {
    premium: preview ? false : premium || admin,
    preview,
    adminView: open && admin ? view : null,
  };
}

/** The Premium stage the learner stands in, from their finished words and the stages counted for them. */
async function ownPaidStage(userId: string, passed: number): Promise<number | null> {
  const [done, road] = await Promise.all([fetchWordProgress(userId), getWordsRoad()]);
  const n = currentStage(knownCoreWords(new Set(done), passed, road), road)?.n ?? null;
  return n !== null && n > CORE_FREE_STAGES ? n : null;
}

/** The stage whose first set is free for this learner, or null: not given yet, or no need of one. */
export async function freeStartStage(access: WordsAccess): Promise<number | null> {
  if (access.premium || !(await getEffectiveFeatures()).rollouts.wordsFreeStart) return null;
  const user = await getCurrentUser();
  if (!user) return null;
  if (!access.preview) return user.coreFree ?? null;
  return ownPaidStage(user.id, user.coreLevel ?? 0);
}

/** Whether a set of a Premium part, by its number in an address (setHref), is the one free for this learner. */
export async function isFreeStartSet(
  access: WordsAccess,
  groupId: string,
  set: number,
): Promise<boolean> {
  const road = await getWordsRoad();
  const core = placeOfGroup(groupId, road);
  if (!core || core.part !== 1 || core.stage <= CORE_FREE_STAGES) return false;
  if (road.stages[core.stage - 1]?.parts[0]?.sets[0]?.home !== set) return false;
  return (await freeStartStage(access)) === core.stage;
}

/** Whether a word is one of the five of this learner's free station (its group being a Premium part). */
export async function isFreeStartWord(groupId: string, wordId: string): Promise<boolean> {
  const road = await getWordsRoad();
  const core = placeOfGroup(groupId, road);
  if (!core || core.part !== 1 || core.stage <= CORE_FREE_STAGES) return false;
  const first = road.stages[core.stage - 1]?.parts[0]?.sets[0];
  if (!first?.words.some((word) => word.id === wordId)) return false;
  return isFreeStartSet(await getWordsAccess(), groupId, first.home);
}

/** The five words of the free station in a stage are all known: it was used, and stays where it is. */
function stationDone(stage: number, completed: ReadonlySet<string>, road: WordsRoad): boolean {
  const words = road.stages[stage - 1]?.parts[0]?.sets[0]?.words ?? [];
  return (
    words.length > 0 &&
    words.every((word) => completed.has(word.id) || word.twins.some((twin) => completed.has(twin)))
  );
}

const asKnown = (stage: number | null) => ({ stage, tokenBehind: false });

/**
 * Gives the learner their free station: the first stage it was given in stays, whatever a later check
 * says. With permission levelTest it moves with a newer result until its five words are learned, so a
 * test taken again never leaves it in a stage too hard for them. Answers the stage, or null when there is
 * nothing to give (paid, signed out, stages 1-2), and whether the learner's sign-in token is behind the
 * account: never for an admin who only looks as a learner, whose account is given nothing.
 */
export async function giveFreeStart(
  passed: number,
): Promise<{ stage: number | null; tokenBehind: boolean }> {
  const level = Number.isInteger(passed) ? Math.max(0, Math.min(STAGE_COUNT, passed)) : 0;
  const [access, features, user] = await Promise.all([
    getWordsAccess(),
    getEffectiveFeatures(),
    getCurrentUser(),
  ]);
  if (!features.rollouts.wordsFreeStart || access.premium || !user) return asKnown(null);
  if (access.preview) return asKnown(await ownPaidStage(user.id, level));
  const follows = features.rollouts.levelTest || features.rollouts.wordsJumps;
  if (user.coreFree && !follows) return asKnown(user.coreFree);
  if (!isServiceRoleConfigured()) return asKnown(user.coreFree ?? null);
  const stage = await ownPaidStage(user.id, level);
  if (stage === null) return asKnown(user.coreFree ?? null);
  const onAccount = (n: number) => ({ stage: n, tokenBehind: user.coreFree !== n });
  const auth = createServiceRoleClient().auth.admin;
  // The token may be older than the account: the account decides.
  const { data, error } = await auth.getUserById(user.id);
  if (error) throw error;
  const given: unknown = data.user.app_metadata?.core_free;
  if (typeof given === "number") {
    if (!follows || given === stage) return onAccount(given);
    if (stationDone(given, new Set(await fetchWordProgress(user.id)), await getWordsRoad()))
      return onAccount(given);
  }
  const { error: failed } = await auth.updateUserById(user.id, {
    app_metadata: { core_free: stage },
  });
  if (failed) throw failed;
  return onAccount(stage);
}
