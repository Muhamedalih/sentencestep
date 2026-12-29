import { CORE_BASE_TOKENS, CORE_TEXT_TOKENS } from "@/data/word-lists/core-1000-meta";
import { CORE_MAP } from "@/data/word-lists/core-1000-map";
import { CORE_NEXT_MAP } from "@/data/word-lists/core-next-map";
import {
  homeOf,
  homeParts,
  homeStage,
  placeOfHome,
  type RoadSpot,
} from "@/lib/core-1000/road-order";

/**
 * «الأساس: أهم 1000 كلمة» (permission core1000) as its screens see it: 10 stages, each of 4 parts (one
 * Word Lists topic each, id core-SS-P), each part 5 sets of 5 words. With permission wordsLongRoad the road
 * goes on to stage 30 (3,000 words): what depends on where it ends takes a WordsRoad. A set is played as one round of
 * the ladder. Nothing about sets or stages is stored: what is done is worked out from the words the
 * learner finished (here or, for a word that is also in a topic, there) and from the placement check.
 * Pure and client-safe; the list itself is in src/data/word-lists/core-1000-map.ts.
 */

export const CORE_SET_SIZE = 5;
export const CORE_SETS_PER_PART = 5;
/** Stages 1 and 2 are free for everyone; the rest are Premium. */
export const CORE_FREE_STAGES = 2;

/** The topic of the part with this home (road-order.ts): the numbers it was written with. */
export const homeGroupId = ({ stage, part }: RoadSpot): string =>
  `core-${String(stage).padStart(2, "0")}-${part}`;

/** The topic of the part that stands at this place on the road. */
export const coreGroupId = (stage: number, part: number): string =>
  homeGroupId(homeOf({ stage, part }));

export function coreWordId(word: string): string {
  return `core-${word.toLowerCase()}`;
}

/** A part of «الأساس» (ids core-01-1 ... core-30-4): kept out of the topic lists. */
export function isCoreGroupId(id: string): boolean {
  return id.startsWith("core-");
}

/** Where a core topic stands on the road (its stage and part there), or null. */
export function parseCoreGroupId(id: string): { stage: number; part: number } | null {
  const match = /^core-(\d{2})-([1-4])$/.exec(id);
  if (!match) return null;
  const stage = Number(match[1]);
  return stage >= 1 && stage <= CORE.length ? placeOfHome({ stage, part: Number(match[2]) }) : null;
}

/**
 * A core topic's description names the stage it was written as («The Core, stage 23: …»): the same text with
 * the stage's place on the road. Any other topic's stays as it is.
 */
export function withStagePlace<T extends string | undefined>(id: string, text: T): T {
  const place = parseCoreGroupId(id);
  return place && text ? (text.replace(/\d+/, String(place.stage)) as T) : text;
}

export interface CoreWord {
  id: string;
  word: string;
  /** Empty past stage 10: see next-meanings.ts. */
  ar: string;
  /** Times the word comes in the site's own texts. */
  count: number;
  /** The same word in Word Lists topics. */
  twins: readonly string[];
  stage: number;
  part: number;
  /** 1 to 5 within its part. */
  set: number;
}

export interface CoreSet {
  stage: number;
  part: number;
  /** 1 to 5 within its part. */
  n: number;
  /** 1 to 20 within its stage (the number on the road). */
  index: number;
  words: CoreWord[];
  /** The topic it is played in, where that is not a part of «الأساس» (the German road). */
  groupId?: string;
}

export interface CorePart {
  stage: number;
  n: number;
  title: string;
  titleAr: string;
  groupId: string;
  /** Open to everyone or not by itself, whatever its stage (the German road). */
  free?: boolean;
  /** Its own cover instead of the stage's drawing (the German road). */
  cover?: { title: string; level: number; coverUrl: string | null };
  sets: CoreSet[];
}

export interface CoreStage {
  n: number;
  title: string;
  titleAr: string;
  free: boolean;
  parts: CorePart[];
  words: CoreWord[];
}

