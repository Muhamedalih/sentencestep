import { CORE_BASE_TOKENS, CORE_TEXT_TOKENS } from "@/data/word-lists/core-1000-meta";
import { CORE_MAP } from "@/data/word-lists/core-1000-map";

/**
 * «الأساس: أهم 1000 كلمة» (permission core1000) as its screens see it: 10 stages, each of 4 parts (one
 * Word Lists topic each, id core-SS-P), each part 5 sets of 5 words. A set is played as one round of
 * the ladder. Nothing about sets or stages is stored: what is done is worked out from the words the
 * learner finished (here or, for a word that is also in a topic, there) and from the placement check.
 * Pure and client-safe; the list itself is in src/data/word-lists/core-1000-map.ts.
 */

export const CORE_SET_SIZE = 5;
export const CORE_SETS_PER_PART = 5;
/** Stages 1 and 2 are free for everyone; 3 to 10 are Premium. */
export const CORE_FREE_STAGES = 2;
export const CORE_STAGE_COUNT = CORE_MAP.length;

export function coreGroupId(stage: number, part: number): string {
  return `core-${String(stage).padStart(2, "0")}-${part}`;
}

export function coreWordId(word: string): string {
  return `core-${word.toLowerCase()}`;
}

/** A part of «الأساس» (ids core-01-1 ... core-10-4): kept out of the topic lists. */
export function isCoreGroupId(id: string): boolean {
  return id.startsWith("core-");
}

/** Stage and part of a core topic id, or null. */
export function parseCoreGroupId(id: string): { stage: number; part: number } | null {
  const match = /^core-(\d{2})-([1-4])$/.exec(id);
  if (!match) return null;
  const stage = Number(match[1]);
  return stage >= 1 && stage <= CORE_STAGE_COUNT ? { stage, part: Number(match[2]) } : null;
}

export interface CoreWord {
  id: string;
  word: string;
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
}

export interface CorePart {
  stage: number;
  n: number;
  title: string;
  titleAr: string;
  groupId: string;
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

export const CORE: readonly CoreStage[] = CORE_MAP.map((stage) => {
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

export const CORE_WORDS: readonly CoreWord[] = CORE.flatMap((stage) => stage.words);

export function coreStage(n: number): CoreStage | null {
  return CORE[n - 1] ?? null;
}

/**
 * What the learner knows of «الأساس»: the core words finished, the ones finished in a topic (twins),
 * and every word of the stages the placement check counted for them.
 */
export function knownCoreWords(completed: ReadonlySet<string>, passedStages: number): Set<string> {
  const known = new Set<string>();
  for (const word of CORE_WORDS) {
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
export function currentStage(known: ReadonlySet<string>): CoreStage | null {
  return CORE.find((stage) => knownInStage(stage, known) < stage.words.length) ?? null;
}

/** Where a set is played: its part's topic, that set only. */
export function setHref(set: { stage: number; part: number; n: number }): string {
  return `/learn/word-lists/${coreGroupId(set.stage, set.part)}?set=${set.n}`;
}

export function stageHref(n: number): string {
  return `/learn/word-lists/core?stage=${n}`;
}

/** The topic a twin word is in (topic word ids are "<topic id>-<word>"). */
export function twinTopicId(twinId: string, word: string): string {
  const tail = `-${word.toLowerCase()}`;
  return twinId.endsWith(tail) ? twinId.slice(0, -tail.length) : twinId;
}
