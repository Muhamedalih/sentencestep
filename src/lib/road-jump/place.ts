import { CORE, CORE_WORDS, knownInStage } from "@/lib/core-1000/model";
import { BOX_STAGES, boxOfStage, type RoadBox } from "@/lib/core-1000/one-road";

/**
 * Where a learner stands on the words road with permission wordsJumps: they start at the first stage of the
 * level they chose, and only a jump, or the words themselves, take them further. This is worked out once for
 * each learner (and again when they choose another level), and kept on their account.
 *
 * Learners the level test of 2026-12-22 placed (8 questions could count up to ten stages) go back to the
 * start of the level they chose, unless they have been studying where it put them. Their words stay, a stage
 * they proved by themselves is not asked again, and their old place is kept, so this can be undone.
 */

/** As it is written in the account's data: short, because the sign-in token carries it. */
export interface PackedRoad {
  /** The level it was worked out for: 1 A1–A2, 2 B1, 3 B2, 0 none chosen. */
  l: number;
  /** Stages counted before, when this took any back. */
  o?: number;
  /** The message about it is still to be shown. */
  m?: 1;
  /** Stages proven by the learner's own check, still ahead of them. */
  k?: number[];
  /** The notice about jumping was shown: once only, on every device. */
  n?: 1;
}

export interface SavedRoad {
  level: number;
  before: number | null;
  message: boolean;
  proven: readonly number[];
  noticed: boolean;
}

const isStage = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= CORE.length;

export function unpackRoad(value: unknown): SavedRoad | null {
  if (typeof value !== "object" || value === null) return null;
  const { l, o, m, k, n } = value as Partial<PackedRoad>;
  if (l !== 0 && l !== 1 && l !== 2 && l !== 3) return null;
  return {
    level: l,
    before: isStage(o) ? o : null,
    message: m === 1,
    proven: Array.isArray(k) ? k.filter(isStage) : [],
    noticed: n === 1,
  };
}

export function packRoad({ level, before, message, proven, noticed }: SavedRoad): PackedRoad {
  return {
    l: level,
    ...(before !== null ? { o: before } : {}),
    ...(message ? { m: 1 as const } : {}),
    ...(proven.length > 0 ? { k: [...proven] } : {}),
    ...(noticed ? { n: 1 as const } : {}),
  };
}

/** Stages behind the first one of a level. */
export const stagesBefore = (level: number): number =>
  level === 2 || level === 3 ? BOX_STAGES[level][0]! - 1 : 0;

/** This many words studied in a place make it the learner's own. */
export const OWN_PLACE_WORDS = 6;

/** Stages proven right after the place reached are passed with it. */
export function passProven(passed: number, proven: readonly number[]): number {
  let now = passed;
  while (proven.includes(now + 1)) now += 1;
  return now;
}

export interface PlaceFacts {
  /** The level chosen: 1 to 3, 0 when none was. */
  level: number;
  /** Stages counted for them now. */
  passed: number;
  /** Stages the level test counted, or null when it was never taken. */
  tested: number | null;
  /** Core words really studied, by stage (index 0 is stage 1). */
  studied: readonly number[];
  /** Stages they passed in a check or jump of their own. */
  proven: readonly number[];
  /** What was worked out before, if anything. */
  saved: SavedRoad | null;
}

export interface Place {
  passed: number;
  road: SavedRoad;
}

const sum = (list: readonly number[]) => list.reduce((a, b) => a + b, 0);

