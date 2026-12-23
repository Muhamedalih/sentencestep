import {
  CORE,
  type CorePart,
  type CoreSet,
  type CoreStage,
  type CoreWord,
  type RoadBox,
  type WordsRoad,
} from "@/lib/core-1000/model";

/**
 * «الأساس» and the topics as one road (permission wordsOneRoad), after
 * reports/words-link-mockup-2026-12-20/map.html: the phone's words map shows the stages of «الأساس» as its
 * road, one level box at a time (WordsRoad.boxes), and every topic stands beside
 * the set of the stage it shares the most words with, as a station. A word learned in one place counts
 * in the other (both ways). Pure and client-safe; nothing is stored.
 */

export type { RoadBox };

/** The level a stage is in; past the last stage, the last level. */
export function boxOfStage(stage: number, road: WordsRoad): RoadBox {
  return road.levels.find((box) => stage <= road.boxes[box]!.at(-1)!) ?? road.levels.at(-1)!;
}

/** The first stage of a level. */
export const firstOfBox = (box: RoadBox, road: WordsRoad): number => road.boxes[box]![0]!;

/** The road's words by the topic word ids that are the same word (their twins): worked out once a road. */
const twinMaps = new WeakMap<WordsRoad, ReadonlyMap<string, CoreWord>>();
export function wordsByTwin(road: WordsRoad): ReadonlyMap<string, CoreWord> {
  let map = twinMaps.get(road);
  if (!map) {
    map = new Map(road.words.flatMap((word) => word.twins.map((twin) => [twin, word] as const)));
    twinMaps.set(road, map);
  }
  return map;
}

/**
 * The learner's finished words with each word's twins added, both ways: a core word finished (or known
 * from the stages the level check counted) ticks the same word in its topics, and a topic word finished
 * ticks the core word. Returns the same array when nothing is added.
 */
export function withCoreTwins(
  ids: readonly string[],
  passedStages: number,
  road: WordsRoad,
): readonly string[] {
  const all = new Set(ids);
  const before = all.size;
  for (const word of road.words) {
    const known =
      word.stage <= passedStages || all.has(word.id) || word.twins.some((twin) => all.has(twin));
    if (!known) continue;
    all.add(word.id);
    for (const twin of word.twins) all.add(twin);
  }
  return all.size === before ? ids : [...all];
}

/** A topic as the road needs it. */
export interface StationTopic {
  id: string;
  level: number;
  order: number;
  wordIds: readonly string[];
}

/** A topic placed on the road: beside set `afterSet` (1 to 20) of `stage`. */
export interface Station {
  topicId: string;
  stage: number;
  afterSet: number;
  /** The topic's words that are also core words. */
  shared: number;
}

export interface RoadLayout {
  /** Stations by stage, in road order. */
  byStage: ReadonlyMap<number, Station[]>;
  /** Topics that share no word with «الأساس»: at the end of their level's box. */
  extras: ReadonlyMap<RoadBox, string[]>;
}

/**
 * Where each topic stands: beside the stage it shares the most words with (ties: the earlier stage),
 * at the set of that stage holding most of them (ties: the later set, so the station comes once its
 * words were met). A topic that shares none goes at the end of its own level's box.
 */
export function layoutRoad(topics: readonly StationTopic[], road: WordsRoad): RoadLayout {
  const byTwin = wordsByTwin(road);
  const byStage = new Map<number, Station[]>();
  const extras = new Map<RoadBox, string[]>();
  const ordered = [...topics].sort((a, b) => a.level - b.level || a.order - b.order);
  for (const topic of ordered) {
    const perStage = new Map<number, Map<number, number>>();
    let shared = 0;
    for (const id of topic.wordIds) {
      const word = byTwin.get(id);
      if (!word) continue;
      shared += 1;
      const stage = CORE[word.stage - 1]!;
      const index = stageSetIndex(stage, word);
      const sets = perStage.get(word.stage) ?? new Map<number, number>();
      sets.set(index, (sets.get(index) ?? 0) + 1);
      perStage.set(word.stage, sets);
    }
    if (shared === 0) {
      const box = Math.min(road.levels.length, Math.max(1, topic.level)) as RoadBox;
      extras.set(box, [...(extras.get(box) ?? []), topic.id]);
      continue;
    }
    let bestStage = 0;
    let bestCount = -1;
    for (const [stage, sets] of [...perStage].sort((a, b) => a[0] - b[0])) {
      const count = [...sets.values()].reduce((n, one) => n + one, 0);
      if (count > bestCount) {
        bestStage = stage;
        bestCount = count;
      }
    }
    let afterSet = 1;
    let most = -1;
    for (const [index, count] of perStage.get(bestStage)!) {
      if (count > most || (count === most && index > afterSet)) {
        afterSet = index;
        most = count;
      }
    }
    const list = byStage.get(bestStage) ?? [];
    list.push({ topicId: topic.id, stage: bestStage, afterSet, shared });
    byStage.set(bestStage, list);
  }
  for (const list of byStage.values()) list.sort((a, b) => a.afterSet - b.afterSet);
  return { byStage, extras };
}

