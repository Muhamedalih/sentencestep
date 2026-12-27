import { languageOfContentId } from "@/lib/learn-language";
import { definitionOf, meaningChoices, spellingChoices, termOf } from "@/lib/word-ladder/options";
import type { LadderWord } from "@/lib/word-ladder/types";
import { secondVoiceFor, stepVoiceFor, voiceForWordAt } from "@/lib/voice/german-voice-pair";
import { BLANK_TOKEN } from "@/types/word-lists";
import type { VocabularyWord } from "@/types/word-lists";

const capitalised = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The context sentence with its blank filled by the word, capitalised when the blank opens the sentence. */
export function fillSentence(sentence: string, word: string): string {
  const index = sentence.indexOf(BLANK_TOKEN);
  if (index === -1) return sentence;
  const shown = index === 0 ? capitalised(word) : word;
  return sentence.replace(BLANK_TOKEN, shown);
}

/**
 * The word as the round writes it. English words are kept in small letters; a German word keeps the
 * spelling of its topic, because a German noun is only right with its capital ("Tante").
 */
export function ladderSpelling(word: Pick<VocabularyWord, "id" | "targetWord">): string {
  return languageOfContentId(word.id) === "de"
    ? word.targetWord.trim()
    : word.targetWord.toLowerCase();
}

/**
 * The words of a topic as the ladder needs them. `known` are real words (so a near-miss spelling is
 * never one), `ipaOf` says how a word sounds (so none sounds like the answer); both come from the
 * server, which holds the lessons' words and the pronunciation list.
 */
export function buildLadderWords(
  words: readonly VocabularyWord[],
  options: {
    known: ReadonlySet<string>;
    ipaOf?: (word: string) => string | null | undefined;
    /** The topic's playback voice: when it has a pair (German), each word gets its own voice, woman and man by turns. */
    voiceId?: string | null;
  },
): LadderWord[] {
  const ordered = [...words].sort((a, b) => a.order - b.order);
  const pool = ordered.map((word) => ({
    id: word.id,
    term: termOf(word.supportHint ?? word.hintAr),
    pos: word.pos ?? null,
  }));
  const known = new Set([
    ...options.known,
    ...ordered.map((word) => word.targetWord.toLowerCase()),
  ]);

  const stepVoiceId = stepVoiceFor(options.voiceId);
  return ordered.map((word, index) => {
    const hint = word.supportHint ?? word.hintAr;
    const text = ladderSpelling(word);
    // The near misses are made from the small letters, then written like the word: a lone capital would give the answer away.
    const small = text.toLowerCase();
    const written = (option: string) =>
      option === small ? text : text[0] === small[0] ? option : capitalised(option);
    const term = pool[index]!.term;
    // The word itself is not "a real word to avoid": it is the answer.
    const avoid = new Set(known);
    avoid.delete(small);
    return {
      id: word.id,
      word: text,
      term,
      definition: definitionOf(hint),
      sentence: fillSentence(word.sentence, word.targetWord),
      ipa: word.ipa ?? null,
      pos: word.pos ?? null,
      meaningOptions: meaningChoices({ id: word.id, term }, pool, word.pos ?? null, `m:${word.id}`),
      spellingOptions: spellingChoices(small, {
        known: avoid,
        ipaOf: options.ipaOf,
        seed: `s:${word.id}`,
      }).map(written),
      audioUrl: word.audioUrl ?? null,
      ...(secondVoiceFor(options.voiceId)
        ? { voiceId: voiceForWordAt(options.voiceId, index) }
        : {}),
      ...(stepVoiceId ? { stepVoiceId } : {}),
    };
  });
}
