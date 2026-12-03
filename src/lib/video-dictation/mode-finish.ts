/**
 * The finish page of Read aloud and Listen in a video lesson (the "videoModeFinish" permission): the
 * numbers it shows, worked out from the readings the microphone checked. Plain functions, no React.
 */

import { normalizeMistakeWord } from "@/lib/mistakes/normalize";

import { pickReviewWords, recordMissedWord, type MissedWord } from "./finish-summary";
import type { WordMark } from "./speech-score";
import type { VideoSentence } from "./types";

/** One checked reading of a sentence: its score (0-100) and one mark per word. */
export interface ReadAttempt {
  score: number;
  marks: readonly WordMark[];
}

/** Keeps the best reading of each sentence (a second, better try replaces the first). */
export function keepBestReading(
  best: Map<number, ReadAttempt>,
  at: number,
  attempt: ReadAttempt,
): void {
  // A reading with no word to say (only names and sounds) tells nothing about the learner.
  if (!attempt.marks.some((mark) => mark !== "skip")) return;
  const known = best.get(at);
  if (!known || attempt.score >= known.score) best.set(at, attempt);
}

export interface ModeFinishSummary {
  /** Read aloud: the mean of the best score of each sentence read, 0-100; null for Listen. */
  accuracy: number | null;
  /** The big number beside the accuracy: words read (Read aloud) or words heard (Listen). */
  words: number;
  /** Words said right (Read aloud), or the words heard (Listen), for the bar. */
  cleanWords: number;
  /** The words shown as cards: said wrong or nearly (Read aloud), or from the hard sentences (Listen). */
  reviewWords: MissedWord[];
  /** Every word the training round should ask first. */
  missedWords: string[];
}

/** Read aloud: the accuracy of the sentences read among `indices`, and the words that were said wrong. */
export function readFinishSummary(
  sentences: readonly VideoSentence[],
  indices: readonly number[],
  best: ReadonlyMap<number, ReadAttempt>,
): ModeFinishSummary {
  const missed = new Map<string, MissedWord>();
  let scores = 0;
  let read = 0;
  let words = 0;
  let clean = 0;
  for (const at of indices) {
    const attempt = best.get(at);
    const sentence = sentences[at];
    if (!attempt || !sentence) continue;
    read += 1;
    scores += attempt.score;
    attempt.marks.forEach((mark, place) => {
      if (mark === "skip") return;
      words += 1;
      if (mark === "ok") {
        clean += 1;
        return;
      }
      const entry = sentence.wordTranslations[place];
      const word = normalizeMistakeWord(entry?.en ?? "");
      // "I", "a", "of": too short to be worth a card.
      if (word.length < 3 || !/^[\p{L}']+$/u.test(word)) return;
      // A word not said at all weighs twice a word nearly said.
      recordMissedWord(missed, word, entry?.ar ?? "");
      if (mark === "missed") recordMissedWord(missed, word, entry?.ar ?? "");
    });
  }
  return {
    accuracy: read > 0 ? Math.round(scores / read) : 0,
    words,
    cleanWords: clean,
    reviewWords: pickReviewWords(missed.values()),
    missedWords: [...missed.keys()],
  };
}

/**
 * Listen: no accuracy. The words heard, and as cards the words of the sentences marked hard (else the
 * longest words heard, which carry the most meaning).
 */
export function listenFinishSummary(
  sentences: readonly VideoSentence[],
  indices: readonly number[],
  hard: ReadonlySet<number>,
): ModeFinishSummary {
  const fromHard = new Map<string, MissedWord>();
  const all = new Map<string, MissedWord>();
  let words = 0;
  for (const at of indices) {
    const sentence = sentences[at];
    if (!sentence) continue;
    for (const entry of sentence.wordTranslations) {
      words += 1;
      const word = normalizeMistakeWord(entry.en);
      if (word.length < 4 || !/^[\p{L}']+$/u.test(word)) continue;
      recordMissedWord(all, word, entry.ar);
      if (hard.has(at)) recordMissedWord(fromHard, word, entry.ar);
    }
  }
  const source = fromHard.size > 0 ? fromHard : all;
  return {
    accuracy: null,
    words,
    cleanWords: words,
    reviewWords: pickReviewWords(source.values()),
    missedWords: fromHard.size > 0 ? [...fromHard.keys()] : [],
  };
}
