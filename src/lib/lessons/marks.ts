import { MARKED_SENTENCES } from "@/data/lessons/marks";
import type { Sentence } from "@/types/content";

/** The letters and digits of a sentence, word by word: what a mark or a capital never changes. */
const bare = (text: string): string =>
  text
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}\p{N}]/gu, ""))
    .join(" ")
    .trim();

const MARKED = new Map(MARKED_SENTENCES.map((text) => [bare(text), text]));

/**
 * The daily lessons' sentences with their punctuation to show (permission lessonMarks). They are found by
 * their words, so a sentence reworded in the admin panel is shown as it is written there. Server only: the
 * browser gets its own lesson's sentences, never the list.
 */
export function withMarks(sentences: readonly Sentence[]): Sentence[] {
  return sentences.map((sentence) => {
    const marked = MARKED.get(bare(sentence.en));
    return marked && marked !== sentence.en ? { ...sentence, marked } : sentence;
  });
}