/** A core word's set number within its stage (1 to 20). */
function stageSetIndex(stage: CoreStage, word: CoreWord): number {
  return (word.part - 1) * stage.parts[0]!.sets.length + word.set;
}

/** What a station's sheet shows of its topic's words. */
export interface StationCounts {
  /** Known from «الأساس» (or finished here). */
  known: number;
  /** Core words of a later stage, not known yet: they will come on the road. */
  later: number;
  /** Words of the topic only, not known yet. */
  own: number;
  total: number;
}

export function stationCounts(
  wordIds: readonly string[],
  completed: ReadonlySet<string>,
  road: WordsRoad,
): StationCounts {
  const byTwin = wordsByTwin(road);
  let known = 0;
  let later = 0;
  let own = 0;
  for (const id of wordIds) {
    if (completed.has(id)) known += 1;
    else if (byTwin.has(id)) later += 1;
    else own += 1;
  }
  return { known, later, own, total: wordIds.length };
}

/** A grammar stop of a station topic, shown on the road of part `part` after its set `after`. */
export interface RoadStop {
  topicId: string;
  /** The stop's number in its topic (from 1). */
  n: number;
  part: number;
  after: 2 | 4;
}

/**
 * The grammar stops on a stage's road, taken in turn from the stage's stations (their first stop, then
 * their second, ...), so the rules match the level of the words around them: one after the second set of
 * each part, then one after the fourth. A stage whose stations have fewer stops gets fewer.
 */
export function roadStops(
  stations: readonly Station[],
  stopCount: (topicId: string) => number,
  parts = 4,
): RoadStop[] {
  const queue: { topicId: string; n: number }[] = [];
  const most = Math.max(0, ...stations.map((one) => stopCount(one.topicId)));
  for (let n = 1; n <= most; n += 1)
    for (const station of stations)
      if (n <= stopCount(station.topicId)) queue.push({ topicId: station.topicId, n });
  return queue.slice(0, parts * 2).map((stop, index) => ({
    ...stop,
    part: (index % parts) + 1,
    after: index < parts ? 2 : 4,
  }));
}

/**
 * A set as the phone's road draws it. "skip": every word is known, but not all of them were studied (the
 * level test counted them): two arrows, never a tick. "now": the learner's place, the one set the road opens on.
 */
export type PlaceState = "done" | "skip" | "now" | "open" | "locked";

export interface RoadPlace {
  set: CoreSet;
  state: PlaceState;
  /** It cannot be opened without Premium (the learner's place too can be such a set). */
  locked: boolean;
  /** Its words still to learn. */
  fresh: CoreWord[];
}

/** The learner's place: the first set, in road order, with a word still to learn. Null when all are known. */
export function placeNow(known: ReadonlySet<string>, road: WordsRoad): CoreSet | null {
  for (const stage of road.stages)
    for (const part of stage.parts)
      for (const set of part.sets) if (set.words.some((word) => !known.has(word.id))) return set;
  return null;
}

/** The five places of a part. `studied`: the core words really learned, with none counted by a test. */
export function partPlaces(
  part: CorePart,
  mine: CoreSet | null,
  known: ReadonlySet<string>,
  studied: ReadonlySet<string>,
  /** The stage is Premium and the learner has not paid; its first set may be free all the same. */
  locked: boolean,
  firstFree: boolean,
): RoadPlace[] {
  return part.sets.map((set) => {
    const fresh = set.words.filter((word) => !known.has(word.id));
    const shut = locked && !(firstFree && set.index === 1);
    const state: PlaceState =
      fresh.length === 0
        ? set.words.every((word) => studied.has(word.id))
          ? "done"
          : "skip"
        : set === mine
          ? "now"
          : shut
            ? "locked"
            : "open";
    return { set, state, locked: shut, fresh };
  });
}

/** The words a learner has learned on the road: core words studied, and topic words that are not one of them. */
export function learnedOnRoad(
  completed: ReadonlySet<string>,
  studied: ReadonlySet<string>,
  topics: readonly { wordIds: readonly string[] }[],
  road: WordsRoad,
): number {
  const byTwin = wordsByTwin(road);
  const own = new Set<string>();
  for (const topic of topics)
    for (const id of topic.wordIds) if (completed.has(id) && !byTwin.has(id)) own.add(id);
  return studied.size + own.size;
}
