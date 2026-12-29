import type { Sentence } from "@/types/content";

/**
 * A sentence as the learner reads it: with its punctuation where the lesson has it (permission lessonMarks).
 * `en` stays the sentence's own text, which recordings, word clips and saved words are found by. A mark is
 * never typed: the typing folds it in by itself (see isAutoSkipChar in lib/typing.ts).
 */
export function shownText(sentence: Pick<Sentence, "en" | "marked">): string {
  return sentence.marked ?? sentence.en;
}
