import { CORE_BASE_TOKENS, CORE_TEXT_TOKENS } from "@/data/word-lists/core-1000-meta";
import { CORE_MAP } from "@/data/word-lists/core-1000-map";
import { CORE_NEXT_MAP } from "@/data/word-lists/core-next-map";
import { orderFor, STAGE_COUNT, type RoadOrder, type RoadSpot } from "@/lib/core-1000/road-order";

export { STAGE_COUNT };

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

export function coreWordId(word: string): string {
  return `core-${word.toLowerCase()}`;
}

/** A part of «الأساس» (ids core-01-1 ... core-30-4): kept out of the topic lists. */
export function isCoreGroupId(id: string): boolean {
  return id.startsWith("core-");
}

/** The home of a core topic (road-order.ts), or null for any other. */
export function homeOfGroup(id: string): RoadSpot | null {
  const match = /^core-(\d{2})-([1-4])$/.exec(id);
  if (!match) return null;
  const stage = Number(match[1]);
  return stage >= 1 && stage <= STAGE_COUNT ? { stage, part: Number(match[2]) } : null;
}

/** Where a core topic stands on a learner's road (its stage and part there), or null. */
export function placeOfGroup(id: string, road: WordsRoad): RoadSpot | null {
  const home = homeOfGroup(id);
  return home && road.order.placeOfHome(home);
}

/**
 * A core topic's description names the stage it was written as («The Core, stage 23: …»): the same text with
 * the stage's place on the road. Any other topic's stays as it is.
 */
export function withStagePlace<T extends string | undefined>(
  id: string,
  text: T,
  road: WordsRoad,
): T {
  const place = placeOfGroup(id, road);
  return place && text ? (text.replace(/\d+/, String(place.stage)) as T) : text;
}

/** A word as it was written, wherever it stands on a learner's road. */
export interface WrittenWord {
  id: string;
  word: string;
  /** Empty past stage 10: see next-meanings.ts. */
  ar: string;
  /** Times the word comes in the site's own texts. */
  count: number;
  /** The same word in Word Lists topics. */
  twins: readonly string[];
  /** The number its stage was written with (road-order.ts). */
  home: number;
  /** The topic it is taught in. */
  groupId: string;
}

/** A word in its place on a learner's road. */
export interface CoreWord extends WrittenWord {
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
  /** 1 to 5: the number it was written with in its part, and its name in an address (road-order.ts). */
  home: number;
  words: CoreWord[];
  /** The topic it is played in. */
  groupId: string;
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
  /** The number it was written with (road-order.ts). */
  home: number;
  title: string;
  titleAr: string;
  free: boolean;
  parts: CorePart[];
  words: CoreWord[];
}

const WRITTEN = [...CORE_MAP, ...CORE_NEXT_MAP];

/** Every word written: to look one up by its id. Its place is on a WordsRoad. */
export const CORE_WORDS: readonly WrittenWord[] = WRITTEN.flatMap((stage, at) =>
  stage.parts.flatMap((part, i) => {
    const groupId = homeGroupId({ stage: at + 1, part: i + 1 });
    return part.words.map(([word, ar, count, twins]) => ({
      id: coreWordId(word),
      word,
      ar,
      count,
      twins,
      home: at + 1,
      groupId,
    }));
  }),
);
/** By topic, as written: five words of it are a lesson. */
const BY_GROUP = new Map<string, WrittenWord[]>();
for (const word of CORE_WORDS) {
  const own = BY_GROUP.get(word.groupId);
  if (own) own.push(word);
  else BY_GROUP.set(word.groupId, [word]);
}

/** The stages made, by where they stand and how they are inside: most learners share most of them. */
const stagesMade = new Map<string, CoreStage>();

