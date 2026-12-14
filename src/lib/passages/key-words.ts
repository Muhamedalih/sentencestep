import type { ReactNode } from "react";
import { createElement } from "react";

import type { PassageSentence, PassageWord } from "@/lib/passages/types";

/**
 * The episode's own words in its text (permission translationDock): found in the English so they can
 * be marked, and the first one of the sentence being read shown with its meaning in the translation
 * bar. Built once per passage from `Passage.words`, which the page already loads — nothing is fetched.
 */
export interface KeyWordMatcher {
  pattern: RegExp;
  /** The word as stored (lowercase) → its short Arabic meaning. */
  meanings: ReadonlyMap<string, string>;
}

const ENDINGS = "(?:s|es|ed|d|ing)?";

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function keyWordMatcher(words: readonly PassageWord[]): KeyWordMatcher | null {
  const meanings = new Map<string, string>();
  for (const entry of words) {
    const word = entry.word.trim().toLowerCase();
    if (word && entry.hintAr && !meanings.has(word)) meanings.set(word, entry.hintAr);
  }
  if (meanings.size === 0) return null;
  // Longest first, so "greenhouse" wins over "green".
  const alternatives = [...meanings.keys()]
    .sort((a, b) => b.length - a.length)
    .map((word) => escape(word).replace(/\s+/g, "\\s+"));
  return {
    pattern: new RegExp(`\\b(?:${alternatives.join("|")})${ENDINGS}\\b`, "gi"),
    meanings,
  };
}

/** Which stored word a found piece of text is ("pens" → "pen"); null when none fits. */
export function keyWordOf(found: string, matcher: KeyWordMatcher): string | null {
  const lower = found.toLowerCase().replace(/\s+/g, " ");
  if (matcher.meanings.has(lower)) return lower;
  let best: string | null = null;
  for (const word of matcher.meanings.keys()) {
    if (lower.startsWith(word) && (!best || word.length > best.length)) best = word;
  }
  return best;
}

/** The stored words of one sentence's English, in the order they appear. */
export function keyWordsIn(text: string, matcher: KeyWordMatcher): string[] {
  const found: string[] = [];
  for (const match of text.matchAll(matcher.pattern)) {
    const word = keyWordOf(match[0], matcher);
    if (word && !found.includes(word)) found.push(word);
  }
  return found;
}

/** A piece of English with every stored word wrapped in `Mark` (a component given the text and the word). */
export function markKeyWords(
  text: string,
  matcher: KeyWordMatcher,
  Mark: (props: { text: string; word: string }) => ReactNode,
): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(matcher.pattern)) {
    const at = match.index ?? 0;
    const word = keyWordOf(match[0], matcher);
    if (!word) continue;
    if (at > last) out.push(text.slice(last, at));
    out.push(createElement(Mark, { key: `${at}-${word}`, text: match[0], word }));
    last = at + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * The part split for «Full translation»: a narrator paragraph of up to two sentences, or the lines one
 * character says before someone else speaks. Each chunk is a list of sentence indexes.
 */
export function chunkSentences(sentences: readonly PassageSentence[]): number[][] {
  const chunks: number[][] = [];
  sentences.forEach((sentence, index) => {
    const last = chunks[chunks.length - 1];
    const previous = last ? sentences[last[last.length - 1]!] : undefined;
    const sameVoice = previous !== undefined && previous.speaker === sentence.speaker;
    if (last && sameVoice && (sentence.speaker !== null || last.length < 2)) last.push(index);
    else chunks.push([index]);
  });
  return chunks;
}