/** The stages as they were written, each in its place on the road with its parts in theirs. */
const WRITTEN = [...CORE_MAP, ...CORE_NEXT_MAP];
const IN_ORDER = WRITTEN.map((_written, at) => {
  const stage = WRITTEN[homeStage(at + 1) - 1]!;
  const parts = homeParts(at + 1).map((home, i) => ({ ...stage.parts[home - 1]!, n: i + 1 }));
  return { ...stage, n: at + 1, parts };
});

/**
 * Every stage written, whoever it is open to: to look one up by its number. A list or a count of stages
 * comes from a WordsRoad.
 */
export const CORE: readonly CoreStage[] = IN_ORDER.map((stage) => {
  const parts: CorePart[] = stage.parts.map((part) => {
    const sets: CoreSet[] = [];
    part.words.forEach(([word, ar, count, twins], index) => {
      const n = Math.floor(index / CORE_SET_SIZE) + 1;
      let set = sets[n - 1];
      if (!set) {
        set = {
          stage: stage.n,
          part: part.n,
          n,
          index: (part.n - 1) * CORE_SETS_PER_PART + n,
          words: [],
        };
        sets.push(set);
      }
      set.words.push({
        id: coreWordId(word),
        word,
        ar,
        count,
        twins,
        stage: stage.n,
        part: part.n,
        set: n,
      });
    });
    return {
      stage: stage.n,
      n: part.n,
      title: part.title,
      titleAr: part.titleAr,
      groupId: coreGroupId(stage.n, part.n),
      sets,
    };
  });
  return {
    n: stage.n,
    title: stage.title,
    titleAr: stage.titleAr,
    free: stage.n <= CORE_FREE_STAGES,
    parts,
    words: parts.flatMap((part) => part.sets.flatMap((set) => set.words)),
  };
});

/** Every word written: to look one up by its id. */
export const CORE_WORDS: readonly CoreWord[] = CORE.flatMap((stage) => stage.words);

/** A level box of the road: A1–A2, B1, B2, C1. */
export type RoadBox = 1 | 2 | 3 | 4;

/** The road as a learner has it. */
export interface WordsRoad {
  /** Its thirty stages (permission wordsLongRoad), not the first ten. */
  long: boolean;
  stages: readonly CoreStage[];
  words: readonly CoreWord[];
  /** The number of its last stage. */
  last: number;
  levels: readonly RoadBox[];
  /** The stages each level box holds. */
  boxes: Readonly<Partial<Record<RoadBox, readonly number[]>>>;
  /** The road of the German topics (lib/core-1000/german-road.ts): no test, no jump and no share of our texts. */
  german?: boolean;
}

/** The part a set belongs to. */
export const partOn = (road: WordsRoad, at: { stage: number; part: number }): CorePart =>
  road.stages[at.stage - 1]!.parts[at.part - 1]!;

/** Whether a part is open to a learner who has not paid. */
export const isPartFree = (stage: CoreStage, part: CorePart): boolean => part.free ?? stage.free;

/** Whether the stage part a set is in is open to a learner who has not paid. */
export const isSetFree = (road: WordsRoad, at: { stage: number; part: number }): boolean =>
  isPartFree(road.stages[at.stage - 1]!, partOn(road, at));

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_unused, i) => from + i);

function makeRoad(long: boolean, boxes: WordsRoad["boxes"]): WordsRoad {
  const levels = Object.keys(boxes).map(Number) as RoadBox[];
  const last = boxes[levels.at(-1)!]!.at(-1)!;
  const stages = CORE.slice(0, last);
  return { long, stages, words: stages.flatMap((stage) => stage.words), last, levels, boxes };
}

export const SHORT_ROAD: WordsRoad = makeRoad(false, {
  1: range(1, 4),
  2: range(5, 8),
  3: range(9, 10),
});
/** Stages 9 and 10 are B1 words, so with stages enough for B2 they end the first half of B1. */
export const LONG_ROAD: WordsRoad = makeRoad(true, {
  1: range(1, 4),
  2: range(5, 16),
  3: range(17, 24),
  4: range(25, 30),
});

/** The road these permissions open. */
export const roadFor = (rollouts: { wordsLongRoad: boolean }): WordsRoad =>
  rollouts.wordsLongRoad ? LONG_ROAD : SHORT_ROAD;

export function coreStage(n: number): CoreStage | null {
  return CORE[n - 1] ?? null;
}

