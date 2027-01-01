import type { LadderWord } from "@/lib/word-ladder/types";
import { hashText, normalizeTextForVoice } from "@/lib/voice/resolution";

/**
 * The example sentences of the words section, spoken and translated (permission wordSentences). Each was
 * recorded once, whichever words share it, and is filed under a key made from the sentence itself: one that
 * is reworded in the admin panel no longer finds its old recording or meaning, and is shown without them.
 */
export interface SentenceBook {
  /** Key -> the sentence in the learner's language. */
  meanings: Readonly<Record<string, string>>;
  /** Whether `meanings` is in the learner's language: a learner who reads English alone only hears them. */
  shown: boolean;
  /** Key -> the sentence as it is recorded, for the few whose English was put right. */
  corrected: Readonly<Record<string, string>>;
  /** Where the recordings are. */
  storage: string;
}

export const SENTENCE_CLIPS = "word-sentences";

export function sentenceKey(sentence: string): string {
  const text = normalizeTextForVoice(sentence);
  return hashText(text.charAt(0).toUpperCase() + text.slice(1));
}

/** The word with its sentence's recording and meaning; the word as it is when its sentence has none. */
export function withSentence(word: LadderWord, book: SentenceBook): LadderWord {
  const key = sentenceKey(word.sentence);
  if (!Object.hasOwn(book.meanings, key)) return word;
  return {
    ...word,
    sentence: book.corrected[key] ?? word.sentence,
    sentenceAudio: `${book.storage}/storage/v1/object/public/voice-audio/${SENTENCE_CLIPS}/${key}.mp3`,
    ...(book.shown ? { sentenceMeaning: book.meanings[key] } : {}),
  };
}
