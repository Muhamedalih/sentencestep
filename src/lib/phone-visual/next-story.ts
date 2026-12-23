/** The story a learner writes next (permission phoneVisual): used by Home's stage and the stories' page. Pure. */

interface StoryLike {
  id: string;
  level: number;
  isFree: boolean;
}

/**
 * The first story, in the order given, that opens for this learner and is not finished: at their own
 * level, else at the nearest level above, else below. Null when every open story is finished.
 */
export function nextStory<T extends StoryLike>(
  stories: readonly T[],
  {
    level,
    finished,
    opensAll,
  }: { level: number; finished: ReadonlySet<string>; opensAll: boolean },
): T | null {
  const open = stories.filter((one) => (opensAll || one.isFree) && !finished.has(one.id));
  const levels = [...new Set(open.map((one) => one.level))].sort((a, b) => a - b);
  const at =
    levels.find((one) => one >= level) ?? (levels.length > 0 ? levels[levels.length - 1] : null);
  return open.find((one) => one.level === at) ?? null;
}
