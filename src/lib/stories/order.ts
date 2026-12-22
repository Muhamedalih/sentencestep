import type { LessonCompletion } from "@/lib/progress/types";

/**
 * The stories of each level from the easiest to the hardest (permission storiesOrder), and where each of the
 * first three of the five levels starts in the Beginner ones. Scored on 2026-12-22 on the words a learner of
 * the level knows from «الأساس», the length of the sentences and the grammar in them, then read one by one.
 * Pure and client-safe. Nothing is written to the database: a story keeps its own order there, and only the
 * numbers the viewer's list carries change hands, so closing the permission brings today's order back.
 */
const BEGINNER: readonly string[] = [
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

const INTERMEDIATE: readonly string[] = [
  "story-99", // 1. The Search
  "story-103", // 2. Third Application
  "story-107", // 3. The Shoes I Didn't Buy
  "story-116", // 4. Let Her Finish
  "story-101", // 5. The Empty Seat
  "story-113", // 6. New City, New Rules
  "story-100", // 7. I Forgot Your Name
  "story-163", // 8. The Fish Story
  "story-115", // 9. The Sunny Day
  "story-110", // 10. The New Place Downtown
  "story-160", // 11. The Promotion I Forgot
  "story-105", // 12. Six Months Late
  "story-104", // 13. The Remote Control War
  "story-108", // 14. Two Minutes
  "story-168", // 15. The Broken Mug
  "story-159", // 16. Face First
  "story-102", // 17. Almost Gave Up
  "story-164", // 18. Event Planner
  "story-169", // 19. Sign-Up Sheet
  "story-114", // 20. Too Early
  "story-111", // 21. The Small Lie
  "story-167", // 22. The Scroll
  "story-177", // 23. Blank Mind
  "story-173", // 24. Coffee Shop
  "story-174", // 25. The Shortcut
  "story-172", // 26. Wrong Assumption
  "story-178", // 27. The Rumor
  "story-112", // 28. All Night
  "story-106", // 29. Line Forgotten
  "story-109", // 30. The Vase
  "story-165", // 31. Eating My Words
  "story-176", // 32. The Whisper
  "story-171", // 33. The Dentist
  "story-118", // 34. It Got Back to Her
  "story-162", // 35. The Phone Drawer
  "story-170", // 36. Just Kidding
  "story-175", // 37. Dessert First
  "story-166", // 38. Passport Panic
  "story-117", // 39. 26.2
  "story-161", // 40. The Chore Wheel
  "story-205", // 41. The Anniversary Surprise
  "story-203", // 42. The Group Project
  "story-204", // 43. Long Distance
  "story-206", // 44. The Blind Date Disaster
  "story-212", // 45. The Dog Ate the Ring
];

const ADVANCED: readonly string[] = [
  "story-119", // 1. Three Dots
  "story-181", // 2. The Wall
  "story-193", // 3. Empty Cup
  "story-125", // 4. The Quiet One
  "story-192", // 5. The Feedback
  "story-179", // 6. The Pattern
  "story-194", // 7. No, Thank You
  "story-134", // 8. One-Way Ticket
  "story-184", // 9. Five Years
  "story-186", // 10. The Group Chat
  "story-130", // 11. Six Time Zones Away
  "story-189", // 12. One Bad Day
  "story-197", // 13. The Family Dinner
  "story-129", // 14. Her Promotion
  "story-196", // 15. The Group Decision
  "story-136", // 16. The List
  "story-133", // 17. The Secret
  "story-185", // 18. The Dream Job
  "story-188", // 19. The Quiet Neighbor
  "story-120", // 20. Old Photos
  "story-182", // 21. No Applause
  "story-195", // 22. Left on Read
  "story-180", // 23. The Spark
  "story-132", // 24. Five Minutes Before
  "story-187", // 25. One Small Push
  "story-127", // 26. Fine, I'll Try It
  "story-131", // 27. The Missed Birthday
  "story-126", // 28. Small Joys
  "story-122", // 29. The Return Line
  "story-135", // 30. His Favorite Spot
  "story-183", // 31. Thaw
  "story-121", // 32. The Weekend Offline
  "story-128", // 33. Mile Eighteen
  "story-137", // 34. One More Chapter
  "story-124", // 35. 3 A.M.
  "story-190", // 36. The Corner Office
  "story-123", // 37. The Grocery Aisle
  "story-191", // 38. The Old Hobby
  "story-138", // 39. The Twenties Version of Me
  "story-198", // 40. Sunday Mornings
  "story-213", // 41. My Mother's Four Words
  "story-209", // 42. The Last Day
  "story-207", // 43. Falling for My Best Friend
  "story-208", // 44. Choosing You Again
  "story-210", // 45. Revenge of the Foil Desk
];

const EXPERT: readonly string[] = [
  "story-215", // 1. The Parrot Told Everyone
  "story-216", // 2. Seventy-Eight and Swiping
  "story-214", // 3. The Rooster Next Door
  "story-219", // 4. In the Margins
  "story-221", // 5. Paid by a Stranger
  "story-220", // 6. Two Tickets
  "story-217", // 7. Stuck in the Chicken Suit
  "story-223", // 8. The Time Capsule
  "story-222", // 9. The Hired Girlfriend
  "story-218", // 10. The Last Haircut
];

/** By the level of the Stories they are on. */
export const STORY_ORDERS: Readonly<Record<1 | 2 | 3 | 4, readonly string[]>> = {
  1: BEGINNER,
  2: INTERMEDIATE,
  3: ADVANCED,
  4: EXPERT,
};

/**
 * How many stories open each level for free: the first two of the Beginner ones and the first of every other
 * level (the owner's rule, 2026-12-22). What really opens a story is lessons.is_free in the database;
 * scripts/stories-free-first.ts writes it from this. On the first three levels they are also the first ones
 * of the order before, so whoever keeps that order starts with the free ones too.
 */
export const FREE_AT_START: Readonly<Record<1 | 2 | 3 | 4, number>> = { 1: 2, 2: 1, 3: 1, 4: 1 };

/** Where a learner of the second and the third of the five levels starts in the Beginner ones, from 1. */
export const SECOND_LEVEL_START = 6;
export const THIRD_LEVEL_START = 21;

/**
 * The moment the order was opened to learners (ISO). An account that finished a story of a level before it
 * keeps the order it knew on that level, so its next story does not change. While it is null, every learner
 * who has finished one keeps it.
 */
export const STORY_ORDER_OPENED_AT: string | null = "2026-12-22T12:30:00Z";

/**
 * The place in the Beginner order (from 1) a learner starts at; the other levels start at their first. The
 * second and the third level's starts are for a learner who can open every story: the free ones are the first
 * two, so on the free plan the list would begin with locked ones.
 */
export function storyStart(input: {
  /** The level chosen among the five, if any. */
  tier: number | null | undefined;
  /** profiles.starting_level: a learner who has moved up since starts the Beginner stories at the first. */
  startingLevel: number | null | undefined;
  isPremium: boolean;
}): number {
  if (!input.isPremium || (input.startingLevel && input.startingLevel > 1)) return 1;
  if (input.tier === 3) return THIRD_LEVEL_START;
  return input.tier === 2 ? SECOND_LEVEL_START : 1;
}

/** The levels this learner had already begun when the order was opened: they keep the order they knew. */
export function levelsBegunBefore(
  completions: readonly Pick<LessonCompletion, "lessonId" | "completedAt" | "firstCompletedAt">[],
  openedAt: string | null = STORY_ORDER_OPENED_AT,
): number[] {
  const opened = openedAt === null ? Infinity : Date.parse(openedAt);
  const before = new Set(
    completions
      .filter((entry) => Date.parse(entry.firstCompletedAt ?? entry.completedAt) < opened)
      .map((entry) => entry.lessonId),
  );
  return Object.entries(STORY_ORDERS)
    .filter(([, ids]) => ids.some((id) => before.has(id)))
    .map(([level]) => Number(level));
}

/**
 * The same list, with each level's own order numbers dealt out again among its stories: the easiest first,
 * or on the Beginner level from `start` on with the easier ones after the last. The levels in `keep`, the
 * list's sequence and every story not named above are left as they are (each reader sorts by level and order
 * itself), and no number is used twice.
 */
export function orderStories<T extends { id: string; level: number; order: number }>(
  units: T[],
  start = 1,
  keep: readonly number[] = [],
): T[] {
  const orderOf = new Map<string, number>();
  for (const [key, all] of Object.entries(STORY_ORDERS)) {
    const level = Number(key);
    if (keep.includes(level)) continue;
    const listed = new Map(
      units.filter((unit) => unit.level === level).map((unit) => [unit.id, unit.order] as const),
    );
    const from = level === 1 ? start - 1 : 0;
    const ids = [...all.slice(from), ...all.slice(0, from)].filter((id) => listed.has(id));
    const numbers = ids.map((id) => listed.get(id)!).sort((a, b) => a - b);
    ids.forEach((id, index) => orderOf.set(id, numbers[index]!));
  }
  return units.map((unit) => {
    const order = orderOf.get(unit.id);
    return order === undefined ? unit : { ...unit, order };
  });
}
