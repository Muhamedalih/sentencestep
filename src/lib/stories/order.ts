import type { LessonCompletion } from "@/lib/progress/types";

/**
 * The Beginner stories from the easiest to the hardest (permission storiesOrder), and where each of the
 * first three of the five levels starts in them. Scored on 2026-12-22 on the words a learner of the first
 * stages of «الأساس» knows, the length of the sentences and the grammar in them, then read one by one.
 * Pure and client-safe. Nothing is written to the database: a story keeps its own order there, and only the
 * numbers the viewer's list carries change hands, so closing the permission brings today's order back.
 */
export const STORY_ORDER: readonly string[] = [
  "story-81", // 1. Waiting in the Rain
  "story-80", // 2. My Phone Hates Me
  "story-79", // 3. The Runaway Balloon
  "story-82", // 4. Fourth Try
  "story-86", // 5. One Wish
  "story-92", // 6. The Last Verse
  "story-87", // 7. One Warm Day
  "story-140", // 8. The Morning Visitor
  "story-90", // 9. Still Nothing
  "story-97", // 10. Waiting for Wind
  "story-157", // 11. Finally
  "story-142", // 12. Puddle Jumping
  "story-152", // 13. The Hiccup Cure
  "story-85", // 14. Inside Out
  "story-89", // 15. The Hallway Light
  "story-145", // 16. One Golden Leaf
  "story-88", // 17. Nothing But Stories
  "story-155", // 18. Seven Years
  "story-94", // 19. The Last Cookie
  "story-93", // 20. The Mystery Box
  "story-83", // 21. Loose Dog
  "story-148", // 22. One More Minute
  "story-147", // 23. The Sock Mystery
  "story-141", // 24. The Giant Bubble
  "story-202", // 25. The Loudest Sneeze
  "story-151", // 26. Just Ask
  "story-84", // 27. The Leaning Cake
  "story-153", // 28. Grand Opening
  "story-144", // 29. The Sandcastle
  "story-139", // 30. Too Slow
  "story-143", // 31. Three Tries
  "story-146", // 32. Jar of Light
  "story-149", // 33. The Missing Piece
  "story-91", // 34. One Missing Shoe
  "story-200", // 35. Wrong Number
  "story-95", // 36. Second Place
  "story-154", // 37. Lights Out
  "story-96", // 38. The Couch Nap
  "story-150", // 39. Happy Accident
  "story-98", // 40. The Bathroom Visitor
  "story-158", // 41. Direct Hit
  "story-211", // 42. Mama's Tired Hands
  "story-201", // 43. The Mailbox
  "story-156", // 44. Slow and Steady
  "story-199", // 45. The 8:15 Bus
];

/** Every one of them is on the first level of the Stories. */
const STORY_LEVEL = 1;

/** Where a learner of the second and the third of the five levels starts, counted from 1. */
export const SECOND_LEVEL_START = 6;
export const THIRD_LEVEL_START = 21;

/**
 * The moment the order is opened to learners (ISO), to be written here in the release that opens it. An
 * account that finished one of these stories before it keeps today's order, so its next story does not
 * change. While it is null, every learner who has finished one keeps today's order.
 */
export const STORY_ORDER_OPENED_AT: string | null = null;

/**
 * The place in the order (from 1) a learner starts at. The second level's start is for a learner who can
 * open every story: the free ones are the 1st, 2nd, 3rd and 30th, so on the free plan it would begin
 * with the hardest of the four.
 */
export function storyStart(input: {
  /** The level chosen among the five, if any. */
  tier: number | null | undefined;
  /** profiles.starting_level: a learner who has moved up since starts the Beginner stories at the first. */
  startingLevel: number | null | undefined;
  isPremium: boolean;
}): number {
  if (input.startingLevel && input.startingLevel > STORY_LEVEL) return 1;
  if (input.tier === 3) return THIRD_LEVEL_START;
  return input.tier === 2 && input.isPremium ? SECOND_LEVEL_START : 1;
}

/** Whether this learner had already begun the Beginner stories when the order was opened. */
export function keepsTodaysOrder(
  completions: readonly Pick<LessonCompletion, "lessonId" | "completedAt" | "firstCompletedAt">[],
  openedAt: string | null = STORY_ORDER_OPENED_AT,
): boolean {
  const opened = openedAt === null ? Infinity : Date.parse(openedAt);
  return completions.some(
    (entry) =>
      STORY_ORDER.includes(entry.lessonId) &&
      Date.parse(entry.firstCompletedAt ?? entry.completedAt) < opened,
  );
}

/**
 * The same list, with the Beginner stories' own order numbers dealt out again: the easiest first, or from
 * `start` on with the easier ones after the last. The list's sequence and every other story are left as
 * they are (each reader sorts by level and order itself), and no number is used twice.
 */
export function orderStories<T extends { id: string; level: number; order: number }>(
  units: T[],
  start = 1,
): T[] {
  const listed = new Map(
    units.filter((unit) => unit.level === STORY_LEVEL).map((unit) => [unit.id, unit] as const),
  );
  const ids = [...STORY_ORDER.slice(start - 1), ...STORY_ORDER.slice(0, start - 1)].filter((id) =>
    listed.has(id),
  );
  const numbers = ids.map((id) => listed.get(id)!.order).sort((a, b) => a - b);
  const orderOf = new Map(ids.map((id, index) => [id, numbers[index]!] as const));
  return units.map((unit) => {
    const order = listed.has(unit.id) ? orderOf.get(unit.id) : undefined;
    return order === undefined ? unit : { ...unit, order };
  });
}
