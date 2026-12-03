import type { VideoLesson, VideoSentence } from "./types";
import { validateVideoLesson } from "./validate";
import { splitWords } from "./words";

/**
 * The video factory's lessons (Admin > Video factory): made on the owner's PC from a YouTube link and kept
 * in the table video_factory instead of a file in the code. Plain functions, no Supabase: the store
 * (factory-store.ts) reads the rows, these turn a row into a lesson the player can trust.
 */

/** Who a published factory lesson is listed for (the "videoFactory" permission decides "admins"). */
export type FactoryAudience = "admins" | "everyone";

export interface FactoryLesson {
  lesson: VideoLesson;
  audience: FactoryAudience;
}

/** The columns of a published row that make the lesson. */
export interface FactoryRow {
  lesson: unknown;
  word_starts: unknown;
  audience: unknown;
}

/**
 * A lesson made by the factory has no Arabic until the owner approves a batch and it is translated: an
 * empty translation is allowed here (it is shown empty), everything else must pass the same checks as a
 * lesson in the files.
 */
const UNTRANSLATED = /: (no Arabic translation|no meaning for ")/;

function isNumberList(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((n) => typeof n === "number" && Number.isFinite(n));
}

/**
 * The row as a lesson, or null when it is not one (a hand-edited or half-written row never reaches a
 * learner). Each sentence carries its measured word starts when there is one per word, in order; a
 * missing meaning list becomes one empty meaning per word, so the typing screen counts the words right.
 */
export function lessonFromRow(row: FactoryRow): FactoryLesson | null {
  const raw = row.lesson as Partial<VideoLesson> | null;
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.sentences)) return null;
  const starts = (
    row.word_starts && typeof row.word_starts === "object" ? row.word_starts : {}
  ) as Record<string, unknown>;
  const sentences: VideoSentence[] = [];
  for (const item of raw.sentences as unknown[]) {
    const s = item as Partial<VideoSentence> | null;
    if (!s || typeof s.id !== "string" || typeof s.en !== "string") return null;
    if (typeof s.startSeconds !== "number" || typeof s.endSeconds !== "number") return null;
    const words = splitWords(s.en);
    const glosses =
      Array.isArray(s.wordTranslations) && s.wordTranslations.length === words.length
        ? s.wordTranslations.map((g) => ({ en: String(g?.en ?? ""), ar: String(g?.ar ?? "") }))
        : words.map((word) => ({ en: word, ar: "" }));
    const measured = starts[s.id];
    const ordered =
      isNumberList(measured) &&
      measured.length === words.length &&
      measured.every((t, at) => at === 0 || t >= measured[at - 1]!);
    sentences.push({
      id: s.id,
      startSeconds: s.startSeconds,
      endSeconds: s.endSeconds,
      en: s.en,
      ar: typeof s.ar === "string" ? s.ar : "",
      wordTranslations: glosses,
      ...(ordered ? { wordStarts: measured } : {}),
    });
  }
  const lesson = { ...(raw as VideoLesson), textSource: raw.textSource ?? "trial", sentences };
  if (typeof lesson.title !== "string" || typeof lesson.channel !== "string") return null;
  const problems = validateVideoLesson(lesson).filter((problem) => !UNTRANSLATED.test(problem));
  if (problems.length > 0) return null;
  return { lesson, audience: row.audience === "everyone" ? "everyone" : "admins" };
}

/**
 * The stops made safe before a lesson is saved or published: a sentence ends where the next one starts
 * at the latest (two voices at once give the aligner's last word an end after the next speaker's first
 * word), and the last one ends with the clip. Only an end is moved, and only when the sentence still ends
 * after it starts; anything else is left for the checks to refuse.
 */
export function tidyStops(lesson: VideoLesson): VideoLesson {
  const sentences = lesson.sentences.map((sentence, at) => {
    const next = lesson.sentences[at + 1];
    const limit = next ? next.startSeconds : lesson.clipEndSeconds;
    if (sentence.endSeconds <= limit || limit <= sentence.startSeconds) return sentence;
    return { ...sentence, endSeconds: limit };
  });
  return { ...lesson, sentences };
}

/**
 * The lessons a viewer's library lists: the ones in the files, then the factory's ones open to everyone,
 * and the Admins-only ones when the "videoFactory" permission is open to this viewer. A factory lesson
 * whose id a file lesson already uses is left out (the file wins).
 */
export function mergeLessons(
  files: readonly VideoLesson[],
  factory: readonly FactoryLesson[],
  showAdminsOnly: boolean,
): VideoLesson[] {
  const ids = new Set(files.map((lesson) => lesson.id));
  const out = [...files];
  for (const item of factory) {
    if (ids.has(item.lesson.id)) continue;
    if (item.audience !== "everyone" && !showAdminsOnly) continue;
    ids.add(item.lesson.id);
    out.push(item.lesson);
  }
  return out;
}