export function placeOf({ level, passed, tested, studied, proven, saved }: PlaceFacts): Place {
  const start = stagesBefore(level);
  const same: SavedRoad = {
    level,
    before: saved?.before ?? null,
    message: saved?.message ?? false,
    proven: saved?.proven ?? [],
    noticed: saved?.noticed ?? false,
  };

  if (saved) {
    // Worked out already: only another level chosen since moves them, to its first stage.
    if (saved.level === level) return { passed, road: same };
    const was = stagesBefore(saved.level);
    if (start === was) return { passed, road: same };
    return { passed: start > was ? Math.max(passed, start) : Math.min(passed, start), road: same };
  }

  // Only what the test itself counted is taken back: a jump made after it is theirs.
  if (tested !== null && passed > start && passed <= tested) {
    const there = sum(studied.slice(passed));
    const back = passProven(start, proven);
    if (there < OWN_PLACE_WORDS && back < passed)
      return {
        passed: back,
        road: {
          level,
          before: passed,
          message: true,
          proven: proven.filter((n) => n > back + 1 && n <= passed).sort((a, b) => a - b),
          noticed: false,
        },
      };
    return { passed, road: same };
  }

  // A learner who has not begun starts at the level they chose.
  if (passed < start && sum(studied) < OWN_PLACE_WORDS) return { passed: start, road: same };
  return { passed, road: same };
}

/** Core words studied, by stage, with none counted by a test. */
export function studiedByStage(completed: ReadonlySet<string>): number[] {
  const counts = CORE.map(() => 0);
  for (const word of CORE_WORDS)
    if (completed.has(word.id)) counts[word.stage - 1] = counts[word.stage - 1]! + 1;
  return counts;
}

/** The answers of one check: ten words of a stage. */
export const CHECK_SIZE = 10;
export const CHECK_PASS: Readonly<Record<"stage-check" | "jump", number>> = {
  "stage-check": 8,
  jump: 9,
};
const STAGE_OF_WORD: ReadonlyMap<string, number> = new Map(
  CORE_WORDS.map((word) => [word.id, word.stage]),
);

/** The stages passed in a quick check or in the ten-word jump: the last ten answers of each decide. */
export function provenStages(
  answers: readonly { word_id: string; ok: boolean; source: string }[],
): number[] {
  const by = new Map<string, boolean[]>();
  for (const { word_id, ok, source } of answers) {
    const stage = STAGE_OF_WORD.get(word_id);
    if (stage === undefined || (source !== "stage-check" && source !== "jump")) continue;
    const key = `${source}:${stage}`;
    by.set(key, [...(by.get(key) ?? []), ok]);
  }
  const proven = new Set<number>();
  for (const [key, list] of by) {
    const [source, stage] = key.split(":") as ["stage-check" | "jump", string];
    const last = list.slice(-CHECK_SIZE);
    if (last.length === CHECK_SIZE && last.filter(Boolean).length >= CHECK_PASS[source])
      proven.add(Number(stage));
  }
  return [...proven].sort((a, b) => a - b);
}

/* ---------- the three levels ---------- */

export const LEVELS: readonly RoadBox[] = [1, 2, 3];
/** The learner's level: the last one once every stage is known. */
export const levelOfStage = (stage: number): RoadBox => boxOfStage(Math.min(stage, CORE.length));
/** A stage's number inside its level. */
export const stageInLevel = (stage: number): number => stage - stagesBefore(boxOfStage(stage));
export const stagesInLevel = (level: RoadBox): number => BOX_STAGES[level].length;
export const isLastOfLevel = (stage: number): boolean =>
  BOX_STAGES[boxOfStage(stage)].at(-1) === stage;

export interface JumpTarget {
  /** The stages asked about. */
  from: number;
  to: number;
  size: 15 | 20;
  /** The level it opens, when it ends one. */
  opens: RoadBox | null;
}

/** The jump from the learner's own stage: over that stage, or over what is left of their level. */
export function jumpTarget(stage: number, wholeLevel: boolean): JumpTarget {
  const level = boxOfStage(stage);
  const last = BOX_STAGES[level].at(-1)!;
  const to = wholeLevel ? last : stage;
  return {
    from: stage,
    to,
    size: to > stage ? 20 : 15,
    opens: to === last && level < 3 ? ((level + 1) as RoadBox) : null,
  };
}

/** Every word of the stage is known, and one of them at least was studied. */
export function finishedStage(
  stage: number,
  known: ReadonlySet<string>,
  completed: ReadonlySet<string>,
): boolean {
  const one = CORE[stage - 1]!;
  return (
    knownInStage(one, known) === one.words.length &&
    one.words.some((word) => completed.has(word.id))
  );
}
