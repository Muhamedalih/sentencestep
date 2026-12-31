import {
  CORE_SET_SIZE,
  type CorePart,
  type CoreSet,
  type CoreStage,
  type RoadBox,
  type WordsRoad,
} from "@/lib/core-1000/model";
import { orderFor } from "@/lib/core-1000/road-order";

/**
 * The words road of a learner of German (permission germanSame): the same road, rounds and guide as the
 * English one, made of the German topics themselves. A part is a whole topic with its own picture and its
 * words five at a time; four topics make a stage, and a level's stages hold that level's topics in their
 * order. There is no level test and no jump on it (their questions are English), so what is known is only
 * what was learned. Pure and client-safe.
 */

/** A German topic as the road needs it. The meaning is already in the learner's language. */
export interface GermanTopic {
  id: string;
  title: string;
  titleAr: string;
  level: number;
  order: number;
  isFree: boolean;
  coverUrl: string | null;
  words: readonly { id: string; word: string; meaning: string }[];
}

const PARTS_PER_STAGE = 4;
const LEVELS: readonly RoadBox[] = [1, 2, 3];

/** The road of these topics, or null when there is none to walk. */
export function buildGermanRoad(topics: readonly GermanTopic[]): WordsRoad | null {
  const stages: CoreStage[] = [];
  const boxes: Partial<Record<RoadBox, number[]>> = {};
  for (const level of LEVELS) {
    const own = topics
      .filter((topic) => topic.level === level && topic.words.length > 0)
      .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
    for (let from = 0; from < own.length; from += PARTS_PER_STAGE) {
      const n = stages.length + 1;
      stages.push(stageOf(n, own.slice(from, from + PARTS_PER_STAGE)));
      (boxes[level] ??= []).push(n);
    }
  }
  if (stages.length === 0) return null;
  return {
    long: false,
    german: true,
    stages,
    all: stages,
    words: stages.flatMap((stage) => stage.words),
    last: stages.length,
    levels: LEVELS.filter((level) => boxes[level]),
    boxes,
    order: orderFor(),
  };
}

function stageOf(n: number, topics: readonly GermanTopic[]): CoreStage {
  let index = 0;
  const parts = topics.map((topic, at): CorePart => {
    const sets: CoreSet[] = [];
    for (let from = 0; from < topic.words.length; from += CORE_SET_SIZE) {
      const set = sets.length + 1;
      index += 1;
      sets.push({
        stage: n,
        part: at + 1,
        n: set,
        index,
        home: set,
        groupId: topic.id,
        words: topic.words.slice(from, from + CORE_SET_SIZE).map((word) => ({
          id: word.id,
          word: word.word,
          ar: word.meaning,
          count: 0,
          twins: [],
          home: n,
          groupId: topic.id,
          stage: n,
          part: at + 1,
          set,
        })),
      });
    }
    return {
      stage: n,
      n: at + 1,
      title: topic.title,
      titleAr: topic.titleAr,
      groupId: topic.id,
      free: topic.isFree,
      cover: { title: topic.title, level: topic.level, coverUrl: topic.coverUrl },
      sets,
    };
  });
  const [first, second] = topics;
  return {
    n,
    home: n,
    title: second ? `${first!.title} & ${second.title}` : first!.title,
    titleAr: second ? `${first!.titleAr} و${second.titleAr}` : first!.titleAr,
    // A German stage is never free as a whole: one topic of each level is (CorePart.free).
    free: parts.every((part) => part.free),
    parts,
    words: parts.flatMap((part) => part.sets.flatMap((set) => set.words)),
  };
}

/** Where a topic stands on the road. */
export function germanPart(road: WordsRoad, groupId: string): CorePart | null {
  for (const stage of road.stages)
    for (const part of stage.parts) if (part.groupId === groupId) return part;
  return null;
}
