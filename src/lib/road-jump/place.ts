import {
  knownInStage,
  LONG_ROAD,
  STAGE_COUNT,
  type RoadBox,
  type WordsRoad,
} from "@/lib/core-1000/model";
import { boxOfStage, firstOfBox } from "@/lib/core-1000/one-road";
import { SINCE_FIRST } from "@/lib/core-1000/road-order";

/**
 * Where a learner stands on the words road with permission wordsJumps: they start at the first stage of the
 * level they chose, and only a jump, or the words themselves, take them further. This is worked out once for
 * each learner (and again when they choose another level), and kept on their account.
 *
 * Learners the level test of 2026-12-22 placed (8 questions could count up to ten stages) go back to the
 * start of the level they chose, unless they have been studying where it put them. Their words stay, a stage
 * they proved by themselves is not asked again, and their old place is kept, so this can be undone.
 *
 * On the longer road (permission wordsLongRoad) B2 starts at stage 17, not 9. Whoever chose B2 is moved
 * forward to its new start, once, unless they have been studying in what was B2; nobody is moved back. The
 * place they had is kept, and they return to it if the longer road is closed again.
 */

/** As it is written in the account's data: short, because the sign-in token carries it. */
export interface PackedRoad {
  /** The level it was worked out for: 1 A1–A2, 2 B1, 3 B2, 0 none chosen. */
  l: number;
  /** Stages counted before, when this moved them. */
  o?: number;
  /** The message about it is still to be shown. */
  m?: 1;
  /** Stages proven by the learner's own check, still ahead of them. */
  k?: number[];
  /** The notice about jumping was shown: once only, on every device. */
  n?: 1;
  /** Worked out on the longer road. */
  g?: 1;
  /** The stages kept as they were when the road was put in order (kept-stages.ts). */
  h?: number[];
  /** They were worked out at the second change. */
  e?: 2;
}

export interface SavedRoad {
  level: number;
  before: number | null;
  message: boolean;
  proven: readonly number[];
  noticed: boolean;
  long: boolean;
  /** Stages kept as they were (kept-stages.ts); null: never looked at. */
  kept: readonly number[] | null;
  /** They were looked at since the order last changed: it is asked once. */
  looked: boolean;
}

const isStage = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= STAGE_COUNT;
const isKept = (value: unknown): value is number =>
  isStage(value) || (typeof value === "number" && isStage(value - SINCE_FIRST));

export function unpackRoad(value: unknown): SavedRoad | null {
  if (typeof value !== "object" || value === null) return null;
  const { l, o, m, k, n, g, h, e } = value as Partial<PackedRoad>;
  if (l !== 0 && l !== 1 && l !== 2 && l !== 3) return null;
  return {
    level: l,
    before: isStage(o) ? o : null,
    message: m === 1,
    proven: Array.isArray(k) ? k.filter(isStage) : [],
    noticed: n === 1,
    long: g === 1,
    kept: Array.isArray(h) ? h.filter(isKept) : null,
    looked: Array.isArray(h) && e === 2,
  };
}

export function packRoad(road: SavedRoad): PackedRoad {
  const { level, before, message, proven, noticed, long, kept, looked } = road;
  return {
    l: level,
    ...(before !== null ? { o: before } : {}),
    ...(message ? { m: 1 as const } : {}),
    ...(proven.length > 0 ? { k: [...proven] } : {}),
    ...(noticed ? { n: 1 as const } : {}),
    ...(long ? { g: 1 as const } : {}),
    ...(kept ? { h: [...kept] } : {}),
    ...(kept && looked ? { e: 2 as const } : {}),
  };
}

/** Stages behind the first one of a level. */
export const stagesBefore = (level: number, road: WordsRoad): number =>
  road.levels.includes(level as RoadBox) ? firstOfBox(level as RoadBox, road) - 1 : 0;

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
  /** The road that is open to them, with the stages they keep as they were. */
  road: WordsRoad;
}

export interface Place {
  passed: number;
  road: SavedRoad;
}

const sum = (list: readonly number[]) => list.reduce((a, b) => a + b, 0);

