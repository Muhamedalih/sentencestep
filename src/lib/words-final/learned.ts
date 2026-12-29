import { CORE_WORDS, coreGroupId } from "@/lib/core-1000/model";
import { followRow, type ReviewRow } from "@/lib/word-bank/fsrs";

/**
 * Words learned while the words bank was closed to the learner (permission wordsFinal). Every finished word
 * has been kept in word_progress since the first day, so the review reads it beside the bank: a learner's
 * old words come back like the new ones, and nothing is copied or written. Pure; server only.
 */

/** A finished word, and the learner's day it was first finished. */
export interface LearnedWord {
  wordId: string;
  on: string;
}

const CORE = new Map(
  CORE_WORDS.flatMap((word) => {
    const own = { word: word.word.toLowerCase(), topic: coreGroupId(word.stage, word.part) };
    return [
      [word.id, own] as const,
      ...word.twins.map((id) => [id, { word: own.word, topic: topicOf(id, own.word) }] as const),
    ];
  }),
);

/** The topic of one of its words: its id is the topic's and the word («food-ice-cream»). */
function topicOf(id: string, word: string): string | null {
  const end = `-${word.replace(/ /g, "-")}`;
  return id.endsWith(end) ? id.slice(0, -end.length) : null;
}

/** The topics that share a word with the road, the longest name first («food-and-drink» before «food»). */
const TOPICS = [...new Set([...CORE.values()].flatMap(({ topic }) => topic ?? []))]
  .filter((topic) => !topic.startsWith("core-"))
  .sort((a, b) => b.length - a.length);

function placeOf(id: string): { word: string; topic: string } | null {
  const core = CORE.get(id);
  if (core) return core.topic ? { word: core.word, topic: core.topic } : null;
  // The German topics have a road and a lesson of their own.
  if (id.startsWith("de-")) return null;
  const topic = TOPICS.find((one) => id.startsWith(`${one}-`));
  return topic ? { word: id.slice(topic.length + 1).replace(/-/g, " "), topic } : null;
}

/** The bank's rows with every other word the learner finished, each from the first day it was learned. */
export function withLearned(
  rows: readonly ReviewRow[],
  learned: readonly LearnedWord[],
): ReviewRow[] {
  const found = new Map<string, { on: string; topic: string }>();
  for (const { wordId, on } of learned) {
    const place = placeOf(wordId);
    if (!place) continue;
    const before = found.get(place.word);
    // Learned on the road and in a topic: it is the road's, from the earlier day.
    const topic =
      before && (before.topic.startsWith("core-") || !place.topic.startsWith("core-"))
        ? before.topic
        : place.topic;
    found.set(place.word, { on: before && before.on < on ? before.on : on, topic });
  }
  const all = rows.map((row): ReviewRow => {
    const one = found.get(row.word);
    if (!one) return row;
    found.delete(row.word);
    return {
      ...row,
      firstSeenOn: one.on < row.firstSeenOn ? one.on : row.firstSeenOn,
      // A word a story brought to the bank, and the road or a topic taught.
      lessonId: row.lessonId?.startsWith("wordlist:") ? row.lessonId : `wordlist:${one.topic}`,
    };
  });
  for (const [word, { on, topic }] of found) {
    const row: ReviewRow = {
      word,
      strength: 1,
      lastOutcome: "clean",
      lastReviewedOn: on,
      firstSeenOn: on,
      misses: 0,
      lessonId: `wordlist:${topic}`,
      fsrs: null,
    };
    all.push({ ...row, fsrs: followRow(row).state });
  }
  return all;
}
