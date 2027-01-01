import type { WordPos } from "@/types/word-lists";

/** One word of a topic as the ladder shows it: everything a round needs, worked out once so the screens only draw. */
export interface LadderWord {
  id: string;
  /** The word itself, what is typed: in small letters, except a German word, which keeps its own spelling ("Tante"). */
  word: string;
  /** The short meaning in the learner's support language, and the line that explains it when there is one. */
  term: string;
  definition?: string;
  /** The context sentence with the word filled in (its first letter capital when it opens the sentence). */
  sentence: string;
  /** The sentence's own recording, and what it says in the learner's language (permission wordSentences). */
  sentenceAudio?: string;
  sentenceMeaning?: string;
  /** How the word sounds, bare IPA ("ænt"), and what kind of word it is. */
  ipa?: string | null;
  pos?: WordPos | null;
  /** Four terms for the meaning step, the right one among them (fewer when the topic has too few). */
  meaningOptions: string[];
  /** Four spellings for the listening step, the right one among them (fewer when no clean near miss exists). */
  spellingOptions: string[];
  /** Pre-resolved sound, when already known (see VocabularyWord.audioUrl). */
  audioUrl?: string | null;
  /** The voice that speaks THIS word, set only for a topic with two voices (German: the woman or the man, see german-voice-pair.ts). Absent = the topic's voice. */
  voiceId?: string | null;
  /** The voice of the question steps (the meaning and the hearing test), set only for a topic whose words are spoken by two people each («الأساس»: the man, see stepVoiceFor). Absent = the word's voice on every step. */
  stepVoiceId?: string | null;
  /**
   * The topic this word belongs to, set only for a round that mixes topics (today's session on the
   * Map tab): the word is then reported, voiced and counted under ITS topic, not under the round's.
   */
  topic?: { id: string; title: string; voiceId: string | null };
}
