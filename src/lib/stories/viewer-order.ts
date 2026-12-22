import { isAdmin } from "@/lib/admin/access";
import { viewerChosenLevel } from "@/lib/progress/chosen-level";
import type { LessonCompletion } from "@/lib/progress/types";
import { getRolloutAccess } from "@/lib/rollouts/queries";
import { getCurrentUser } from "@/lib/supabase/auth";
import { fetchUserProgress } from "@/lib/supabase/queries/progress";

import { levelsBegunBefore, orderStories, storyStart } from "./order";

/** What the caller has already read of the signed-in learner; without it one small read is made here. */
interface StoryHistory {
  completions: readonly Pick<LessonCompletion, "lessonId" | "completedAt" | "firstCompletedAt">[];
  startingLevel: number | null | undefined;
}

async function readHistory(userId: string): Promise<StoryHistory> {
  const [rows, startingLevel] = await Promise.all([fetchUserProgress(userId), viewerChosenLevel()]);
  return {
    completions: rows.flatMap((row) =>
      row.completed_at
        ? [
            {
              lessonId: row.lesson_id,
              completedAt: row.completed_at,
              firstCompletedAt: row.created_at,
            },
          ]
        : [],
    ),
    startingLevel,
  };
}

/**
 * The stories list in the order this viewer meets it (permission storiesOrder, see order.ts): used by every
 * place that shows the stories or picks the next one, so they all agree. The list comes back untouched when
 * the permission is closed (nothing is read then) and when a read fails; a level the learner had begun before
 * the order was opened keeps the order they knew. An admin always gets the new order, to be able to look at
 * it. Not to be called inside unstable_cache: it asks who is looking.
 */
export async function storiesForViewer<T extends { id: string; level: number; order: number }>(
  units: T[],
  viewer: {
    /** Or a way to ask, for a caller that has not needed it yet: not asked while the permission is closed. */
    isPremium: boolean | (() => Promise<boolean>);
    history?: StoryHistory | null;
  },
): Promise<T[]> {
  if (units.length === 0 || !(await getRolloutAccess()).storiesOrder) return units;
  try {
    const [user, admin] = await Promise.all([getCurrentUser(), isAdmin()]);
    if (!user) return orderStories(units);
    const history = viewer.history ?? (await readHistory(user.id));
    return orderStories(
      units,
      storyStart({
        tier: user.fiveLevel,
        startingLevel: history.startingLevel,
        isPremium:
          typeof viewer.isPremium === "function" ? await viewer.isPremium() : viewer.isPremium,
      }),
      admin ? [] : levelsBegunBefore(history.completions),
    );
  } catch (error) {
    console.error("[stories] reading the viewer's order failed; today's order stays", error);
    return units;
  }
}
