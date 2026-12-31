import { badgeProgress, type BadgeMetrics } from "@/lib/features/badges";
import { BADGE_DEFS, type BadgeId } from "@/lib/features/catalog";
import { PASSAGE_COUNT_BADGES } from "@/lib/passages/progress";

/** The achievements on «تقدّمي» (permission progressPage), from the learner's own history. Pure. */

export type MedalIcon = "flame" | "book" | "ear" | "bolt" | "level" | "list" | "star" | "tick";

export interface Medal {
  id: BadgeId;
  icon: MedalIcon;
  /** Medals of one kind of number («1 lesson», «10 lessons») stand for each other. */
  family: string;
  earned: boolean;
  current: number;
  target: number;
}

const ICONS: Partial<Record<BadgeId, MedalIcon>> = {
  perfectLesson: "tick",
  firstDictation: "ear",
  firstFromMemory: "tick",
  firstCard: "star",
  firstDailySession: "tick",
  firstPassage: "ear",
  passages5: "ear",
  passages10: "ear",
};
const GROUP_ICONS = {
  streak: "flame",
  practice: "book",
  speed: "bolt",
  level: "level",
  words: "list",
  firsts: "tick",
  quests: "tick",
} as const satisfies Record<(typeof BADGE_DEFS)[number]["group"], MedalIcon>;

const shareOf = (medal: Medal) => medal.current / medal.target;

/**
 * Every achievement open to this learner. One is earned when it was ever given, or when the history says
 * so: what a learner did before the page existed counts. `hidden`: the ones of features closed to them.
 */
export function medalsOf(input: {
  metrics: BadgeMetrics;
  given: ReadonlySet<string>;
  passagesFinished: number;
  savedWords: number;
  hidden: ReadonlySet<string>;
}): Medal[] {
  return BADGE_DEFS.flatMap((badge): Medal[] => {
    const given = input.given.has(badge.id);
    if (!given && input.hidden.has(badge.id)) return [];
    const passages = PASSAGE_COUNT_BADGES.find((one) => one.id === badge.id)?.count;
    const target = passages ?? badge.threshold;
    const current = given
      ? target
      : passages
        ? Math.min(input.passagesFinished, passages)
        : badge.id === "firstCard"
          ? Math.min(input.savedWords, 1)
          : badgeProgress(badge, input.metrics, false).current;
    return [
      {
        id: badge.id,
        icon: ICONS[badge.id] ?? GROUP_ICONS[badge.group],
        family: badge.metric !== "event" ? badge.metric : passages ? "passages" : badge.id,
        earned: current >= target,
        current,
        target,
      },
    ];
  });
}

/** The ones still to come, the nearest first. */
export function comingMedals(medals: readonly Medal[]): Medal[] {
  return medals.filter((medal) => !medal.earned).sort((a, b) => shareOf(b) - shareOf(a));
}

/** The one the learner is nearest to; with nothing begun, the first of the list. */
export const nearestMedal = (medals: readonly Medal[]): Medal | null =>
  comingMedals(medals)[0] ?? null;

/**
 * The four on the page itself: the highest reached of each kind of number, the kinds they climbed furthest
 * first, then the next ones to earn (never the nearest, which has its own row).
 */
export function shownMedals(medals: readonly Medal[], count = 4): Medal[] {
  const kinds = new Map<string, { best: Medal; reached: number }>();
  for (const medal of medals)
    if (medal.earned)
      kinds.set(medal.family, {
        best: medal,
        reached: (kinds.get(medal.family)?.reached ?? 0) + 1,
      });
  const earned = [...kinds.values()].sort((a, b) => b.reached - a.reached).map((kind) => kind.best);
  const near = nearestMedal(medals)?.id;
  const coming = comingMedals(medals).filter((medal) => medal.id !== near);
  return [...earned, ...coming].slice(0, count);
}
