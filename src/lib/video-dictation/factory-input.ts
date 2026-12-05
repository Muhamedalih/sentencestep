import type { VideoLevel } from "./types";
import { bareWord, splitWords } from "./words";

/**
 * The Admin's input to the video factory, checked on the server (a Server Action is reachable as a
 * direct POST). Plain functions, unit-tested in factory.test.ts.
 */

const LEVELS: readonly VideoLevel[] = ["A1", "A2", "B1", "B2"];

export function isVideoLevel(value: unknown): value is VideoLevel {
  return typeof value === "string" && (LEVELS as readonly string[]).includes(value);
}

/** The 11-character id in any YouTube link (watch, youtu.be, shorts, embed, live) or a bare id. */
export function youtubeIdFrom(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const text = input.trim();
  const inLink =
    /(?:[?&]v=|youtu\.be\/|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/.exec(
      text,
    );
  if (inLink) return inLink[1]!;
  return /^[A-Za-z0-9_-]{11}$/.test(text) ? text : null;
}

/** "1:05", "65", "65.5" or "" -> seconds (null for empty); undefined when it is not a time. */
export function secondsFrom(input: unknown): number | null | undefined {
  if (input === null || input === undefined) return null;
  const text = String(input).trim();
  if (text === "") return null;
  const parts = text.split(":");
  if (parts.length > 3 || parts.some((part) => !/^\d+(\.\d+)?$/.test(part))) return undefined;
  const value = parts.reduce((total, part) => total * 60 + Number(part), 0);
  return Number.isFinite(value) && value < 6 * 3600 ? value : undefined;
}

/** Where a video's English text comes from: its own captions (copied as-is) or speech recognition. */
export type FactoryTextFrom = "captions" | "speech";

export interface QueueRequest {
  youtubeId: string;
  level: VideoLevel;
  from: number | null;
  to: number | null;
  textFrom: FactoryTextFrom;
}

export function parseQueueRequest(input: unknown): QueueRequest | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const youtubeId = youtubeIdFrom(raw.link);
  const from = secondsFrom(raw.from);
  const to = secondsFrom(raw.to);
  if (!youtubeId || !isVideoLevel(raw.level) || from === undefined || to === undefined) return null;
  if (from !== null && to !== null && to <= from) return null;
  if (raw.textFrom !== undefined && raw.textFrom !== "captions" && raw.textFrom !== "speech")
    return null;
  return { youtubeId, level: raw.level, from, to, textFrom: raw.textFrom ?? "captions" };
}

/**
 * One sentence as the Admin edited it in the check panel: its English and its word starts, or removed
 * (a line the video does not say, such as a sound Whisper heard as a word).
 */
export interface SentenceEdit {
  id: string;
  en: string;
  wordStarts: number[] | null;
  remove: boolean;
}

/**
 * The word starts kept after the Admin changed a sentence's text: a word that is still there (in order,
 * case and punctuation aside) keeps its measured start, a new word gets a start between its neighbours.
 * Null when there were no starts to keep.
 */
export function carryStarts(
  before: readonly string[],
  starts: readonly number[] | null,
  after: readonly string[],
  sentence: { startSeconds: number; endSeconds: number },
): number[] | null {
  if (!starts || starts.length !== before.length || after.length === 0) return null;
  const key = (word: string) => bareWord(word);
  // Longest common run of words (in order), so the words kept are matched to their own times.
  const rows = before.length + 1;
  const cols = after.length + 1;
  const table: number[] = new Array(rows * cols).fill(0);
  for (let i = before.length - 1; i >= 0; i -= 1)
    for (let j = after.length - 1; j >= 0; j -= 1)
      table[i * cols + j] =
        key(before[i]!) === key(after[j]!)
          ? table[(i + 1) * cols + j + 1]! + 1
          : Math.max(table[(i + 1) * cols + j]!, table[i * cols + j + 1]!);
  const out: (number | null)[] = new Array(after.length).fill(null);
  for (let i = 0, j = 0; i < before.length && j < after.length;) {
    if (key(before[i]!) === key(after[j]!)) {
      out[j] = starts[i]!;
      i += 1;
      j += 1;
    } else if (table[(i + 1) * cols + j]! >= table[i * cols + j + 1]!) i += 1;
    else j += 1;
  }
  // New words: spread evenly between the kept words around them.
  for (let j = 0; j < out.length;) {
    if (out[j] !== null) {
      j += 1;
      continue;
    }
    let k = j;
    while (k < out.length && out[k] === null) k += 1;
    const low = j > 0 ? out[j - 1]! : sentence.startSeconds;
    const high = k < out.length ? out[k]! : Math.max(low, sentence.endSeconds - 0.2);
    for (let m = j; m < k; m += 1)
      out[m] =
        Math.round((low + ((high - low) * (m - j + (j > 0 ? 1 : 0))) / (k - j + 1)) * 1000) / 1000;
    j = k;
  }
  return out as number[];
}

/**
 * The Admin's edits, kept only for sentences of this lesson, with a text that is not empty and word
 * starts that are one per word, in order, inside the sentence (give or take 0.5 s). A changed word count
 * with no new starts drops the starts (that sentence lights nothing until it is timed again).
 */
export function parseSentenceEdits(
  input: unknown,
  sentences: readonly { id: string; startSeconds: number; endSeconds: number }[],
): SentenceEdit[] | null {
  if (!Array.isArray(input) || input.length > 400) return null;
  const known = new Map(sentences.map((sentence) => [sentence.id, sentence]));
  const out: SentenceEdit[] = [];
  for (const item of input) {
    if (!item || typeof item !== "object") return null;
    const raw = item as Record<string, unknown>;
    const sentence = typeof raw.id === "string" ? known.get(raw.id) : undefined;
    if (!sentence) return null;
    if (raw.remove === true) {
      out.push({ id: sentence.id, en: "", wordStarts: null, remove: true });
      continue;
    }
    if (typeof raw.en !== "string") return null;
    const en = raw.en.replace(/\s+/g, " ").trim();
    if (!en || en.length > 600) return null;
    const count = splitWords(en).length;
    let starts: number[] | null = null;
    if (Array.isArray(raw.wordStarts)) {
      const list = raw.wordStarts;
      const fits =
        list.length === count &&
        list.every(
          (t, at) =>
            typeof t === "number" &&
            Number.isFinite(t) &&
            t >= sentence.startSeconds - 0.5 &&
            t <= sentence.endSeconds + 0.5 &&
            (at === 0 || t >= (list[at - 1] as number)),
        );
      if (fits) starts = (list as number[]).map((t) => Math.round(t * 1000) / 1000);
    }
    out.push({ id: sentence.id, en, wordStarts: starts, remove: false });
  }
  return out;
}