/**
 * What the learner knows of «الأساس»: the core words finished, the ones finished in a topic (twins),
 * and every word of the stages the placement check counted for them.
 */
export function knownCoreWords(
  completed: ReadonlySet<string>,
  passedStages: number,
  road: WordsRoad,
): Set<string> {
  const known = new Set<string>();
  for (const word of road.words) {
    if (
      word.stage <= passedStages ||
      completed.has(word.id) ||
      word.twins.some((twin) => completed.has(twin))
    )
      known.add(word.id);
  }
  return known;
}

/** Words known from a topic, not finished here (a ✓ on the road and in the sheet). */
export function fromTopic(word: CoreWord, completed: ReadonlySet<string>): boolean {
  return !completed.has(word.id) && word.twins.some((twin) => completed.has(twin));
}

/** Share of the words of the site's own texts the learner understands, in percent, one decimal. */
export function coverageOf(known: ReadonlySet<string>): number {
  let tokens = CORE_BASE_TOKENS;
  for (const word of CORE_WORDS) if (known.has(word.id)) tokens += word.count;
  return Math.round((tokens / CORE_TEXT_TOKENS) * 1000) / 10;
}

/** The share once every word up to and including stage `n` is known (0: the grammar words only). */
export function coverageAfterStage(n: number): number {
  let tokens = CORE_BASE_TOKENS;
  for (const word of CORE_WORDS) if (word.stage <= n) tokens += word.count;
  return Math.round((tokens / CORE_TEXT_TOKENS) * 1000) / 10;
}

export type CoreSetState = "done" | "auto" | "now" | "next" | "locked";

export interface CoreSetView {
  set: CoreSet;
  state: CoreSetState;
  /** Words of the set known from a topic (the small green number). */
  fromTopics: number;
  /** Words of the set still to learn. */
  fresh: CoreWord[];
}

/**
 * Each set of a stage as the road draws it: finished (every word learned here, or some here and the
 * rest from topics), "auto" (every word known from topics or the placement check, nothing played
 * here), the one to take now (the first with a word still to learn), and the rest. A Premium stage
 * the learner cannot open is all "locked", except its first set when that one is free for them
 * (permission wordsFreeStart).
 */
export function stageSets(
  stage: CoreStage,
  completed: ReadonlySet<string>,
  known: ReadonlySet<string>,
  locked: boolean,
  firstFree = false,
): CoreSetView[] {
  let nowGiven = false;
  return stage.parts.flatMap((part) =>
    part.sets.map((set) => {
      const fresh = set.words.filter((word) => !known.has(word.id));
      const fromTopics = set.words.filter((word) => fromTopic(word, completed)).length;
      let state: CoreSetState;
      if (locked && !(firstFree && set.index === 1)) state = "locked";
      else if (fresh.length === 0)
        state = set.words.some((word) => completed.has(word.id)) ? "done" : "auto";
      else if (!nowGiven) {
        state = "now";
        nowGiven = true;
      } else state = "next";
      return { set, state, fromTopics, fresh };
    }),
  );
}

/** How many words of a stage are known. */
export function knownInStage(stage: CoreStage, known: ReadonlySet<string>): number {
  return stage.words.reduce((n, word) => n + (known.has(word.id) ? 1 : 0), 0);
}

/** The first stage with a word still to learn (the learner's stage), or null when all are done. */
export function currentStage(known: ReadonlySet<string>, road: WordsRoad): CoreStage | null {
  return road.stages.find((stage) => knownInStage(stage, known) < stage.words.length) ?? null;
}

/** Where a set is played: its part's topic, that set only. */
export function setHref(set: { stage: number; part: number; n: number; groupId?: string }): string {
  return `/learn/word-lists/${set.groupId ?? coreGroupId(set.stage, set.part)}?set=${set.n}`;
}

export function stageHref(n: number): string {
  return `/learn/word-lists/core?stage=${n}`;
}

/** The topic a twin word is in (topic word ids are "<topic id>-<word>"). */
export function twinTopicId(twinId: string, word: string): string {
  const tail = `-${word.toLowerCase()}`;
  return twinId.endsWith(tail) ? twinId.slice(0, -tail.length) : twinId;
}