/** Every stage written, each in its place in this order with its parts and lessons in theirs. */
function stagesIn(order: RoadOrder): CoreStage[] {
  return WRITTEN.map((_written, at) => {
    const n = at + 1;
    const home = order.homeStage(n);
    const inside = order.homeParts(n).map((homePart, i) => ({
      homePart,
      homeSets: order.homeSets({ stage: n, part: i + 1 }),
    }));
    const key = `${n}:${home}:${inside.map((one) => `${one.homePart}${one.homeSets.join("")}`).join()}`;
    const made = stagesMade.get(key);
    if (made) return made;
    const { title, titleAr, parts: written } = WRITTEN[home - 1]!;
    const parts = inside.map(({ homePart, homeSets }, i): CorePart => {
      const part = i + 1;
      const groupId = homeGroupId({ stage: home, part: homePart });
      const words = BY_GROUP.get(groupId)!;
      return {
        stage: n,
        n: part,
        title: written[homePart - 1]!.title,
        titleAr: written[homePart - 1]!.titleAr,
        groupId,
        sets: homeSets.map((homeSet, j) => {
          const set = j + 1;
          return {
            stage: n,
            part,
            n: set,
            index: i * CORE_SETS_PER_PART + set,
            home: homeSet,
            groupId,
            words: words
              .slice((homeSet - 1) * CORE_SET_SIZE, homeSet * CORE_SET_SIZE)
              .map((word) => ({ ...word, stage: n, part, set })),
          };
        }),
      };
    });
    const stage: CoreStage = {
      n,
      home,
      title,
      titleAr,
      free: n <= CORE_FREE_STAGES,
      parts,
      words: parts.flatMap((part) => part.sets.flatMap((set) => set.words)),
    };
    stagesMade.set(key, stage);
    return stage;
  });
}

/** A level box of the road: A1–A2, B1, B2, C1. */
export type RoadBox = 1 | 2 | 3 | 4;

/** The road as a learner has it. */
export interface WordsRoad {
  /** Its thirty stages (permission wordsLongRoad), not the first ten. */
  long: boolean;
  stages: readonly CoreStage[];
  /** Every stage written, also those past the end of the road that is open. */
  all: readonly CoreStage[];
  words: readonly CoreWord[];
  /** The number of its last stage. */
  last: number;
  levels: readonly RoadBox[];
  /** The stages each level box holds. */
  boxes: Readonly<Partial<Record<RoadBox, readonly number[]>>>;
  /** Which stage stands where: a learner may have kept some as they were (road-order.ts). */
  order: RoadOrder;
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

function range(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_unused, i) => from + i);
}

const SHORT_BOXES: WordsRoad["boxes"] = { 1: range(1, 4), 2: range(5, 8), 3: range(9, 10) };
/** Stages 9 and 10 are B1 words, so with stages enough for B2 they end the first half of B1. */
const LONG_BOXES: WordsRoad["boxes"] = {
  1: range(1, 4),
  2: range(5, 16),
  3: range(17, 24),
  4: range(25, 30),
};

const roads = new WeakMap<RoadOrder, { short: WordsRoad; long: WordsRoad }>();
function roadsIn(order: RoadOrder) {
  let both = roads.get(order);
  if (!both) {
    const make = (long: boolean, boxes: WordsRoad["boxes"], order: RoadOrder): WordsRoad => {
      const all = stagesIn(order);
      const levels = Object.keys(boxes).map(Number) as RoadBox[];
      const last = boxes[levels.at(-1)!]!.at(-1)!;
      const stages = all.slice(0, last);
      const words = stages.flatMap((stage) => stage.words);
      return { long, stages, all, words, last, levels, boxes, order };
    };
    // The second change took stages over the end of the ten-stage road, so that one keeps the first.
    both = { short: make(false, SHORT_BOXES, order.before), long: make(true, LONG_BOXES, order) };
    roads.set(order, both);
  }
  return both;
}

/** The road of a learner who keeps no stage as it was. */
export const { short: SHORT_ROAD, long: LONG_ROAD } = roadsIn(orderFor());

/**
 * The road these permissions open, with the stages this learner keeps where they were (see kept-stages.ts).
 * Always the same object for the same ones.
 */
export function roadFor(
  rollouts: { wordsLongRoad: boolean },
  kept: readonly number[] = [],
): WordsRoad {
  const { short, long } = roadsIn(orderFor(kept));
  return rollouts.wordsLongRoad ? long : short;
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
export function coverageAfterStage(n: number, road: WordsRoad): number {
  let tokens = CORE_BASE_TOKENS;
  for (const word of road.words) if (word.stage <= n) tokens += word.count;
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

/** Where a set is played: its part's topic, that set only, by the number that never changes. */
export function setHref(set: { home: number; groupId: string }): string {
  return `/learn/word-lists/${set.groupId}?set=${set.home}`;
}

/** The set of a part with this number in an address (setHref). */
export const setOfHref = (part: CorePart | undefined, home: number): CoreSet | null =>
  part?.sets.find((set) => set.home === home) ?? null;

export function stageHref(n: number): string {
  return `/learn/word-lists/core?stage=${n}`;
}

/** The topic a twin word is in (topic word ids are "<topic id>-<word>"). */
export function twinTopicId(twinId: string, word: string): string {
  const tail = `-${word.toLowerCase()}`;
  return twinId.endsWith(tail) ? twinId.slice(0, -tail.length) : twinId;
}