export function placeOf(facts: PlaceFacts): Place {
  const { level, tested, studied, proven, saved, road } = facts;
  const start = stagesBefore(level, road);
  let { passed } = facts;
  // The longer road was closed again: whoever only started past the end of this one has the place they had.
  if (passed > road.last)
    passed =
      stagesBefore(level, LONG_ROAD) > road.last
        ? Math.min(road.last, saved?.before ?? start)
        : road.last;
  const same: SavedRoad = {
    level,
    before: saved?.before ?? null,
    message: saved?.message ?? false,
    // A stage proven is a place on the road: where it stood goes to where it stands.
    proven:
      saved && !saved.looked
        ? saved.proven.map((n) => road.order.placeOfStage(road.order.before.homeStage(n)))
        : (saved?.proven ?? []),
    noticed: saved?.noticed ?? false,
    long: road.long,
    kept: road.order.kept,
    looked: true,
  };

  if (saved) {
    if (saved.level === level) {
      // Worked out already, and the longer road is new to them: their level starts later on it.
      if (
        road.long &&
        !saved.long &&
        passed < start &&
        sum(studied.slice(passed)) < OWN_PLACE_WORDS
      )
        return { passed: start, road: { ...same, before: passed } };
      return { passed, road: same };
    }
    // Another level chosen since moves them, to its first stage.
    const was = stagesBefore(saved.level, road);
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
          long: road.long,
          kept: road.order.kept,
          looked: true,
        },
      };
    return { passed, road: same };
  }

  // A learner who has not begun starts at the level they chose.
  if (passed < start && sum(studied) < OWN_PLACE_WORDS) return { passed: start, road: same };
  return { passed, road: same };
}

/** Core words studied, by stage, with none counted by a test: of the whole long road, whatever is open. */
export function studiedByStage(completed: ReadonlySet<string>, road: WordsRoad): number[] {
  return road.all.map((stage) => stage.words.filter((word) => completed.has(word.id)).length);
}

/** The answers of one check: ten words of a stage. */
export const CHECK_SIZE = 10;
export const CHECK_PASS: Readonly<Record<"stage-check" | "jump", number>> = {
  "stage-check": 8,
  jump: 9,
};

/** The stages passed in a quick check or in the ten-word jump: the last ten answers of each decide. */
export function provenStages(
  answers: readonly { word_id: string; ok: boolean; source: string }[],
  road: WordsRoad,
): number[] {
  const stageOf = new Map(
    road.all.flatMap((stage) => stage.words.map((word) => [word.id, stage.n] as const)),
  );
  const by = new Map<string, boolean[]>();
  for (const { word_id, ok, source } of answers) {
    const stage = stageOf.get(word_id);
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

/* ---------- the levels ---------- */

/** A stage's number inside its level. */
export const stageInLevel = (stage: number, road: WordsRoad): number =>
  stage - stagesBefore(boxOfStage(stage, road), road);
export const stagesInLevel = (level: RoadBox, road: WordsRoad): number => road.boxes[level]!.length;
const lastOfBox = (box: RoadBox, road: WordsRoad): number => road.boxes[box]!.at(-1)!;
export const isLastOfLevel = (stage: number, road: WordsRoad): boolean =>
  lastOfBox(boxOfStage(stage, road), road) === stage;
/** The level after this one, or null at the last. */
export const levelAfter = (level: RoadBox, road: WordsRoad): RoadBox | null =>
  road.levels[road.levels.indexOf(level) + 1] ?? null;

export interface JumpTarget {
  /** The stages asked about. */
  from: number;
  to: number;
  size: 15 | 20;
  /** The level it opens, when it ends one. */
  opens: RoadBox | null;
}

/** The jump from the learner's own stage: over that stage, or over what is left of their level. */
export function jumpTarget(stage: number, wholeLevel: boolean, road: WordsRoad): JumpTarget {
  const level = boxOfStage(stage, road);
  const last = lastOfBox(level, road);
  const to = wholeLevel ? last : stage;
  return {
    from: stage,
    to,
    size: to > stage ? 20 : 15,
    opens: to === last ? levelAfter(level, road) : null,
  };
}

/** Every word of the stage is known, and one of them at least was studied. */
export function finishedStage(
  stage: number,
  known: ReadonlySet<string>,
  completed: ReadonlySet<string>,
  road: WordsRoad,
): boolean {
  const one = road.all[stage - 1];
  return (
    one !== undefined &&
    knownInStage(one, known) === one.words.length &&
    one.words.some((word) => completed.has(word.id))
  );
}
