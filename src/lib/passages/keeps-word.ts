import type { Passage } from "@/lib/passages/types";

/**
 * Whether a finished word is one of a published passage's own words, so it is kept for the learner.
 *
 * A passage's word group stays a draft for everybody (see syncPassageWordGroups: it is no topic of Word
 * Lists), so the rule "a learner saves words of published groups only" refused every word of every
 * passage and episode. What counts for these words is the PASSAGE being published. Free or Premium is
 * not asked, as when the place in a passage is saved (record_passage_progress): the learner only writes
 * a word id on their own list, and nothing of the passage is answered.
 */
export function passageKeepsWord(
  passage: (Pick<Passage, "status" | "wordGroupId"> & { words: readonly { id: string }[] }) | null,
  groupId: string,
  wordId: string,
): boolean {
  return (
    passage?.status === "published" &&
    passage.wordGroupId === groupId &&
    passage.words.some((word) => word.id === wordId)
  );
}
